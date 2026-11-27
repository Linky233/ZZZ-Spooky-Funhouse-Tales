import { ALL_CARD_IDS, CARDS, getCardsByCharacter, getCardsByFaction, UNIVERSAL_CARD_IDS } from '../data/cards';
import { CHARACTERS } from '../data/characters';
import type { ArchetypeFaction, CardId, CardInstance, CharacterId, Rarity, ShopSlot } from '../types/game';
import { createCardInstance } from './merge';

export interface ShopRollOptions {
  round: number;
  characterId?: CharacterId;
  boostedFaction?: ArchetypeFaction | null;
  missileBoostActive?: boolean; // Backward-compat alias for missile boost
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

  const total = entries.reduce((sum, [, w]) => sum + w, 0);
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
  characterId: CharacterId,
  boostedFaction: ArchetypeFaction | null,
  rng: () => number,
): CardId {
  const universalPool = UNIVERSAL_CARD_IDS.filter(
    (id) => CARDS[id].rarity === rarity && !CARDS[id].shopPoolExclude,
  );

  // Once an archetype starter box is selected in Round 1, the shop pool is strictly
  // restricted to that archetype's cards + universal cards (matching live gameplay:
  // cards from the character's other archetype never appear in the shop).
  if (boostedFaction) {
    const primaryPool = getCardsByFaction(boostedFaction).filter(
      (id) => CARDS[id].rarity === rarity && !CARDS[id].shopPoolExclude,
    );

    const buckets: Array<{ items: CardId[]; weight: number }> = [];
    if (primaryPool.length > 0) buckets.push({ items: primaryPool, weight: 72 });
    if (universalPool.length > 0) buckets.push({ items: universalPool, weight: 28 });

    const totalW = buckets.reduce((acc, b) => acc + b.weight, 0);
    if (totalW > 0) {
      let r = rng() * totalW;
      for (const b of buckets) {
        r -= b.weight;
        if (r <= 0) {
          return b.items[Math.floor(rng() * b.items.length)];
        }
      }
      const last = buckets[buckets.length - 1];
      return last.items[Math.floor(rng() * last.items.length)];
    }

    const factionFallback = [...getCardsByFaction(boostedFaction), ...UNIVERSAL_CARD_IDS].filter(
      (id) => !CARDS[id].shopPoolExclude,
    );
    return factionFallback[Math.floor(rng() * factionFallback.length)];
  }

  const charPool = getCardsByCharacter(characterId).filter(
    (id) => CARDS[id].rarity === rarity && !CARDS[id].shopPoolExclude,
  );
  const combined = [...charPool, ...universalPool];
  if (combined.length > 0) {
    return combined[Math.floor(rng() * combined.length)];
  }

  const fallback = ALL_CARD_IDS.filter((id) => !CARDS[id].shopPoolExclude);
  return fallback[Math.floor(rng() * fallback.length)];
}

export function rollShopSlots(options: ShopRollOptions): ShopSlot[] {
  const { round, minRarityPerRefresh } = options;
  const rng = options.rng ?? Math.random;

  const boostedFaction: ArchetypeFaction | null =
    options.boostedFaction ?? (options.missileBoostActive ? 'missile' : null);

  let characterId: CharacterId = options.characterId ?? 'phoenix';
  if (!options.characterId && boostedFaction) {
    for (const c of Object.values(CHARACTERS)) {
      if (c.factions.includes(boostedFaction)) {
        characterId = c.id;
        break;
      }
    }
  }

  const guaranteedIndex = minRarityPerRefresh ? Math.floor(rng() * 3) : -1;

  return [0, 1, 2].map((slotIndex) => {
    const minRarity = slotIndex === guaranteedIndex ? minRarityPerRefresh : undefined;
    const rarity = pickWeightedRarity(round, minRarity, rng);
    const cardId = pickCardOfRarity(rarity, characterId, boostedFaction, rng);
    return {
      slotIndex,
      cardId,
      price: CARDS[cardId].buyPrice,
      sold: false,
    };
  });
}

/**
 * Grants the Round 1 starter gift box cards for any of the 6 archetypes:
 * "随机获得1张卡牌和2张「<流派>」卡牌"
 * Always guarantees at least 1 attack card so Round 1 (target 17) is immediately playable.
 */
export function rollStarterBoxCards(
  faction: ArchetypeFaction = 'missile',
  rng: () => number = Math.random,
): CardInstance[] {
  const commonFaction = getCardsByFaction(faction).filter(
    (id) => CARDS[id].rarity === 'common' && !CARDS[id].shopPoolExclude,
  );
  const commonUniversal = UNIVERSAL_CARD_IDS.filter(
    (id) => CARDS[id].rarity === 'common' && !CARDS[id].shopPoolExclude,
  );

  const f1 = commonFaction[Math.floor(rng() * commonFaction.length)];
  const f2 = commonFaction[Math.floor(rng() * commonFaction.length)];

  const randomPool = [...commonUniversal, ...commonFaction];
  let r3 = randomPool[Math.floor(rng() * randomPool.length)];

  const picked: CardId[] = [f1, f2, r3];
  const hasAttacker = picked.some((id) => CARDS[id].category === 'attack');
  if (!hasAttacker) {
    const attackCandidates = [...commonFaction, ...commonUniversal].filter(
      (id) => CARDS[id].category === 'attack',
    );
    if (attackCandidates.length > 0) {
      r3 = attackCandidates[Math.floor(rng() * attackCandidates.length)];
      picked[2] = r3;
    }
  }

  return picked.map((id) => createCardInstance(id, 1));
}
