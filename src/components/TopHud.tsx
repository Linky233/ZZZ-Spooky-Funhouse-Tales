import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Coins, Dumbbell, Heart, Music, RotateCcw, Volume2, VolumeX, Zap } from 'lucide-react';
import { FACTION_META } from '../data/cards';
import { CHARACTERS } from '../data/characters';
import { MAX_HEARTS, MAX_ROUNDS } from '../data/rounds';
import { sound } from '../engine/sound';
import type { ArchetypeFaction, CharacterId } from '../types/game';

interface TopHudProps {
  round: number;
  hearts: number;
  charge: number;
  permanentPower?: number;
  characterId?: CharacterId;
  activeArchetype?: ArchetypeFaction | null;
  gold: number;
  muted: boolean;
  bgmEnabled?: boolean;
  showGold?: boolean;
  onToggleMute: () => void;
  onToggleBgm?: () => void;
  onOpenCodex: () => void;
  onRestart: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  round,
  hearts,
  charge,
  permanentPower = 0,
  characterId = 'phoenix',
  activeArchetype = null,
  gold,
  muted,
  bgmEnabled = true,
  showGold = true,
  onToggleMute,
  onToggleBgm,
  onOpenCodex,
  onRestart,
}) => {
  const [confirmRestart, setConfirmRestart] = useState(false);
  const [goldPop, setGoldPop] = useState<{ key: number; delta: number } | null>(null);
  const [chargePop, setChargePop] = useState<{ key: number; delta: number } | null>(null);
  const [powerPop, setPowerPop] = useState<{ key: number; delta: number } | null>(null);

  const prevGoldRef = useRef(gold);
  const prevChargeRef = useRef(charge);
  const prevPowerRef = useRef(permanentPower);

  useEffect(() => {
    if (!confirmRestart) return;
    const id = window.setTimeout(() => setConfirmRestart(false), 2800);
    return () => window.clearTimeout(id);
  }, [confirmRestart]);

  useEffect(() => {
    const diff = gold - prevGoldRef.current;
    prevGoldRef.current = gold;
    if (diff !== 0) {
      const key = Date.now() + Math.random();
      setGoldPop({ key, delta: diff });
      const t = window.setTimeout(() => setGoldPop((p) => (p?.key === key ? null : p)), 900);
      return () => window.clearTimeout(t);
    }
  }, [gold]);

  useEffect(() => {
    const diff = charge - prevChargeRef.current;
    prevChargeRef.current = charge;
    if (diff !== 0) {
      const key = Date.now() + Math.random();
      setChargePop({ key, delta: diff });
      const t = window.setTimeout(() => setChargePop((p) => (p?.key === key ? null : p)), 1050);
      return () => window.clearTimeout(t);
    }
  }, [charge]);

  useEffect(() => {
    const diff = permanentPower - prevPowerRef.current;
    prevPowerRef.current = permanentPower;
    if (diff !== 0) {
      const key = Date.now() + Math.random();
      setPowerPop({ key, delta: diff });
      const t = window.setTimeout(() => setPowerPop((p) => (p?.key === key ? null : p)), 1050);
      return () => window.clearTimeout(t);
    }
  }, [permanentPower]);

  const padded = String(Math.max(0, gold)).padStart(8, '0');
  const leadingZeros = padded.slice(0, padded.length - String(Math.max(0, gold)).length);
  const activeDigits = String(Math.max(0, gold));
  const bonusHits = Math.floor(charge / 10);
  const showChargeBadge = charge > 0 || activeArchetype === 'missile';
  const showPowerBadge = permanentPower > 0;
  const charMeta = CHARACTERS[characterId];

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
          onMouseEnter={() => sound.hover()}
          onClick={() => {
            sound.click();
            if (confirmRestart) {
              setConfirmRestart(false);
              onRestart();
            } else {
              setConfirmRestart(true);
            }
          }}
          title="重新开始挑战（返回选角界面可点首页）"
        >
          <RotateCcw size={15} color={confirmRestart ? '#ff621f' : undefined} />
          <span>{confirmRestart ? '确认重开?' : '重开'}</span>
        </button>

        <div className="zzz-pill">
          <span style={{ fontSize: 13, fontWeight: 900, color: charMeta.themeColor }}>{charMeta.name}</span>
          {activeArchetype && (
            <span
              style={{
                background: FACTION_META[activeArchetype].bg,
                color: FACTION_META[activeArchetype].text,
                border: '1.5px solid #111',
                borderRadius: 999,
                padding: '0 7px',
                fontSize: 11,
                fontWeight: 900,
              }}
            >
              {FACTION_META[activeArchetype].label}
            </span>
          )}
          <span style={{ fontFamily: 'var(--font-tech)', fontSize: 15 }}>
            回合: <strong style={{ color: 'var(--zzz-lime)' }}>{round}</strong>/{MAX_ROUNDS}
          </span>
          <div style={{ display: 'flex', gap: 3, marginLeft: 2 }}>
            {Array.from({ length: MAX_HEARTS }).map((_, idx) => {
              const alive = idx < hearts;
              return (
                <Heart
                  key={idx}
                  size={17}
                  fill={alive ? '#ff3377' : '#252936'}
                  color={alive ? '#111' : '#555d73'}
                  strokeWidth={2.4}
                  style={{ transition: 'transform 0.25s ease', transform: alive ? 'scale(1)' : 'scale(0.88)' }}
                />
              );
            })}
          </div>
        </div>

        {showChargeBadge && (
          <div
            className={`charge-pill ${chargePop ? 'hud-value-pop' : ''}`}
            style={{ position: 'relative' }}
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
            {chargePop && chargePop.delta > 0 && (
              <span key={chargePop.key} className="hud-delta-float charge">
                +{chargePop.delta}⚡
              </span>
            )}
          </div>
        )}

        {showPowerBadge && (
          <div
            className={`power-pill ${powerPop ? 'hud-value-pop' : ''}`}
            style={{ position: 'relative' }}
            title={`跨回合永久力量 ${permanentPower} 点：战斗开场直接继承，每点力量令所有攻击卡单次伤害 +1`}
          >
            <Dumbbell size={16} color="#ffe226" />
            <span>永久力量</span>
            <span style={{ fontFamily: 'var(--font-tech)', fontSize: 17, color: '#ffe226' }}>{permanentPower}</span>
            {powerPop && powerPop.delta > 0 && (
              <span key={powerPop.key} className="hud-delta-float gain">
                +{powerPop.delta}
              </span>
            )}
          </div>
        )}

        <button
          className="zzz-pill"
          style={{ cursor: 'pointer' }}
          onMouseEnter={() => sound.hover()}
          onClick={onOpenCodex}
        >
          <BookOpen size={15} color="#d8ff00" />
          <span>推荐 / 图鉴</span>
          <span className="keycap">Tab</span>
        </button>
      </div>

      <div className="hud-group">
        {showGold && (
          <div
            className={`coin-display ${goldPop ? 'hud-value-pop' : ''}`}
            style={{ position: 'relative' }}
            title="当前金币"
          >
            <span>
              <span className="coin-zero-pad">{leadingZeros}</span>
              <span>{activeDigits}</span>
            </span>
            <Coins size={20} color="#ffcb2b" fill="#ff9f1a" />
            {goldPop && (
              <span key={goldPop.key} className={`hud-delta-float ${goldPop.delta > 0 ? 'gain' : 'spend'}`}>
                {goldPop.delta > 0 ? `+${goldPop.delta}` : goldPop.delta}
              </span>
            )}
          </div>
        )}

        {onToggleBgm && (
          <button
            className="zzz-pill"
            style={{ cursor: 'pointer', padding: '6px 10px', opacity: bgmEnabled && !muted ? 1 : 0.55 }}
            onClick={onToggleBgm}
            title={bgmEnabled ? '关闭背景音乐' : '开启背景音乐'}
          >
            <Music size={17} color={bgmEnabled && !muted ? '#33f2d6' : '#8a94a8'} />
          </button>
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
