import React, { useEffect, useState } from 'react';
import { ArrowLeftRight, Coins, CopyPlus, RefreshCw, Sparkles } from 'lucide-react';
import { CARDS, RARITY_META } from '../data/cards';
import { sound } from '../engine/sound';
import type { CardId, CardInstance, ShopSlot, StarLevel } from '../types/game';
import { GameCard } from './GameCard';

interface ShopViewProps {
  slots: ShopSlot[];
  gold: number;
  freeRefreshes: number;
  duplicatePurchasesLeft?: number;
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
  duplicatePurchasesLeft = 0,
  minRarityPerRefresh,
  benchCount,
  maxBench,
  allOwnedCards,
  onBuy,
  onRefresh,
  onGoToPrep,
}) => {
  const [dealGeneration, setDealGeneration] = useState(0);

  const slotSig = slots.map((s) => `${s.slotIndex}:${s.cardId ?? 'none'}`).join('|');
  useEffect(() => {
    setDealGeneration((g) => g + 1);
  }, [slotSig]);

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
      upgradableTargets = allOwnedCards.filter((c) => {
        const cDef = CARDS[c.cardId];
        return (
          cDef.stars[1]?.upgradeConsumableMaxTargetStar === undefined &&
          c.star <= maxTargetStar &&
          (c.star < cDef.maxStar || Boolean(cDef.evolveTo && c.star === 1))
        );
      }).length;
    }

    let chainStar: StarLevel | null = null;
    if ((counts[1] ?? 0) >= 1 && def.maxStar >= 2) {
      let s: StarLevel = 1;
      while (s < def.maxStar && (counts[s] ?? 0) >= 1) {
        s = (s + 1) as StarLevel;
      }
      chainStar = s;
    }

    const canEvolve = Boolean(def.evolveTo && (counts[1] ?? 0) >= 1);

    return {
      counts,
      total: Object.values(counts).reduce((a, b) => a + (b ?? 0), 0),
      chainStar,
      canEvolve,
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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="zzz-pill" style={{ background: '#212636', fontSize: 13 }}>
            <span>备战仓库：</span>
            <strong style={{ color: benchFull ? '#ff4d5a' : '#d8ff00', fontFamily: 'var(--font-tech)' }}>
              {benchCount} / {maxBench}
            </strong>
          </div>

          {duplicatePurchasesLeft > 0 && (
            <div
              className="zzz-pill"
              style={{
                background: '#193d2b',
                borderColor: '#32ff7e',
                color: '#d9ffe8',
                fontSize: 13,
              }}
            >
              <CopyPlus size={15} color="#32ff7e" />
              <span>三购复制生效中（剩余 {duplicatePurchasesLeft} 次买一得二！）</span>
            </div>
          )}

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
              <span>
                {minRarityPerRefresh === 'legendary'
                  ? 'S级必现生效中（每次刷新≥1金卡）'
                  : 'A级必现生效中（每次刷新≥1紫/金卡）'}
              </span>
            </div>
          )}
        </div>

        <button
          className={`zzz-btn ${freeRefreshes > 0 ? 'zzz-btn-lime' : ''}`}
          style={{ padding: '8px 20px', borderRadius: 999 }}
          disabled={!canRefresh}
          onMouseEnter={() => sound.hover()}
          onClick={onRefresh}
        >
          <RefreshCw size={16} />
          {freeRefreshes > 0 ? (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              免费刷新 ×{freeRefreshes} <strong>(0)</strong>
            </span>
          ) : (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              刷新 <strong>1</strong>
              <Coins size={15} color="#ffcb2b" />
            </span>
          )}
        </button>
      </div>

      {/* 3 ZZZ Vending Pod Card Frames */}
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
        {slots.map((slot, idx) => {
          if (slot.sold || !slot.cardId) {
            return (
              <div
                key={slot.slotIndex}
                style={{
                  width: 268,
                  height: 424,
                  borderRadius: 22,
                  border: '4px solid #0d0f15',
                  borderTop: '8px solid #6b3b24',
                  background: 'linear-gradient(180deg, #323746 0%, #1d202b 100%)',
                  padding: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: 0.78,
                  boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
                }}
              >
                <div
                  style={{
                    flex: 1,
                    borderRadius: 14,
                    border: '3px solid #0d0f15',
                    background: '#11131a',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#525b70',
                    fontFamily: 'var(--font-tech)',
                    fontWeight: 900,
                    fontSize: 16,
                  }}
                >
                  <span style={{ fontSize: 42, lineHeight: 1, opacity: 0.55 }}>×</span>
                  <span>- EMPTY -</span>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    height: 44,
                    borderRadius: 999,
                    background: '#13161f',
                    border: '2.5px solid #0b0d12',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#566078',
                    fontFamily: 'var(--font-tech)',
                    fontWeight: 900,
                    letterSpacing: 1.5,
                  }}
                >
                  EMPTY
                </div>
              </div>
            );
          }

          const def = CARDS[slot.cardId];
          const rarityMeta = RARITY_META[def.rarity];
          const owned = getOwnedSummary(slot.cardId);
          const canAfford = gold >= slot.price;
          const disabled = !canAfford || benchFull;
          const topCapColor =
            def.rarity === 'legendary' ? '#ffb826' : def.rarity === 'epic' ? '#b84dff' : '#ff6824';

          return (
            <div
              key={`${slot.slotIndex}-${dealGeneration}`}
              className="shop-card-deal"
              style={{
                animationDelay: `${idx * 0.055}s`,
                width: 268,
                borderRadius: 22,
                border: '4px solid #0d0f15',
                borderTop: `8px solid ${topCapColor}`,
                background: 'linear-gradient(180deg, #52596d 0%, #2d3240 100%)',
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                boxShadow:
                  def.rarity === 'legendary'
                    ? '0 0 28px rgba(255,184,38,0.28), 0 16px 34px rgba(0,0,0,0.6)'
                    : '0 14px 32px rgba(0,0,0,0.58)',
              }}
            >
              <GameCard
                cardId={slot.cardId}
                star={1}
                interactive={!disabled}
                onMouseEnter={() => sound.hover()}
                onClick={() => {
                  if (!disabled) onBuy(slot.slotIndex);
                }}
              />

              {/* Owned counter & chain-merge / evolution hint */}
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
                    {(owned.chainStar || owned.canEvolve) && (
                      <span
                        style={{
                          background: '#32ff7e',
                          color: '#111',
                          borderRadius: 999,
                          padding: '1px 7px',
                          fontWeight: 900,
                        }}
                      >
                        {owned.canEvolve
                          ? '可进化!'
                          : owned.chainStar && owned.chainStar >= 3
                            ? `可合${owned.chainStar}★!`
                            : '可升星!'}
                      </span>
                    )}
                  </>
                ) : (
                  <span style={{ color: rarityMeta.color, opacity: 0.85 }}>
                    {rarityMeta.rank}级 · 尚未拥有
                  </span>
                )}
              </div>

              {/* Price + Confirm Capsule */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#151822',
                  border: '2.5px solid #0b0d12',
                  borderRadius: 999,
                  padding: '4px 6px 4px 14px',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontFamily: 'var(--font-tech)',
                    fontSize: 16,
                    fontWeight: 900,
                    color: canAfford ? '#fff' : '#ff6b7a',
                  }}
                >
                  <Coins size={18} color="#ffe226" />
                  <span>× {slot.price}</span>
                  {duplicatePurchasesLeft > 0 && (
                    <span style={{ fontSize: 11, color: '#32ff7e', fontWeight: 900 }}>×2张!</span>
                  )}
                </span>

                <button
                  className={`zzz-btn ${!disabled ? 'zzz-btn-primary' : ''}`}
                  style={{
                    borderRadius: 999,
                    padding: '6px 22px',
                    fontSize: 14,
                  }}
                  disabled={disabled}
                  onMouseEnter={() => sound.hover()}
                  onClick={() => onBuy(slot.slotIndex)}
                >
                  {benchFull ? '仓库已满' : !canAfford ? '金币不足' : '确认'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button
          className="zzz-btn zzz-btn-lime"
          style={{ minWidth: 190 }}
          onMouseEnter={() => sound.hover()}
          onClick={onGoToPrep}
        >
          <span className="keycap">B</span>
          <ArrowLeftRight size={17} />
          <span>备战排阵</span>
        </button>

        <div style={{ fontSize: 13, color: '#9aa4ba', fontWeight: 700 }}>
          提示：可随时按 <span className="keycap">B</span> 在「商店」与「备战」间来回切换，先合星/卖卡腾位再回商店买牌！
        </div>
      </div>
    </div>
  );
};
