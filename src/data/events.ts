import type { GameEventDef } from '../types/game';

export const STARTER_BOX_EVENT: GameEventDef = {
  id: 'missile_box',
  name: '飞弹礼盒',
  description: '随机获得1张卡牌和2张「飞弹」卡牌\n商店里「飞弹」卡牌出现的概率大幅提升',
  kind: 'starter_box',
  tagBadge: '菲欧妮 · 飞弹流',
};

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
  refresh_6: {
    id: 'refresh_6',
    name: '六新夜市',
    description: '开启一轮商店，额外获得6次免费刷新',
    kind: 'shop_event',
    freeRefreshes: 6,
    tagBadge: '免费刷新',
  },
  gold_5: {
    id: 'gold_5',
    name: '五金夜市',
    description: '开启一轮商店，额外获得5金币',
    kind: 'shop_event',
    bonusGold: 5,
    tagBadge: '额外金币',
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
 * Returns the 2 event choices for a given round (2..9), faithful to the
 * escalation curve seen across the 9-round "惊吓狂欢" challenge screenshots.
 */
export function rollEventChoicesForRound(round: number, rng: () => number = Math.random): [GameEventDef, GameEventDef] {
  if (round === 2) {
    return [SHOP_EVENTS.refresh_4, SHOP_EVENTS.gold_3];
  }
  if (round === 3) {
    return [SHOP_EVENTS.refresh_10, SHOP_EVENTS.gold_8];
  }
  if (round === 4 || round === 5) {
    const pools: Array<[GameEventDef, GameEventDef]> = [
      [SHOP_EVENTS.refresh_6, SHOP_EVENTS.gold_5],
      [SHOP_EVENTS.refresh_10, SHOP_EVENTS.gold_8],
      [SHOP_EVENTS.refresh_6, SHOP_EVENTS.guarantee_a],
    ];
    return pools[Math.floor(rng() * pools.length)];
  }
  if (round === 6) {
    return [SHOP_EVENTS.refresh_10, SHOP_EVENTS.guarantee_a];
  }
  if (round === 7 || round === 8) {
    const pools: Array<[GameEventDef, GameEventDef]> = [
      [SHOP_EVENTS.refresh_10, SHOP_EVENTS.guarantee_a],
      [SHOP_EVENTS.refresh_10, SHOP_EVENTS.gold_8],
      [SHOP_EVENTS.gold_8, SHOP_EVENTS.guarantee_a],
    ];
    return pools[Math.floor(rng() * pools.length)];
  }
  // Round 9 final showdown
  return [SHOP_EVENTS.refresh_10, SHOP_EVENTS.guarantee_s];
}
