import React, { useEffect } from 'react';
import { Flame, Skull, Swords } from 'lucide-react';
import { ROUNDS } from '../data/rounds';

interface PhaseBannerProps {
  mode: 'prep' | 'battle';
  round: number;
  target: number;
  disabled?: boolean;
  onDismiss: () => void;
}

export const PhaseBanner: React.FC<PhaseBannerProps> = ({ mode, round, target, disabled = false, onDismiss }) => {
  useEffect(() => {
    if (disabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        onDismiss();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [disabled, onDismiss]);

  return (
    <div className="banner-overlay" onClick={onDismiss}>
      <div className={`banner-strip ${mode === 'prep' ? 'prep-grad' : 'battle-grad'}`}>
        <div
          style={{
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: 4,
            textShadow: '0 3px 0 #111',
          }}
        >
          {mode === 'prep' ? '准备阶段' : '战斗阶段'}
        </div>

        <div
          style={{
            width: 'min(640px, 82vw)',
            borderTop: '2px dashed rgba(15, 18, 26, 0.45)',
          }}
        />

        <div style={{ fontSize: 15, fontWeight: 800, color: '#f3f6ff', textShadow: '0 2px 0 rgba(0,0,0,0.45)' }}>
          目标惊吓值
        </div>

        <div
          style={{
            background: '#131826',
            border: '3px solid #0b0d12',
            borderRadius: 999,
            padding: '7px 36px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 4px 0 rgba(0,0,0,0.45)',
          }}
        >
          <Flame size={22} fill="#ffbe26" color="#ff621f" />
          <span style={{ fontFamily: 'var(--font-tech)', fontSize: 24, fontWeight: 900, color: '#fff' }}>
            {target.toLocaleString()}
          </span>
        </div>

        <div style={{ fontSize: 14, fontWeight: 800, marginTop: 4 }}>当前进度 · 第 {round} / 9 回合</div>

        <div className="banner-nodes-bar">
          {ROUNDS.map((r) => {
            const isCurrent = r.round === round;
            const isCleared = r.round < round;
            return (
              <div
                key={r.round}
                className={`banner-node ${isCurrent ? 'current' : isCleared ? 'cleared' : ''}`}
                title={`第 ${r.round} 回合 · 目标 ${r.target}`}
              >
                {r.isBoss ? <Skull size={15} /> : <Swords size={15} />}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: 22, fontSize: 14, fontWeight: 700, color: '#c8d1e4', letterSpacing: 1 }}>
        点击空白区域或按空格键继续
      </div>
    </div>
  );
};
