import { ALL_CARD_IDS, CARDS, MISSILE_CARD_IDS, UNIVERSAL_CARD_IDS } from '../data/cards';
import type { CardId, CardInstance, Rarity, ShopSlot } from '../types/game';
import { createCardInstance } from './merge';

export interface ShopRollOptions {
  round: number;
  missileBoostActive: boolean;
  minRarityPerRefresh?: 'epic' | 'legendary';
  rng?: () => number;
}

const RARITY_WEIGHTS_BY_ROUND: Record<number, Record<Rarity, number>> = {
  1: { common: 85, rare: 15, epic: 0, legendary: 0 },
  2: { common: 70, rare: 28, epic: 2, legendary: 0 },
  3: { common: 52, rare: 38, epic: 10, legendary: 0 },
  4: { common: 42, rare: 40, epic: 16, legendary: 2 },
  5: { common: 34, rare: 38, epic: 22, legendary: 6 },
  6: { common: 26, rare: 36, epic: 28, legendary: 10 },
  7: { common: 22, rare: 32, epic: 31, legendary: 15 },
  8: { common: 18, rare: 28, epic: 34, legendary: 20 },
  9: { common: 14, rare: 24, epic: 34, legendary: 28 },
};

const RARITY_ORDER: Record<Rarity, number> = {
  common: 0,
  rare: 1,
  epic: 2,
  legendary: 3,
};

function pickWeightedRarity(round: number, minRarity: Rarity | undefined, rng: () => number): Rarity {
  const clampedRound = Math.max(1, Math.min(9, round));
  const base = RARITY_WEIGHTS_BY_ROUND[clampedRound];
  const entries = (Object.entries(base) as Array<[Rarity, number]>).filter(([r]) => {
    if (!minRarity) return true;
    return RARITY_ORDER[r] >= RARITY_ORDER[minRarity];
  });

  // Fallback if minRarity has 0 total weight in early round
  let total = entries.reduce((sum, [, w]) => sum + w, 0);
  if (total <= 0) {
    return minRarity ?? 'common';
  }

  let roll = rng() * total;
  for (const [rarity, weight] of entries) {
    roll -= weight;
    if (roll <= 0) return rarity;
  }
  return entries[entries.length - 1][0];
}

function pickCardOfRarity(
  rarity: Rarity,
  missileBoostActive: boolean,
  rng: () => number,
): CardId {
  const missileCandidates = MISSILE_CARD_IDS.filter((id) => CARDS[id].rarity === rarity);
  const universalCandidates = UNIVERSAL_CARD_IDS.filter((id) => CARDS[id].rarity === rarity);

  // With 飞弹礼盒 active, ~78% weight goes to 飞弹 faction when available
  if (missileCandidates.length > 0 && universalCandidates.length > 0) {
    const missileChance = missileBoostActive ? 0.78 : 0.55;
    const pool = rng() < missileChance ? missileCandidates : universalCandidates;
    return pool[Math.floor(rng() * pool.length)];
  }

  const combined = [...missileCandidates, ...universalCandidates];
  if (combined.length > 0) {
    return combined[Math.floor(rng() * combined.length)];
  }

  return ALL_CARD_IDS[Math.floor(rng() * ALL_CARD_IDS.length)];
}

export function rollShopSlots(options: ShopRollOptions): ShopSlot[] {
  const { round, missileBoostActive, minRarityPerRefresh } = options;
  const rng = options.rng ?? Math.random;

  const guaranteedIndex = minRarityPerRefresh ? Math.floor(rng() * 3) : -1;

  return [0, 1, 2].map((slotIndex) => {
    const minRarity = slotIndex === guaranteedIndex ? minRarityPerRefresh : undefined;
    const rarity = pickWeightedRarity(round, minRarity, rng);
    const cardId = pickCardOfRarity(rarity, missileBoostActive, rng);
    return {
      slotIndex,
      cardId,
      price: CARDS[cardId].buyPrice,
      sold: false,
    };
  });
}

/**
 * Grants the starter 飞弹礼盒 cards (Round 1):
 * "随机获得1张卡牌和2张「飞弹」卡牌"
 * Always guarantees at least 1 attack card so Round 1 (target 17) is never unwinnable.
 */
export function rollStarterBoxCards(rng: () => number = Math.random): CardInstance[] {
  const commonMissile: CardId[] = ['missile_salvo', 'kinetic_charge', 'energy_directive'];
  const commonUniversal: CardId[] = ['power_strike', 'first_strike'];

  // Pick 2 distinct common missile cards, guaranteeing at least 1 missile attacker
  const m1 = commonMissile[Math.floor(rng() * commonMissile.length)];
  const remainingMissile = commonMissile.filter((id) => id !== m1);
  let m2 = remainingMissile[Math.floor(rng() * remainingMissile.length)];

  // Ensure we don't roll two non-attackers (impossible since only kinetic_charge is support,
  // and m1 != m2 guarantees at least 1 attacker!)
  const randomPool: CardId[] = [...commonUniversal, ...commonMissile];
  let r3 = randomPool[Math.floor(rng() * randomPool.length)];
  if (r3 === m1 && r3 === 'kinetic_charge') {
    r3 = commonUniversal[Math.floor(rng() * commonUniversal.length)];
  }

  // Prefer classic starter feel: put kinetic_charge first if present
  const picked: CardId[] = [m1, m2, r3];
  return picked.map((id) => createCardInstance(id, 1));
}
