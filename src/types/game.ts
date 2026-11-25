export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export type CardCategory = 'attack' | 'support' | 'transform';

export type CardFaction = 'missile' | 'universal';

export type StarLevel = 1 | 2 | 3 | 4;

export type CardId =
  // 菲欧妮 · 飞弹流 (9)
  | 'missile_salvo'
  | 'kinetic_charge'
  | 'energy_directive'
  | 'extra_harvest'
  | 'pursuit_directive'
  | 'damage_convert'
  | 'precision_charge'
  | 'endless_firepower'
  | 'momentum_technique'
  // 通用卡池 (7)
  | 'power_strike'
  | 'first_strike'
  | 'coin_strike'
  | 'appreciate_strike'
  | 'upgrade_patch'
  | 'promotion_boost'
  | 'phantom_copy';

export interface StarStats {
  damage?: number;
  hits?: number;
  effectText: string;
  // Structured effect parameters for deterministic engine execution
  supportDamageBuff?: number; // 追击指令
  openingSelfDamageBuff?: number; // 抢占先机
  openingSpawnCard?: { cardId: CardId; star: StarLevel; chance: number }; // 汇能指令
  closingSpawnCard?: { cardId: CardId; star: StarLevel }; // 额外收获
  chargeThresholdBonus?: { threshold: number; damageBonus: number }; // 伤能转换
  perTenChargeDamageBonus?: number; // 无尽火力
  preAttackGold?: number; // 金币打击
  onUpgradeGold?: number; // 升值打击
  sellChargeFlat?: number; // 动能积蓄
  sellChargePercent?: number; // 精准积蓄 (0.16 / 0.35 / 0.81)
  sellSpawnChargeCards?: { count: number; star: StarLevel }; // 蓄势技巧
  upgradeConsumableMaxTargetStar?: 1 | 2; // 升级补丁(1) / 晋升激励(2)
  transformCopyStar?: StarLevel; // 幻化复刻
}

export interface CardDefinition {
  id: CardId;
  name: string;
  category: CardCategory;
  faction: CardFaction;
  rarity: Rarity;
  maxStar: StarLevel;
  buyPrice: number;
  isChargeCard?: boolean; // 属于「积蓄」卡牌（动能积蓄 / 精准积蓄）
  keywords: string[];
  stars: Partial<Record<StarLevel, StarStats>>;
}

export interface CardInstance {
  uid: string;
  cardId: CardId;
  star: StarLevel;
}

export type EnemyVariant =
  | 'crawler'
  | 'saw_mech'
  | 'heavy_trooper'
  | 'tall_builder'
  | 'rail_hound'
  | 'biped_walker'
  | 'winged_boss';

export interface RoundConfig {
  round: number;
  isBoss: boolean;
  target: number; // M1 通关目标惊吓值
  bonus1: number; // M2 额外 +1 金币里程碑
  bonus2: number; // M3 额外 +1 金币里程碑
  baseGold: number;
  unlockedSlots: number;
  enemyName: string;
  enemySubtitle: string;
  enemyVariant: EnemyVariant;
}

export interface GameEventDef {
  id: string;
  name: string;
  description: string;
  kind: 'starter_box' | 'shop_event';
  freeRefreshes?: number;
  bonusGold?: number;
  minRarityPerRefresh?: 'epic' | 'legendary';
  tagBadge?: string;
}

export interface ShopSlot {
  slotIndex: number;
  cardId: CardId | null;
  price: number;
  sold: boolean;
}

export type BattleStep =
  | {
      type: 'transform';
      slotIndex: number;
      fromCard: CardInstance;
      toCard: CardInstance;
      message: string;
    }
  | {
      type: 'support_buff';
      slotIndex: number;
      card: CardInstance;
      globalDamageAdded: number;
      totalGlobalBuff: number;
      message: string;
    }
  | {
      type: 'pre_attack';
      slotIndex: number;
      card: CardInstance;
      damageAdded: number;
      goldGained: number;
      spawnedCards: Array<{ cardId: CardId; star: StarLevel }>;
      message: string;
    }
  | {
      type: 'attack';
      slotIndex: number;
      card: CardInstance;
      perHitDamage: number;
      baseHits: number;
      bonusHits: number;
      totalHits: number;
      totalDamage: number;
      cumulativeScore: number;
    }
  | {
      type: 'post_attack';
      slotIndex: number;
      card: CardInstance;
      spawnedCards: Array<{ cardId: CardId; star: StarLevel }>;
      message: string;
    }
  | {
      type: 'slot_skip';
      slotIndex: number;
      card: CardInstance | null;
      reason: string;
    };

export interface BattleResult {
  steps: BattleStep[];
  finalScore: number;
  passed: boolean;
  bonus1Hit: boolean;
  bonus2Hit: boolean;
  goldFromCards: number;
  spawnedCards: Array<{ cardId: CardId; star: StarLevel }>;
  resolvedBoard: Array<CardInstance | null>;
  slotContributions: number[];
}

export type GamePhase =
  | 'start'
  | 'round_banner'
  | 'event'
  | 'starter_grant'
  | 'shop'
  | 'prep'
  | 'battle_banner'
  | 'battle'
  | 'round_result'
  | 'final_result';

export interface RunRecord {
  bestScore: number;
  bestLineup: Array<{ cardId: CardId; star: StarLevel }>;
  clears: number;
  updatedAt: string;
}
