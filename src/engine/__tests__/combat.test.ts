import { describe, expect, it } from 'vitest';
import { ALL_CARD_IDS, CARDS } from '../../data/cards';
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

it('无牌时空阵出战按零分失败结算，不产生额外资源', () => {
  const result = resolveCombat({ round: 2, board: Array(6).fill(null), charge: 30, permanentPower: 15 });
  expect(result.finalScore).toBe(0);
  expect(result.passed).toBe(false);
  expect(result.bonus1Hit).toBe(false);
  expect(result.bonus2Hit).toBe(false);
  expect(result.goldFromCards).toBe(0);
  expect(result.spawnedCards).toEqual([]);
  expect(result.finalPermanentPower).toBe(15);
  expect(result.permanentPowerGained).toBe(0);
});

describe('开幕与谢幕位置', () => {
  it('1 号位空置时，2 号位抢占先机只造成基础伤害', () => {
    const result = resolveCombat({ round: 1, board: [null, mk('first_strike')] });
    expect(result.finalScore).toBe(30);
  });

  it('忽略尾部空槽和未解锁的槽位，最后一张额外收获仍触发谢幕', () => {
    const result = resolveCombat({ round: 1, board: [mk('extra_harvest'), null, mk('power_strike')] });
    expect(result.spawnedCards).toEqual([{ cardId: 'kinetic_charge', star: 1 }]);
  });
});

describe('1. 菲欧妮 · 飞弹流 (Missile) — 7 Live Gameplay Battles (0-Error Proof)', () => {
  it('Round 1: 抢占先机 1★ + 飞弹连射 1★ (蓄能 0) === 96', () => {
    const res = resolveCombat({
      round: 1,
      charge: 0,
      board: [mk('first_strike', 1), mk('missile_salvo', 1)],
    });
    expect(res.finalScore).toBe(96);
    expect(res.passed).toBe(true);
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
  });

  it('Round 9 Boss (Screenshot Run, 蓄能 129) === 16902', () => {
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
  });

  it('Round 9 Boss (Video Run, 蓄能 117) === 17842', () => {
    const res = resolveCombat({
      round: 9,
      charge: 117,
      board: [
        mk('energy_directive', 3),
        mk('pursuit_directive', 3),
        mk('damage_convert', 2),
        mk('damage_convert', 3),
        mk('endless_firepower', 3),
        mk('extra_harvest', 3),
      ],
    });
    expect(res.finalScore).toBe(17842);
    expect(res.slotContributions).toEqual([1800, 0, 3094, 4446, 4836, 3666]);
  });
});

describe('2. 菲欧妮 · 火球流 (Fireball) — 6 Live Video Battles (0-Error Proof)', () => {
  it('Round 1: 抢占先机 1★ + 灼热 1★ === 116', () => {
    const res = resolveCombat({
      round: 1,
      board: [mk('first_strike', 1), mk('scorch_lava', 1)],
    });
    expect(res.finalScore).toBe(116);
    expect(res.slotContributions).toEqual([60, 56]);
  });

  it('Round 2: 抢占先机 1★ + 小火苗 1★ + 灼热 2★ === 222', () => {
    const res = resolveCombat({
      round: 2,
      board: [mk('first_strike', 1), mk('tiny_flame', 1), mk('scorch_lava', 2)],
    });
    expect(res.finalScore).toBe(222);
    expect(res.slotContributions).toEqual([60, 50, 112]);
  });

  it('Round 4: 熔合 2★ + 燎原之火 1★ + 焕生火苗 1★ + 燎原之火 1★ + 火焰瓶 3★ === 1232', () => {
    const res = resolveCombat({
      round: 4,
      board: [
        mk('flame_fusion', 2),
        mk('prairie_fire', 1),
        mk('revive_spark', 1),
        mk('prairie_fire', 1),
        mk('fire_bottle', 3),
      ],
    });
    expect(res.finalScore).toBe(1232);
    expect(res.slotContributions).toEqual([0, 200, 0, 800, 232]);
  });

  it('Round 6 Boss: 熔合 2★ + 火焰瓶 4★ (额外释放!) + 燎原 1★ + 燎原 1★ + 焕生 3★ + 燎原 3★ === 23564', () => {
    const res = resolveCombat({
      round: 6,
      board: [
        mk('flame_fusion', 2),
        mk('fire_bottle', 4),
        mk('prairie_fire', 1),
        mk('prairie_fire', 1),
        mk('revive_spark', 3),
        mk('prairie_fire', 3),
      ],
    });
    expect(res.finalScore).toBe(23564);
    expect(res.slotContributions).toEqual([0, 464, 200, 400, 0, 22500]);
  });

  it('Round 8: 熔合 3★ + 火焰瓶 4★ + 燎原 2★ + 燎原 2★ + 焕生 3★ + 燎原 3★ === 29264', () => {
    const res = resolveCombat({
      round: 8,
      board: [
        mk('flame_fusion', 3),
        mk('fire_bottle', 4),
        mk('prairie_fire', 2),
        mk('prairie_fire', 2),
        mk('revive_spark', 3),
        mk('prairie_fire', 3),
      ],
    });
    expect(res.finalScore).toBe(29264);
    expect(res.slotContributions).toEqual([0, 664, 400, 1200, 0, 27000]);
  });

  it('Round 9 Boss: 熔合 3★ + 燎原 2★ + 燎原 3★ + 燎原 3★ + 焕生 3★ + 燎原 3★ === 47800', () => {
    const res = resolveCombat({
      round: 9,
      board: [
        mk('flame_fusion', 3),
        mk('prairie_fire', 2),
        mk('prairie_fire', 3),
        mk('prairie_fire', 3),
        mk('revive_spark', 3),
        mk('prairie_fire', 3),
      ],
    });
    expect(res.finalScore).toBe(47800);
    expect(res.slotContributions).toEqual([0, 400, 3000, 5400, 0, 39000]);
  });
});

describe('3. 柚叶 · 狸猫流 (Tanuki) — 5 Live Video Battles (0-Error Proof)', () => {
  it('Round 1: 狸猫特调 2★ + 狸猫飞帽 1★ (力量 0 -> 20) === 231', () => {
    const res = resolveCombat({
      round: 1,
      permanentPower: 0,
      board: [mk('tanuki_drink', 2), mk('tanuki_hat', 1)],
    });
    expect(res.finalScore).toBe(231);
    expect(res.slotContributions).toEqual([120, 111]);
    expect(res.finalPermanentPower).toBe(0);
  });

  it('Round 3 Boss: 狸猫巨人 1★×2 + 狸猫利爪 3★ + 狸猫戏法 1★ === 552 (永久力量 0 -> 8)', () => {
    const res = resolveCombat({
      round: 3,
      permanentPower: 0,
      board: [mk('tanuki_giant', 1), mk('tanuki_giant', 1), mk('tanuki_claw', 3), mk('tanuki_trick', 1)],
    });
    expect(res.finalScore).toBe(552);
    expect(res.slotContributions).toEqual([29, 33, 198, 292]);
    expect(res.finalPermanentPower).toBe(8);
  });

  it('Round 7: 永久力量 46 + 倍化之「狸」151*1.8=271.8 严格向下取整为 271 === 7881', () => {
    const res = resolveCombat({
      round: 7,
      permanentPower: 46,
      board: [
        mk('tanuki_giant', 3),
        mk('tanuki_claw', 1),
        mk('tanuki_claw', 3),
        mk('tanuki_claw', 3),
        mk('tanuki_double', 3),
        mk('tanuki_trick', 3),
      ],
    });
    expect(res.finalScore).toBe(7881);
    expect(res.slotContributions).toEqual([161, 109, 261, 301, 0, 7049]);
    expect(res.finalPermanentPower).toBe(61);
  });

  it('Round 8: 开幕 3★ 魔法之「狸」翻倍放大永久力量与百分比力量 (永久 61 -> 91, 652.6 -> 652) === 34001', () => {
    const res = resolveCombat({
      round: 8,
      permanentPower: 61,
      board: [
        mk('tanuki_magic', 3),
        mk('tanuki_giant', 3),
        mk('tanuki_claw', 3),
        mk('tanuki_claw', 3),
        mk('tanuki_double', 3),
        mk('tanuki_trick', 3),
      ],
    });
    expect(res.finalScore).toBe(34001);
    expect(res.slotContributions).toEqual([0, 191, 321, 401, 0, 33088]);
    expect(res.finalPermanentPower).toBe(91);
  });

  it('Round 9 Boss: 魔法之「狸」3★ + 狸猫巨人 4★ (二段释放!) + 双利爪 3★ + 倍化 3★ + 戏法 3★ === 50346', () => {
    const res = resolveCombat({
      round: 9,
      permanentPower: 91,
      board: [
        mk('tanuki_magic', 3),
        mk('tanuki_giant', 4),
        mk('tanuki_claw', 3),
        mk('tanuki_claw', 3),
        mk('tanuki_double', 3),
        mk('tanuki_trick', 3),
      ],
    });
    expect(res.finalScore).toBe(50346);
    expect(res.slotContributions).toEqual([0, 472, 381, 461, 0, 49032]);
    expect(res.finalPermanentPower).toBe(151);
  });
});

describe('4. 柚叶 · 糖果流 (Candy) — 6 Live Video Battles (0-Error Proof)', () => {
  it('Round 2: 糖果派对 2★ + 宝石糖弹 2★ + 金币打击 1★ (通用不吃糖果加成) === 174', () => {
    const res = resolveCombat({
      round: 2,
      board: [mk('candy_party', 2), mk('gem_candy', 2), mk('coin_strike', 1)],
    });
    expect(res.finalScore).toBe(174);
    expect(res.slotContributions).toEqual([0, 116, 58]);
  });

  it('Round 3 Boss: 糖果派对 2★ + 惊叫糖弹 2★ + 金币打击 2★ + 糖果连弹 2★ (floor 308.56 -> 308) === 804', () => {
    const res = resolveCombat({
      round: 3,
      board: [mk('candy_party', 2), mk('scream_candy', 2), mk('coin_strike', 2), mk('candy_barrage', 2)],
    });
    expect(res.finalScore).toBe(804);
    expect(res.slotContributions).toEqual([0, 381, 115, 308]);
  });

  it('Round 5: 双糖果派对 + 惊叫 3★ + 金币打击 2★ + 糖果连弹 1★(0.33) + 糖果连弹 2★(0.66) === 2732', () => {
    const res = resolveCombat({
      round: 5,
      board: [
        mk('candy_party', 3),
        mk('candy_party', 2),
        mk('scream_candy', 3),
        mk('coin_strike', 2),
        mk('candy_barrage', 1),
        mk('candy_barrage', 2),
      ],
    });
    expect(res.finalScore).toBe(2732);
    expect(res.slotContributions).toEqual([0, 0, 1160, 115, 493, 964]);
  });

  it('Round 7: 双糖果派对 3★ + 惊叫 3★ + 过载 3★ + 蓄能糖弹 1★ + 糖果连弹 3★ === 13776', () => {
    const res = resolveCombat({
      round: 7,
      board: [
        mk('candy_party', 3),
        mk('candy_party', 3),
        mk('scream_candy', 3),
        mk('overload_candy', 3),
        mk('charge_candy', 1),
        mk('candy_barrage', 3),
      ],
    });
    expect(res.finalScore).toBe(13776);
    expect(res.slotContributions).toEqual([0, 0, 1424, 564, 1372, 10416]);
  });

  it('Round 8: 4★ 糖果连弹二次叠乘 (10416 + 62496) === 76272', () => {
    const res = resolveCombat({
      round: 8,
      board: [
        mk('candy_party', 3),
        mk('candy_party', 3),
        mk('scream_candy', 3),
        mk('overload_candy', 3),
        mk('charge_candy', 1),
        mk('candy_barrage', 4),
      ],
    });
    expect(res.finalScore).toBe(76272);
    expect(res.slotContributions).toEqual([0, 0, 1424, 564, 1372, 72912]);
  });

  it('Round 9 Boss: 4★ 糖果派对 + 3★ 糖果派对 + 惊叫 3★ + 过载 3★ + 蓄能 1★ + 4★ 糖果连弹 === 105180', () => {
    const res = resolveCombat({
      round: 9,
      board: [
        mk('candy_party', 4),
        mk('candy_party', 3),
        mk('scream_candy', 3),
        mk('overload_candy', 3),
        mk('charge_candy', 1),
        mk('candy_barrage', 4),
      ],
    });
    expect(res.finalScore).toBe(105180);
    expect(res.slotContributions).toEqual([0, 0, 1952, 696, 1900, 100632]);
  });
});

describe('5. 铃 · 助威流 (Cheer) — 4 Live Video Battles (0-Error Proof)', () => {
  it('Round 2: 改装之力 2★ + 汀曼特调 1★ (floor 118.8 -> 118) + 桶之秘藏 2★ === 224', () => {
    const res = resolveCombat({
      round: 2,
      board: [mk('mod_power', 2), mk('tinman_special', 1), mk('barrel_treasure', 2)],
    });
    expect(res.finalScore).toBe(224);
    expect(res.slotContributions).toEqual([0, 118, 106]);
  });

  it('Round 4: 改装 2★ + 偶像 2★ + 锦鲤 2★ + 汀曼 3★ (floor 1372.8 -> 1372) + 桶 2★ === 1478', () => {
    const res = resolveCombat({
      round: 4,
      board: [
        mk('mod_power', 2),
        mk('idol_support', 2),
        mk('koi_ramen', 2),
        mk('tinman_special', 3),
        mk('barrel_treasure', 2),
      ],
    });
    expect(res.finalScore).toBe(1478);
    expect(res.slotContributions).toEqual([0, 0, 0, 1372, 106]);
  });

  it('Round 6 Boss: 改装 2★ + 偶像 3★ + 锦鲤 1★ + 好运安可 1★ + 锦鲤 2★ + 汀曼 3★ === 3715', () => {
    const res = resolveCombat({
      round: 6,
      board: [
        mk('mod_power', 2),
        mk('idol_support', 3),
        mk('koi_ramen', 1),
        mk('lucky_encore', 1),
        mk('koi_ramen', 2),
        mk('tinman_special', 3),
      ],
    });
    expect(res.finalScore).toBe(3715);
  });

  it('Round 9 Boss: 改装 3★ + 偶像 3★ + 好运安可 2★ + 锦鲤 3★ + 火锅 3★ + 汀曼 4★ === 17496', () => {
    const res = resolveCombat({
      round: 9,
      board: [
        mk('mod_power', 3),
        mk('idol_support', 3),
        mk('lucky_encore', 2),
        mk('koi_ramen', 3),
        mk('hotpot_power', 3),
        mk('tinman_special', 4),
      ],
    });
    expect(res.finalScore).toBe(17496);
    expect(res.slotContributions).toEqual([0, 0, 0, 0, 9840, 7656]);
  });
});

describe('6. 铃 · 连携流 (Chain) — 5 Live Video Battles (0-Error Proof)', () => {
  it('Round 4: 安比 3★ + 柚叶 2★ + 柚叶 1★ + 猫又 2★ + 菲欧妮 1★ === 795', () => {
    const seq = [0.0, 0.0, 0.99]; // Slot 1 picks [2, 3], Slot 2 picks [4]
    let idx = 0;
    const res = resolveCombat({
      round: 4,
      rng: () => seq[idx++ % seq.length],
      board: [
        mk('assist_anby', 3),
        mk('assist_yuzuha', 2),
        mk('assist_yuzuha', 1),
        mk('assist_nekomata', 2),
        mk('assist_phoenix', 1),
      ],
    });
    expect(res.finalScore).toBe(795);
    expect(res.slotContributions).toEqual([100, 53, 52, 200, 390]);
  });

  it('Round 5: 双猫又递进快照验证 (chain_count 2 -> 3 -> 4) === 1792', () => {
    // Deterministic rng so Slot 1 picks [3, 4] and Slot 2 picks [4, 5], matching recorded battle
    const seq = [0.4, 0.4, 0.4, 0.9];
    let idx = 0;
    const res = resolveCombat({
      round: 5,
      rng: () => seq[idx++ % seq.length],
      board: [
        mk('assist_anby', 3),
        mk('assist_yuzuha', 2),
        mk('assist_yuzuha', 2),
        mk('assist_nekomata', 2),
        mk('assist_nekomata', 2),
        mk('assist_phoenix', 2),
      ],
    });
    expect(res.finalScore).toBe(1792);
    expect(res.slotContributions).toEqual([100, 53, 53, 200, 300, 1086]);
  });

  it('Round 6 Boss: 支援号召 1★ 强化猫又 3★ 双重连携同快照 === 2843', () => {
    const seq = [0.0, 0.99];
    let idx = 0;
    const res = resolveCombat({
      round: 6,
      rng: () => seq[idx++ % seq.length],
      board: [
        mk('assist_anby', 3),
        mk('assist_yuzuha', 2),
        mk('assist_yuzuha', 2),
        mk('assist_call', 1),
        mk('assist_nekomata', 3),
        mk('assist_phoenix', 3),
      ],
    });
    expect(res.finalScore).toBe(2843);
    expect(res.slotContributions).toEqual([100, 53, 106, 0, 400, 2184]);
  });

  it('Round 8: 安比 3★ + 柚叶 3★ + 支援号召 3★ + 比利 1★ + 猫又 3★ + 菲欧妮 3★ === 6473', () => {
    const res = resolveCombat({
      round: 8,
      board: [
        mk('assist_anby', 3),
        mk('assist_yuzuha', 3),
        mk('assist_call', 3),
        mk('assist_billy', 1),
        mk('assist_nekomata', 3),
        mk('assist_phoenix', 3),
      ],
    });
    expect(res.finalScore).toBe(6473);
    expect(res.slotContributions).toEqual([100, 105, 0, 100, 400, 5768]);
  });

  it('Round 9 Boss: 安比 3★ + 柚叶 3★ + 支援号召 3★ + 比利 2★ + 猫又 3★ + 菲欧妮 3★ (412×19) === 8633', () => {
    const res = resolveCombat({
      round: 9,
      board: [
        mk('assist_anby', 3),
        mk('assist_yuzuha', 3),
        mk('assist_call', 3),
        mk('assist_billy', 2),
        mk('assist_nekomata', 3),
        mk('assist_phoenix', 3),
      ],
    });
    expect(res.finalScore).toBe(8633);
    expect(res.slotContributions).toEqual([100, 105, 0, 200, 400, 7828]);
  });
});

describe('7. Full 61-Card Catalog, Merge/Evolution, Sell & Shop Rules', () => {
  it('Catalog contains exactly 61 cards (7 universal + 6*9 archetype cards)', () => {
    expect(ALL_CARD_IDS).toHaveLength(61);
  });

  it('小火苗 -> 新生之焰 -> 燎原之火 evolution chain & 火焰瓶 pre-upgrade spawns', () => {
    const f1 = executeMergeCards(mk('tiny_flame', 1), mk('tiny_flame', 1))!;
    expect(f1.upgradedCard.cardId).toBe('newborn_flame');
    expect(f1.upgradedCard.star).toBe(1);

    const f2 = executeMergeCards(mk('upgrade_patch', 1), f1.upgradedCard)!;
    expect(f2.upgradedCard.cardId).toBe('prairie_fire');
    expect(f2.upgradedCard.star).toBe(1);

    // 火焰瓶 1★->2★ spawns 1, 2★->3★ spawns 2, 3★->4★ spawns 4 小火苗
    const b2 = executeMergeCards(mk('fire_bottle', 1), mk('fire_bottle', 1))!;
    expect(b2.upgradedCard.star).toBe(2);
    expect(b2.spawnedCards).toHaveLength(1);

    const b3 = executeMergeCards(mk('fire_bottle', 2), mk('fire_bottle', 2))!;
    expect(b3.upgradedCard.star).toBe(3);
    expect(b3.spawnedCards).toHaveLength(2);

    const b4 = executeMergeCards(mk('fire_bottle', 3), mk('fire_bottle', 3))!;
    expect(b4.upgradedCard.star).toBe(4);
    expect(b4.spawnedCards).toHaveLength(4);
  });

  it('3★ -> 4★ carnival merge works via duplicate 3★, while 晋升激励 stays capped at ≤2★', () => {
    expect(canMergeCards(mk('candy_barrage', 3), mk('candy_barrage', 3))).toBe('same_card');
    expect(canMergeCards(mk('candy_barrage', 4), mk('candy_barrage', 4))).toBeNull();
    expect(canMergeCards(mk('promotion_boost', 1), mk('candy_barrage', 2))).toBe('consumable_upgrade');
    expect(canMergeCards(mk('promotion_boost', 1), mk('candy_barrage', 3))).toBeNull();
  });

  it('升值打击 grants +1/+2/+4 gold from pre-upgrade star & sell prices follow 75% invested formula', () => {
    expect(executeMergeCards(mk('appreciate_strike', 1), mk('appreciate_strike', 1))!.bonusGold).toBe(1);
    expect(executeMergeCards(mk('appreciate_strike', 2), mk('appreciate_strike', 2))!.bonusGold).toBe(2);
    expect(executeMergeCards(mk('appreciate_strike', 3), mk('appreciate_strike', 3))!.bonusGold).toBe(4);

    expect(getSellCoinPrice('missile_salvo', 1)).toBe(2);
    expect(getSellCoinPrice('missile_salvo', 2)).toBe(3);
    expect(getSellCoinPrice('fire_bottle', 3)).toBe(6);
    expect(getSellCoinPrice('damage_convert', 2)).toBe(5);
    expect(getSellCoinPrice('prairie_fire', 2)).toBe(6);
    expect(getSellCoinPrice('kinetic_charge', 4)).toBe(0);
    expect(previewSellCard(mk('precision_charge', 2), 36).chargeGain).toBe(13);
  });

  it('幻化之火 transforms into rightmost card at own star & shop strictly restricts to selected archetype + universal and excludes 新生之焰', () => {
    const res = resolveCombat({
      round: 2,
      board: [mk('phantom_fire', 3), mk('hard_candy', 1), mk('power_strike', 1)],
    });
    // Slot 0 becomes 3★ 强力打击 (108*2 = 216), Slot 1 = 50, Slot 2 = 54
    expect(res.slotContributions).toEqual([216, 50, 54]);

    const cases = [
      { characterId: 'yuzuha', faction: 'candy' },
      { characterId: 'yuzuha', faction: 'tanuki' },
      { characterId: 'belle', faction: 'cheer' },
      { characterId: 'belle', faction: 'chain' },
      { characterId: 'phoenix', faction: 'missile' },
      { characterId: 'phoenix', faction: 'fireball' },
    ] as const;

    for (const { characterId, faction } of cases) {
      for (let round = 2; round <= 9; round++) {
        for (let i = 0; i < 20; i++) {
          const slots = rollShopSlots({
            round,
            characterId,
            boostedFaction: faction,
            minRarityPerRefresh: round === 6 ? 'epic' : round === 9 ? 'legendary' : undefined,
          });
          for (const s of slots) {
            expect(s.cardId).not.toBe('newborn_flame');
            const def = CARDS[s.cardId!];
            expect(def.faction === faction || def.faction === 'universal').toBe(true);
            expect(def.owner === undefined || def.owner === characterId).toBe(true);
          }
        }
      }
    }

    for (const f of ['candy', 'tanuki', 'cheer', 'chain', 'missile', 'fireball'] as const) {
      const box = rollStarterBoxCards(f);
      expect(box).toHaveLength(3);
      expect(box.some((c) => CARDS[c.cardId].category === 'attack')).toBe(true);
      expect(box.every((c) => CARDS[c.cardId].faction === f || CARDS[c.cardId].faction === 'universal')).toBe(true);
    }

    const rolled = rollMomentumChargeCards(3, 2, () => 0.5);
    expect(rolled.every((c) => c.cardId === 'kinetic_charge' && c.star === 2)).toBe(true);
  });

  it('All 9 rounds satisfy 0.67x / 1.00x / 1.33x milestone ratios (including R2 34/50/67)', () => {
    expect(ROUNDS[1].bonus1).toBe(50);
    expect(ROUNDS[1].bonus2).toBe(67);
    for (const r of ROUNDS) {
      expect(r.target).toBe(Math.round(r.bonus1 * 0.67));
      expect(r.bonus2).toBe(Math.round(r.bonus1 * 1.33));
    }
  });
});
