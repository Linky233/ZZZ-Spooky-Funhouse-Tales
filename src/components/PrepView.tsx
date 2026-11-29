import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownToLine,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Coins,
  Eye,
  Flame,
  Lock,
  ShoppingBag,
  Sparkles,
  Swords,
  Zap,
} from 'lucide-react';
import { MAX_BENCH_SLOTS, MAX_BOARD_SLOTS } from '../data/rounds';
import { getClosingSlot, OPENING_SLOT } from '../engine/board';
import { canMergeCards, previewSellCard } from '../engine/merge';
import { sound } from '../engine/sound';
import type { CardInstance, RoundConfig } from '../types/game';
import { GameCard } from './GameCard';

export interface CardLoc {
  zone: 'bench' | 'board';
  index: number;
}

export interface MergeFlashInfo {
  loc: CardLoc;
  star: number;
  key: number;
}

interface PrepViewProps {
  roundCfg: RoundConfig;
  bench: Array<CardInstance | null>;
  board: Array<CardInstance | null>;
  charge: number;
  hasShop: boolean;
  benchPage: 0 | 1;
  detailMode: boolean;
  lastMerge?: MergeFlashInfo | null;
  isActive?: boolean;
  onChangeBenchPage: (page: 0 | 1) => void;
  onToggleDetailMode: () => void;
  onSortBench: () => void;
  onMoveOrMerge: (from: CardLoc, to: CardLoc) => void;
  onQuickDeploy: (benchIndex: number) => void;
  onSell: (loc: CardLoc) => void;
  onBackToShop: () => void;
  onStartBattle: () => void;
}

const EmptyBenchGlyph: React.FC = () => (
  <div className="bench-empty-emblem">
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M9 8 L5 11 L9 29" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
      <rect x="12" y="6" width="17" height="23" rx="3.5" stroke="currentColor" strokeWidth="2.4" />
      <path d="M20.5 12 L22.2 15.8 L26 17.5 L22.2 19.2 L20.5 23 L18.8 19.2 L15 17.5 L18.8 15.8 Z" fill="currentColor" />
    </svg>
    <span>- EMPTY -</span>
  </div>
);

export const PrepView: React.FC<PrepViewProps> = ({
  roundCfg,
  bench,
  board,
  charge,
  hasShop,
  benchPage,
  detailMode,
  lastMerge = null,
  isActive = true,
  onChangeBenchPage,
  onToggleDetailMode,
  onSortBench,
  onMoveOrMerge,
  onQuickDeploy,
  onSell,
  onBackToShop,
  onStartBattle,
}) => {
  const [draggingPick, setDraggingPick] = useState<{ loc: CardLoc; uid: string } | null>(null);
  const [selectedPick, setSelectedPick] = useState<{ loc: CardLoc; uid: string } | null>(null);
  const [hoverTarget, setHoverTarget] = useState<string | null>(null);
  const pageFlipTimerRef = useRef<number | null>(null);

  const resolvePick = (pick: { loc: CardLoc; uid: string } | null): { loc: CardLoc; card: CardInstance } | null => {
    if (!pick) return null;
    const liveCard = pick.loc.zone === 'bench' ? bench[pick.loc.index] : board[pick.loc.index];
    if (!liveCard || liveCard.uid !== pick.uid) return null;
    return { loc: pick.loc, card: liveCard };
  };

  const dragging = resolvePick(draggingPick);
  const selected = resolvePick(selectedPick);
  const activePick = dragging ?? selected;

  useEffect(() => {
    if (selectedPick && !selected) {
      setSelectedPick(null);
    }
    if (draggingPick && !dragging) {
      setDraggingPick(null);
      setHoverTarget(null);
    }
  }, [dragging, draggingPick, selected, selectedPick]);

  useEffect(() => {
    if (!isActive) {
      setSelectedPick(null);
      setDraggingPick(null);
      setHoverTarget(null);
    }
  }, [isActive]);

  useEffect(() => {
    if (!isActive || !selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedPick(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isActive, selected]);

  useEffect(() => {
    return () => {
      if (pageFlipTimerRef.current !== null) {
        window.clearTimeout(pageFlipTimerRef.current);
      }
    };
  }, []);

  const sellPreview = useMemo(
    () => (activePick ? previewSellCard(activePick.card, charge) : null),
    [activePick, charge],
  );

  const benchCount = bench.filter(Boolean).length;
  const closingSlot = getClosingSlot(board, roundCfg.unlockedSlots);
  const boardHasAnyCard = closingSlot !== -1;
  const canForfeit = hasShop && !boardHasAnyCard && benchCount === 0;
  const pageOffset = benchPage * 6;
  const visibleBenchIndices = [0, 1, 2, 3, 4, 5].map((i) => pageOffset + i);

  const isSameLoc = (a: CardLoc | null, b: CardLoc) => a !== null && a.zone === b.zone && a.index === b.index;

  const clearPageFlipTimer = () => {
    if (pageFlipTimerRef.current !== null) {
      window.clearTimeout(pageFlipTimerRef.current);
      pageFlipTimerRef.current = null;
    }
  };

  const handleDragStart = (loc: CardLoc, card: CardInstance) => (e: React.DragEvent<HTMLDivElement>) => {
    sound.cardPickup();
    setDraggingPick({ loc, uid: card.uid });
    setSelectedPick(null);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', `${loc.zone}:${loc.index}`);
  };

  const handleDragEnd = () => {
    clearPageFlipTimer();
    setDraggingPick(null);
    setHoverTarget(null);
  };

  const handleDragLeaveKey = (key: string) => (e: React.DragEvent<HTMLElement>) => {
    const nextTarget = e.relatedTarget as Node | null;
    if (nextTarget && e.currentTarget.contains(nextTarget)) {
      return;
    }
    setHoverTarget((prev) => (prev === key ? null : prev));
  };

  const handleDropOnSlot = (to: CardLoc) => (e: React.DragEvent) => {
    e.preventDefault();
    clearPageFlipTimer();
    setHoverTarget(null);
    if (dragging) {
      if (!isSameLoc(dragging.loc, to)) {
        onMoveOrMerge(dragging.loc, to);
      }
      setDraggingPick(null);
    }
  };

  const handleDropSell = (e: React.DragEvent) => {
    e.preventDefault();
    clearPageFlipTimer();
    setHoverTarget(null);
    if (dragging) {
      onSell(dragging.loc);
      setDraggingPick(null);
    }
  };

  const handleSlotClick = (loc: CardLoc, card: CardInstance | null) => {
    if (selected) {
      if (isSameLoc(selected.loc, loc)) {
        sound.click();
        setSelectedPick(null);
        return;
      }
      onMoveOrMerge(selected.loc, loc);
      setSelectedPick(null);
      return;
    }
    if (card) {
      sound.cardPickup();
      setSelectedPick({ loc, uid: card.uid });
    }
  };

  const handlePageBtnDragOver = (key: string, targetPage: 0 | 1) => (e: React.DragEvent<HTMLButtonElement>) => {
    if (!dragging) return;
    e.preventDefault();
    if (hoverTarget !== key) {
      setHoverTarget(key);
    }
    if (pageFlipTimerRef.current === null && benchPage !== targetPage) {
      pageFlipTimerRef.current = window.setTimeout(() => {
        pageFlipTimerRef.current = null;
        sound.click();
        onChangeBenchPage(targetPage);
      }, 280);
    }
  };

  const renderSellZone = (side: 'left' | 'right') => {
    if (!activePick || !sellPreview) return null;
    const key = `sell-${side}`;
    const isHover = hoverTarget === key;
    return (
      <div
        className={`sell-drop-zone ${isHover ? 'hovering' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          if (hoverTarget !== key) setHoverTarget(key);
        }}
        onDragLeave={handleDragLeaveKey(key)}
        onDrop={handleDropSell}
        onClick={() => {
          onSell(activePick.loc);
          setSelectedPick(null);
          setDraggingPick(null);
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 15 }}>
          {sellPreview.coins > 0 ? (
            <Coins size={18} color="#ffe226" />
          ) : (
            <Zap size={18} color="#ffe226" fill="#ffe226" />
          )}
          <span>{sellPreview.label}</span>
        </div>
        <span style={{ fontSize: 11, opacity: 0.92 }}>拖放或点击出售</span>
      </div>
    );
  };

  return (
    <div className="prep-main">
      {/* Bench Controls & Folder Tab Row */}
      <div className="prep-toolbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, overflow: 'hidden' }}>
          <div className="zzz-pill" style={{ fontSize: 13 }}>
            <Flame size={15} color="#ff8c24" fill="#ffe226" />
            <span>本回合目标惊吓值：</span>
            <strong style={{ color: '#ffe226', fontFamily: 'var(--font-tech)', fontSize: 16 }}>
              {roundCfg.target.toLocaleString()}
            </strong>
            <span style={{ fontSize: 12, color: '#9aa4ba' }}>
              (额外金 {roundCfg.bonus1.toLocaleString()} / {roundCfg.bonus2.toLocaleString()})
            </span>
          </div>

          {selected && (
            <div className="zzz-pill" style={{ borderColor: '#d8ff00', color: '#d8ff00', fontSize: 12 }}>
              已选中卡牌：点击目标槽位移动/合成，或点击红区出售（再次点击取消）
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="zzz-pill" style={{ fontSize: 13 }}>
            <span style={{ fontFamily: 'var(--font-tech)', fontSize: 15 }}>
              {benchCount} / {MAX_BENCH_SLOTS}
            </span>
            <span style={{ opacity: 0.65 }}>· 第 {benchPage + 1}/2 页</span>
          </div>
          <button
            className="zzz-pill"
            style={{ cursor: 'pointer', fontSize: 13 }}
            onMouseEnter={() => sound.hover()}
            onClick={() => {
              setSelectedPick(null);
              onSortBench();
            }}
          >
            <span className="keycap">T</span>
            <ArrowUpDown size={14} />
            <span>整理</span>
          </button>
          <button
            className="zzz-pill"
            style={{
              cursor: 'pointer',
              fontSize: 13,
              borderColor: detailMode ? '#d8ff00' : undefined,
              color: detailMode ? '#d8ff00' : undefined,
            }}
            onMouseEnter={() => sound.hover()}
            onClick={onToggleDetailMode}
          >
            <span className="keycap">F</span>
            <Eye size={14} />
            <span>详情</span>
          </button>
        </div>
      </div>

      {/* Upper Bench Tray (6 slots per page × 2 pages = 12 slots) */}
      <div className="bench-tray">
        <button
          className="zzz-btn"
          style={{
            padding: '24px 8px',
            borderRadius: 12,
            borderColor: hoverTarget === 'page-prev' ? '#d8ff00' : undefined,
          }}
          onClick={() => {
            sound.click();
            onChangeBenchPage(benchPage === 0 ? 1 : 0);
          }}
          onDragOver={handlePageBtnDragOver('page-prev', benchPage === 0 ? 1 : 0)}
          onDragLeave={(e) => {
            clearPageFlipTimer();
            handleDragLeaveKey('page-prev')(e);
          }}
          title="切换备战页 (Q) · 拖拽悬停可翻页"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="bench-grid">
          {visibleBenchIndices.map((benchIdx) => {
            const card = bench[benchIdx];
            const loc: CardLoc = { zone: 'bench', index: benchIdx };
            const key = `bench-${benchIdx}`;
            const isMergeable = Boolean(
              activePick && !isSameLoc(activePick.loc, loc) && card && canMergeCards(activePick.card, card),
            );
            const isSelected = Boolean(selected && isSameLoc(selected.loc, loc));
            const mergedHere = Boolean(lastMerge && isSameLoc(lastMerge.loc, loc));

            return (
              <div
                key={key}
                className={`bench-slot ${hoverTarget === key ? 'drop-hover' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (hoverTarget !== key) setHoverTarget(key);
                }}
                onDragLeave={handleDragLeaveKey(key)}
                onDrop={handleDropOnSlot(loc)}
                onClick={() => handleSlotClick(loc, card)}
                onDoubleClick={() => {
                  if (card) {
                    setSelectedPick(null);
                    onQuickDeploy(benchIdx);
                  }
                }}
              >
                {card ? (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'stretch', position: 'relative' }}>
                    {mergedHere && lastMerge && (
                      <div key={lastMerge.key} className="merge-burst-badge">
                        ★ 升至 {lastMerge.star}星!
                      </div>
                    )}
                    {isMergeable && (
                      <div className="merge-hint-pill">
                        <Sparkles size={11} style={{ verticalAlign: '-1px', marginRight: 2 }} />
                        可升星!
                      </div>
                    )}
                    <GameCard
                      cardId={card.cardId}
                      star={card.star}
                      compact={!detailMode}
                      textOnly={detailMode}
                      interactive
                      draggable
                      selected={isSelected}
                      mergeHighlight={isMergeable}
                      justMerged={mergedHere}
                      onMouseEnter={() => sound.hover()}
                      onDragStart={handleDragStart(loc, card)}
                      onDragEnd={handleDragEnd}
                    />
                  </div>
                ) : (
                  <EmptyBenchGlyph />
                )}
              </div>
            );
          })}
        </div>

        <button
          className="zzz-btn"
          style={{
            padding: '24px 8px',
            borderRadius: 12,
            borderColor: hoverTarget === 'page-next' ? '#d8ff00' : undefined,
          }}
          onClick={() => {
            sound.click();
            onChangeBenchPage(benchPage === 0 ? 1 : 0);
          }}
          onDragOver={handlePageBtnDragOver('page-next', benchPage === 0 ? 1 : 0)}
          onDragLeave={(e) => {
            clearPageFlipTimer();
            handleDragLeaveKey('page-next')(e);
          }}
          title="切换备战页 (E) · 拖拽悬停可翻页"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Lower Active Battle Lineup (6 Slots, Left-to-Right Resolution) */}
      <div className="board-tray">
        <div className="chassis-sticker-left" aria-hidden="true">
          SPOOKY!
        </div>
        <div className="chassis-sticker-right" aria-hidden="true">
          CAT★
        </div>

        <div className="board-grid">
          {Array.from({ length: MAX_BOARD_SLOTS }).map((_, slotIdx) => {
            const isUnlocked = slotIdx < roundCfg.unlockedSlots;
            const roundsUntilUnlock = slotIdx + 1 - roundCfg.unlockedSlots;
            const card = board[slotIdx];
            const loc: CardLoc = { zone: 'board', index: slotIdx };
            const key = `board-${slotIdx}`;
            const isOpeningSlot = slotIdx === OPENING_SLOT;
            const isClosingSlot = slotIdx === closingSlot;
            const isMergeable = Boolean(
              isUnlocked && activePick && !isSameLoc(activePick.loc, loc) && card && canMergeCards(activePick.card, card),
            );
            const isSelected = Boolean(selected && isSameLoc(selected.loc, loc));
            const mergedHere = Boolean(lastMerge && isSameLoc(lastMerge.loc, loc));

            return (
              <div key={key} className="board-slot-wrap">
                <div
                  className={`board-slot ${!isUnlocked ? 'locked' : ''} ${hoverTarget === key ? 'drop-hover' : ''}`}
                  onDragOver={(e) => {
                    if (!isUnlocked) return;
                    e.preventDefault();
                    if (hoverTarget !== key) setHoverTarget(key);
                  }}
                  onDragLeave={handleDragLeaveKey(key)}
                  onDrop={isUnlocked ? handleDropOnSlot(loc) : undefined}
                  onClick={() => {
                    if (isUnlocked) handleSlotClick(loc, card);
                  }}
                >
                  {!isUnlocked ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                      <Lock size={28} opacity={0.68} />
                      <span style={{ fontSize: 13, fontWeight: 800 }}>{roundsUntilUnlock}回合后解锁</span>
                    </div>
                  ) : card ? (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'stretch', position: 'relative' }}>
                      {mergedHere && lastMerge && (
                        <div key={lastMerge.key} className="merge-burst-badge">
                          ★ 升至 {lastMerge.star}星!
                        </div>
                      )}
                      {isMergeable && <div className="merge-hint-pill">可升星!</div>}
                      <GameCard
                        cardId={card.cardId}
                        star={card.star}
                        interactive
                        draggable
                        selected={isSelected}
                        mergeHighlight={isMergeable}
                        justMerged={mergedHere}
                        onMouseEnter={() => sound.hover()}
                        onDragStart={handleDragStart(loc, card)}
                        onDragEnd={handleDragEnd}
                      />
                    </div>
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                        color: '#8e98ad',
                      }}
                    >
                      <ArrowDownToLine size={28} opacity={0.8} />
                      <span style={{ fontSize: 14, fontWeight: 800 }}>待装填</span>
                    </div>
                  )}
                </div>

                <div className="slot-index-pill">
                  <span>{slotIdx + 1}</span>
                  {isOpeningSlot && <span className="slot-role-tag opening">开幕位</span>}
                  {isClosingSlot && <span className="slot-role-tag closing">谢幕位</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls / Bolted Plate / Dynamic Red Sell Zones */}
      <div className="prep-bottom-bar">
        {activePick ? (
          renderSellZone('left')
        ) : hasShop ? (
          <button
            className="zzz-btn"
            style={{ height: 52 }}
            onMouseEnter={() => sound.hover()}
            onClick={onBackToShop}
          >
            <span className="keycap">B</span>
            <ShoppingBag size={18} color="#ffe226" />
            <span>商店</span>
          </button>
        ) : (
          <div
            style={{
              height: 52,
              borderRadius: 14,
              border: '3px solid #0b0d12',
              background: '#222633',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#5b647a',
              fontFamily: 'var(--font-tech)',
              fontWeight: 800,
              letterSpacing: 2,
            }}
          >
            EMPTY
          </div>
        )}

        <div className="prep-bolted-plate">
          <span className="plate-bolt" aria-hidden="true" />
          <span className="plate-watermark" aria-hidden="true">
            BATTLE BATTLE BATTLE
          </span>
          <span style={{ position: 'relative', zIndex: 2, fontWeight: 900, fontSize: 14 }}>
            {canForfeit
              ? '没有卡牌：空阵出战将扣除 1 颗爱心，按失败结算'
              : '出战卡牌（从左到右结算 · 同星叠放合星 · 双击上阵）'}
          </span>
          <span className="plate-watermark" aria-hidden="true">
            BATTLE BATTLE BATTLE
          </span>
          <span className="plate-bolt" aria-hidden="true" />
        </div>

        {activePick ? (
          renderSellZone('right')
        ) : (
          <button
            className="zzz-btn zzz-btn-primary"
            style={{ height: 52, fontSize: 18 }}
            disabled={!isActive || (!boardHasAnyCard && !canForfeit)}
            onMouseEnter={() => sound.hover()}
            onClick={onStartBattle}
            title={canForfeit
              ? '空阵出战：扣除 1 颗爱心，按失败结算'
              : !boardHasAnyCard ? '请至少拖入一张出战卡牌' : '开始自动战斗结算'}
          >
            <Swords size={20} />
            <span>{canForfeit ? '空阵出战' : '出战'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
