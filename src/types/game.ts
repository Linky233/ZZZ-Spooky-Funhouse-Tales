export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export type CardCategory = 'attack' | 'support' | 'transform';

export type CharacterId = 'yuzuha' | 'belle' | 'phoenix';

export type ArchetypeFaction = 'candy' | 'tanuki' | 'cheer' | 'chain' | 'missile' | 'fireball';

export type CardFaction = ArchetypeFaction | 'universal';

export type StarLevel = 1 | 2 | 3 | 4;

export type CardId =
  // 通用卡池 (7)
  | 'power_strike'
  | 'first_strike'
  | 'coin_strike'
  | 'appreciate_strike'
  | 'upgrade_patch'
  | 'promotion_boost'
  | 'phantom_copy'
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
  // 菲欧妮 · 火球流 (9)
  | 'scorch_lava'
  | 'fire_bottle'
  | 'tiny_flame'
  | 'newborn_flame'
  | 'flame_fusion'
  | 'revive_spark'
  | 'prairie_fire'
  | 'phantom_fire'
  | 'raging_fire'
  // 柚叶 · 糖果流 (9)
  | 'hard_candy'
  | 'gem_candy'
  | 'lava_candy'
  | 'candy_party'
  | 'scream_candy'
  | 'candy_barrage'
  | 'charge_candy'
  | 'overload_candy'
  | 'candy_feast'
  // 柚叶 · 狸猫流 (9)
  | 'tanuki_claw'
  | 'tanuki_hat'
  | 'tanuki_drink'
  | 'tanuki_giant'
  | 'tanuki_trick'
  | 'tanuki_double'
  | 'tanuki_secret'
  | 'tanuki_magic'
  | 'tanuki_cheer'
  // 铃 · 助威流 (9)
  | 'movie_cheer'
  | 'mod_power'
  | 'barrel_treasure'
  | 'idol_support'
  | 'koi_ramen'
  | 'tinman_special'
  | 'hotpot_power'
  | 'lucky_encore'
  | 'best_manager'
  // 铃 · 连携流 (9)
  | 'assist_alice'
  | 'assist_liuyin'
  | 'assist_anby'
  | 'assist_yuzuha'
  | 'assist_phoenix'
  | 'assist_nekomata'
  | 'assist_billy'
  | 'assist_call'
  | 'best_partner';

export interface StarStats {
  damage?: number;
  hits?: number;
  effectText: string;

  // 4★ universal extra cast ("额外释放一次！")
  extraCastCount?: number;

  // Common / Universal & Upgrade / Sell effects
  supportDamageBuff?: number; // 追击指令
  openingSelfDamageBuff?: number; // 抢占先机
  closingSelfDamageBuff?: number; // 灼热 / 流心糖弹 / 桶之秘藏
  closingSelfHitsBuff?: number; // 灼热
  preAttackGold?: number; // 金币打击
  onUpgradeGold?: number; // 升值打击 (evaluated on pre-upgrade star)
  onUpgradeSpawnCards?: { cardId: CardId; star: StarLevel; count: number }; // 火焰瓶 (evaluated on pre-upgrade star)
  upgradeConsumableMaxTargetStar?: 1 | 2; // 升级补丁(1) / 晋升激励(2)
  transformCopyStar?: StarLevel; // 幻化复刻 (copy left card)
  transformCopyLastStar?: StarLevel; // 幻化之火 (copy last card on board)

  // 飞弹流 (Missile)
  openingSpawnCard?: { cardId: CardId; star: StarLevel; chance: number }; // 汇能指令
  closingSpawnCard?: { cardId: CardId; star: StarLevel }; // 额外收获
  chargeThresholdBonus?: { threshold: number; damageBonus: number }; // 伤能转换
  perTenChargeDamageBonus?: number; // 无尽火力
  sellChargeFlat?: number; // 动能积蓄
  sellChargePercent?: number; // 精准积蓄
  sellSpawnChargeCards?: { count: number; star: StarLevel }; // 蓄势技巧

  // 火球流 (Fireball)
  openingFactionDamageBuff?: { faction: ArchetypeFaction; amount: number }; // 熔合
  nextSlotHitsBuff?: { faction?: ArchetypeFaction; hits: number }; // 焕生火苗
  perPriorCardPctBuff?: { cardId: CardId; pct: number }; // 燎原之火
  perPriorCardExpMult?: { cardId: CardId; mult: number }; // 狂暴火焰

  // 糖果流 (Candy)
  supportFactionDamageBuff?: { faction: ArchetypeFaction; amount: number }; // 糖果派对
  supportFactionDamagePct?: { faction: ArchetypeFaction; pct: number; openingPct: number }; // 糖果盛宴
  nextSlotDamageFlat?: { faction?: ArchetypeFaction; amount: number }; // 宝石糖弹
  nextSlotDamagePct?: { faction?: ArchetypeFaction; pct: number }; // 过载糖弹
  passSelfDamageToNextAttack?: boolean; // 蓄能糖弹
  preAttackSelfPctBuff?: number; // 惊叫糖弹
  perPriorFactionPctBuff?: { faction: ArchetypeFaction; pct: number }; // 糖果连弹

  // 狸猫流 (Tanuki)
  preAttackPowerGain?: number; // 狸猫利爪
  openingPowerGain?: number; // 狸猫特调
  preAttackPermanentPowerGain?: number; // 狸猫巨人
  hitsPerPowerThreshold?: number; // 狸猫戏法 (15)
  multiplyCurrentPowerPct?: number; // 倍化之「狸」
  grantAttackPrePower?: number; // 狸猫秘术
  powerGainAmpPct?: { base: number; opening: number }; // 魔法之「狸」
  perTenPowerDamageBonus?: number; // 声援之「狸」

  // 助威流 (Cheer)
  cheerGain?: number; // 观影喝彩 / 偶像声援
  openingCheerGain?: number; // 改装之力
  perPriorSupportCheerGain?: number; // 锦鲤拉面
  perTenCheerDamageBonus?: number; // 汀曼特调
  refundCheerAfterAttack?: boolean; // 火锅的力量
  nextSupportExtraCasts?: number; // 好运安可
  cheerDamageRateBonus?: number; // 最好的店长！

  // 连携流 (Chain)
  openingLastAttackPctBuff?: number; // 支援·安比
  chainLastAttackDamageFlat?: number; // 支援·琉音
  chainRandomOtherAttacksHitsBuff?: { targetCount: number; hits: number }; // 支援·柚叶
  closingPerChainHitsBuff?: number; // 支援·菲欧妮
  chainPerPriorChainLastAttackDamage?: number; // 支援·猫又
  chainLastAttackHitsBuff?: number; // 支援·比利
  nextCardExtraChainTriggers?: number; // 支援号召
  grantExtraChainTriggers?: { scope: 'random_2' | 'all'; amount: number }; // 最佳拍档!
}

export interface CardDefinition {
  id: CardId;
  name: string;
  category: CardCategory;
  faction: CardFaction;
  owner?: CharacterId; // undefined for universal cards
  rarity: Rarity;
  maxStar: StarLevel;
  buyPrice: number;
  isChargeCard?: boolean; // 属于「积蓄」卡牌（动能积蓄 / 精准积蓄）
  shopPoolExclude?: boolean; // 进化衍生中间卡（如 新生之焰），不从商店直接刷出
  evolveTo?: { cardId: CardId; star: StarLevel }; // 升星时进化为另一张卡（小火苗 -> 新生之焰 -> 燎原之火）
  assistAgent?: 'alice' | 'liuyin' | 'anby' | 'yuzuha' | 'phoenix' | 'nekomata' | 'billy';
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
  starterFaction?: ArchetypeFaction;
  freeRefreshes?: number;
  bonusGold?: number;
  minRarityPerRefresh?: 'epic' | 'legendary';
  duplicatePurchasesCount?: number; // 三购复制: 前3张购买额外+1张
  tagBadge?: string;
}

export interface ShopSlot {
  slotIndex: number;
  cardId: CardId | null;
  price: number;
  sold: boolean;
}

export interface SlotStatSnapshot {
  slotIndex: number;
  damage?: number;
  hits?: number;
  buffed?: boolean;
  hitsBoosted?: boolean;
  candyGlow?: boolean;
}

export type BattleStep =
  | {
      type: 'transform';
      slotIndex: number;
      fromCard: CardInstance;
      toCard: CardInstance;
      boardSnapshots: SlotStatSnapshot[];
      message: string;
    }
  | {
      type: 'support_buff';
      slotIndex: number;
      castIndex?: number;
      totalCasts?: number;
      card: CardInstance;
      powerAfter?: number;
      cheerAfter?: number;
      chainCountAfter?: number;
      targetSlots?: number[];
      boardSnapshots: SlotStatSnapshot[];
      message: string;
    }
  | {
      type: 'pre_attack';
      slotIndex: number;
      castIndex?: number;
      totalCasts?: number;
      card: CardInstance;
      damageAdded: number;
      goldGained: number;
      spawnedCards: Array<{ cardId: CardId; star: StarLevel }>;
      powerAfter?: number;
      cheerAfter?: number;
      chainCountAfter?: number;
      targetSlots?: number[];
      boardSnapshots: SlotStatSnapshot[];
      message: string;
    }
  | {
      type: 'attack';
      slotIndex: number;
      castIndex?: number;
      totalCasts?: number;
      card: CardInstance;
      perHitDamage: number;
      baseHits: number;
      bonusHits: number;
      totalHits: number;
      totalDamage: number;
      cumulativeScore: number;
      cheerConsumed?: number;
      cheerRefunded?: number;
      powerAfter?: number;
      cheerAfter?: number;
      chainCountAfter?: number;
      boardSnapshots: SlotStatSnapshot[];
    }
  | {
      type: 'post_attack';
      slotIndex: number;
      card: CardInstance;
      spawnedCards: Array<{ cardId: CardId; star: StarLevel }>;
      boardSnapshots: SlotStatSnapshot[];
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
  permanentPowerGained: number;
  finalPermanentPower: number;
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
  bestArchetype?: ArchetypeFaction;
  clears: number;
  updatedAt: string;
}

export type AllCharacterRecords = Record<CharacterId, RunRecord | null>;
