import React, { useEffect, useState } from 'react';
import { Check, Layers, Sparkles, X } from 'lucide-react';
import { MAX_BENCH_SLOTS } from '../data/rounds';
import { sound } from '../engine/sound';
import type { CardInstance, GameEventDef } from '../types/game';
import { GameCard } from './GameCard';

interface EventModalProps {
  round: number;
  events: GameEventDef[];
  board?: Array<CardInstance | null>;
  bench?: Array<CardInstance | null>;
  disabled?: boolean;
  onConfirm: (chosen: GameEventDef) => void;
}

export const EventModal: React.FC<EventModalProps> = ({
  round,
  events,
  board = [],
  bench = [],
  disabled = false,
  onConfirm,
}) => {
  const [selectedId, setSelectedId] = useState<string>(events[0]?.id ?? '');
  const [showDeck, setShowDeck] = useState(false);

  useEffect(() => {
    setSelectedId(events[0]?.id ?? '');
  }, [events]);

  const chosen = events.find((e) => e.id === selectedId) ?? events[0];
  const boardCards = board.filter((c): c is CardInstance => c !== null);
  const benchCards = bench.filter((c): c is CardInstance => c !== null);
  const totalOwned = boardCards.length + benchCards.length;

  useEffect(() => {
    if (disabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (showDeck) {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopImmediatePropagation();
          setShowDeck(false);
        }
        return;
      }
      if (e.key === 'ArrowLeft' && events.length > 1) {
        e.preventDefault();
        sound.click();
        setSelectedId(events[0].id);
      } else if (e.key === 'ArrowRight' && events.length > 1) {
        e.preventDefault();
        sound.click();
        setSelectedId(events[events.length - 1].id);
      } else if ((e.key === 'Enter' || e.key === ' ') && chosen) {
        e.preventDefault();
        onConfirm(chosen);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [chosen, disabled, events, onConfirm, showDeck]);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        gap: 20,
        position: 'relative',
      }}
    >
      {totalOwned > 0 && (
        <button
          className="zzz-pill"
          style={{
            position: 'absolute',
            top: 8,
            left: 18,
            cursor: 'pointer',
            fontSize: 13,
          }}
          onMouseEnter={() => sound.hover()}
          onClick={() => {
            sound.click();
            setShowDeck(true);
          }}
          title="查看当前出战阵容与备战仓库卡牌"
        >
          <Layers size={15} color="#d8ff00" />
          <span>卡牌 ({totalOwned})</span>
          <span style={{ color: '#9aa4ba', fontSize: 12 }}>
            · 仓库 {benchCards.length}/{MAX_BENCH_SLOTS}
          </span>
        </button>
      )}

      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 12.5, fontWeight: 900, color: '#d8ff00', letterSpacing: 2, marginBottom: 4 }}>
          ROUND {round} / 9 · {round === 1 ? 'STARTER GIFT BOX' : 'EVENT'}
        </div>
        <h2 style={{ margin: 0, fontSize: 25, fontWeight: 900 }}>请选择一个事件</h2>
      </div>

      <div style={{ display: 'flex', gap: 26, flexWrap: 'wrap', justifyContent: 'center' }}>
        {events.map((ev, idx) => {
          const isSelected = ev.id === chosen?.id;
          return (
            <div
              key={ev.id}
              className="shop-card-deal"
              style={{
                animationDelay: `${idx * 0.06}s`,
                width: 308,
                minHeight: 336,
                borderRadius: 22,
                background:
                  'radial-gradient(circle at 10% 8%, rgba(44, 242, 213, 0.35), transparent 28%), linear-gradient(180deg, #8e98ab 0%, #dfe3ec 16%, #c8cfdc 100%)',
                border: isSelected ? '4px solid #d8ff00' : '4px solid #111',
                boxShadow: isSelected
                  ? '0 0 30px rgba(216, 255, 0, 0.44), 0 14px 28px rgba(0, 0, 0, 0.58)'
                  : '0 10px 24px rgba(0, 0, 0, 0.48)',
                padding: '12px 12px 10px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                transform: isSelected ? 'translateY(-6px) scale(1.02)' : 'none',
                transition: 'transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease',
              }}
              onMouseEnter={() => sound.hover()}
              onClick={() => {
                sound.click();
                setSelectedId(ev.id);
              }}
              onDoubleClick={() => onConfirm(ev)}
            >
              <div
                style={{
                  background: 'linear-gradient(180deg, #272c3a 0%, #151821 100%)',
                  color: '#fff',
                  borderRadius: 999,
                  border: '2.5px solid #0b0d12',
                  padding: '7px 14px',
                  textAlign: 'center',
                  fontWeight: 900,
                  fontSize: 18,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18)',
                }}
              >
                <span className="plate-bolt" />
                <span>{ev.name}</span>
                <span className="plate-bolt" />
              </div>

              <div
                style={{
                  flex: 1,
                  background: 'linear-gradient(180deg, #1d212b 0%, #12151d 100%)',
                  borderRadius: 14,
                  border: '3px solid #0b0d12',
                  padding: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    bottom: -8,
                    right: -6,
                    fontFamily: 'var(--font-display)',
                    fontSize: 48,
                    color: '#fff',
                    opacity: 0.04,
                    transform: 'rotate(-8deg)',
                    pointerEvents: 'none',
                  }}
                >
                  SPOOKY
                </span>

                <div
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    fontSize: 15.5,
                    lineHeight: 1.72,
                    color: '#f3f6fc',
                    fontWeight: 700,
                    whiteSpace: 'pre-line',
                    textWrap: 'pretty',
                  }}
                >
                  {ev.description}
                </div>

                {ev.tagBadge && (
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      alignSelf: 'flex-start',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      background: isSelected ? '#d8ff00' : '#2c3242',
                      color: isSelected ? '#111' : '#d7dfef',
                      border: '2px solid #0b0d12',
                      borderRadius: 999,
                      padding: '4px 12px',
                      fontSize: 12,
                      fontWeight: 900,
                    }}
                  >
                    <Sparkles size={13} />
                    <span>{ev.tagBadge}</span>
                  </div>
                )}
              </div>

              <div
                aria-hidden="true"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 18,
                  fontSize: 9,
                  fontFamily: 'var(--font-tech)',
                  fontWeight: 900,
                  color: '#464e61',
                }}
              >
                <span>•</span>
                <span>▮▯▮</span>
                <span>•</span>
              </div>
            </div>
          );
        })}
      </div>

      <button
        className="zzz-btn zzz-btn-confirm"
        style={{ fontSize: 17 }}
        disabled={!chosen}
        onMouseEnter={() => sound.hover()}
        onClick={() => chosen && onConfirm(chosen)}
      >
        <span
          style={{
            width: 24,
            height: 24,
            borderRadius: '50%',
            background: '#2ad964',
            color: '#111',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Check size={16} strokeWidth={3.5} />
        </span>
        <span>确认</span>
      </button>

      {showDeck && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 65,
            background: 'rgba(8, 10, 16, 0.84)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setShowDeck(false)}
        >
          <div
            className="modal-pop-in"
            style={{
              width: 'min(920px, 94cqw)',
              maxHeight: '84cqh',
              background: '#191d28',
              border: '4px solid #0b0d12',
              borderRadius: 20,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 24px 64px rgba(0,0,0,0.75)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 18px',
                background: 'linear-gradient(90deg, #2b3248 0%, #1c202e 100%)',
                borderBottom: '3px solid #0b0d12',
              }}
            >
              <div style={{ fontWeight: 900, fontSize: 16, color: '#d8ff00' }}>
                当前持有卡牌 · 出战 {boardCards.length} 张 / 仓库 {benchCards.length} 张
              </div>
              <button
                className="zzz-btn"
                style={{ padding: '5px 10px', background: '#e03526' }}
                onClick={() => setShowDeck(false)}
              >
                <X size={17} />
              </button>
            </div>

            <div style={{ padding: 18, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#9aa4ba', marginBottom: 8 }}>出战槽位</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: 10 }}>
                  {board.slice(0, 6).map((c, idx) =>
                    c ? (
                      <div key={c.uid} className="final-showcase-card" style={{ height: 142 }}>
                        <GameCard cardId={c.cardId} star={c.star} compact />
                      </div>
                    ) : (
                      <div
                        key={idx}
                        style={{
                          height: 142,
                          borderRadius: 12,
                          border: '2px dashed #32384a',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#5c6478',
                          fontFamily: 'var(--font-tech)',
                          fontSize: 12,
                        }}
                      >
                        #{idx + 1} 空
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#9aa4ba', marginBottom: 8 }}>
                  备战仓库 ({benchCards.length}/{MAX_BENCH_SLOTS})
                </div>
                {benchCards.length > 0 ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: 10 }}>
                    {benchCards.map((c) => (
                      <div key={c.uid} className="final-showcase-card" style={{ height: 142 }}>
                        <GameCard cardId={c.cardId} star={c.star} compact />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ fontSize: 13, color: '#778196' }}>当前备战仓库为空</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface StarterGrantModalProps {
  boxName?: string;
  cards: CardInstance[];
  disabled?: boolean;
  onConfirm: () => void;
}

export const StarterGrantModal: React.FC<StarterGrantModalProps> = ({
  boxName = '初始礼盒',
  cards,
  disabled = false,
  onConfirm,
}) => {
  useEffect(() => {
    sound.giftOpen();
  }, []);

  useEffect(() => {
    if (disabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onConfirm();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [disabled, onConfirm]);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        gap: 24,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 900, color: '#3dd46a', letterSpacing: 2, marginBottom: 4 }}>
          ★ {boxName}已开启 ★
        </div>
        <h2 style={{ margin: 0, fontSize: 28, fontWeight: 900 }}>获得卡牌</h2>
      </div>

      <div style={{ display: 'flex', gap: 22, justifyContent: 'center', flexWrap: 'wrap' }}>
        {cards.map((card, idx) => (
          <div key={card.uid} className="shop-card-deal" style={{ width: 222, animationDelay: `${idx * 0.08}s` }}>
            <GameCard cardId={card.cardId} star={card.star} />
          </div>
        ))}
      </div>

      <button
        className="zzz-btn zzz-btn-confirm"
        style={{ fontSize: 17 }}
        onMouseEnter={() => sound.hover()}
        onClick={onConfirm}
      >
        <span
          style={{
            width: 24,
            height: 24,
            borderRadius: '50%',
            background: '#2ad964',
            color: '#111',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Check size={16} strokeWidth={3.5} />
        </span>
        <span>确认</span>
      </button>
    </div>
  );
};
