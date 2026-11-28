import React, { useEffect } from 'react';
import { Flame, Skull, Swords } from 'lucide-react';
import { getRoundConfig, ROUNDS } from '../data/rounds';
import { sound } from '../engine/sound';

interface PhaseBannerProps {
  mode: 'prep' | 'battle';
  round: number;
  target: number;
  disabled?: boolean;
  onDismiss: () => void;
}

export const PhaseBanner: React.FC<PhaseBannerProps> = ({ mode, round, target, disabled = false, onDismiss }) => {
  const roundCfg = getRoundConfig(round);

  useEffect(() => {
    if (mode === 'prep') {
      sound.bannerPrep();
    } else {
      sound.bannerBattle();
    }
  }, [mode]);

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
        {/* Faint Spooky ZZZ Watermark Motifs inside the Banner Strip */}
        <svg className="banner-watermark-svg" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMid slice" fill="none">
          <circle cx="150" cy="145" r="78" stroke="#fff" strokeWidth="10" opacity="0.08" />
          <circle cx="122" cy="135" r="14" fill="#fff" opacity="0.08" />
          <path d="M160 122 L182 144 M182 122 L160 144" stroke="#fff" strokeWidth="8" opacity="0.08" />
          <circle cx="950" cy="140" r="84" stroke="#fff" strokeWidth="10" opacity="0.08" />
          <text x="1020" y="160" fill="#fff" opacity="0.08" fontSize="92" fontWeight="900" fontFamily="var(--font-display)">
            SPOOKY
          </text>
        </svg>

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span
            style={{
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: 4,
              textShadow: '0 3px 0 #111, 0 0 18px rgba(0,0,0,0.35)',
            }}
          >
            {mode === 'prep' ? '准备阶段' : '战斗阶段'}
          </span>
          {roundCfg.isBoss && (
            <span
              style={{
                background: '#ff2ea6',
                color: '#fff',
                border: '2.5px solid #111',
                borderRadius: 999,
                padding: '2px 12px',
                fontSize: 13,
                fontWeight: 900,
                boxShadow: '0 3px 0 #111',
              }}
            >
              BOSS 战 · {roundCfg.enemyName}
            </span>
          )}
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: 'min(680px, 84cqw)',
            borderTop: '2.5px dashed rgba(15, 18, 26, 0.5)',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            fontSize: 15,
            fontWeight: 800,
            color: '#f3f6ff',
            textShadow: '0 2px 0 rgba(0,0,0,0.45)',
          }}
        >
          目标惊吓值
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            background: '#131826',
            border: '3px solid #0b0d12',
            borderRadius: 999,
            padding: '7px 38px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 4px 0 rgba(0,0,0,0.5), 0 0 0 3px rgba(255,255,255,0.12)',
          }}
        >
          <Flame size={22} fill="#ffbe26" color="#ff621f" />
          <span style={{ fontFamily: 'var(--font-tech)', fontSize: 25, fontWeight: 900, color: '#fff' }}>
            {target.toLocaleString()}
          </span>
        </div>

        <div style={{ position: 'relative', zIndex: 2, fontSize: 14, fontWeight: 800, marginTop: 2 }}>
          当前进度 · 第 {round} / 9 回合
        </div>

        <div className="banner-nodes-bar" style={{ position: 'relative', zIndex: 2 }}>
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

      <div className="banner-hint-pulse" style={{ marginTop: 22, fontSize: 14, fontWeight: 700, color: '#d5deef', letterSpacing: 1 }}>
        点击空白区域或按空格键继续
      </div>
    </div>
  );
};
