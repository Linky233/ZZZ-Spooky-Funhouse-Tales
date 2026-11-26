import React from 'react';
import { ArrowLeftRight, Coins, RefreshCw, Sparkles } from 'lucide-react';
import { CARDS } from '../data/cards';
import type { CardId, CardInstance, ShopSlot, StarLevel } from '../types/game';
import { GameCard } from './GameCard';

interface ShopViewProps {
  slots: ShopSlot[];
  gold: number;
  freeRefreshes: number;
  minRarityPerRefresh?: 'epic' | 'legendary';
  benchCount: number;
  maxBench: number;
  allOwnedCards: CardInstance[];
  onBuy: (slotIndex: number) => void;
  onRefresh: () => void;
  onGoToPrep: () => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  slots,
  gold,
  freeRefreshes,
  minRarityPerRefresh,
  benchCount,
  maxBench,
  allOwnedCards,
  onBuy,
  onRefresh,
  onGoToPrep,
}) => {
  const canRefresh = freeRefreshes > 0 || gold >= 1;
  const benchFull = benchCount >= maxBench;

  const getOwnedSummary = (cardId: CardId) => {
    const counts: Partial<Record<StarLevel, number>> = {};
    for (const c of allOwnedCards) {
      if (c.cardId === cardId) {
        counts[c.star] = (counts[c.star] ?? 0) + 1;
      }
    }
    const def = CARDS[cardId];
    const maxTargetStar = def.stars[1]?.upgradeConsumableMaxTargetStar;
    let upgradableTargets = 0;
    if (maxTargetStar !== undefined) {
      upgradableTargets = allOwnedCards.filter(
        (c) =>
          CARDS[c.cardId].stars[1]?.upgradeConsumableMaxTargetStar === undefined &&
          c.star <= maxTargetStar &&
          c.star < CARDS[c.cardId].maxStar,
      ).length;
    }

    // Calculate highest star reachable if buying this 1★ copy
    let chainStar: StarLevel | null = null;
    if ((counts[1] ?? 0) >= 1 && def.maxStar >= 2) {
      let s: StarLevel = 1;
      while (s < def.maxStar && (counts[s] ?? 0) >= 1) {
        s = (s + 1) as StarLevel;
      }
      chainStar = s;
    }

    return {
      counts,
      total: Object.values(counts).reduce((a, b) => a + (b ?? 0), 0),
      chainStar,
      isConsumable: maxTargetStar !== undefined,
      upgradableTargets,
    };
  };

  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '4px 24px 18px',
        gap: 12,
      }}
    >
      {/* Top Shop Utility Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="zzz-pill" style={{ background: '#212636', fontSize: 13 }}>
            <span>备战仓库：</span>
            <strong style={{ color: benchFull ? '#ff4d5a' : '#d8ff00', fontFamily: 'var(--font-tech)' }}>
              {benchCount} / {maxBench}
            </strong>
          </div>
          {minRarityPerRefresh && (
            <div
              className="zzz-pill"
              style={{
                background: minRarityPerRefresh === 'legendary' ? '#5c3c08' : '#3d1c63',
                borderColor: minRarityPerRefresh === 'legendary' ? '#ffcb2b' : '#c06bff',
                color: '#fff',
                fontSize: 13,
              }}
            >
              <Sparkles size={14} color={minRarityPerRefresh === 'legendary' ? '#ffe226' : '#d99bff'} />
              <span>{minRarityPerRefresh === 'legendary' ? 'S级必现生效中（每次刷新≥1金卡）' : 'A级必现生效中（每次刷新≥1紫/金卡）'}</span>
            </div>
          )}
        </div>

        <button
          className={`zzz-btn ${freeRefreshes > 0 ? 'zzz-btn-lime' : ''}`}
          style={{ padding: '8px 18px', borderRadius: 999 }}
          disabled={!canRefresh}
          onClick={onRefresh}
        >
          <RefreshCw size={16} />
          {freeRefreshes > 0 ? (
            <span>免费刷新 ×{freeRefreshes}</span>
          ) : (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              刷新 <strong>1</strong>
              <Coins size={15} color="#ffcb2b" />
            </span>
          )}
        </button>
      </div>

      {/* 3 Shop Card Frames */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 26,
        }}
      >
        {slots.map((slot) => {
          if (slot.sold || !slot.cardId) {
            return (
              <div
                key={slot.slotIndex}
                style={{
                  width: 265,
                  height: 418,
                  borderRadius: 20,
                  border: '4px solid #0d0f15',
                  borderTop: '8px solid #593322',
                  background: 'linear-gradient(180deg, #272b36 0%, #1b1e28 100%)',
                  padding: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: 0.72,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    borderRadius: 14,
                    border: '2.5px dashed #3f4659',
                    background: 'rgba(10,12,18,0.45)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#69738a',
                    fontFamily: 'var(--font-tech)',
                    fontWeight: 800,
                    fontSize: 18,
                  }}
                >
                  <span style={{ fontSize: 36, opacity: 0.5 }}>×</span>
                  <span>- EMPTY -</span>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    height: 44,
                    borderRadius: 12,
                    background: '#161922',
                    border: '2px solid #0b0d12',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#5f687d',
                    fontFamily: 'var(--font-tech)',
                    fontWeight: 800,
                  }}
                >
                  已售罄
                </div>
              </div>
            );
          }

          const owned = getOwnedSummary(slot.cardId);
          const canAfford = gold >= slot.price;
          const disabled = !canAfford || benchFull;

          return (
            <div
              key={slot.slotIndex}
              style={{
                width: 265,
                borderRadius: 20,
                border: '4px solid #0d0f15',
                borderTop: '8px solid #ff6824',
                background: 'linear-gradient(180deg, #4b5163 0%, #2b2f3c 100%)',
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                boxShadow: '0 14px 32px rgba(0,0,0,0.55)',
              }}
            >
              <GameCard cardId={slot.cardId} star={1} />

              {/* Owned counter & merge hint */}
              <div
                style={{
                  minHeight: 30,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 800,
                  color: '#d4dced',
                }}
              >
                {owned.isConsumable ? (
                  owned.upgradableTargets > 0 ? (
                    <span
                      style={{
                        background: '#32ff7e',
                        color: '#111',
                        borderRadius: 999,
                        padding: '1px 9px',
                        fontWeight: 900,
                      }}
                    >
                      可升级 {owned.upgradableTargets} 张现有卡牌!
                    </span>
                  ) : (
                    <span style={{ opacity: 0.6 }}>当前无可升级目标</span>
                  )
                ) : owned.total > 0 ? (
                  <>
                    <span>已拥有：</span>
                    {([1, 2, 3, 4] as StarLevel[]).map((st) =>
                      owned.counts[st] ? (
                        <span
                          key={st}
                          style={{
                            background: '#171a24',
                            border: '1.5px solid #485063',
                            borderRadius: 999,
                            padding: '1px 7px',
                            color: st === 1 ? '#fff' : st === 2 ? '#33f2d6' : st === 3 ? '#ffd026' : '#7ce8ff',
                          }}
                        >
                          {st}★×{owned.counts[st]}
                        </span>
                      ) : null,
                    )}
                    {owned.chainStar && (
                      <span
                        style={{
                          background: '#32ff7e',
                          color: '#111',
                          borderRadius: 999,
                          padding: '1px 7px',
                          fontWeight: 900,
                        }}
                      >
                        {owned.chainStar >= 3 ? `可合${owned.chainStar}★!` : '可升星!'}
                      </span>
                    )}
                  </>
                ) : (
                  <span style={{ opacity: 0.45 }}>尚未拥有</span>
                )}
              </div>

              {/* Price + Buy Button */}
              <button
                className={`zzz-btn ${!disabled ? 'zzz-btn-primary' : ''}`}
                style={{
                  width: '100%',
                  justifyContent: 'space-between',
                  padding: '9px 14px',
                  borderRadius: 12,
                }}
                disabled={disabled}
                onClick={() => onBuy(slot.slotIndex)}
                title={benchFull ? '备战区已满(12/12)，请先去备战区合成或出售卡牌' : !canAfford ? '金币不足' : '购买该卡牌'}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-tech)', fontSize: 16 }}>
                  <Coins size={18} color="#ffe226" />
                  <span>× {slot.price}</span>
                </span>
                <span>{benchFull ? '仓库已满' : !canAfford ? '金币不足' : '购买'}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Bottom Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button className="zzz-btn zzz-btn-lime" style={{ minWidth: 190 }} onClick={onGoToPrep}>
          <span className="keycap">B</span>
          <ArrowLeftRight size={17} />
          <span>前往备战排阵</span>
        </button>

        <div style={{ fontSize: 13, color: '#9aa4ba', fontWeight: 700 }}>
          提示：可随时按 <span className="keycap">B</span> 在「商店」与「备战」间来回切换，先合星/卖卡腾位再回商店买牌！
        </div>
      </div>
    </div>
  );
};
