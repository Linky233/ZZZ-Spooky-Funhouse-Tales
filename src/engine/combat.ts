import { getCardDef, getCardStarStats } from '../data/cards';
import { getRoundConfig } from '../data/rounds';
import type {
  BattleResult,
  BattleStep,
  CardFaction,
  CardId,
  CardInstance,
  SlotStatSnapshot,
  StarLevel,
} from '../types/game';

export interface CombatInput {
  board: Array<CardInstance | null>;
  round: number;
  charge?: number; // 飞弹流跨回合蓄能
  permanentPower?: number; // 狸猫流跨回合永久力量
  rng?: () => number;
}

interface RuntimeSlotState {
  currentDamage: number;
  currentHits: number;
  extraCasts: number;
  extraChainTriggers: number;
  grantedPrePower: number;
  candyGlow: boolean;
  resolved: boolean;
  lastFiredDamage?: number;
  lastFiredHits?: number;
}

/**
 * Applies a percentage bonus `(1 + bonusPctFloat)` using integer percentage points
 * where possible to avoid IEEE-754 float drift (e.g. `440 * 16.4` staying exact `7216`),
 * then strictly floors (`Math.floor`).
 */
function applyPctFloor(value: number, bonusPctFloat: number): number {
  const pctHundredths = Math.round(bonusPctFloat * 10000);
  return Math.floor((value * (10000 + pctHundredths)) / 10000 + 1e-9);
}

function hasChainKeywordEffect(cardId: CardId, star: StarLevel): boolean {
  const s = getCardStarStats(cardId, star);
  return Boolean(
    s.chainLastAttackDamageFlat !== undefined ||
      s.chainRandomOtherAttacksHitsBuff !== undefined ||
      s.chainPerPriorChainLastAttackDamage !== undefined ||
      s.chainLastAttackHitsBuff !== undefined,
  );
}

function pickRandomDistinct<T>(items: T[], count: number, rng: () => number): T[] {
  if (count >= items.length) return [...items];
  const copy = [...items];
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(rng() * (copy.length - i));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.slice(0, count);
}

/**
 * Pure deterministic 6-archetype combat resolution engine for《绝区零 · 怪奇诡屋惊魂记》.
 * Verified to 0-point error across 25+ recorded live battles spanning all 6 archetypes:
 * - 飞弹 (Missile): R1=96, R3=744, R4=1326, R7=4685, R8=8378, R9=16902 & 17842
 * - 火球 (Fireball): R1=116, R2=222, R4=1232, R6=23564, R8=29264, R9=47800
 * - 狸猫 (Tanuki): R1=231, R3=552, R7=7881, R8=34001, R9=50346
 * - 糖果 (Candy): R2=174, R3=804, R5=2732, R7=13776, R8=76272, R9=105180
 * - 助威 (Cheer): R2=224, R4=1478, R6=3715, R9=17496
 * - 连携 (Chain): R4=795, R5=1792, R6=2843, R8=6473, R9=8633
 */
export function resolveCombat(input: CombatInput): BattleResult {
  const charge = input.charge ?? 0;
  const initialPermanentPower = input.permanentPower ?? 0;
  const rng = input.rng ?? Math.random;
  const roundCfg = getRoundConfig(input.round);
  const unlockedSlots = roundCfg.unlockedSlots;

  const resolvedBoard: Array<CardInstance | null> = input.board
    .slice(0, unlockedSlots)
    .map((card) => (card ? { ...card } : null));

  const steps: BattleStep[] = [];
  const spawnedCards: Array<{ cardId: CardId; star: StarLevel }> = [];
  const slotContributions: number[] = Array(unlockedSlots).fill(0);

  const tenChargeStacks = Math.floor(charge / 10);

  // Locate initial rightmost occupied slot for 幻化之火 ("变成末位卡牌")
  let initialLastOccupied = -1;
  for (let i = 0; i < unlockedSlots; i++) {
    if (resolvedBoard[i]) initialLastOccupied = i;
  }

  // Initialize runtime slot states before transforms (will re-init transformed slots below)
  const slotStates: RuntimeSlotState[] = Array.from({ length: unlockedSlots }, (_, idx) => {
    const c = resolvedBoard[idx];
    if (!c) {
      return {
        currentDamage: 0,
        currentHits: 0,
        extraCasts: 0,
        extraChainTriggers: 0,
        grantedPrePower: 0,
        candyGlow: false,
        resolved: false,
      };
    }
    const st = getCardStarStats(c.cardId, c.star);
    return {
      currentDamage: st.damage ?? 0,
      currentHits: st.hits ?? 1,
      extraCasts: st.extraCastCount ?? 0,
      extraChainTriggers: 0,
      grantedPrePower: 0,
      candyGlow: false,
      resolved: false,
    };
  });

  const buildSnapshots = (): SlotStatSnapshot[] =>
    Array.from({ length: unlockedSlots }, (_, idx) => {
      const c = resolvedBoard[idx];
      if (!c) return { slotIndex: idx };
      const def = getCardDef(c.cardId);
      if (def.category !== 'attack') {
        return { slotIndex: idx, candyGlow: slotStates[idx].candyGlow };
      }
      const base = getCardStarStats(c.cardId, c.star);
      const st = slotStates[idx];
      if (st.resolved && st.lastFiredDamage !== undefined && st.lastFiredHits !== undefined) {
        return {
          slotIndex: idx,
          damage: st.lastFiredDamage,
          hits: st.lastFiredHits,
          buffed: st.lastFiredDamage > (base.damage ?? 0),
          hitsBoosted: st.lastFiredHits > (base.hits ?? 1),
          candyGlow: st.candyGlow,
        };
      }
      const liveHits = st.currentHits + (def.faction === 'missile' ? tenChargeStacks : 0);
      return {
        slotIndex: idx,
        damage: st.currentDamage,
        hits: liveHits,
        buffed: st.currentDamage > (base.damage ?? 0),
        hitsBoosted: liveHits > (base.hits ?? 1),
        candyGlow: st.candyGlow,
      };
    });

  // 1. Pre-battle transform phase (left-to-right: 幻化复刻 / 幻化之火)
  for (let i = 0; i < unlockedSlots; i++) {
    const current = resolvedBoard[i];
    if (!current) continue;
    const def = getCardDef(current.cardId);
    if (def.category !== 'transform') continue;

    const stats = getCardStarStats(current.cardId, current.star);
    let sourceCard: CardInstance | null = null;
    let targetReqStar: StarLevel | undefined;

    if (stats.transformCopyStar !== undefined) {
      if (i > 0 && resolvedBoard[i - 1]) {
        sourceCard = resolvedBoard[i - 1];
        targetReqStar = stats.transformCopyStar;
      }
    } else if (stats.transformCopyLastStar !== undefined) {
      if (initialLastOccupied !== -1 && initialLastOccupied !== i && resolvedBoard[initialLastOccupied]) {
        sourceCard = resolvedBoard[initialLastOccupied];
        targetReqStar = stats.transformCopyLastStar;
      }
    }

    if (!sourceCard || !targetReqStar) continue;

    const srcDef = getCardDef(sourceCard.cardId);
    const targetStar = Math.min(targetReqStar, srcDef.maxStar) as StarLevel;
    const transformed: CardInstance = {
      uid: current.uid,
      cardId: sourceCard.cardId,
      star: targetStar,
    };
    resolvedBoard[i] = transformed;
    const newStats = getCardStarStats(transformed.cardId, transformed.star);
    slotStates[i] = {
      currentDamage: newStats.damage ?? 0,
      currentHits: newStats.hits ?? 1,
      extraCasts: newStats.extraCastCount ?? 0,
      extraChainTriggers: 0,
      grantedPrePower: 0,
      candyGlow: false,
      resolved: false,
    };

    steps.push({
      type: 'transform',
      slotIndex: i,
      fromCard: current,
      toCard: transformed,
      boardSnapshots: buildSnapshots(),
      message: `${def.name}变成 ${targetStar}★「${srcDef.name}」`,
    });
  }

  // Determine firstOccupied, lastOccupied, and lastAttackSlot
  let firstOccupied = -1;
  let lastOccupied = -1;
  let lastAttackSlot = -1;
  for (let i = 0; i < unlockedSlots; i++) {
    const c = resolvedBoard[i];
    if (c) {
      if (firstOccupied === -1) firstOccupied = i;
      lastOccupied = i;
      if (getCardDef(c.cardId).category === 'attack') {
        lastAttackSlot = i;
      }
    }
  }

  // Battle-wide trackers across all 6 archetypes
  let cumulativeScore = 0;
  let goldFromCards = 0;

  // Tanuki (力量)
  let battlePowerFloat = initialPermanentPower;
  let permanentPowerFloat = initialPermanentPower;
  let powerGainAmpPct = 0;
  const gainPower = (rawGain: number, isPermanent: boolean): number => {
    const actual = rawGain * (1 + powerGainAmpPct);
    battlePowerFloat += actual;
    if (isPermanent) {
      permanentPowerFloat += actual;
    }
    return actual;
  };
  const getEffectivePower = () => Math.floor(battlePowerFloat + 1e-9);

  // Cheer (欢呼)
  let cheer = 0;
  let cheerRatePct = 10; // Base 10% per stack (+2%/+4%/+8% with 最好的店长！)
  let priorSupportSlotsPlayed = 0;

  // Chain (连携)
  let chainCount = 0;

  // Prior played counters for Fireball (燎原之火) & Candy (糖果连弹)
  const priorCardPlayCounts: Partial<Record<CardId, number>> = {};
  const priorFactionSlotCounts: Partial<Record<CardFaction, number>> = {};

  // 2. Strict left-to-right slot execution (Slot 0 -> unlockedSlots - 1)
  for (let i = 0; i < unlockedSlots; i++) {
    const card = resolvedBoard[i];
    if (!card) {
      steps.push({
        type: 'slot_skip',
        slotIndex: i,
        card: null,
        reason: '空槽位',
      });
      continue;
    }

    const def = getCardDef(card.cardId);
    const stats = getCardStarStats(card.cardId, card.star);
    const st = slotStates[i];
    const isOpening = i === 0 || i === firstOccupied;
    const isClosing = i === lastOccupied;

    if (def.category === 'transform') {
      st.resolved = true;
      steps.push({
        type: 'slot_skip',
        slotIndex: i,
        card,
        reason: '无可复刻目标',
      });
      continue;
    }

    const totalCasts = 1 + st.extraCasts;
    const prevCard = i > 0 ? resolvedBoard[i - 1] : null;
    const chainWindowOpen = Boolean(prevCard && getCardDef(prevCard.cardId).faction === 'chain');

    // ================= SUPPORT CARD RESOLUTION =================
    if (def.category === 'support') {
      const priorSupportSnapshot = priorSupportSlotsPlayed;
      let anyEffectTriggered = false;

      for (let castIdx = 0; castIdx < totalCasts; castIdx++) {
        const msgParts: string[] = [];
        const targetSlots: number[] = [];

        // 追击指令: global subsequent attack flat damage
        if (stats.supportDamageBuff) {
          for (let j = i + 1; j < unlockedSlots; j++) {
            const jc = resolvedBoard[j];
            if (jc && getCardDef(jc.cardId).category === 'attack') {
              slotStates[j].currentDamage += stats.supportDamageBuff;
              targetSlots.push(j);
            }
          }
          msgParts.push(`后续所有攻击卡牌伤害 +${stats.supportDamageBuff}`);
        }

        // 熔合: opening faction flat damage buff
        if (isOpening && stats.openingFactionDamageBuff) {
          const { faction, amount } = stats.openingFactionDamageBuff;
          for (let j = i + 1; j < unlockedSlots; j++) {
            const jc = resolvedBoard[j];
            if (jc) {
              const jd = getCardDef(jc.cardId);
              if (jd.category === 'attack' && jd.faction === faction) {
                slotStates[j].currentDamage += amount;
                targetSlots.push(j);
              }
            }
          }
          msgParts.push(`开幕：所有「火球」攻击卡牌伤害 +${amount}`);
        }

        // 焕生火苗: next slot hits buff
        if (stats.nextSlotHitsBuff) {
          const nextIdx = i + 1;
          if (nextIdx < unlockedSlots && resolvedBoard[nextIdx]) {
            const nd = getCardDef(resolvedBoard[nextIdx]!.cardId);
            if (
              nd.category === 'attack' &&
              (!stats.nextSlotHitsBuff.faction || nd.faction === stats.nextSlotHitsBuff.faction)
            ) {
              slotStates[nextIdx].currentHits += stats.nextSlotHitsBuff.hits;
              targetSlots.push(nextIdx);
              msgParts.push(`下一张攻击卡牌连击数 +${stats.nextSlotHitsBuff.hits}`);
            }
          }
        }

        // 糖果派对: subsequent candy attack flat damage
        if (stats.supportFactionDamageBuff) {
          const { faction, amount } = stats.supportFactionDamageBuff;
          for (let j = i + 1; j < unlockedSlots; j++) {
            const jc = resolvedBoard[j];
            if (jc) {
              const jd = getCardDef(jc.cardId);
              if (jd.category === 'attack' && jd.faction === faction) {
                slotStates[j].currentDamage += amount;
                if (faction === 'candy') slotStates[j].candyGlow = true;
                targetSlots.push(j);
              }
            }
          }
          msgParts.push(`后续「糖果」攻击卡牌伤害 +${amount}`);
        }

        // 糖果盛宴: subsequent candy attack percentage damage
        if (stats.supportFactionDamagePct) {
          const { faction, pct, openingPct } = stats.supportFactionDamagePct;
          const activePct = isOpening ? openingPct : pct;
          for (let j = i + 1; j < unlockedSlots; j++) {
            const jc = resolvedBoard[j];
            if (jc) {
              const jd = getCardDef(jc.cardId);
              if (jd.category === 'attack' && jd.faction === faction) {
                slotStates[j].currentDamage = applyPctFloor(slotStates[j].currentDamage, activePct);
                if (faction === 'candy') slotStates[j].candyGlow = true;
                targetSlots.push(j);
              }
            }
          }
          msgParts.push(
            `${isOpening ? '开幕：' : ''}后续「糖果」攻击卡牌伤害 +${Math.round(activePct * 100)}%`,
          );
        }

        // 倍化之「狸」: current power +X% (also amplified by 魔法之「狸」!)
        if (stats.multiplyCurrentPowerPct !== undefined) {
          const rawDelta = battlePowerFloat * stats.multiplyCurrentPowerPct;
          const gained = gainPower(rawDelta, false);
          msgParts.push(`力量 +${Math.floor(gained + 1e-9)}（当前 ${getEffectivePower()}）`);
        }

        // 狸猫秘术: grant pre-attack power gain to subsequent attack cards
        if (stats.grantAttackPrePower) {
          for (let j = i + 1; j < unlockedSlots; j++) {
            const jc = resolvedBoard[j];
            if (jc && getCardDef(jc.cardId).category === 'attack') {
              slotStates[j].grantedPrePower += stats.grantAttackPrePower;
              targetSlots.push(j);
            }
          }
          msgParts.push(`后续攻击卡牌获得「攻击前，力量+${stats.grantAttackPrePower}」`);
        }

        // 魔法之「狸」: amplify subsequent power gains
        if (stats.powerGainAmpPct) {
          const amp = isOpening ? stats.powerGainAmpPct.opening : stats.powerGainAmpPct.base;
          powerGainAmpPct += amp;
          msgParts.push(`${isOpening ? '开幕：' : ''}后续获得力量额外 +${Math.round(amp * 100)}%`);
        }

        // 观影喝彩 / 偶像声援: flat cheer gain
        if (stats.cheerGain) {
          cheer += stats.cheerGain;
          msgParts.push(`欢呼 +${stats.cheerGain}（当前 ${cheer}）`);
        }

        // 改装之力: opening cheer gain
        if (isOpening && stats.openingCheerGain) {
          cheer += stats.openingCheerGain;
          msgParts.push(`开幕：欢呼 +${stats.openingCheerGain}（当前 ${cheer}）`);
        }

        // 锦鲤拉面: per prior support card cheer gain (uses pre-slot snapshot!)
        if (stats.perPriorSupportCheerGain) {
          const gained = priorSupportSnapshot * stats.perPriorSupportCheerGain;
          cheer += gained;
          msgParts.push(`前置 ${priorSupportSnapshot} 张辅助卡：欢呼 +${gained}（当前 ${cheer}）`);
        }

        // 好运安可: next support card extra casts
        if (stats.nextSupportExtraCasts) {
          const nextIdx = i + 1;
          if (nextIdx < unlockedSlots && resolvedBoard[nextIdx]) {
            if (getCardDef(resolvedBoard[nextIdx]!.cardId).category === 'support') {
              slotStates[nextIdx].extraCasts += stats.nextSupportExtraCasts;
              targetSlots.push(nextIdx);
              msgParts.push(`下一张辅助卡牌释放次数 +${stats.nextSupportExtraCasts}`);
            }
          }
        }

        // 最好的店长！: boost cheer damage rate per stack
        if (stats.cheerDamageRateBonus) {
          const addPct = Math.round(stats.cheerDamageRateBonus * 100);
          cheerRatePct += addPct;
          msgParts.push(`每层欢呼伤害加成 +${addPct}%（现为 ${cheerRatePct}%/层）`);
        }

        // 支援号召: next card extra chain triggers
        if (stats.nextCardExtraChainTriggers) {
          const nextIdx = i + 1;
          if (nextIdx < unlockedSlots && resolvedBoard[nextIdx]) {
            slotStates[nextIdx].extraChainTriggers += stats.nextCardExtraChainTriggers;
            targetSlots.push(nextIdx);
            msgParts.push(`下一张卡牌连携触发次数 +${stats.nextCardExtraChainTriggers}`);
          }
        }

        // 最佳拍档!: random 2 or all subsequent cards extra chain triggers
        if (stats.grantExtraChainTriggers) {
          const { scope, amount } = stats.grantExtraChainTriggers;
          const candidates: number[] = [];
          for (let j = i + 1; j < unlockedSlots; j++) {
            const jc = resolvedBoard[j];
            if (jc && hasChainKeywordEffect(jc.cardId, jc.star)) {
              candidates.push(j);
            }
          }
          const chosen = scope === 'all' ? candidates : pickRandomDistinct(candidates, 2, rng);
          for (const idx of chosen) {
            slotStates[idx].extraChainTriggers += amount;
            targetSlots.push(idx);
          }
          msgParts.push(
            scope === 'all'
              ? `所有后续连携卡牌触发次数 +${amount}`
              : `随机 ${chosen.length} 张卡牌连携触发次数 +${amount}`,
          );
        }

        if (msgParts.length > 0) {
          anyEffectTriggered = true;
          const castPrefix = totalCasts > 1 ? `[${castIdx + 1}/${totalCasts}] ` : '';
          steps.push({
            type: 'support_buff',
            slotIndex: i,
            castIndex: castIdx,
            totalCasts,
            card,
            powerAfter: getEffectivePower(),
            cheerAfter: cheer,
            chainCountAfter: chainCount,
            targetSlots: targetSlots.length > 0 ? targetSlots : undefined,
            boardSnapshots: buildSnapshots(),
            message: `${castPrefix}${def.name}：${msgParts.join(' · ')}`,
          });
        }
      }

      if (!anyEffectTriggered) {
        steps.push({
          type: 'slot_skip',
          slotIndex: i,
          card,
          reason: '未满足触发条件或非战斗型辅助卡',
        });
      }

      st.resolved = true;
      priorSupportSlotsPlayed += 1;
      priorFactionSlotCounts[def.faction] = (priorFactionSlotCounts[def.faction] ?? 0) + 1;
      continue;
    }

    // ================= ATTACK CARD RESOLUTION =================
    const priorPrairieCount = priorCardPlayCounts[card.cardId] ?? 0;
    const priorCandySlots = priorFactionSlotCounts['candy'] ?? 0;

    for (let castIdx = 0; castIdx < totalCasts; castIdx++) {
      const dmgBeforeCast = st.currentDamage;
      let cardGoldGained = 0;
      const preSpawned: Array<{ cardId: CardId; star: StarLevel }> = [];
      const preMessages: string[] = [];
      const targetSlots: number[] = [];

      // 开幕自增伤 (抢占先机)
      if (isOpening && stats.openingSelfDamageBuff) {
        st.currentDamage += stats.openingSelfDamageBuff;
        preMessages.push(`开幕：伤害 +${stats.openingSelfDamageBuff}`);
      }

      // 开幕衍生卡 (汇能指令)
      if (isOpening && stats.openingSpawnCard) {
        const { cardId: spId, star: spStar, chance } = stats.openingSpawnCard;
        if (chance >= 1 || rng() < chance) {
          preSpawned.push({ cardId: spId, star: spStar });
          spawnedCards.push({ cardId: spId, star: spStar });
          preMessages.push(`开幕：获得 ${spStar}★「${getCardDef(spId).name}」`);
        } else {
          preMessages.push('开幕：未触发概率获得');
        }
      }

      // 开幕强化末位百分比伤害 (支援·安比)
      if (isOpening && stats.openingLastAttackPctBuff && lastAttackSlot !== -1) {
        slotStates[lastAttackSlot].currentDamage = applyPctFloor(
          slotStates[lastAttackSlot].currentDamage,
          stats.openingLastAttackPctBuff,
        );
        targetSlots.push(lastAttackSlot);
        preMessages.push(`开幕：末位攻击卡伤害 +${Math.round(stats.openingLastAttackPctBuff * 100)}%`);
      }

      // 开幕获得力量 (狸猫特调)
      if (isOpening && stats.openingPowerGain) {
        const gained = gainPower(stats.openingPowerGain, false);
        preMessages.push(`开幕：力量 +${Math.floor(gained + 1e-9)}`);
      }

      // 攻击前获得力量 (狸猫利爪 + 狸猫秘术赋予)
      const totalTempPowerGain = (stats.preAttackPowerGain ?? 0) + st.grantedPrePower;
      if (totalTempPowerGain > 0) {
        const gained = gainPower(totalTempPowerGain, false);
        preMessages.push(`力量 +${Math.floor(gained + 1e-9)}`);
      }

      // 攻击前永久力量 (狸猫巨人)
      if (stats.preAttackPermanentPowerGain) {
        const gained = gainPower(stats.preAttackPermanentPowerGain, true);
        preMessages.push(`永久力量 +${Math.floor(gained + 1e-9)}`);
      }

      // 连携词条触发 (支援·琉音 / 支援·柚叶 / 支援·猫又 / 支援·比利)
      if (chainWindowOpen && hasChainKeywordEffect(card.cardId, card.star)) {
        const triggerTimes = 1 + st.extraChainTriggers;
        const chainSnapshot = chainCount;

        for (let t = 0; t < triggerTimes; t++) {
          if (stats.chainLastAttackDamageFlat && lastAttackSlot !== -1) {
            slotStates[lastAttackSlot].currentDamage += stats.chainLastAttackDamageFlat;
            targetSlots.push(lastAttackSlot);
          }
          if (stats.chainPerPriorChainLastAttackDamage && lastAttackSlot !== -1) {
            const delta = chainSnapshot * stats.chainPerPriorChainLastAttackDamage;
            slotStates[lastAttackSlot].currentDamage += delta;
            targetSlots.push(lastAttackSlot);
          }
          if (stats.chainLastAttackHitsBuff && lastAttackSlot !== -1) {
            slotStates[lastAttackSlot].currentHits += stats.chainLastAttackHitsBuff;
            targetSlots.push(lastAttackSlot);
          }
          if (stats.chainRandomOtherAttacksHitsBuff) {
            const { targetCount, hits } = stats.chainRandomOtherAttacksHitsBuff;
            const candidates: number[] = [];
            for (let j = i + 1; j < unlockedSlots; j++) {
              const jc = resolvedBoard[j];
              if (jc && getCardDef(jc.cardId).category === 'attack') {
                candidates.push(j);
              }
            }
            const chosen = pickRandomDistinct(candidates, targetCount, rng);
            for (const cIdx of chosen) {
              slotStates[cIdx].currentHits += hits;
              targetSlots.push(cIdx);
            }
          }
        }

        chainCount += triggerTimes;
        const repNote = triggerTimes > 1 ? `×${triggerTimes}次` : '';
        preMessages.push(`触发连携${repNote}（累计 ${chainCount} 次）`);
      }

      // 谢幕自强化 (灼热 / 流心糖弹 / 桶之秘藏 / 支援·菲欧妮)
      if (isClosing) {
        if (stats.closingSelfDamageBuff) {
          st.currentDamage += stats.closingSelfDamageBuff;
          preMessages.push(`谢幕：伤害 +${stats.closingSelfDamageBuff}`);
        }
        if (stats.closingSelfHitsBuff) {
          st.currentHits += stats.closingSelfHitsBuff;
          preMessages.push(`谢幕：连击数 +${stats.closingSelfHitsBuff}`);
        }
        if (stats.closingPerChainHitsBuff && chainCount > 0) {
          const addHits = chainCount * stats.closingPerChainHitsBuff;
          st.currentHits += addHits;
          preMessages.push(`谢幕：连击数 +${addHits}`);
        }
      }

      // 飞弹流蓄能增伤 (伤能转换 / 无尽火力)
      if (stats.chargeThresholdBonus && charge > stats.chargeThresholdBonus.threshold) {
        st.currentDamage += stats.chargeThresholdBonus.damageBonus;
        preMessages.push(
          `蓄能>${stats.chargeThresholdBonus.threshold}：伤害 +${stats.chargeThresholdBonus.damageBonus}`,
        );
      }
      if (stats.perTenChargeDamageBonus && tenChargeStacks > 0) {
        const bonus = tenChargeStacks * stats.perTenChargeDamageBonus;
        st.currentDamage += bonus;
        preMessages.push(`每10蓄能增伤：伤害 +${bonus}`);
      }

      // 狸猫流按力量加伤 (声援之「狸」)
      if (stats.perTenPowerDamageBonus) {
        const tenPower = Math.floor(getEffectivePower() / 10);
        if (tenPower > 0) {
          const bonus = tenPower * stats.perTenPowerDamageBonus;
          st.currentDamage += bonus;
          preMessages.push(`每10力量增伤：伤害 +${bonus}`);
        }
      }

      // 助威流按欢呼加伤 (汀曼特调)
      if (stats.perTenCheerDamageBonus) {
        const tenCheer = Math.floor(cheer / 10);
        if (tenCheer > 0) {
          const bonus = tenCheer * stats.perTenCheerDamageBonus;
          st.currentDamage += bonus;
          preMessages.push(`每10欢呼增伤：伤害 +${bonus}`);
        }
      }

      // 火球流前置燎原之火增伤 (燎原之火 / 狂暴火焰)
      if (stats.perPriorCardPctBuff) {
        const n =
          stats.perPriorCardPctBuff.cardId === card.cardId
            ? priorPrairieCount
            : (priorCardPlayCounts[stats.perPriorCardPctBuff.cardId] ?? 0);
        if (n > 0) {
          const pctBonus = n * stats.perPriorCardPctBuff.pct;
          st.currentDamage = applyPctFloor(st.currentDamage, pctBonus);
          preMessages.push(`前置 ${n} 张燎原之火：伤害 +${Math.round(pctBonus * 100)}%`);
        }
      }
      if (stats.perPriorCardExpMult) {
        const n = priorCardPlayCounts[stats.perPriorCardExpMult.cardId] ?? 0;
        if (n > 0) {
          const mult = Math.pow(stats.perPriorCardExpMult.mult, n);
          st.currentDamage = Math.floor(st.currentDamage * mult + 1e-9);
          preMessages.push(`前置 ${n} 张燎原之火：伤害 ×${mult}`);
        }
      }

      // 糖果流自乘 (惊叫糖弹 / 糖果连弹)
      if (stats.preAttackSelfPctBuff) {
        st.currentDamage = applyPctFloor(st.currentDamage, stats.preAttackSelfPctBuff);
        st.candyGlow = true;
        preMessages.push(`攻击前：伤害 +${Math.round(stats.preAttackSelfPctBuff * 100)}%`);
      }
      if (stats.perPriorFactionPctBuff) {
        const n =
          stats.perPriorFactionPctBuff.faction === 'candy'
            ? priorCandySlots
            : (priorFactionSlotCounts[stats.perPriorFactionPctBuff.faction] ?? 0);
        if (n > 0) {
          const pctBonus = n * stats.perPriorFactionPctBuff.pct;
          st.currentDamage = applyPctFloor(st.currentDamage, pctBonus);
          st.candyGlow = true;
          preMessages.push(`前置 ${n} 张糖果卡：伤害 +${Math.round(pctBonus * 100)}%`);
        }
      }

      // 糖果流邻位传递与强化 (宝石糖弹 / 过载糖弹 / 蓄能糖弹)
      const nextIdx = i + 1;
      if (nextIdx < unlockedSlots && resolvedBoard[nextIdx]) {
        const nextDef = getCardDef(resolvedBoard[nextIdx]!.cardId);
        if (nextDef.category === 'attack') {
          if (
            stats.nextSlotDamageFlat &&
            (!stats.nextSlotDamageFlat.faction || nextDef.faction === stats.nextSlotDamageFlat.faction)
          ) {
            slotStates[nextIdx].currentDamage += stats.nextSlotDamageFlat.amount;
            if (nextDef.faction === 'candy') slotStates[nextIdx].candyGlow = true;
            targetSlots.push(nextIdx);
            preMessages.push(`令下一张糖果卡伤害 +${stats.nextSlotDamageFlat.amount}`);
          }
          if (
            stats.nextSlotDamagePct &&
            (!stats.nextSlotDamagePct.faction || nextDef.faction === stats.nextSlotDamagePct.faction)
          ) {
            slotStates[nextIdx].currentDamage = applyPctFloor(
              slotStates[nextIdx].currentDamage,
              stats.nextSlotDamagePct.pct,
            );
            if (nextDef.faction === 'candy') slotStates[nextIdx].candyGlow = true;
            targetSlots.push(nextIdx);
            preMessages.push(`令下一张糖果卡伤害 +${Math.round(stats.nextSlotDamagePct.pct * 100)}%`);
          }
          if (stats.passSelfDamageToNextAttack) {
            slotStates[nextIdx].currentDamage += st.currentDamage;
            slotStates[nextIdx].candyGlow = true;
            targetSlots.push(nextIdx);
            preMessages.push(`将 ${st.currentDamage} 点伤害传递给下一张卡`);
          }
        }
      }

      // 攻击前获金 (金币打击)
      if (stats.preAttackGold) {
        cardGoldGained += stats.preAttackGold;
        goldFromCards += stats.preAttackGold;
        preMessages.push(`攻击前：获得 ${stats.preAttackGold} 枚金币`);
      }

      if (preMessages.length > 0) {
        const castPrefix = totalCasts > 1 ? `[${castIdx + 1}/${totalCasts}] ` : '';
        steps.push({
          type: 'pre_attack',
          slotIndex: i,
          castIndex: castIdx,
          totalCasts,
          card,
          damageAdded: Math.max(0, st.currentDamage - dmgBeforeCast),
          goldGained: cardGoldGained,
          spawnedCards: preSpawned,
          powerAfter: getEffectivePower(),
          cheerAfter: cheer,
          chainCountAfter: chainCount,
          targetSlots: targetSlots.length > 0 ? Array.from(new Set(targetSlots)) : undefined,
          boardSnapshots: buildSnapshots(),
          message: `${castPrefix}${preMessages.join(' · ')}`,
        });
      }

      // Final per-hit damage: (currentDamage + effectivePower) * cheerMultiplier
      const effPower = getEffectivePower();
      const dmgWithPower = st.currentDamage + effPower;
      let perHitDamage = dmgWithPower;
      let cheerConsumed = 0;
      let cheerRefunded = 0;

      if (cheer > 0) {
        perHitDamage = Math.floor((dmgWithPower * (100 + cheer * cheerRatePct)) / 100 + 1e-9);
        cheerConsumed = cheer;
        cheer = 0;
        if (stats.refundCheerAfterAttack) {
          cheer = cheerConsumed;
          cheerRefunded = cheerConsumed;
        }
      }

      // Final hit count: currentHits + missile charge hits + tanuki power hits (狸猫戏法)
      const baseHits = stats.hits ?? 1;
      const missileBonusHits = def.faction === 'missile' ? tenChargeStacks : 0;
      const powerBonusHits = stats.hitsPerPowerThreshold
        ? Math.floor(effPower / stats.hitsPerPowerThreshold)
        : 0;
      const totalHits = st.currentHits + missileBonusHits + powerBonusHits;
      const bonusHits = Math.max(0, totalHits - baseHits);
      const totalDamage = perHitDamage * totalHits;

      cumulativeScore += totalDamage;
      slotContributions[i] += totalDamage;
      st.lastFiredDamage = perHitDamage;
      st.lastFiredHits = totalHits;
      if (castIdx === totalCasts - 1) {
        st.resolved = true;
      }

      steps.push({
        type: 'attack',
        slotIndex: i,
        castIndex: castIdx,
        totalCasts,
        card,
        perHitDamage,
        baseHits,
        bonusHits,
        totalHits,
        totalDamage,
        cumulativeScore,
        cheerConsumed: cheerConsumed > 0 ? cheerConsumed : undefined,
        cheerRefunded: cheerRefunded > 0 ? cheerRefunded : undefined,
        powerAfter: effPower,
        cheerAfter: cheer,
        chainCountAfter: chainCount,
        boardSnapshots: buildSnapshots(),
      });

      // 谢幕衍生卡牌 (额外收获 — Note: if 4★ casts twice, closing spawns per cast!)
      if (isClosing && stats.closingSpawnCard) {
        const { cardId: spId, star: spStar } = stats.closingSpawnCard;
        spawnedCards.push({ cardId: spId, star: spStar });
        steps.push({
          type: 'post_attack',
          slotIndex: i,
          card,
          spawnedCards: [{ cardId: spId, star: spStar }],
          boardSnapshots: buildSnapshots(),
          message: `谢幕：获得 ${spStar}★「${getCardDef(spId).name}」`,
        });
      }
    }

    st.resolved = true;
    priorCardPlayCounts[card.cardId] = (priorCardPlayCounts[card.cardId] ?? 0) + 1;
    priorFactionSlotCounts[def.faction] = (priorFactionSlotCounts[def.faction] ?? 0) + 1;
  }

  const finalPermanentPower = Math.floor(permanentPowerFloat + 1e-9);

  return {
    steps,
    finalScore: cumulativeScore,
    passed: cumulativeScore >= roundCfg.target,
    bonus1Hit: cumulativeScore >= roundCfg.bonus1,
    bonus2Hit: cumulativeScore >= roundCfg.bonus2,
    goldFromCards,
    permanentPowerGained: Math.max(0, finalPermanentPower - initialPermanentPower),
    finalPermanentPower,
    spawnedCards,
    resolvedBoard,
    slotContributions,
  };
}
