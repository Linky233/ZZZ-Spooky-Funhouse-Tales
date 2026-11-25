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
 * Exact sell price formula matching all verified screenshots:
 *   1★ = basePrice (white 2, blue 3, purple 4, gold 5)
 *   2★ = 2 * basePrice - 1 (white 3, blue 5, purple 7, gold 9)
 *   3★ = 4 * basePrice - 3 (white 5, blue 9, purple 13, gold 17)
 * Returns 0 for special sell-effect cards (动能积蓄 / 精准积蓄 / 蓄势技巧).
 */
export function getSellCoinPrice(cardId: CardId, star: StarLevel): number {
  const def = getCardDef(cardId);
  const stats = getCardStarStats(cardId, star);
  if (stats.sellChargeFlat || stats.sellChargePercent || stats.sellSpawnChargeCards) {
    return 0;
  }
  const mult = Math.pow(2, star - 1);
  return def.buyPrice * mult - (mult - 1);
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
    // Per user confirmation: ceil rounding (进一取整)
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
    // User confirmed 70% 动能积蓄 / 30% 精准积蓄
    const cardId: CardId = rng() < 0.7 ? 'kinetic_charge' : 'precision_charge';
    out.push(createCardInstance(cardId, star));
  }
  return out;
}

export type MergeKind = 'same_card' | 'consumable_upgrade' | null;

/**
 * Checks whether dragging `source` onto `target` can trigger a star-up merge.
 */
export function canMergeCards(source: CardInstance, target: CardInstance): MergeKind {
  if (source.uid === target.uid) return null;

  const sourceDef = getCardDef(source.cardId);
  const targetDef = getCardDef(target.cardId);
  const sourceStats = getCardStarStats(source.cardId, source.star);
  const targetStats = getCardStarStats(target.cardId, target.star);

  // Case 1: Identical card & identical star, below maxStar
  if (
    source.cardId === target.cardId &&
    source.star === target.star &&
    source.star < sourceDef.maxStar
  ) {
    return 'same_card';
  }

  // Case 2: Source is an upgrade consumable (升级补丁 / 晋升激励) dropped onto an upgradable target
  if (
    sourceStats.upgradeConsumableMaxTargetStar !== undefined &&
    target.star <= sourceStats.upgradeConsumableMaxTargetStar &&
    target.star < targetDef.maxStar
  ) {
    return 'consumable_upgrade';
  }

  // Case 3: Allow symmetric drag (dragging target card onto upgrade consumable too!)
  if (
    targetStats.upgradeConsumableMaxTargetStar !== undefined &&
    source.star <= targetStats.upgradeConsumableMaxTargetStar &&
    source.star < sourceDef.maxStar
  ) {
    return 'consumable_upgrade';
  }

  return null;
}

export interface MergeOutcome {
  upgradedCard: CardInstance;
  bonusGold: number;
  message: string;
}

/**
 * Executes a valid merge between source and target.
 * Handles 升值打击's on-upgrade gold reward using resulting star's text (+2 for 2★, +4 for 3★).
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

  const nextStar = (baseCard.star + 1) as StarLevel;
  const upgradedCard: CardInstance = {
    uid: baseCard.uid,
    cardId: baseCard.cardId,
    star: nextStar,
  };

  const def = getCardDef(baseCard.cardId);
  const nextStats = getCardStarStats(baseCard.cardId, nextStar);
  const bonusGold = nextStats.onUpgradeGold ?? 0;

  const goldNote = bonusGold > 0 ? `，额外获得 ${bonusGold} 枚金币！` : '';
  return {
    upgradedCard,
    bonusGold,
    message: `「${def.name}」升至 ${nextStar}★${goldNote}`,
  };
}
