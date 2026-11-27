import { getCardDef, getCardStarStats } from '../data/cards';
import type { CardId, CardInstance, StarLevel } from '../types/game';

let uidSeq = 1;

export function createCardInstance(cardId: CardId, star: StarLevel = 1): CardInstance {
  const def = getCardDef(cardId);
  const clamped = Math.min(star, def.maxStar) as StarLevel;
  return {
    uid: `c_${Date.now().toString(36)}_${uidSeq++}`,
    cardId,
    star: clamped,
  };
}

/**
 * Exact ZZZ sell coin price formula verified across live gameplay videos & screenshots:
 *   1★ = 100% of buyPrice (common 2, rare 3, epic 4, legendary 5)
 *   2★+ = round(buyPrice * 2^(star - 1) * 0.75) (75% of total gold invested:
 *         2★ common=3, 3★ common=6, 2★ rare=5, 2★ epic=6, etc.)
 * Returns 0 for special sell-effect cards (动能积蓄 / 精准积蓄 / 蓄势技巧).
 */
export function getSellCoinPrice(cardId: CardId, star: StarLevel): number {
  const def = getCardDef(cardId);
  const stats = getCardStarStats(cardId, star);
  if (stats.sellChargeFlat || stats.sellChargePercent || stats.sellSpawnChargeCards) {
    return 0;
  }
  if (star <= 1) {
    return def.buyPrice;
  }
  const totalInvested = def.buyPrice * Math.pow(2, star - 1);
  return Math.round(totalInvested * 0.75);
}

export interface SellPreview {
  coins: number;
  chargeGain: number;
  spawnChargeCards?: { count: number; star: StarLevel };
  label: string;
}

export function previewSellCard(card: CardInstance, currentCharge: number): SellPreview {
  const stats = getCardStarStats(card.cardId, card.star);

  if (stats.sellChargeFlat) {
    return {
      coins: 0,
      chargeGain: stats.sellChargeFlat,
      label: `蓄能 +${stats.sellChargeFlat}`,
    };
  }

  if (stats.sellChargePercent) {
    // Ceil rounding (进一取整)
    const gain = Math.ceil(currentCharge * stats.sellChargePercent);
    const pct = Math.round(stats.sellChargePercent * 100);
    return {
      coins: 0,
      chargeGain: gain,
      label: `蓄能 +${gain} (+${pct}%)`,
    };
  }

  if (stats.sellSpawnChargeCards) {
    const { count, star } = stats.sellSpawnChargeCards;
    return {
      coins: 0,
      chargeGain: 0,
      spawnChargeCards: { count, star },
      label: `得 ${count} 张 ${star}★ 积蓄卡`,
    };
  }

  const coins = getSellCoinPrice(card.cardId, card.star);
  return {
    coins,
    chargeGain: 0,
    label: `金币 ×${coins}`,
  };
}

export function rollMomentumChargeCards(
  count: number,
  star: StarLevel,
  rng: () => number = Math.random,
): CardInstance[] {
  const out: CardInstance[] = [];
  for (let i = 0; i < count; i++) {
    const cardId: CardId = rng() < 0.7 ? 'kinetic_charge' : 'precision_charge';
    out.push(createCardInstance(cardId, star));
  }
  return out;
}

export type MergeKind = 'same_card' | 'evolve_card' | 'consumable_upgrade' | null;

function isCardUpgradable(card: CardInstance): boolean {
  const def = getCardDef(card.cardId);
  if (def.evolveTo && card.star === 1) return true;
  return card.star < def.maxStar;
}

/**
 * Checks whether dragging `source` onto `target` can trigger a star-up merge or evolution.
 * Note: In「惊吓狂欢」, standard cards have `maxStar = 4` (two 3★ copies merge to 4★),
 * while `晋升激励` still caps at `target.star <= 2`.
 */
export function canMergeCards(source: CardInstance, target: CardInstance): MergeKind {
  if (source.uid === target.uid) return null;

  const sourceDef = getCardDef(source.cardId);
  const sourceStats = getCardStarStats(source.cardId, source.star);
  const targetStats = getCardStarStats(target.cardId, target.star);

  // Case 1: Identical card & identical star
  if (source.cardId === target.cardId && source.star === target.star) {
    if (sourceDef.evolveTo && source.star === 1) {
      return 'evolve_card';
    }
    if (source.star < sourceDef.maxStar) {
      return 'same_card';
    }
  }

  // Case 2: Source is an upgrade consumable (升级补丁 / 晋升激励) dropped onto an upgradable non-consumable
  if (
    sourceStats.upgradeConsumableMaxTargetStar !== undefined &&
    targetStats.upgradeConsumableMaxTargetStar === undefined &&
    target.star <= sourceStats.upgradeConsumableMaxTargetStar &&
    isCardUpgradable(target)
  ) {
    return 'consumable_upgrade';
  }

  // Case 3: Symmetric drag (target is upgrade consumable, source is upgradable non-consumable)
  if (
    targetStats.upgradeConsumableMaxTargetStar !== undefined &&
    sourceStats.upgradeConsumableMaxTargetStar === undefined &&
    source.star <= targetStats.upgradeConsumableMaxTargetStar &&
    isCardUpgradable(source)
  ) {
    return 'consumable_upgrade';
  }

  return null;
}

export interface MergeOutcome {
  upgradedCard: CardInstance;
  bonusGold: number;
  spawnedCards: Array<{ cardId: CardId; star: StarLevel }>;
  message: string;
}

/**
 * Executes a valid merge or evolution between `source` and `target`.
 * `升星后` rewards (`火焰瓶` spawning 小火苗 / `升值打击` granting gold) are read from
 * the card's PRE-upgrade star (`baseCard.star`), matching recorded 1★->2★, 2★->3★, and 3★->4★ gameplay.
 */
export function executeMergeCards(source: CardInstance, target: CardInstance): MergeOutcome | null {
  const kind = canMergeCards(source, target);
  if (!kind) return null;

  let baseCard = target;
  if (kind === 'consumable_upgrade') {
    const targetStats = getCardStarStats(target.cardId, target.star);
    if (targetStats.upgradeConsumableMaxTargetStar !== undefined) {
      baseCard = source;
    }
  }

  const baseDef = getCardDef(baseCard.cardId);
  const preUpgradeStats = getCardStarStats(baseCard.cardId, baseCard.star);
  const bonusGold = preUpgradeStats.onUpgradeGold ?? 0;
  const spawnedCards: Array<{ cardId: CardId; star: StarLevel }> = [];

  if (preUpgradeStats.onUpgradeSpawnCards) {
    const { cardId, star, count } = preUpgradeStats.onUpgradeSpawnCards;
    for (let i = 0; i < count; i++) {
      spawnedCards.push({ cardId, star });
    }
  }

  if (baseDef.evolveTo) {
    const evolvedDef = getCardDef(baseDef.evolveTo.cardId);
    const upgradedCard: CardInstance = {
      uid: baseCard.uid,
      cardId: baseDef.evolveTo.cardId,
      star: baseDef.evolveTo.star,
    };
    return {
      upgradedCard,
      bonusGold,
      spawnedCards,
      message: `「${baseDef.name}」进化为 ${upgradedCard.star}★「${evolvedDef.name}」！`,
    };
  }

  const nextStar = (baseCard.star + 1) as StarLevel;
  const upgradedCard: CardInstance = {
    uid: baseCard.uid,
    cardId: baseCard.cardId,
    star: nextStar,
  };

  const extraNotes: string[] = [];
  if (bonusGold > 0) {
    extraNotes.push(`获得 ${bonusGold} 枚金币`);
  }
  if (spawnedCards.length > 0) {
    const spDef = getCardDef(spawnedCards[0].cardId);
    extraNotes.push(`获得 ${spawnedCards.length} 张 ${spawnedCards[0].star}★「${spDef.name}」`);
  }
  const suffix = extraNotes.length > 0 ? `，${extraNotes.join('，')}！` : '';

  return {
    upgradedCard,
    bonusGold,
    spawnedCards,
    message: `「${baseDef.name}」升至 ${nextStar}★${suffix}`,
  };
}
