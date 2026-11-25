import { describe, expect, it } from 'vitest';
import { CARDS } from '../../data/cards';
import { ROUNDS } from '../../data/rounds';
import { resolveCombat } from '../combat';
import {
  canMergeCards,
  createCardInstance,
  executeMergeCards,
  getSellCoinPrice,
  previewSellCard,
  rollMomentumChargeCards,
} from '../merge';
import { rollShopSlots, rollStarterBoxCards } from '../shop';
import type { CardId, StarLevel } from '../../types/game';

const mk = (cardId: CardId, star: StarLevel = 1) => createCardInstance(cardId, star);

describe('Verified Live Gameplay Battles (0-Point Error Proof)', () => {
  it('Round 1: 抢占先机 1★ + 飞弹连射 1★ (蓄能 0) === 96', () => {
    const res = resolveCombat({
      round: 1,
      charge: 0,
      board: [mk('first_strike', 1), mk('missile_salvo', 1)],
    });
    expect(res.finalScore).toBe(96);
    expect(res.passed).toBe(true);
    expect(res.bonus1Hit).toBe(true);
    expect(res.bonus2Hit).toBe(true);
  });

  it('Round 3: 汇能指令 3★ + 追击指令 2★ + 追击指令 1★ + 飞弹连射 1★ (蓄能 12) === 744', () => {
    const res = resolveCombat({
      round: 3,
      charge: 12,
      board: [
        mk('energy_directive', 3),
        mk('pursuit_directive', 2),
        mk('pursuit_directive', 1),
        mk('missile_salvo', 1),
      ],
    });
    expect(res.finalScore).toBe(744);
    expect(res.slotContributions).toEqual([300, 0, 0, 444]);
    expect(res.spawnedCards).toEqual([{ cardId: 'kinetic_charge', star: 2 }]);
  });

  it('Round 4: 汇能指令 3★ + 追击 2★ + 追击 1★ + 伤能转换 2★ + 额外收获 1★ (蓄能 12) === 1326', () => {
    const res = resolveCombat({
      round: 4,
      charge: 12,
      board: [
        mk('energy_directive', 3),
        mk('pursuit_directive', 2),
        mk('pursuit_directive', 1),
        mk('damage_convert', 2),
        mk('extra_harvest', 1),
      ],
    });
    expect(res.finalScore).toBe(1326);
    expect(res.slotContributions).toEqual([300, 0, 0, 615, 411]);
    expect(res.spawnedCards).toEqual([
      { cardId: 'kinetic_charge', star: 2 },
      { cardId: 'kinetic_charge', star: 1 },
    ]);
  });

  it('Round 7: 汇能 3★ + 追击 3★ + 伤能 1★ + 伤能 2★ + 无尽火力 2★ + 额外收获 2★ (蓄能 36) === 4685', () => {
    const res = resolveCombat({
      round: 7,
      charge: 36,
      board: [
        mk('energy_directive', 3),
        mk('pursuit_directive', 3),
        mk('damage_convert', 1),
        mk('damage_convert', 2),
        mk('endless_firepower', 2),
        mk('extra_harvest', 2),
      ],
    });
    expect(res.finalScore).toBe(4685);
    expect(res.slotContributions).toEqual([600, 0, 920, 1190, 940, 1035]);
  });

  it('Round 8: 汇能 3★ + 追击 3★ + 伤能 1★ + 伤能 2★ + 无尽火力 2★ + 额外收获 3★ (蓄能 60) === 8378', () => {
    const res = resolveCombat({
      round: 8,
      charge: 60,
      board: [
        mk('energy_directive', 3),
        mk('pursuit_directive', 3),
        mk('damage_convert', 1),
        mk('damage_convert', 2),
        mk('endless_firepower', 2),
        mk('extra_harvest', 3),
      ],
    });
    expect(res.finalScore).toBe(8378);
    expect(res.slotContributions).toEqual([1050, 0, 1472, 1904, 1696, 2256]);
  });

  it('Round 9 Boss: 汇能 3★ + 追击 3★ + 伤能 1★ + 伤能 3★ + 无尽火力 2★ + 额外收获 3★ (蓄能 129) === 16902', () => {
    const res = resolveCombat({
      round: 9,
      charge: 129,
      board: [
        mk('energy_directive', 3),
        mk('pursuit_directive', 3),
        mk('damage_convert', 1),
        mk('damage_convert', 3),
        mk('endless_firepower', 2),
        mk('extra_harvest', 3),
      ],
    });
    expect(res.finalScore).toBe(16902);
    expect(res.slotContributions).toEqual([1950, 0, 2576, 4788, 3640, 3948]);
    expect(res.passed).toBe(true);
    expect(res.bonus2Hit).toBe(true);
  });
});

describe('Confirmed Edge-Case Rules', () => {
  it('蓄能 +1 hit applies ONLY to 飞弹 attack cards, NOT 通用 attack cards', () => {
    const res = resolveCombat({
      round: 3,
      charge: 35, // +3 hits for missile only
      board: [mk('power_strike', 1), mk('missile_salvo', 1), mk('coin_strike', 3), null],
    });
    // power_strike (universal): 27 * 2 = 54 (no bonus hits)
    // missile_salvo (missile): 12 * (3 + 3) = 72
    // coin_strike 3★ (universal): 230 * 1 = 230, +5 coins
    expect(res.slotContributions).toEqual([54, 72, 230, 0]);
    expect(res.goldFromCards).toBe(5);
  });

  it('精准积蓄 uses ceil rounding (进一取整)', () => {
    // 10 * 0.16 = 1.6 -> ceil = 2
    expect(previewSellCard(mk('precision_charge', 1), 10).chargeGain).toBe(2);
    // 36 * 0.35 = 12.6 -> ceil = 13
    expect(previewSellCard(mk('precision_charge', 2), 36).chargeGain).toBe(13);
    // 60 * 0.81 = 48.6 -> ceil = 49
    expect(previewSellCard(mk('precision_charge', 3), 60).chargeGain).toBe(49);
    // 0 * 0.16 = 0
    expect(previewSellCard(mk('precision_charge', 1), 0).chargeGain).toBe(0);
  });

  it('Only 动能积蓄 can merge to 4★ (+24 charge); other cards cap at 3★', () => {
    const k3a = mk('kinetic_charge', 3);
    const k3b = mk('kinetic_charge', 3);
    expect(canMergeCards(k3a, k3b)).toBe('same_card');
    const merged = executeMergeCards(k3a, k3b)!;
    expect(merged.upgradedCard.star).toBe(4);
    expect(previewSellCard(merged.upgradedCard, 36).chargeGain).toBe(24);

    // 4★ kinetic_charge cannot go to 5★
    expect(canMergeCards(mk('kinetic_charge', 4), mk('kinetic_charge', 4))).toBeNull();

    // 飞弹连射 3★ cannot go to 4★
    expect(canMergeCards(mk('missile_salvo', 3), mk('missile_salvo', 3))).toBeNull();
    expect(canMergeCards(mk('precision_charge', 3), mk('precision_charge', 3))).toBeNull();
  });

  it('升级补丁 (1★ only) and 晋升激励 (≤2★ only) upgrade rules', () => {
    const patch = mk('upgrade_patch', 1);
    const boost = mk('promotion_boost', 1);

    // Neither can merge with itself
    expect(canMergeCards(patch, mk('upgrade_patch', 1))).toBeNull();
    expect(canMergeCards(boost, mk('promotion_boost', 1))).toBeNull();

    // 升级补丁 works on 1★, NOT 2★
    expect(canMergeCards(patch, mk('damage_convert', 1))).toBe('consumable_upgrade');
    expect(canMergeCards(patch, mk('damage_convert', 2))).toBeNull();

    // 晋升激励 works on 1★ and 2★, NOT 3★ (even 动能积蓄!)
    expect(canMergeCards(boost, mk('kinetic_charge', 2))).toBe('consumable_upgrade');
    expect(canMergeCards(boost, mk('kinetic_charge', 3))).toBeNull();
  });

  it('升值打击 grants +2 gold on 1★->2★ and +4 gold on 2★->3★', () => {
    const up2 = executeMergeCards(mk('appreciate_strike', 1), mk('appreciate_strike', 1))!;
    expect(up2.upgradedCard.star).toBe(2);
    expect(up2.bonusGold).toBe(2);

    const up3 = executeMergeCards(mk('promotion_boost', 1), mk('appreciate_strike', 2))!;
    expect(up3.upgradedCard.star).toBe(3);
    expect(up3.bonusGold).toBe(4);
  });

  it('幻化复刻 copies left card at own star and evaluates 开幕/谢幕 at actual position', () => {
    // Slot 1: 汇能指令 1★ (opening triggers), Slot 2: 幻化复刻 3★ (becomes 汇能指令 3★, NOT opening),
    // Slot 3: 额外收获 1★ (middle, NOT closing), Slot 4: 幻化复刻 2★ (becomes 额外收获 2★, IS closing!)
    const res = resolveCombat({
      round: 3, // 4 slots
      charge: 0,
      rng: () => 0.1, // triggers 1★ 汇能指令 50%
      board: [
        mk('energy_directive', 1),
        mk('phantom_copy', 3),
        mk('extra_harvest', 1),
        mk('phantom_copy', 2),
      ],
    });
    // Slot 1: 38*1 = 38, spawns 1★ kinetic_charge
    // Slot 2: 150*1 = 150, NO opening spawn
    // Slot 3: 38*2 = 76, NO closing spawn
    // Slot 4: 75*2 = 150, closing spawns 2★ kinetic_charge
    expect(res.slotContributions).toEqual([38, 150, 76, 150]);
    expect(res.spawnedCards).toEqual([
      { cardId: 'kinetic_charge', star: 1 },
      { cardId: 'kinetic_charge', star: 2 },
    ]);
  });

  it('Sell coin prices match verified screenshots and formula', () => {
    expect(getSellCoinPrice('missile_salvo', 1)).toBe(2);
    expect(getSellCoinPrice('missile_salvo', 2)).toBe(3);
    expect(getSellCoinPrice('damage_convert', 1)).toBe(3);
    expect(getSellCoinPrice('damage_convert', 2)).toBe(5);
    expect(getSellCoinPrice('endless_firepower', 1)).toBe(4);
    expect(getSellCoinPrice('endless_firepower', 2)).toBe(7);
    expect(getSellCoinPrice('promotion_boost', 1)).toBe(5);
    expect(getSellCoinPrice('kinetic_charge', 1)).toBe(0);
    expect(getSellCoinPrice('precision_charge', 2)).toBe(0);
    expect(getSellCoinPrice('momentum_technique', 3)).toBe(0);
  });

  it('Shop A-grade and S-grade guarantees & 蓄势技巧 70/30 distribution', () => {
    const epicSlots = rollShopSlots({ round: 6, missileBoostActive: true, minRarityPerRefresh: 'epic' });
    expect(epicSlots.some((s) => s.cardId && (CARDS[s.cardId].rarity === 'epic' || CARDS[s.cardId].rarity === 'legendary'))).toBe(true);

    const legSlots = rollShopSlots({ round: 9, missileBoostActive: true, minRarityPerRefresh: 'legendary' });
    expect(legSlots.some((s) => s.cardId && CARDS[s.cardId].rarity === 'legendary')).toBe(true);

    const starter = rollStarterBoxCards();
    expect(starter).toHaveLength(3);

    const rolled = rollMomentumChargeCards(3, 2, () => 0.5); // 0.5 < 0.7 => kinetic_charge
    expect(rolled.every((c) => c.cardId === 'kinetic_charge' && c.star === 2)).toBe(true);
    const rolledPrec = rollMomentumChargeCards(3, 3, () => 0.85); // 0.85 >= 0.7 => precision_charge
    expect(rolledPrec.every((c) => c.cardId === 'precision_charge' && c.star === 3)).toBe(true);
  });

  it('All 9 rounds satisfy 0.67x / 1.00x / 1.33x milestone ratios', () => {
    for (const r of ROUNDS) {
      expect(r.target).toBe(Math.round(r.bonus1 * 0.67));
      expect(r.bonus2).toBe(Math.round(r.bonus1 * 1.33));
    }
  });
});
