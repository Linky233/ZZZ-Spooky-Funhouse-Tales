import type {
  CardDefinition,
  CardFaction,
  CardId,
  CharacterId,
  Rarity,
  StarLevel,
  StarStats,
} from '../types/game';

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

export const FACTION_META: Record<CardFaction, { label: string; bg: string; text: string }> = {
  universal: { label: '通用', bg: '#d68b2c', text: '#111111' },
  candy: { label: '糖果', bg: '#b4e03b', text: '#111111' },
  tanuki: { label: '狸猫', bg: '#f0b632', text: '#111111' },
  cheer: { label: '助威', bg: '#e27d30', text: '#111111' },
  chain: { label: '连携', bg: '#dc5321', text: '#111111' },
  missile: { label: '飞弹', bg: '#3dd46a', text: '#111111' },
  fireball: { label: '火球', bg: '#da52df', text: '#111111' },
};

export const KEYWORD_GLOSSARY: Record<string, string> = {
  开幕: '卡牌位于首个出战位（1号位）时触发的专属效果。',
  谢幕: '卡牌位于当前阵容最后一个非空出战位时触发的专属效果。',
  蓄能: '菲欧妮「飞弹」流专属累积能量，跨回合永久保留。每拥有 10 点蓄能（向下取整），所有「飞弹」攻击卡牌出手时连击数 +1。',
  积蓄: '指名称包含「积蓄」的飞弹辅助卡牌，包括「动能积蓄」（70%概率）与「精准积蓄」（30%概率）。',
  动能积蓄: '飞弹流核心供能卡，出售时不获得金币，改为直接增加蓄能值（1~4星分别 +3/+6/+12/+24）。',
  力量: '提升所有攻击卡牌的单次连击伤害，每层力量+1最终伤害，回合结束时清空（「狸猫巨人」提供的永久力量跨回合保留）。',
  欢呼: '提升下一张攻击卡牌造成的总伤害，每层欢呼+10%总伤害，攻击后全部消耗，回合结束时清空。',
  连携: '上一张卡牌为「连携」卡牌时，能够触发额外效果。',
  小火苗: '火球流基础衍生攻击卡（50×1），升星后直接进化为 1 星「新生之焰」。',
  新生之焰: '火球流进阶进化攻击卡（100×1），升星后直接进化为 1 星「燎原之火」。',
  燎原之火: '火球流终极核心攻击卡，本场战斗每打出过 1 张「燎原之火」，后续「燎原之火」与「狂暴火焰」伤害大幅倍增。',
};

/**
 * Builds the 4★ StarStats automatically for standard 3★ combat cards in「惊吓狂欢」:
 * Keeps 3★ base panel and combat triggers, adding `extraCastCount: 1` and `\n额外释放一次！`
 * (or replacing pure `升星后` upgrade text on max-star cards like 火焰瓶 / 升值打击).
 */
function withCarnival4Star(def: CardDefinition): CardDefinition {
  if (def.maxStar < 4 || def.stars[4] || !def.stars[3]) {
    return def;
  }
  const s3 = def.stars[3];
  const isPureUpgradeAttack =
    def.category === 'attack' &&
    (s3.onUpgradeGold !== undefined || s3.onUpgradeSpawnCards !== undefined);

  const baseText = isPureUpgradeAttack ? '造成伤害的基础攻击卡牌' : s3.effectText;
  const s4: StarStats = {
    ...s3,
    onUpgradeGold: undefined,
    onUpgradeSpawnCards: undefined,
    extraCastCount: 1,
    effectText: `${baseText}\n额外释放一次！`,
  };

  return {
    ...def,
    stars: {
      ...def.stars,
      4: s4,
    },
  };
}

const RAW_CARDS: Record<CardId, CardDefinition> = {
  // ================= 通用卡池 (7张) =================
  power_strike: {
    id: 'power_strike',
    name: '强力打击',
    category: 'attack',
    faction: 'universal',
    rarity: 'common',
    maxStar: 4,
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
    maxStar: 4,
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
    maxStar: 4,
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
    maxStar: 4,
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
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: [],
    stars: {
      1: { transformCopyStar: 1, effectText: '战斗开始时，变成上一张卡牌的1星版本' },
      2: { transformCopyStar: 2, effectText: '战斗开始时，变成上一张卡牌的2星版本' },
      3: { transformCopyStar: 3, effectText: '战斗开始时，变成上一张卡牌的3星版本' },
      4: { transformCopyStar: 4, effectText: '战斗开始时，变成上一张卡牌的4星版本' },
    },
  },

  // ================= 柚叶 · 糖果流 (9张) =================
  hard_candy: {
    id: 'hard_candy',
    name: '硬糖弹',
    category: 'attack',
    faction: 'candy',
    owner: 'yuzuha',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: [],
    stars: {
      1: { damage: 50, hits: 1, effectText: '造成伤害的基础攻击卡牌' },
      2: { damage: 100, hits: 1, effectText: '造成伤害的基础攻击卡牌' },
      3: { damage: 200, hits: 1, effectText: '造成伤害的基础攻击卡牌' },
    },
  },
  gem_candy: {
    id: 'gem_candy',
    name: '宝石糖弹',
    category: 'attack',
    faction: 'candy',
    owner: 'yuzuha',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: [],
    stars: {
      1: {
        damage: 25,
        hits: 1,
        nextSlotDamageFlat: { faction: 'candy', amount: 25 },
        effectText: '若下一张卡牌是「糖果」攻击卡牌，使其伤害+25',
      },
      2: {
        damage: 50,
        hits: 1,
        nextSlotDamageFlat: { faction: 'candy', amount: 50 },
        effectText: '若下一张卡牌是「糖果」攻击卡牌，使其伤害+50',
      },
      3: {
        damage: 100,
        hits: 1,
        nextSlotDamageFlat: { faction: 'candy', amount: 100 },
        effectText: '若下一张卡牌是「糖果」攻击卡牌，使其伤害+100',
      },
    },
  },
  lava_candy: {
    id: 'lava_candy',
    name: '流心糖弹',
    category: 'attack',
    faction: 'candy',
    owner: 'yuzuha',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: ['谢幕'],
    stars: {
      1: { damage: 12, hits: 2, closingSelfDamageBuff: 24, effectText: '谢幕：攻击前，本卡牌伤害+24' },
      2: { damage: 24, hits: 2, closingSelfDamageBuff: 49, effectText: '谢幕：攻击前，本卡牌伤害+49' },
      3: { damage: 49, hits: 2, closingSelfDamageBuff: 98, effectText: '谢幕：攻击前，本卡牌伤害+98' },
    },
  },
  candy_party: {
    id: 'candy_party',
    name: '糖果派对',
    category: 'support',
    faction: 'candy',
    owner: 'yuzuha',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: [],
    stars: {
      1: {
        supportFactionDamageBuff: { faction: 'candy', amount: 33 },
        effectText: '使所有「糖果」攻击卡牌伤害+33',
      },
      2: {
        supportFactionDamageBuff: { faction: 'candy', amount: 66 },
        effectText: '使所有「糖果」攻击卡牌伤害+66',
      },
      3: {
        supportFactionDamageBuff: { faction: 'candy', amount: 132 },
        effectText: '使所有「糖果」攻击卡牌伤害+132',
      },
    },
  },
  scream_candy: {
    id: 'scream_candy',
    name: '惊叫糖弹',
    category: 'attack',
    faction: 'candy',
    owner: 'yuzuha',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: [],
    stars: {
      1: { damage: 46, hits: 1, preAttackSelfPctBuff: 1.0, effectText: '攻击前，本卡牌伤害+100%' },
      2: { damage: 61, hits: 1, preAttackSelfPctBuff: 2.0, effectText: '攻击前，本卡牌伤害+200%' },
      3: { damage: 92, hits: 1, preAttackSelfPctBuff: 3.0, effectText: '攻击前，本卡牌伤害+300%' },
    },
  },
  candy_barrage: {
    id: 'candy_barrage',
    name: '糖果连弹',
    category: 'attack',
    faction: 'candy',
    owner: 'yuzuha',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: [],
    stars: {
      1: {
        damage: 50,
        hits: 1,
        perPriorFactionPctBuff: { faction: 'candy', pct: 0.33 },
        effectText: '攻击前，你每打出过一张「糖果」卡牌，本卡牌伤害+33%',
      },
      2: {
        damage: 67,
        hits: 1,
        perPriorFactionPctBuff: { faction: 'candy', pct: 0.66 },
        effectText: '攻击前，你每打出过一张「糖果」卡牌，本卡牌伤害+66%',
      },
      3: {
        damage: 100,
        hits: 1,
        perPriorFactionPctBuff: { faction: 'candy', pct: 1.0 },
        effectText: '攻击前，你每打出过一张「糖果」卡牌，本卡牌伤害+100%',
      },
    },
  },
  charge_candy: {
    id: 'charge_candy',
    name: '蓄能糖弹',
    category: 'attack',
    faction: 'candy',
    owner: 'yuzuha',
    rarity: 'epic',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: [],
    stars: {
      1: {
        damage: 79,
        hits: 1,
        passSelfDamageToNextAttack: true,
        effectText: '攻击前，若下一张卡牌是攻击卡牌，将本卡牌的伤害传递给它',
      },
      2: {
        damage: 158,
        hits: 1,
        passSelfDamageToNextAttack: true,
        effectText: '攻击前，若下一张卡牌是攻击卡牌，将本卡牌的伤害传递给它',
      },
      3: {
        damage: 315,
        hits: 1,
        passSelfDamageToNextAttack: true,
        effectText: '攻击前，若下一张卡牌是攻击卡牌，将本卡牌的伤害传递给它',
      },
    },
  },
  overload_candy: {
    id: 'overload_candy',
    name: '过载糖弹',
    category: 'attack',
    faction: 'candy',
    owner: 'yuzuha',
    rarity: 'epic',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: [],
    stars: {
      1: {
        damage: 75,
        hits: 1,
        nextSlotDamagePct: { faction: 'candy', pct: 0.75 },
        effectText: '若下一张卡牌是「糖果」攻击卡牌，使其伤害+75%',
      },
      2: {
        damage: 150,
        hits: 1,
        nextSlotDamagePct: { faction: 'candy', pct: 1.5 },
        effectText: '若下一张卡牌是「糖果」攻击卡牌，使其伤害+150%',
      },
      3: {
        damage: 300,
        hits: 1,
        nextSlotDamagePct: { faction: 'candy', pct: 3.0 },
        effectText: '若下一张卡牌是「糖果」攻击卡牌，使其伤害+300%',
      },
    },
  },
  candy_feast: {
    id: 'candy_feast',
    name: '糖果盛宴',
    category: 'support',
    faction: 'candy',
    owner: 'yuzuha',
    rarity: 'legendary',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.legendary,
    keywords: ['开幕'],
    stars: {
      1: {
        supportFactionDamagePct: { faction: 'candy', pct: 0.5, openingPct: 0.66 },
        effectText: '使所有「糖果」攻击卡牌伤害+50%\n开幕：改为+66%',
      },
      2: {
        supportFactionDamagePct: { faction: 'candy', pct: 1.0, openingPct: 1.32 },
        effectText: '使所有「糖果」攻击卡牌伤害+100%\n开幕：改为+132%',
      },
      3: {
        supportFactionDamagePct: { faction: 'candy', pct: 2.0, openingPct: 2.66 },
        effectText: '使所有「糖果」攻击卡牌伤害+200%\n开幕：改为+266%',
      },
    },
  },

  // ================= 柚叶 · 狸猫流 (9张) =================
  tanuki_claw: {
    id: 'tanuki_claw',
    name: '狸猫利爪',
    category: 'attack',
    faction: 'tanuki',
    owner: 'yuzuha',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: ['力量'],
    stars: {
      1: { damage: 38, hits: 1, preAttackPowerGain: 10, effectText: '攻击前，力量+10' },
      2: { damage: 75, hits: 1, preAttackPowerGain: 20, effectText: '攻击前，力量+20' },
      3: { damage: 150, hits: 1, preAttackPowerGain: 40, effectText: '攻击前，力量+40' },
    },
  },
  tanuki_hat: {
    id: 'tanuki_hat',
    name: '狸猫飞帽',
    category: 'attack',
    faction: 'tanuki',
    owner: 'yuzuha',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: [],
    stars: {
      1: { damage: 17, hits: 3, effectText: '连击数较高的基础攻击卡牌' },
      2: { damage: 33, hits: 3, effectText: '连击数较高的基础攻击卡牌' },
      3: { damage: 67, hits: 3, effectText: '连击数较高的基础攻击卡牌' },
    },
  },
  tanuki_drink: {
    id: 'tanuki_drink',
    name: '狸猫特调',
    category: 'attack',
    faction: 'tanuki',
    owner: 'yuzuha',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: ['开幕', '力量'],
    stars: {
      1: { damage: 50, hits: 1, openingPowerGain: 10, effectText: '开幕：攻击前，力量+10' },
      2: { damage: 100, hits: 1, openingPowerGain: 20, effectText: '开幕：攻击前，力量+20' },
      3: { damage: 200, hits: 1, openingPowerGain: 40, effectText: '开幕：攻击前，力量+40' },
    },
  },
  tanuki_giant: {
    id: 'tanuki_giant',
    name: '狸猫巨人',
    category: 'attack',
    faction: 'tanuki',
    owner: 'yuzuha',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: ['力量'],
    stars: {
      1: { damage: 25, hits: 1, preAttackPermanentPowerGain: 4, effectText: '攻击前，本局对战力量永久+4' },
      2: { damage: 50, hits: 1, preAttackPermanentPowerGain: 8, effectText: '攻击前，本局对战力量永久+8' },
      3: { damage: 100, hits: 1, preAttackPermanentPowerGain: 15, effectText: '攻击前，本局对战力量永久+15' },
    },
  },
  tanuki_trick: {
    id: 'tanuki_trick',
    name: '狸猫戏法',
    category: 'attack',
    faction: 'tanuki',
    owner: 'yuzuha',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: ['力量'],
    stars: {
      1: { damage: 25, hits: 1, hitsPerPowerThreshold: 15, effectText: '攻击前，每有15点力量，本卡牌连击数+1' },
      2: { damage: 50, hits: 1, hitsPerPowerThreshold: 15, effectText: '攻击前，每有15点力量，本卡牌连击数+1' },
      3: { damage: 100, hits: 1, hitsPerPowerThreshold: 15, effectText: '攻击前，每有15点力量，本卡牌连击数+1' },
    },
  },
  tanuki_double: {
    id: 'tanuki_double',
    name: '倍化之「狸」',
    category: 'support',
    faction: 'tanuki',
    owner: 'yuzuha',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: ['力量'],
    stars: {
      1: { multiplyCurrentPowerPct: 0.2, effectText: '使你当前的力量+20%' },
      2: { multiplyCurrentPowerPct: 0.4, effectText: '使你当前的力量+40%' },
      3: { multiplyCurrentPowerPct: 0.8, effectText: '使你当前的力量+80%' },
    },
  },
  tanuki_secret: {
    id: 'tanuki_secret',
    name: '狸猫秘术',
    category: 'support',
    faction: 'tanuki',
    owner: 'yuzuha',
    rarity: 'epic',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: ['力量'],
    stars: {
      1: { grantAttackPrePower: 10, effectText: '使所有攻击卡牌获得「攻击前，力量+10」' },
      2: { grantAttackPrePower: 20, effectText: '使所有攻击卡牌获得「攻击前，力量+20」' },
      3: { grantAttackPrePower: 40, effectText: '使所有攻击卡牌获得「攻击前，力量+40」' },
    },
  },
  tanuki_magic: {
    id: 'tanuki_magic',
    name: '魔法之「狸」',
    category: 'support',
    faction: 'tanuki',
    owner: 'yuzuha',
    rarity: 'epic',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: ['力量', '开幕'],
    stars: {
      1: {
        powerGainAmpPct: { base: 0.2, opening: 0.25 },
        effectText: '每次获得力量时，额外获得20%\n开幕：改为25%',
      },
      2: {
        powerGainAmpPct: { base: 0.4, opening: 0.5 },
        effectText: '每次获得力量时，额外获得40%\n开幕：改为50%',
      },
      3: {
        powerGainAmpPct: { base: 0.8, opening: 1.0 },
        effectText: '每次获得力量时，额外获得80%\n开幕：改为100%',
      },
    },
  },
  tanuki_cheer: {
    id: 'tanuki_cheer',
    name: '声援之「狸」',
    category: 'attack',
    faction: 'tanuki',
    owner: 'yuzuha',
    rarity: 'legendary',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.legendary,
    keywords: ['力量'],
    stars: {
      1: { damage: 10, hits: 5, perTenPowerDamageBonus: 8, effectText: '攻击前，每有10点力量，本卡牌伤害+8' },
      2: { damage: 20, hits: 5, perTenPowerDamageBonus: 15, effectText: '攻击前，每有10点力量，本卡牌伤害+15' },
      3: { damage: 40, hits: 5, perTenPowerDamageBonus: 30, effectText: '攻击前，每有10点力量，本卡牌伤害+30' },
    },
  },

  // ================= 铃 · 助威流 (9张) =================
  movie_cheer: {
    id: 'movie_cheer',
    name: '观影喝彩',
    category: 'support',
    faction: 'cheer',
    owner: 'belle',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: ['欢呼'],
    stars: {
      1: { cheerGain: 5, effectText: '欢呼+5' },
      2: { cheerGain: 10, effectText: '欢呼+10' },
      3: { cheerGain: 20, effectText: '欢呼+20' },
    },
  },
  mod_power: {
    id: 'mod_power',
    name: '改装之力',
    category: 'support',
    faction: 'cheer',
    owner: 'belle',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: ['开幕', '欢呼'],
    stars: {
      1: { openingCheerGain: 6, effectText: '开幕：欢呼+6' },
      2: { openingCheerGain: 12, effectText: '开幕：欢呼+12' },
      3: { openingCheerGain: 24, effectText: '开幕：欢呼+24' },
    },
  },
  barrel_treasure: {
    id: 'barrel_treasure',
    name: '桶之秘藏',
    category: 'attack',
    faction: 'cheer',
    owner: 'belle',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: ['谢幕'],
    stars: {
      1: { damage: 26, hits: 1, closingSelfDamageBuff: 26, effectText: '谢幕：攻击前，本卡牌伤害+26' },
      2: { damage: 53, hits: 1, closingSelfDamageBuff: 53, effectText: '谢幕：攻击前，本卡牌伤害+53' },
      3: { damage: 105, hits: 1, closingSelfDamageBuff: 105, effectText: '谢幕：攻击前，本卡牌伤害+105' },
    },
  },
  idol_support: {
    id: 'idol_support',
    name: '偶像声援',
    category: 'support',
    faction: 'cheer',
    owner: 'belle',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: ['欢呼'],
    stars: {
      1: { cheerGain: 10, effectText: '欢呼+10' },
      2: { cheerGain: 20, effectText: '欢呼+20' },
      3: { cheerGain: 40, effectText: '欢呼+40' },
    },
  },
  koi_ramen: {
    id: 'koi_ramen',
    name: '锦鲤拉面',
    category: 'support',
    faction: 'cheer',
    owner: 'belle',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: ['欢呼'],
    stars: {
      1: { perPriorSupportCheerGain: 3, effectText: '每打出过一张辅助卡牌，欢呼+3' },
      2: { perPriorSupportCheerGain: 5, effectText: '每打出过一张辅助卡牌，欢呼+5' },
      3: { perPriorSupportCheerGain: 10, effectText: '每打出过一张辅助卡牌，欢呼+10' },
    },
  },
  tinman_special: {
    id: 'tinman_special',
    name: '汀曼特调',
    category: 'attack',
    faction: 'cheer',
    owner: 'belle',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: ['欢呼'],
    stars: {
      1: { damage: 50, hits: 1, perTenCheerDamageBonus: 4, effectText: '攻击前，每有10层欢呼，本卡牌伤害+4' },
      2: { damage: 100, hits: 1, perTenCheerDamageBonus: 8, effectText: '攻击前，每有10层欢呼，本卡牌伤害+8' },
      3: { damage: 200, hits: 1, perTenCheerDamageBonus: 16, effectText: '攻击前，每有10层欢呼，本卡牌伤害+16' },
    },
  },
  hotpot_power: {
    id: 'hotpot_power',
    name: '火锅的力量',
    category: 'attack',
    faction: 'cheer',
    owner: 'belle',
    rarity: 'epic',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: ['欢呼'],
    stars: {
      1: { damage: 150, hits: 1, refundCheerAfterAttack: true, effectText: '攻击后返还所有消耗的欢呼' },
      2: { damage: 300, hits: 1, refundCheerAfterAttack: true, effectText: '攻击后返还所有消耗的欢呼' },
      3: { damage: 600, hits: 1, refundCheerAfterAttack: true, effectText: '攻击后返还所有消耗的欢呼' },
    },
  },
  lucky_encore: {
    id: 'lucky_encore',
    name: '好运安可',
    category: 'support',
    faction: 'cheer',
    owner: 'belle',
    rarity: 'epic',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: [],
    stars: {
      1: { nextSupportExtraCasts: 1, effectText: '若下一张卡牌是辅助卡牌，令其释放次数+1' },
      2: { nextSupportExtraCasts: 2, effectText: '若下一张卡牌是辅助卡牌，令其释放次数+2' },
      3: { nextSupportExtraCasts: 4, effectText: '若下一张卡牌是辅助卡牌，令其释放次数+4' },
    },
  },
  best_manager: {
    id: 'best_manager',
    name: '最好的店长！',
    category: 'support',
    faction: 'cheer',
    owner: 'belle',
    rarity: 'legendary',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.legendary,
    keywords: ['欢呼'],
    stars: {
      1: { cheerDamageRateBonus: 0.02, effectText: '令每层欢呼提供的伤害加成+2%' },
      2: { cheerDamageRateBonus: 0.04, effectText: '令每层欢呼提供的伤害加成+4%' },
      3: { cheerDamageRateBonus: 0.08, effectText: '令每层欢呼提供的伤害加成+8%' },
    },
  },

  // ================= 铃 · 连携流 (9张) =================
  assist_alice: {
    id: 'assist_alice',
    name: '支援·爱丽丝',
    category: 'attack',
    faction: 'chain',
    owner: 'belle',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    assistAgent: 'alice',
    keywords: [],
    stars: {
      1: { damage: 15, hits: 3, effectText: '连击数较高的基础攻击卡牌' },
      2: { damage: 31, hits: 3, effectText: '连击数较高的基础攻击卡牌' },
      3: { damage: 62, hits: 3, effectText: '连击数较高的基础攻击卡牌' },
    },
  },
  assist_liuyin: {
    id: 'assist_liuyin',
    name: '支援·琉音',
    category: 'attack',
    faction: 'chain',
    owner: 'belle',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    assistAgent: 'liuyin',
    keywords: ['连携'],
    stars: {
      1: { damage: 25, hits: 1, chainLastAttackDamageFlat: 25, effectText: '连携：攻击前，令末位攻击卡牌的伤害+25' },
      2: { damage: 50, hits: 1, chainLastAttackDamageFlat: 50, effectText: '连携：攻击前，令末位攻击卡牌的伤害+50' },
      3: { damage: 100, hits: 1, chainLastAttackDamageFlat: 100, effectText: '连携：攻击前，令末位攻击卡牌的伤害+100' },
    },
  },
  assist_anby: {
    id: 'assist_anby',
    name: '支援·安比',
    category: 'attack',
    faction: 'chain',
    owner: 'belle',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    assistAgent: 'anby',
    keywords: ['开幕'],
    stars: {
      1: { damage: 25, hits: 1, openingLastAttackPctBuff: 0.25, effectText: '开幕：攻击前，令末位攻击卡牌伤害+25%' },
      2: { damage: 50, hits: 1, openingLastAttackPctBuff: 0.5, effectText: '开幕：攻击前，令末位攻击卡牌伤害+50%' },
      3: { damage: 100, hits: 1, openingLastAttackPctBuff: 1.0, effectText: '开幕：攻击前，令末位攻击卡牌伤害+100%' },
    },
  },
  assist_yuzuha: {
    id: 'assist_yuzuha',
    name: '支援·柚叶',
    category: 'attack',
    faction: 'chain',
    owner: 'belle',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    assistAgent: 'yuzuha',
    keywords: ['连携'],
    stars: {
      1: {
        damage: 26,
        hits: 1,
        chainRandomOtherAttacksHitsBuff: { targetCount: 1, hits: 1 },
        effectText: '连携：使随机1张其他攻击卡牌连击数+1',
      },
      2: {
        damage: 53,
        hits: 1,
        chainRandomOtherAttacksHitsBuff: { targetCount: 2, hits: 1 },
        effectText: '连携：使随机2张其他攻击卡牌连击数+1',
      },
      3: {
        damage: 105,
        hits: 1,
        chainRandomOtherAttacksHitsBuff: { targetCount: 4, hits: 1 },
        effectText: '连携：使随机4张其他攻击卡牌连击数+1',
      },
    },
  },
  assist_phoenix: {
    id: 'assist_phoenix',
    name: '支援·菲欧妮',
    category: 'attack',
    faction: 'chain',
    owner: 'belle',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    assistAgent: 'phoenix',
    keywords: ['谢幕', '连携'],
    stars: {
      1: { damage: 14, hits: 1, closingPerChainHitsBuff: 1, effectText: '谢幕：攻击前，你每触发过一次连携，本卡牌连击数+1' },
      2: { damage: 28, hits: 1, closingPerChainHitsBuff: 1, effectText: '谢幕：攻击前，你每触发过一次连携，本卡牌连击数+1' },
      3: { damage: 56, hits: 1, closingPerChainHitsBuff: 1, effectText: '谢幕：攻击前，你每触发过一次连携，本卡牌连击数+1' },
    },
  },
  assist_nekomata: {
    id: 'assist_nekomata',
    name: '支援·猫又',
    category: 'attack',
    faction: 'chain',
    owner: 'belle',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    assistAgent: 'nekomata',
    keywords: ['连携'],
    stars: {
      1: {
        damage: 50,
        hits: 1,
        chainPerPriorChainLastAttackDamage: 12,
        effectText: '连携：攻击前，你每触发过一次连携，末位攻击卡牌伤害+12',
      },
      2: {
        damage: 100,
        hits: 1,
        chainPerPriorChainLastAttackDamage: 25,
        effectText: '连携：攻击前，你每触发过一次连携，末位攻击卡牌伤害+25',
      },
      3: {
        damage: 200,
        hits: 1,
        chainPerPriorChainLastAttackDamage: 50,
        effectText: '连携：攻击前，你每触发过一次连携，末位攻击卡牌伤害+50',
      },
    },
  },
  assist_billy: {
    id: 'assist_billy',
    name: '支援·比利',
    category: 'attack',
    faction: 'chain',
    owner: 'belle',
    rarity: 'epic',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.epic,
    assistAgent: 'billy',
    keywords: ['连携'],
    stars: {
      1: { damage: 50, hits: 1, chainLastAttackHitsBuff: 1, effectText: '连携：攻击前，令末位攻击卡牌连击数+1' },
      2: { damage: 100, hits: 1, chainLastAttackHitsBuff: 2, effectText: '连携：攻击前，令末位攻击卡牌连击数+2' },
      3: { damage: 200, hits: 1, chainLastAttackHitsBuff: 4, effectText: '连携：攻击前，令末位攻击卡牌连击数+4' },
    },
  },
  assist_call: {
    id: 'assist_call',
    name: '支援号召',
    category: 'support',
    faction: 'chain',
    owner: 'belle',
    rarity: 'epic',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: ['连携'],
    stars: {
      1: { nextCardExtraChainTriggers: 1, effectText: '下一张卡牌若触发连携，则触发次数+1' },
      2: { nextCardExtraChainTriggers: 2, effectText: '下一张卡牌若触发连携，则触发次数+2' },
      3: { nextCardExtraChainTriggers: 4, effectText: '下一张卡牌若触发连携，则触发次数+4' },
    },
  },
  best_partner: {
    id: 'best_partner',
    name: '最佳拍档!',
    category: 'support',
    faction: 'chain',
    owner: 'belle',
    rarity: 'legendary',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.legendary,
    keywords: ['连携'],
    stars: {
      1: {
        grantExtraChainTriggers: { scope: 'random_2', amount: 1 },
        effectText: '使随机2张卡牌的连携触发次数+1',
      },
      2: {
        grantExtraChainTriggers: { scope: 'all', amount: 1 },
        effectText: '使所有卡牌的连携触发次数+1',
      },
      3: {
        grantExtraChainTriggers: { scope: 'all', amount: 2 },
        effectText: '使所有卡牌的连携触发次数+2',
      },
    },
  },

  // ================= 菲欧妮 · 飞弹流 (9张) =================
  missile_salvo: {
    id: 'missile_salvo',
    name: '飞弹连射',
    category: 'attack',
    faction: 'missile',
    owner: 'phoenix',
    rarity: 'common',
    maxStar: 4,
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
    owner: 'phoenix',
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
    owner: 'phoenix',
    rarity: 'common',
    maxStar: 4,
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
    owner: 'phoenix',
    rarity: 'rare',
    maxStar: 4,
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
    owner: 'phoenix',
    rarity: 'rare',
    maxStar: 4,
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
    owner: 'phoenix',
    rarity: 'rare',
    maxStar: 4,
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
    owner: 'phoenix',
    rarity: 'epic',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.epic,
    isChargeCard: true,
    keywords: ['蓄能'],
    stars: {
      1: { sellChargePercent: 0.16, effectText: '出售本卡牌时不获得金币，改为蓄能+16%' },
      2: { sellChargePercent: 0.35, effectText: '出售本卡牌时不获得金币，改为蓄能+35%' },
      3: { sellChargePercent: 0.81, effectText: '出售本卡牌时不获得金币，改为蓄能+81%' },
      4: { sellChargePercent: 1.62, effectText: '出售本卡牌时不获得金币，改为蓄能+162%' },
    },
  },
  endless_firepower: {
    id: 'endless_firepower',
    name: '无尽火力',
    category: 'attack',
    faction: 'missile',
    owner: 'phoenix',
    rarity: 'epic',
    maxStar: 4,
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
    owner: 'phoenix',
    rarity: 'legendary',
    maxStar: 4,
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
      4: {
        sellSpawnChargeCards: { count: 6, star: 3 },
        effectText: '出售本卡牌时不获得金币，随机获得6张「积蓄」卡牌的3星版本',
      },
    },
  },

  // ================= 菲欧妮 · 火球流 (9张) =================
  scorch_lava: {
    id: 'scorch_lava',
    name: '灼热',
    category: 'attack',
    faction: 'fireball',
    owner: 'phoenix',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: ['谢幕'],
    stars: {
      1: {
        damage: 18,
        hits: 1,
        closingSelfDamageBuff: 10,
        closingSelfHitsBuff: 1,
        effectText: '谢幕：攻击前，本卡牌伤害+10，连击数+1',
      },
      2: {
        damage: 36,
        hits: 1,
        closingSelfDamageBuff: 20,
        closingSelfHitsBuff: 1,
        effectText: '谢幕：攻击前，本卡牌伤害+20，连击数+1',
      },
      3: {
        damage: 73,
        hits: 1,
        closingSelfDamageBuff: 40,
        closingSelfHitsBuff: 1,
        effectText: '谢幕：攻击前，本卡牌伤害+40，连击数+1',
      },
    },
  },
  fire_bottle: {
    id: 'fire_bottle',
    name: '火焰瓶',
    category: 'attack',
    faction: 'fireball',
    owner: 'phoenix',
    rarity: 'common',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.common,
    keywords: ['小火苗'],
    stars: {
      1: {
        damage: 33,
        hits: 1,
        onUpgradeSpawnCards: { cardId: 'tiny_flame', star: 1, count: 1 },
        effectText: '升星后，获得1张「小火苗」的1星版本',
      },
      2: {
        damage: 66,
        hits: 1,
        onUpgradeSpawnCards: { cardId: 'tiny_flame', star: 1, count: 2 },
        effectText: '升星后，获得2张「小火苗」的1星版本',
      },
      3: {
        damage: 132,
        hits: 1,
        onUpgradeSpawnCards: { cardId: 'tiny_flame', star: 1, count: 4 },
        effectText: '升星后，获得4张「小火苗」的1星版本',
      },
    },
  },
  tiny_flame: {
    id: 'tiny_flame',
    name: '小火苗',
    category: 'attack',
    faction: 'fireball',
    owner: 'phoenix',
    rarity: 'common',
    maxStar: 1,
    buyPrice: RARITY_BUY_PRICE.common,
    evolveTo: { cardId: 'newborn_flame', star: 1 },
    keywords: ['新生之焰'],
    stars: {
      1: {
        damage: 50,
        hits: 1,
        effectText: '升星后，本卡牌变为「新生之焰」的1星版本',
      },
    },
  },
  newborn_flame: {
    id: 'newborn_flame',
    name: '新生之焰',
    category: 'attack',
    faction: 'fireball',
    owner: 'phoenix',
    rarity: 'rare',
    maxStar: 1,
    buyPrice: RARITY_BUY_PRICE.rare,
    shopPoolExclude: true,
    evolveTo: { cardId: 'prairie_fire', star: 1 },
    keywords: ['燎原之火'],
    stars: {
      1: {
        damage: 100,
        hits: 1,
        effectText: '升星后，本卡牌变为「燎原之火」的1星版本',
      },
    },
  },
  flame_fusion: {
    id: 'flame_fusion',
    name: '熔合',
    category: 'support',
    faction: 'fireball',
    owner: 'phoenix',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: ['开幕'],
    stars: {
      1: {
        openingFactionDamageBuff: { faction: 'fireball', amount: 50 },
        effectText: '开幕：使所有「火球」攻击卡牌伤害+50',
      },
      2: {
        openingFactionDamageBuff: { faction: 'fireball', amount: 100 },
        effectText: '开幕：使所有「火球」攻击卡牌伤害+100',
      },
      3: {
        openingFactionDamageBuff: { faction: 'fireball', amount: 200 },
        effectText: '开幕：使所有「火球」攻击卡牌伤害+200',
      },
    },
  },
  revive_spark: {
    id: 'revive_spark',
    name: '焕生火苗',
    category: 'support',
    faction: 'fireball',
    owner: 'phoenix',
    rarity: 'rare',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.rare,
    keywords: [],
    stars: {
      1: {
        nextSlotHitsBuff: { faction: 'fireball', hits: 1 },
        effectText: '若下一张卡牌是「火球」攻击卡牌，使其连击数+1',
      },
      2: {
        nextSlotHitsBuff: { faction: 'fireball', hits: 2 },
        effectText: '若下一张卡牌是「火球」攻击卡牌，使其连击数+2',
      },
      3: {
        nextSlotHitsBuff: { faction: 'fireball', hits: 4 },
        effectText: '若下一张卡牌是「火球」攻击卡牌，使其连击数+4',
      },
    },
  },
  prairie_fire: {
    id: 'prairie_fire',
    name: '燎原之火',
    category: 'attack',
    faction: 'fireball',
    owner: 'phoenix',
    rarity: 'epic',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: ['燎原之火'],
    stars: {
      1: {
        damage: 100,
        hits: 1,
        perPriorCardPctBuff: { cardId: 'prairie_fire', pct: 1.0 },
        effectText: '每打出过1张「燎原之火」，本卡牌伤害+100%',
      },
      2: {
        damage: 200,
        hits: 1,
        perPriorCardPctBuff: { cardId: 'prairie_fire', pct: 2.0 },
        effectText: '每打出过1张「燎原之火」，本卡牌伤害+200%',
      },
      3: {
        damage: 400,
        hits: 1,
        perPriorCardPctBuff: { cardId: 'prairie_fire', pct: 4.0 },
        effectText: '每打出过1张「燎原之火」，本卡牌伤害+400%',
      },
    },
  },
  phantom_fire: {
    id: 'phantom_fire',
    name: '幻化之火',
    category: 'transform',
    faction: 'fireball',
    owner: 'phoenix',
    rarity: 'epic',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.epic,
    keywords: [],
    stars: {
      1: { transformCopyLastStar: 1, effectText: '回合开始时，变成末位卡牌的1星版本' },
      2: { transformCopyLastStar: 2, effectText: '回合开始时，变成末位卡牌的2星版本' },
      3: { transformCopyLastStar: 3, effectText: '回合开始时，变成末位卡牌的3星版本' },
      4: { transformCopyLastStar: 4, effectText: '回合开始时，变成末位卡牌的4星版本' },
    },
  },
  raging_fire: {
    id: 'raging_fire',
    name: '狂暴火焰',
    category: 'attack',
    faction: 'fireball',
    owner: 'phoenix',
    rarity: 'legendary',
    maxStar: 4,
    buyPrice: RARITY_BUY_PRICE.legendary,
    keywords: ['燎原之火'],
    stars: {
      1: {
        damage: 100,
        hits: 1,
        perPriorCardExpMult: { cardId: 'prairie_fire', mult: 1.5 },
        effectText: '攻击前，每打出过一张「燎原之火」，本卡牌伤害×1.5',
      },
      2: {
        damage: 200,
        hits: 1,
        perPriorCardExpMult: { cardId: 'prairie_fire', mult: 2.0 },
        effectText: '攻击前，每打出过一张「燎原之火」，本卡牌伤害×2',
      },
      3: {
        damage: 400,
        hits: 1,
        perPriorCardExpMult: { cardId: 'prairie_fire', mult: 3.0 },
        effectText: '攻击前，每打出过一张「燎原之火」，本卡牌伤害×3',
      },
    },
  },
};

export const CARDS: Record<CardId, CardDefinition> = Object.fromEntries(
  (Object.entries(RAW_CARDS) as Array<[CardId, CardDefinition]>).map(([id, def]) => [
    id,
    withCarnival4Star(def),
  ]),
) as Record<CardId, CardDefinition>;

export const ALL_CARD_IDS: CardId[] = Object.keys(CARDS) as CardId[];
export const UNIVERSAL_CARD_IDS: CardId[] = ALL_CARD_IDS.filter((id) => CARDS[id].faction === 'universal');
export const MISSILE_CARD_IDS: CardId[] = ALL_CARD_IDS.filter((id) => CARDS[id].faction === 'missile');

export function getCardsByFaction(faction: CardFaction): CardId[] {
  return ALL_CARD_IDS.filter((id) => CARDS[id].faction === faction);
}

export function getCardsByCharacter(characterId: CharacterId): CardId[] {
  return ALL_CARD_IDS.filter((id) => CARDS[id].owner === characterId);
}

export function getCardDef(cardId: CardId): CardDefinition {
  return CARDS[cardId];
}

export function getCardStarStats(cardId: CardId, star: StarLevel): StarStats {
  const def = CARDS[cardId];
  const clamped = Math.min(star, def.maxStar) as StarLevel;
  const stats = def.stars[clamped];
  if (!stats) {
    return def.stars[3] ?? def.stars[1]!;
  }
  return stats;
}

/**
 * Returns the maximum star level normally previewed in standard Codex (1 or 3),
 * whereas `def.maxStar` is 4 in「惊吓狂欢」for mergeable cards.
 */
export function getCodexBaseMaxStar(cardId: CardId): StarLevel {
  const def = CARDS[cardId];
  return def.maxStar === 1 ? 1 : 3;
}
