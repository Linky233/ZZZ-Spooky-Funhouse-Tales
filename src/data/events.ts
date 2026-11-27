import type { ArchetypeFaction, CharacterId, GameEventDef } from '../types/game';

export const STARTER_BOX_EVENTS: Record<ArchetypeFaction, GameEventDef> = {
  candy: {
    id: 'candy_box',
    name: '糖果礼盒',
    description: '随机获得1张卡牌和2张「糖果」卡牌\n商店里「糖果」卡牌出现的概率大幅提升',
    kind: 'starter_box',
    starterFaction: 'candy',
    tagBadge: '柚叶 · 糖果流',
  },
  tanuki: {
    id: 'tanuki_box',
    name: '狸猫礼盒',
    description: '随机获得1张卡牌和2张「狸猫」卡牌\n商店里「狸猫」卡牌出现的概率大幅提升',
    kind: 'starter_box',
    starterFaction: 'tanuki',
    tagBadge: '柚叶 · 狸猫流',
  },
  cheer: {
    id: 'cheer_box',
    name: '助威礼盒',
    description: '随机获得1张卡牌和2张「助威」卡牌\n商店里「助威」卡牌出现的概率大幅提升',
    kind: 'starter_box',
    starterFaction: 'cheer',
    tagBadge: '铃 · 助威流',
  },
  chain: {
    id: 'chain_box',
    name: '连携礼盒',
    description: '随机获得1张卡牌和2张「连携」卡牌\n商店里「连携」卡牌出现的概率大幅提升',
    kind: 'starter_box',
    starterFaction: 'chain',
    tagBadge: '铃 · 连携流',
  },
  missile: {
    id: 'missile_box',
    name: '飞弹礼盒',
    description: '随机获得1张卡牌和2张「飞弹」卡牌\n商店里「飞弹」卡牌出现的概率大幅提升',
    kind: 'starter_box',
    starterFaction: 'missile',
    tagBadge: '菲欧妮 · 飞弹流',
  },
  fireball: {
    id: 'fireball_box',
    name: '火球礼盒',
    description: '随机获得1张卡牌和2张「火球」卡牌\n商店里「火球」卡牌出现的概率大幅提升',
    kind: 'starter_box',
    starterFaction: 'fireball',
    tagBadge: '菲欧妮 · 火球流',
  },
};

export const STARTER_BOX_EVENT = STARTER_BOX_EVENTS.missile;

export function getStarterBoxChoicesForCharacter(characterId: CharacterId): [GameEventDef, GameEventDef] {
  if (characterId === 'yuzuha') {
    return [STARTER_BOX_EVENTS.candy, STARTER_BOX_EVENTS.tanuki];
  }
  if (characterId === 'belle') {
    return [STARTER_BOX_EVENTS.cheer, STARTER_BOX_EVENTS.chain];
  }
  return [STARTER_BOX_EVENTS.missile, STARTER_BOX_EVENTS.fireball];
}

export const SHOP_EVENTS: Record<string, GameEventDef> = {
  refresh_4: {
    id: 'refresh_4',
    name: '四新夜市',
    description: '开启一轮商店，额外获得4次免费刷新',
    kind: 'shop_event',
    freeRefreshes: 4,
    tagBadge: '免费刷新',
  },
  gold_3: {
    id: 'gold_3',
    name: '三金夜市',
    description: '开启一轮商店，额外获得3金币',
    kind: 'shop_event',
    bonusGold: 3,
    tagBadge: '额外金币',
  },
  triple_copy: {
    id: 'triple_copy',
    name: '三购复制',
    description: '开启一轮商店，购买前3张卡牌时均可额外获得1张',
    kind: 'shop_event',
    duplicatePurchasesCount: 3,
    tagBadge: '买一送一',
  },
  refresh_10: {
    id: 'refresh_10',
    name: '十新夜市',
    description: '开启一轮商店，额外获得10次免费刷新',
    kind: 'shop_event',
    freeRefreshes: 10,
    tagBadge: '狂欢刷新',
  },
  gold_8: {
    id: 'gold_8',
    name: '八金夜市',
    description: '开启一轮商店，额外获得8金币',
    kind: 'shop_event',
    bonusGold: 8,
    tagBadge: '丰厚资金',
  },
  guarantee_a: {
    id: 'guarantee_a',
    name: 'A级必现',
    description: '开启一轮商店，商店每次刷新至少包含1张A级以上卡牌',
    kind: 'shop_event',
    minRarityPerRefresh: 'epic',
    tagBadge: '品质保底',
  },
  guarantee_s: {
    id: 'guarantee_s',
    name: 'S级必现',
    description: '开启一轮商店，商店每次刷新至少包含1张S级卡牌',
    kind: 'shop_event',
    minRarityPerRefresh: 'legendary',
    tagBadge: '传说保底',
  },
};

/**
 * Verified across all 6 full gameplay recordings (54 rounds):
 * - Normal Rounds (2, 4, 5, 7, 8): ALWAYS offer [四新夜市, 三金夜市].
 * - Boss Rounds (3, 6, 9): Roll 2 distinct high-power carnival shop events.
 */
export function rollEventChoicesForRound(
  round: number,
  rng: () => number = Math.random,
): [GameEventDef, GameEventDef] {
  if (round === 3) {
    const pools: Array<[GameEventDef, GameEventDef]> = [
      [SHOP_EVENTS.triple_copy, SHOP_EVENTS.refresh_10],
      [SHOP_EVENTS.triple_copy, SHOP_EVENTS.gold_8],
      [SHOP_EVENTS.refresh_10, SHOP_EVENTS.gold_8],
    ];
    return pools[Math.floor(rng() * pools.length)];
  }
  if (round === 6) {
    const pools: Array<[GameEventDef, GameEventDef]> = [
      [SHOP_EVENTS.triple_copy, SHOP_EVENTS.guarantee_a],
      [SHOP_EVENTS.refresh_10, SHOP_EVENTS.guarantee_a],
      [SHOP_EVENTS.gold_8, SHOP_EVENTS.guarantee_a],
    ];
    return pools[Math.floor(rng() * pools.length)];
  }
  if (round === 9) {
    const pools: Array<[GameEventDef, GameEventDef]> = [
      [SHOP_EVENTS.gold_8, SHOP_EVENTS.guarantee_s],
      [SHOP_EVENTS.refresh_10, SHOP_EVENTS.guarantee_s],
      [SHOP_EVENTS.gold_8, SHOP_EVENTS.triple_copy],
      [SHOP_EVENTS.refresh_10, SHOP_EVENTS.gold_8],
    ];
    return pools[Math.floor(rng() * pools.length)];
  }

  // Rounds 2, 4, 5, 7, 8
  return [SHOP_EVENTS.refresh_4, SHOP_EVENTS.gold_3];
}
