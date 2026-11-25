import type { CardDefinition, CardId, Rarity, StarLevel, StarStats } from '../types/game';

export const RARITY_BUY_PRICE: Record<Rarity, number> = {
  common: 2,
  rare: 3,
  epic: 4,
  legendary: 5,
};

export const RARITY_META: Record<
  Rarity,
  { label: string; rank: string; color: string; bgFrom: string; bgTo: string; border: string }
> = {
  common: {
    label: '普通',
    rank: 'B',
    color: '#c8cfd8',
    bgFrom: '#9da4af',
    bgTo: '#626873',
    border: '#d6dce5',
  },
  rare: {
    label: '稀有',
    rank: 'B+',
    color: '#5ab2ff',
    bgFrom: '#4da3ff',
    bgTo: '#2366c8',
    border: '#79c2ff',
  },
  epic: {
    label: '史诗',
    rank: 'A',
    color: '#c06bff',
    bgFrom: '#a64dff',
    bgTo: '#6720b8',
    border: '#d28dff',
  },
  legendary: {
    label: '传说',
    rank: 'S',
    color: '#ffba26',
    bgFrom: '#ffb923',
    bgTo: '#d97608',
    border: '#ffe066',
  },
};

export const CATEGORY_META = {
  attack: { label: '攻击', bg: '#ea5428', text: '#111111' },
  support: { label: '辅助', bg: '#45d47b', text: '#111111' },
  transform: { label: '变化', bg: '#d454d9', text: '#111111' },
} as const;

export const FACTION_META = {
  missile: { label: '飞弹', bg: '#3dd46a', text: '#111111' },
  universal: { label: '通用', bg: '#d68b2c', text: '#111111' },
} as const;

export const KEYWORD_GLOSSARY: Record<string, string> = {
  蓄能: '菲欧妮「飞弹」流专属累积能量，跨回合永久保留。每拥有 10 点蓄能（向下取整），所有「飞弹」标签攻击卡牌出手时连击数 +1。',
  开幕: '卡牌位于首个出战位（1号位）时触发的专属效果。',
  谢幕: '卡牌位于最末出战位（最后一个已解锁出战槽位）时触发的专属效果。',
  积蓄: '指名称包含「积蓄」的飞弹辅助卡牌，包括「动能积蓄」（70%概率）与「精准积蓄」（30%概率）。',
  动能积蓄: '飞弹流核心供能卡，出售时不获得金币，改为直接增加蓄能值（1~4星分别 +3/+6/+12/+24），是本模式唯一可升至4星的卡牌。',
};

export const CARDS: Record<CardId, CardDefinition> = {
  // ================= 菲欧妮 · 飞弹流 (9张) =================
  missile_salvo: {
    id: 'missile_salvo',
    name: '飞弹连射',
    category: 'attack',
    faction: 'missile',
    rarity: 'common',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: [],
    stars: {
      1: { damage: 12, hits: 3, effectText: '连击数较高的基础攻击卡牌' },
      2: { damage: 23, hits: 3, effectText: '连击数较高的基础攻击卡牌' },
      3: { damage: 46, hits: 3, effectText: '连击数较高的基础攻击卡牌' },
    },
  },
  kinetic_charge: {
    id: 'kinetic_charge',
    name: '动能积蓄',
    category: 'support',
    faction: 'missile',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    isChargeCard: true,
    keywords: ['蓄能'],
    stars: {
      1: { sellChargeFlat: 3, effectText: '出售本卡牌时不获得金币，改为蓄能+3' },
      2: { sellChargeFlat: 6, effectText: '出售本卡牌时不获得金币，改为蓄能+6' },
      3: { sellChargeFlat: 12, effectText: '出售本卡牌时不获得金币，改为蓄能+12' },
      4: { sellChargeFlat: 24, effectText: '出售本卡牌时不获得金币，改为蓄能+24' },
    },
  },
  energy_directive: {
    id: 'energy_directive',
    name: '汇能指令',
    category: 'attack',
    faction: 'missile',
    rarity: 'common',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: ['开幕', '动能积蓄'],
    stars: {
      1: {
        damage: 38,
        hits: 1,
        openingSpawnCard: { cardId: 'kinetic_charge', star: 1, chance: 0.5 },
        effectText: '开幕：50%概率获得一张「动能积蓄」的1星版本',
      },
      2: {
        damage: 75,
        hits: 1,
        openingSpawnCard: { cardId: 'kinetic_charge', star: 1, chance: 1 },
        effectText: '开幕：获得一张「动能积蓄」的1星版本',
      },
      3: {
        damage: 150,
        hits: 1,
        openingSpawnCard: { cardId: 'kinetic_charge', star: 2, chance: 1 },
        effectText: '开幕：获得一张「动能积蓄」的2星版本',
      },
    },
  },
  extra_harvest: {
    id: 'extra_harvest',
    name: '额外收获',
    category: 'attack',
    faction: 'missile',
    rarity: 'rare',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: ['谢幕', '动能积蓄'],
    stars: {
      1: {
        damage: 38,
        hits: 2,
        closingSpawnCard: { cardId: 'kinetic_charge', star: 1 },
        effectText: '谢幕：获得一张「动能积蓄」的1星版本',
      },
      2: {
        damage: 75,
        hits: 2,
        closingSpawnCard: { cardId: 'kinetic_charge', star: 2 },
        effectText: '谢幕：获得一张「动能积蓄」的2星版本',
      },
      3: {
        damage: 150,
        hits: 2,
        closingSpawnCard: { cardId: 'kinetic_charge', star: 3 },
        effectText: '谢幕：获得一张「动能积蓄」的3星版本',
      },
    },
  },
  pursuit_directive: {
    id: 'pursuit_directive',
    name: '追击指令',
    category: 'support',
    faction: 'missile',
    rarity: 'rare',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: [],
    stars: {
      1: { supportDamageBuff: 33, effectText: '使所有攻击卡牌伤害+33' },
      2: { supportDamageBuff: 66, effectText: '使所有攻击卡牌伤害+66' },
      3: { supportDamageBuff: 132, effectText: '使所有攻击卡牌伤害+132' },
    },
  },
  damage_convert: {
    id: 'damage_convert',
    name: '伤能转换',
    category: 'attack',
    faction: 'missile',
    rarity: 'rare',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: ['蓄能'],
    stars: {
      1: {
        damage: 26,
        hits: 2,
        chargeThresholdBonus: { threshold: 10, damageBonus: 26 },
        effectText: '攻击前，若蓄能大于10，本卡牌伤害+26',
      },
      2: {
        damage: 53,
        hits: 2,
        chargeThresholdBonus: { threshold: 10, damageBonus: 53 },
        effectText: '攻击前，若蓄能大于10，本卡牌伤害+53',
      },
      3: {
        damage: 105,
        hits: 2,
        chargeThresholdBonus: { threshold: 10, damageBonus: 105 },
        effectText: '攻击前，若蓄能大于10，本卡牌伤害+105',
      },
    },
  },
  precision_charge: {
    id: 'precision_charge',
    name: '精准积蓄',
    category: 'support',
    faction: 'missile',
    rarity: 'epic',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.epic,
    isChargeCard: true,
    keywords: ['蓄能'],
    stars: {
      1: { sellChargePercent: 0.16, effectText: '出售本卡牌时不获得金币，改为蓄能+16%' },
      2: { sellChargePercent: 0.35, effectText: '出售本卡牌时不获得金币，改为蓄能+35%' },
      3: { sellChargePercent: 0.81, effectText: '出售本卡牌时不获得金币，改为蓄能+81%' },
    },
  },
  endless_firepower: {
    id: 'endless_firepower',
    name: '无尽火力',
    category: 'attack',
    faction: 'missile',
    rarity: 'epic',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: ['蓄能'],
    stars: {
      1: {
        damage: 16,
        hits: 2,
        perTenChargeDamageBonus: 4,
        effectText: '攻击前，每有10点蓄能，本卡牌伤害+4',
      },
      2: {
        damage: 32,
        hits: 2,
        perTenChargeDamageBonus: 8,
        effectText: '攻击前，每有10点蓄能，本卡牌伤害+8',
      },
      3: {
        damage: 64,
        hits: 2,
        perTenChargeDamageBonus: 16,
        effectText: '攻击前，每有10点蓄能，本卡牌伤害+16',
      },
    },
  },
  momentum_technique: {
    id: 'momentum_technique',
    name: '蓄势技巧',
    category: 'support',
    faction: 'missile',
    rarity: 'legendary',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.legendary,
    keywords: ['积蓄'],
    stars: {
      1: {
        sellSpawnChargeCards: { count: 3, star: 1 },
        effectText: '出售本卡牌时不获得金币，随机获得3张「积蓄」卡牌的1星版本',
      },
      2: {
        sellSpawnChargeCards: { count: 3, star: 2 },
        effectText: '出售本卡牌时不获得金币，随机获得3张「积蓄」卡牌的2星版本',
      },
      3: {
        sellSpawnChargeCards: { count: 3, star: 3 },
        effectText: '出售本卡牌时不获得金币，随机获得3张「积蓄」卡牌的3星版本',
      },
    },
  },

  // ================= 通用卡池 (7张) =================
  power_strike: {
    id: 'power_strike',
    name: '强力打击',
    category: 'attack',
    faction: 'universal',
    rarity: 'common',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: [],
    stars: {
      1: { damage: 27, hits: 2, effectText: '连击数较高的基础攻击卡牌' },
      2: { damage: 54, hits: 2, effectText: '连击数较高的基础攻击卡牌' },
      3: { damage: 108, hits: 2, effectText: '连击数较高的基础攻击卡牌' },
    },
  },
  first_strike: {
    id: 'first_strike',
    name: '抢占先机',
    category: 'attack',
    faction: 'universal',
    rarity: 'common',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: ['开幕'],
    stars: {
      1: { damage: 30, hits: 1, openingSelfDamageBuff: 30, effectText: '开幕：攻击前，本卡牌伤害+30' },
      2: { damage: 60, hits: 1, openingSelfDamageBuff: 60, effectText: '开幕：攻击前，本卡牌伤害+60' },
      3: { damage: 120, hits: 1, openingSelfDamageBuff: 120, effectText: '开幕：攻击前，本卡牌伤害+120' },
    },
  },
  coin_strike: {
    id: 'coin_strike',
    name: '金币打击',
    category: 'attack',
    faction: 'universal',
    rarity: 'rare',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: [],
    stars: {
      1: { damage: 58, hits: 1, preAttackGold: 1, effectText: '攻击前，获得1枚金币' },
      2: { damage: 115, hits: 1, preAttackGold: 2, effectText: '攻击前，获得2枚金币' },
      3: { damage: 230, hits: 1, preAttackGold: 5, effectText: '攻击前，获得5枚金币' },
    },
  },
  appreciate_strike: {
    id: 'appreciate_strike',
    name: '升值打击',
    category: 'attack',
    faction: 'universal',
    rarity: 'rare',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: [],
    stars: {
      1: { damage: 100, hits: 1, onUpgradeGold: 1, effectText: '升星后，获得1枚金币' },
      2: { damage: 200, hits: 1, onUpgradeGold: 2, effectText: '升星后，获得2枚金币' },
      3: { damage: 400, hits: 1, onUpgradeGold: 4, effectText: '升星后，获得4枚金币' },
    },
  },
  upgrade_patch: {
    id: 'upgrade_patch',
    name: '升级补丁',
    category: 'support',
    faction: 'universal',
    rarity: 'epic',
    maxStar: 1,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: [],
    stars: {
      1: {
        upgradeConsumableMaxTargetStar: 1,
        effectText: '可用于升级任意1张1星的卡牌',
      },
    },
  },
  promotion_boost: {
    id: 'promotion_boost',
    name: '晋升激励',
    category: 'support',
    faction: 'universal',
    rarity: 'legendary',
    maxStar: 1,
    buyPrice: RARITY_BUY_PRICE.legendary,
    keywords: [],
    stars: {
      1: {
        upgradeConsumableMaxTargetStar: 2,
        effectText: '可用于升级任意1张2星及以下的卡牌',
      },
    },
  },
  phantom_copy: {
    id: 'phantom_copy',
    name: '幻化复刻',
    category: 'transform',
    faction: 'universal',
    rarity: 'epic',
    maxStar: 3,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: [],
    stars: {
      1: { transformCopyStar: 1, effectText: '战斗开始时，变成上一张卡牌的1星版本' },
      2: { transformCopyStar: 2, effectText: '战斗开始时，变成上一张卡牌的2星版本' },
      3: { transformCopyStar: 3, effectText: '战斗开始时，变成上一张卡牌的3星版本' },
    },
  },
};

export const ALL_CARD_IDS: CardId[] = Object.keys(CARDS) as CardId[];
export const MISSILE_CARD_IDS: CardId[] = ALL_CARD_IDS.filter((id) => CARDS[id].faction === 'missile');
export const UNIVERSAL_CARD_IDS: CardId[] = ALL_CARD_IDS.filter((id) => CARDS[id].faction === 'universal');

export function getCardDef(cardId: CardId): CardDefinition {
  return CARDS[cardId];
}

export function getCardStarStats(cardId: CardId, star: StarLevel): StarStats {
  const def = CARDS[cardId];
  const clamped = Math.min(star, def.maxStar) as StarLevel;
  const stats = def.stars[clamped];
  if (!stats) {
    return def.stars[1]!;
  }
  return stats;
}
