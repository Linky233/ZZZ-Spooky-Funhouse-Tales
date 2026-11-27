import type { RoundConfig } from '../types/game';

/**
 * 9-round progression table verified against live gameplay screenshots.
 * Every round's 3 milestones satisfy:
 *   target (M1) = round(bonus1 * 0.67)
 *   bonus1 (M2) = midpoint
 *   bonus2 (M3) = round(bonus1 * 1.33)
 */
export const ROUNDS: RoundConfig[] = [
  {
    round: 1,
    isBoss: false,
    target: 17,
    bonus1: 25,
    bonus2: 33,
    baseGold: 6,
    unlockedSlots: 2,
    enemyName: '夜巡独眼履带机',
    enemySubtitle: '外环街区哨兵',
    enemyVariant: 'crawler',
  },
  {
    round: 2,
    isBoss: false,
    target: 34,
    bonus1: 50,
    bonus2: 67,
    baseGold: 6,
    unlockedSlots: 3,
    enemyName: '改装巡逻履带机',
    enemySubtitle: '废墟警戒单元',
    enemyVariant: 'crawler',
  },
  {
    round: 3,
    isBoss: true,
    target: 308,
    bonus1: 460,
    bonus2: 612,
    baseGold: 6,
    unlockedSlots: 4,
    enemyName: '重型锯轮暴走机',
    enemySubtitle: '首领 · 诡屋门神',
    enemyVariant: 'saw_mech',
  },
  {
    round: 4,
    isBoss: false,
    target: 389,
    bonus1: 580,
    bonus2: 771,
    baseGold: 6,
    unlockedSlots: 5,
    enemyName: '重装喷火防暴兵',
    enemySubtitle: '诡夜清道夫',
    enemyVariant: 'heavy_trooper',
  },
  {
    round: 5,
    isBoss: false,
    target: 462,
    bonus1: 690,
    bonus2: 918,
    baseGold: 6,
    unlockedSlots: 6,
    enemyName: '高塔重臂打桩机',
    enemySubtitle: '工业区幽灵机甲',
    enemyVariant: 'tall_builder',
  },
  {
    round: 6,
    isBoss: true,
    target: 1548,
    bonus1: 2310,
    bonus2: 3072,
    baseGold: 7,
    unlockedSlots: 6,
    enemyName: '磁轨猎犬原型体',
    enemySubtitle: '首领 · 骇影追猎者',
    enemyVariant: 'rail_hound',
  },
  {
    round: 7,
    isBoss: false,
    target: 1809,
    bonus1: 2700,
    bonus2: 3591,
    baseGold: 7,
    unlockedSlots: 6,
    enemyName: '双足重炮哨兵',
    enemySubtitle: '紫金涂装自律体',
    enemyVariant: 'biped_walker',
  },
  {
    round: 8,
    isBoss: false,
    target: 2064,
    bonus1: 3080,
    bonus2: 4096,
    baseGold: 7,
    unlockedSlots: 6,
    enemyName: '精英防暴突击兵',
    enemySubtitle: '禁区守卫队长',
    enemyVariant: 'heavy_trooper',
  },
  {
    round: 9,
    isBoss: true,
    target: 5166,
    bonus1: 7710,
    bonus2: 10254,
    baseGold: 0,
    unlockedSlots: 6,
    enemyName: '紫翼以太浮游魔机',
    enemySubtitle: '终极首领 · 诡屋主宰',
    enemyVariant: 'winged_boss',
  },
];

export const MAX_ROUNDS = ROUNDS.length;
export const MAX_HEARTS = 4;
export const MAX_BOARD_SLOTS = 6;
export const MAX_BENCH_SLOTS = 12;

export function getRoundConfig(round: number): RoundConfig {
  const idx = Math.max(0, Math.min(ROUNDS.length - 1, round - 1));
  return ROUNDS[idx];
}
