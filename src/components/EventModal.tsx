import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import type { CardInstance, GameEventDef } from '../types/game';
import { GameCard } from './GameCard';

interface EventModalProps {
  round: number;
  events: GameEventDef[];
  onConfirm: (chosen: GameEventDef) => void;
}

export const EventModal: React.FC<EventModalProps> = ({ round, events, onConfirm }) => {
  const [selectedId, setSelectedId] = useState<string>(events[0]?.id ?? '');
  const chosen = events.find((e) => e.id === selectedId) ?? events[0];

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
        <div style={{ fontSize: 13, fontWeight: 800, color: '#d8ff00', letterSpacing: 2, marginBottom: 4 }}>
          ROUND {round} / 9 · EVENT
        </div>
        <h2 style={{ margin: 0, fontSize: 26, fontWeight: 900 }}>请选择一个事件</h2>
      </div>

      <div style={{ display: 'flex', gap: 26, flexWrap: 'wrap', justifyContent: 'center' }}>
        {events.map((ev) => {
          const isSelected = ev.id === chosen?.id;
          return (
            <div
              key={ev.id}
              onClick={() => setSelectedId(ev.id)}
              onDoubleClick={() => onConfirm(ev)}
              style={{
                width: 280,
                minHeight: 330,
                borderRadius: 20,
                background: 'linear-gradient(180deg, #98a2b3 0%, #d8dde6 14%, #c6cdd9 100%)',
                border: isSelected ? '4px solid #d8ff00' : '4px solid #111',
                boxShadow: isSelected
                  ? '0 0 28px rgba(216, 255, 0, 0.42), 0 12px 26px rgba(0, 0, 0, 0.55)'
                  : '0 10px 24px rgba(0, 0, 0, 0.48)',
                padding: 12,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                transform: isSelected ? 'translateY(-6px) scale(1.02)' : 'none',
                transition: 'all 0.16s ease',
              }}
            >
              {/* Metal header */}
              <div
                style={{
                  background: '#171a24',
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
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#68738a' }} />
                <span>{ev.name}</span>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#68738a' }} />
              </div>

              {/* Inner dark slate */}
              <div
                style={{
                  flex: 1,
                  background: 'linear-gradient(180deg, #1b1f29 0%, #12151d 100%)',
                  borderRadius: 14,
                  border: '2.5px solid #0b0d12',
                  padding: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ fontSize: 16, lineHeight: 1.7, color: '#f3f6fc', fontWeight: 700, whiteSpace: 'pre-line' }}>
                  {ev.description}
                </div>

                {ev.tagBadge && (
                  <div
                    style={{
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
            </div>
          );
        })}
      </div>

      <button
        className="zzz-btn zzz-btn-confirm"
        style={{ fontSize: 17 }}
        disabled={!chosen}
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
    </div>
  );
};

interface StarterGrantModalProps {
  cards: CardInstance[];
  onConfirm: () => void;
}

export const StarterGrantModal: React.FC<StarterGrantModalProps> = ({ cards, onConfirm }) => {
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
        <div style={{ fontSize: 13, fontWeight: 800, color: '#3dd46a', letterSpacing: 2, marginBottom: 4 }}>
          飞弹礼盒已开启
        </div>
        <h2 style={{ margin: 0, fontSize: 28, fontWeight: 900 }}>获得卡牌</h2>
      </div>

      <div style={{ display: 'flex', gap: 22, justifyContent: 'center', flexWrap: 'wrap' }}>
        {cards.map((card) => (
          <div key={card.uid} style={{ width: 215 }}>
            <GameCard cardId={card.cardId} star={card.star} />
          </div>
        ))}
      </div>

      <button className="zzz-btn zzz-btn-confirm" style={{ fontSize: 17 }} onClick={onConfirm}>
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
        <span>确认并进入备战</span>
      </button>
    </div>
  );
};
