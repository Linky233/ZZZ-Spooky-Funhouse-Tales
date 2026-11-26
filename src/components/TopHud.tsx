import React, { useEffect, useState } from 'react';
import { BookOpen, Coins, Heart, RotateCcw, Volume2, VolumeX, Zap } from 'lucide-react';
import { MAX_HEARTS, MAX_ROUNDS } from '../data/rounds';

interface TopHudProps {
  round: number;
  hearts: number;
  charge: number;
  gold: number;
  muted: boolean;
  showGold?: boolean;
  onToggleMute: () => void;
  onOpenCodex: () => void;
  onRestart: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  round,
  hearts,
  charge,
  gold,
  muted,
  showGold = true,
  onToggleMute,
  onOpenCodex,
  onRestart,
}) => {
  const [confirmRestart, setConfirmRestart] = useState(false);

  useEffect(() => {
    if (!confirmRestart) return;
    const id = window.setTimeout(() => setConfirmRestart(false), 2800);
    return () => window.clearTimeout(id);
  }, [confirmRestart]);

  const padded = String(Math.max(0, gold)).padStart(8, '0');
  const leadingZeros = padded.slice(0, padded.length - String(Math.max(0, gold)).length);
  const activeDigits = String(Math.max(0, gold));
  const bonusHits = Math.floor(charge / 10);

  return (
    <header className="top-hud">
      <div className="hud-group">
        <button
          className="zzz-pill"
          style={{
            cursor: 'pointer',
            borderColor: confirmRestart ? '#ff621f' : undefined,
            color: confirmRestart ? '#ffae33' : undefined,
          }}
          onClick={() => {
            if (confirmRestart) {
              setConfirmRestart(false);
              onRestart();
            } else {
              setConfirmRestart(true);
            }
          }}
          title="重新开始本局挑战"
        >
          <RotateCcw size={15} color={confirmRestart ? '#ff621f' : undefined} />
          <span>{confirmRestart ? '确认重开?' : '重开'}</span>
        </button>

        <div className="zzz-pill">
          <span style={{ fontFamily: 'var(--font-tech)', fontSize: 15 }}>
            回合: <strong style={{ color: 'var(--zzz-lime)' }}>{round}</strong>/{MAX_ROUNDS}
          </span>
          <div style={{ display: 'flex', gap: 3, marginLeft: 4 }}>
            {Array.from({ length: MAX_HEARTS }).map((_, idx) => {
              const alive = idx < hearts;
              return (
                <Heart
                  key={idx}
                  size={17}
                  fill={alive ? '#ff3377' : '#252936'}
                  color={alive ? '#111' : '#555d73'}
                  strokeWidth={2.4}
                />
              );
            })}
          </div>
        </div>

        <div
          className="charge-pill"
          title={`当前蓄能 ${charge} 点：所有「飞弹」攻击卡出手时连击 +${bonusHits}`}
        >
          <Zap size={16} fill="#e291ff" color="#fff" />
          <span>蓄能</span>
          <span style={{ fontFamily: 'var(--font-tech)', fontSize: 17, color: '#ffe226' }}>{charge}</span>
          {bonusHits > 0 && (
            <span
              style={{
                fontSize: 11,
                background: '#ff2ea6',
                color: '#fff',
                padding: '1px 6px',
                borderRadius: 999,
                fontWeight: 900,
              }}
            >
              飞弹+{bonusHits}段
            </span>
          )}
        </div>

        <button className="zzz-pill" style={{ cursor: 'pointer' }} onClick={onOpenCodex}>
          <BookOpen size={15} color="#d8ff00" />
          <span>推荐 / 图鉴</span>
          <span className="keycap">Tab</span>
        </button>
      </div>

      <div className="hud-group">
        {showGold && (
          <div className="coin-display" title="当前金币">
            <span>
              <span className="coin-zero-pad">{leadingZeros}</span>
              <span>{activeDigits}</span>
            </span>
            <Coins size={20} color="#ffcb2b" fill="#ff9f1a" />
          </div>
        )}

        <button
          className="zzz-pill"
          style={{ cursor: 'pointer', padding: '6px 10px' }}
          onClick={onToggleMute}
          title={muted ? '开启音效' : '静音'}
        >
          {muted ? <VolumeX size={17} color="#9aa3b5" /> : <Volume2 size={17} color="#d8ff00" />}
        </button>
      </div>
    </header>
  );
};
