import React, { useEffect, useRef, useState } from 'react';
import { Check, Coins, FastForward, Flame, Heart, Lock, Music, Pause, Play, ShieldAlert, Volume2, VolumeX, Zap } from 'lucide-react';
import { getCardDef, getCardStarStats } from '../data/cards';
import { MAX_BOARD_SLOTS, MAX_HEARTS, MAX_ROUNDS } from '../data/rounds';
import { sound } from '../engine/sound';
import type { BattleResult, CardInstance, RoundConfig } from '../types/game';
import { GameCard } from './GameCard';
import { EnemyArt, PhoenixAvatar, SpookyPumpkinTotem, TrickVanArt } from './SceneArt';

interface BattleViewProps {
  roundCfg: RoundConfig;
  hearts: number;
  charge: number;
  muted?: boolean;
  bgmEnabled?: boolean;
  onToggleMute?: () => void;
  onToggleBgm?: () => void;
  initialBoard: Array<CardInstance | null>;
  result: BattleResult;
  onComplete: () => void;
}

interface FloatingDmg {
  id: number;
  value: number;
  x: number;
  y: number;
  big?: boolean;
}

interface Projectile {
  id: number;
  arcY: number;
  endY: number;
}

interface ImpactBurst {
  id: number;
  x: number;
  y: number;
  scale: number;
}

interface SlotFxTag {
  id: number;
  slotIndex: number;
  text: string;
  tone: 'buff' | 'gold' | 'spawn' | 'transform';
}

export const BattleView: React.FC<BattleViewProps> = ({
  roundCfg,
  hearts,
  charge,
  muted = false,
  bgmEnabled = true,
  onToggleMute,
  onToggleBgm,
  initialBoard,
  result,
  onComplete,
}) => {
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [paused, setPaused] = useState(false);
  const [displayBoard, setDisplayBoard] = useState<Array<CardInstance | null>>(() =>
    initialBoard.slice(0, MAX_BOARD_SLOTS).map((c) => (c ? { ...c } : null)),
  );
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [resolvedSlots, setResolvedSlots] = useState<Set<number>>(new Set());
  const [globalBuff, setGlobalBuff] = useState(0);
  const [slotOverrides, setSlotOverrides] = useState<Record<number, { dmg?: number; hits?: number; boosted?: boolean }>>(
    {},
  );
  const [currentScore, setCurrentScore] = useState(0);
  const [callout, setCallout] = useState<string>('战斗开始！卡牌从左到右依次触发');
  const [vanFiring, setVanFiring] = useState(false);
  const [enemyHit, setEnemyHit] = useState(false);
  const [stageShake, setStageShake] = useState(false);
  const [comboCount, setComboCount] = useState(0);
  const [floatingDmgs, setFloatingDmgs] = useState<FloatingDmg[]>([]);
  const [projectiles, setProjectiles] = useState<Projectile[]>([]);
  const [impacts, setImpacts] = useState<ImpactBurst[]>([]);
  const [slotFxTags, setSlotFxTags] = useState<SlotFxTag[]>([]);

  const speedRef = useRef(speed);
  const pausedRef = useRef(paused);
  const skippedRef = useRef(false);
  const popupSeq = useRef(1);
  const reachedRef = useRef({ m1: false, m2: false, m3: false });

  speedRef.current = speed;
  pausedRef.current = paused;

  useEffect(() => {
    let cancelled = false;
    let activeTimerId: number | null = null;

    skippedRef.current = false;
    reachedRef.current = { m1: false, m2: false, m3: false };
    setDisplayBoard(initialBoard.slice(0, MAX_BOARD_SLOTS).map((c) => (c ? { ...c } : null)));
    setActiveSlot(null);
    setResolvedSlots(new Set());
    setGlobalBuff(0);
    setSlotOverrides({});
    setCurrentScore(0);
    setComboCount(0);
    setProjectiles([]);
    setImpacts([]);
    setFloatingDmgs([]);
    setSlotFxTags([]);

    const pushSlotTag = (slotIndex: number, text: string, tone: SlotFxTag['tone']) => {
      const id = popupSeq.current++;
      setSlotFxTags((prev) => [...prev.slice(-6), { id, slotIndex, text, tone }]);
    };

    const waitMs = (ms: number) =>
      new Promise<void>((resolve) => {
        if (cancelled || skippedRef.current) {
          resolve();
          return;
        }
        let elapsed = 0;
        const step = 30;
        const tick = () => {
          activeTimerId = null;
          if (cancelled || skippedRef.current) {
            resolve();
            return;
          }
          if (!pausedRef.current) {
            elapsed += step * speedRef.current;
          }
          if (elapsed >= ms) {
            resolve();
          } else {
            activeTimerId = window.setTimeout(tick, step);
          }
        };
        activeTimerId = window.setTimeout(tick, step);
      });

    const checkMilestones = (score: number, silentMulti = false) => {
      let played = false;
      if (!reachedRef.current.m1 && score >= roundCfg.target) {
        reachedRef.current.m1 = true;
        sound.milestone(1);
        played = true;
      }
      if (!reachedRef.current.m2 && score >= roundCfg.bonus1) {
        reachedRef.current.m2 = true;
        if (!silentMulti || !played) {
          sound.milestone(2);
          played = true;
        }
      }
      if (!reachedRef.current.m3 && score >= roundCfg.bonus2) {
        reachedRef.current.m3 = true;
        if (!silentMulti || !played) {
          sound.milestone(3);
        }
      }
    };

    const run = async () => {
      await waitMs(440);
      if (cancelled) return;

      let runningScore = 0;
      let runningGlobalBuff = 0;

      for (const step of result.steps) {
        if (cancelled) return;
        if (skippedRef.current) break;

        if (step.type === 'transform') {
          setActiveSlot(step.slotIndex);
          setCallout(step.message);
          sound.transform();
          pushSlotTag(step.slotIndex, '幻化复刻!', 'transform');
          setDisplayBoard((prev) => {
            const next = [...prev];
            next[step.slotIndex] = { ...step.toCard };
            return next;
          });
          await waitMs(560);
          continue;
        }

        if (step.type === 'slot_skip') {
          setActiveSlot(step.slotIndex);
          if (step.card) {
            setCallout(`${getCardDef(step.card.cardId).name}：${step.reason}`);
            await waitMs(260);
          }
          setResolvedSlots((prev) => new Set(prev).add(step.slotIndex));
          continue;
        }

        if (step.type === 'support_buff') {
          setActiveSlot(step.slotIndex);
          setCallout(step.message);
          runningGlobalBuff = step.totalGlobalBuff;
          setGlobalBuff(step.totalGlobalBuff);
          sound.buff();
          pushSlotTag(step.slotIndex, `全队伤害 +${step.globalDamageAdded}!`, 'buff');
          await waitMs(540);
          setResolvedSlots((prev) => new Set(prev).add(step.slotIndex));
          continue;
        }

        if (step.type === 'pre_attack') {
          setActiveSlot(step.slotIndex);
          setCallout(step.message);
          if (step.goldGained > 0) {
            sound.sellCoin();
            pushSlotTag(step.slotIndex, `金币 +${step.goldGained}`, 'gold');
          } else if (step.spawnedCards.length > 0) {
            sound.cardSpawn();
            pushSlotTag(step.slotIndex, `获得 动能积蓄!`, 'spawn');
          } else {
            sound.buff();
            pushSlotTag(step.slotIndex, `伤害 +${step.damageAdded}!`, 'buff');
          }
          const base = getCardStarStats(step.card.cardId, step.card.star);
          if (step.damageAdded > 0 && base.damage !== undefined) {
            setSlotOverrides((prev) => ({
              ...prev,
              [step.slotIndex]: {
                ...prev[step.slotIndex],
                dmg: base.damage! + runningGlobalBuff + step.damageAdded,
              },
            }));
          }
          await waitMs(400);
          continue;
        }

        if (step.type === 'attack') {
          setActiveSlot(step.slotIndex);
          const def = getCardDef(step.card.cardId);
          setCallout(
            `${def.name} 发动连击！${step.perHitDamage} × ${step.totalHits} = ${step.totalDamage.toLocaleString()}`,
          );
          setSlotOverrides((prev) => ({
            ...prev,
            [step.slotIndex]: {
              dmg: step.perHitDamage,
              hits: step.totalHits,
              boosted: step.bonusHits > 0,
            },
          }));

          const perHitDelay = step.totalHits > 10 ? 95 : step.totalHits > 6 ? 125 : step.totalHits > 3 ? 160 : 210;

          for (let h = 0; h < step.totalHits; h++) {
            if (cancelled || skippedRef.current) break;
            setVanFiring(true);
            setEnemyHit(true);
            setStageShake(true);
            setComboCount(h + 1);

            if (h % 2 === 0) {
              sound.missileLaunch();
            }
            sound.missileHit(h);

            const pid = popupSeq.current++;
            const arcY = -36 - (h % 4) * 18;
            const endY = ((h * 17) % 44) - 22;
            const impactX = 72 + ((h * 13) % 14) - 7;
            const impactY = 44 + ((h * 19) % 24) - 12;

            setProjectiles((prev) => [...prev.slice(-10), { id: pid, arcY, endY }]);
            setImpacts((prev) => [
              ...prev.slice(-8),
              { id: pid, x: impactX, y: impactY, scale: step.perHitDamage >= 120 ? 1.25 : 0.95 },
            ]);
            setFloatingDmgs((prev) => [
              ...prev.slice(-14),
              {
                id: pid,
                value: step.perHitDamage,
                x: 69 + ((h * 19) % 18) - 9,
                y: 30 + ((h * 23) % 24) - 10,
                big: step.perHitDamage >= 120 || h === step.totalHits - 1,
              },
            ]);

            runningScore += step.perHitDamage;
            setCurrentScore(runningScore);
            checkMilestones(runningScore);

            await waitMs(Math.max(60, Math.floor(perHitDelay * 0.55)));
            setVanFiring(false);
            setStageShake(false);
            await waitMs(Math.max(35, perHitDelay - Math.floor(perHitDelay * 0.55)));
            setEnemyHit(false);
          }

          if (!cancelled && !skippedRef.current) {
            runningScore = step.cumulativeScore;
            setCurrentScore(runningScore);
            checkMilestones(runningScore);
            await waitMs(220);
            setComboCount(0);
            setResolvedSlots((prev) => new Set(prev).add(step.slotIndex));
          }
          continue;
        }

        if (step.type === 'post_attack') {
          setActiveSlot(step.slotIndex);
          setCallout(step.message);
          sound.cardSpawn();
          pushSlotTag(step.slotIndex, '谢幕：动能积蓄!', 'spawn');
          await waitMs(440);
        }
      }

      if (cancelled) return;

      if (skippedRef.current) {
        setDisplayBoard((prev) => {
          const next = [...prev];
          result.resolvedBoard.forEach((c, idx) => {
            next[idx] = c ? { ...c } : null;
          });
          return next;
        });
      }

      setCurrentScore(result.finalScore);
      checkMilestones(result.finalScore, true);
      setActiveSlot(null);
      setVanFiring(false);
      setEnemyHit(false);
      setStageShake(false);
      setComboCount(0);
      setCallout(
        result.passed
          ? `惊吓值达成！总计 ${result.finalScore.toLocaleString()} / ${roundCfg.target.toLocaleString()}`
          : `未能吓退强敌（${result.finalScore.toLocaleString()} / ${roundCfg.target.toLocaleString()}）`,
      );

      if (skippedRef.current) {
        await new Promise<void>((r) => {
          activeTimerId = window.setTimeout(r, 120);
        });
      } else {
        await waitMs(740);
      }
      if (!cancelled) {
        onComplete();
      }
    };

    void run();
    return () => {
      cancelled = true;
      if (activeTimerId !== null) {
        window.clearTimeout(activeTimerId);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, roundCfg]);

  const getBarPercent = (val: number) => {
    if (val <= 0) return 0;
    if (val <= roundCfg.target) {
      return (val / roundCfg.target) * 50;
    }
    if (val <= roundCfg.bonus1) {
      return 50 + ((val - roundCfg.target) / Math.max(1, roundCfg.bonus1 - roundCfg.target)) * 25;
    }
    if (val <= roundCfg.bonus2) {
      return 75 + ((val - roundCfg.bonus1) / Math.max(1, roundCfg.bonus2 - roundCfg.bonus1)) * 25;
    }
    return 100;
  };

  const barPct = getBarPercent(currentScore);
  const m1Hit = currentScore >= roundCfg.target;
  const m2Hit = currentScore >= roundCfg.bonus1;
  const m3Hit = currentScore >= roundCfg.bonus2;

  return (
    <div className="screen-layer" style={{ paddingBottom: 10, gap: 8 }}>
      {/* Top Battle HUD with 3-Milestone Scare Bar */}
      <div className="top-hud" style={{ paddingBottom: 20 }}>
        <div className="hud-group">
          <button
            className="zzz-pill"
            style={{ cursor: 'pointer', padding: '6px 11px' }}
            onClick={() => {
              sound.click();
              setPaused((p) => !p);
            }}
            title={paused ? '继续播放' : '暂停'}
          >
            {paused ? <Play size={16} color="#d8ff00" /> : <Pause size={16} />}
          </button>

          <div className="zzz-pill">
            <span style={{ fontFamily: 'var(--font-tech)', fontSize: 15 }}>
              回合: <strong style={{ color: 'var(--zzz-lime)' }}>{roundCfg.round}</strong>/{MAX_ROUNDS}
            </span>
            <div style={{ display: 'flex', gap: 3, marginLeft: 4 }}>
              {Array.from({ length: MAX_HEARTS }).map((_, idx) => (
                <Heart
                  key={idx}
                  size={16}
                  fill={idx < hearts ? '#ff3377' : '#252936'}
                  color={idx < hearts ? '#111' : '#555d73'}
                  strokeWidth={2.4}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Center 3-Milestone Progress Bar */}
        <div className="scare-bar-wrap">
          <div className="scare-bar-track">
            <div className="scare-bar-fill" style={{ width: `${barPct}%` }} />
          </div>

          <div className="scare-milestone" style={{ left: '0%' }}>
            <div className="scare-milestone-dot" style={{ background: '#171b26', width: 34, height: 34 }}>
              <Flame size={19} fill="#ffe226" color="#ff621f" />
            </div>
            <div className="scare-milestone-val" style={{ color: '#ffe226', fontSize: 15 }}>
              {currentScore.toLocaleString()}
            </div>
          </div>

          <div className="scare-milestone" style={{ left: '50%' }}>
            <div className={`scare-milestone-dot ${m1Hit ? 'reached' : ''}`}>
              {m1Hit ? <Check size={17} color="#111" strokeWidth={3.5} /> : <ShieldAlert size={16} color="#ff802b" />}
            </div>
            <div className="scare-milestone-val">{roundCfg.target.toLocaleString()}</div>
          </div>

          <div className="scare-milestone" style={{ left: '75%' }}>
            <div className={`scare-milestone-dot ${m2Hit ? 'reached' : ''}`}>
              {m2Hit ? <Check size={17} color="#111" strokeWidth={3.5} /> : <Coins size={16} color="#ffcb2b" />}
            </div>
            <div className="scare-milestone-val">{roundCfg.bonus1.toLocaleString()}</div>
          </div>

          <div className="scare-milestone" style={{ left: '100%' }}>
            <div className={`scare-milestone-dot ${m3Hit ? 'reached' : ''}`}>
              {m3Hit ? <Check size={17} color="#111" strokeWidth={3.5} /> : <Coins size={16} color="#ffcb2b" />}
            </div>
            <div className="scare-milestone-val">{roundCfg.bonus2.toLocaleString()}</div>
          </div>
        </div>

        <div className="hud-group">
          <button
            className="zzz-pill"
            style={{ cursor: 'pointer', borderColor: speed === 2 ? '#d8ff00' : undefined }}
            onClick={() => {
              sound.click();
              setSpeed((s) => (s === 1 ? 2 : 1));
            }}
          >
            <FastForward size={15} color={speed === 2 ? '#d8ff00' : '#fff'} />
            <span>{speed}×</span>
          </button>
          <button
            className="zzz-pill"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              sound.click();
              skippedRef.current = true;
              setPaused(false);
            }}
          >
            <span>跳过</span>
          </button>
          {onToggleBgm && (
            <button
              className="zzz-pill"
              style={{ cursor: 'pointer', padding: '6px 9px', opacity: bgmEnabled && !muted ? 1 : 0.55 }}
              onClick={onToggleBgm}
              title={bgmEnabled ? '关闭背景音乐' : '开启背景音乐'}
            >
              <Music size={15} color={bgmEnabled && !muted ? '#33f2d6' : '#8a94a8'} />
            </button>
          )}
          {onToggleMute && (
            <button
              className="zzz-pill"
              style={{ cursor: 'pointer', padding: '6px 9px' }}
              onClick={onToggleMute}
              title={muted ? '开启声音' : '静音'}
            >
              {muted ? <VolumeX size={15} color="#9aa3b5" /> : <Volume2 size={15} color="#d8ff00" />}
            </button>
          )}
        </div>
      </div>

      {/* Main Outer Ring Spooky Night Arena */}
      <div className={`battle-stage ${stageShake ? 'stage-shake' : ''}`}>
        {/* Rich Illustrated ZZZ Outer Ring Halloween Town Backdrop */}
        <svg
          viewBox="0 0 1200 440"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        >
          <defs>
            <radialGradient id="moonGlow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#e8ffff" stopOpacity="0.92" />
              <stop offset="68%" stopColor="#bde8eb" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#357a8a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="desertRoad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f4339" />
              <stop offset="35%" stopColor="#856347" />
              <stop offset="100%" stopColor="#ab7e55" />
            </linearGradient>
          </defs>

          {/* Giant Cratered Halloween Full Moon + Hollow Rift Swirl */}
          <circle cx="845" cy="85" r="135" fill="url(#moonGlow)" />
          <circle cx="845" cy="85" r="88" fill="#d9f5f2" opacity="0.72" />
          <circle cx="815" cy="65" r="18" fill="#9bc7c9" opacity="0.45" />
          <circle cx="885" cy="95" r="24" fill="#9bc7c9" opacity="0.38" />
          {/* Hollow anomaly vortex near moon */}
          <circle cx="745" cy="72" r="16" fill="#2c3e66" opacity="0.65" />
          <circle cx="745" cy="72" r="9" stroke="#7ce8ff" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.8" />

          {/* Distant Desert Mesas & Billboard Tower */}
          <path
            d="M0 275 L120 190 L240 235 L410 175 L540 245 L655 155 L730 160 L765 235 L920 185 L1060 225 L1200 195 L1200 310 L0 310 Z"
            fill="#142d38"
            opacity="0.85"
          />
          {/* Speaker Billboard Silhouette on Mesa */}
          <g transform="translate(790, 88)" opacity="0.82">
            <rect x="42" y="72" width="10" height="72" fill="#10222b" />
            <rect x="10" y="32" width="84" height="42" rx="4" fill="#18313d" stroke="#0c1a21" strokeWidth="3" />
            <circle cx="62" cy="53" r="13" fill="#2b5566" />
            <line x1="0" y1="74" x2="112" y2="68" stroke="#0c1a21" strokeWidth="4" />
          </g>

          {/* Palm Tree & Streetlamps */}
          <g stroke="#0e2029" strokeWidth="4" fill="none" opacity="0.8">
            <path d="M1070 285 Q1076 210 1084 135" />
            <path d="M1084 135 Q1050 120 1038 140 M1084 135 Q1115 118 1126 138 M1084 135 Q1062 104 1054 112" />
            <path d="M535 288 L535 192 L556 186" />
          </g>
          <circle cx="558" cy="192" r="6" fill="#fff4b8" opacity="0.85" />
          <circle cx="558" cy="192" r="18" fill="#fff4b8" opacity="0.16" />

          {/* Left Outer Ring Stucco Storefront + String Lights */}
          <polygon points="0,128 310,106 385,152 385,305 0,315" fill="#703e29" stroke="#141820" strokeWidth="4" />
          <polygon points="0,122 314,98 392,148 384,156 310,108 0,132" fill="#2c4a47" stroke="#141820" strokeWidth="3" />
          <rect x="218" y="156" width="32" height="36" rx="3" fill="#4a332a" stroke="#1a1412" strokeWidth="2.5" />
          {/* Warm Glowing Halloween Fairy Lights */}
          <path d="M0 146 Q105 174 205 138 Q295 178 380 156" stroke="#171412" strokeWidth="2.8" fill="none" />
          {[28, 72, 118, 162, 205, 248, 292, 338].map((lx, idx) => {
            const ly = idx < 4 ? 152 + Math.sin(idx) * 10 : 156 + Math.cos(idx) * 10;
            return (
              <g key={lx}>
                <circle cx={lx} cy={ly} r="11" fill="#ffb82b" opacity="0.22" />
                <circle cx={lx} cy={ly} r="4.5" fill={idx % 2 === 0 ? '#ffe666' : '#ff841f'} />
              </g>
            );
          })}

          {/* Sandy Outer Ring Ground & Tire Tracks */}
          <rect x="0" y="286" width="1200" height="154" fill="url(#desertRoad)" />
          <path d="M290 365 Q560 335 780 298 M350 385 Q610 348 820 304" stroke="#6b4e37" strokeWidth="5" fill="none" opacity="0.45" />
          {/* Scattered street flyers */}
          <polygon points="95,382 142,374 152,390 104,398" fill="#d9e3eb" opacity="0.55" />
          <polygon points="1030,342 1095,334 1118,354 1048,362" fill="#4ab39b" opacity="0.48" />

          {/* Right Wooden Crates + Stacked Jack-o'-Lanterns + Candles */}
          <g transform="translate(1030, 224)">
            <rect x="0" y="34" width="96" height="68" fill="#6b442b" stroke="#171412" strokeWidth="4" />
            <line x1="0" y1="68" x2="96" y2="68" stroke="#171412" strokeWidth="3" />
            <ellipse cx="52" cy="22" rx="24" ry="16" fill="#ffae24" stroke="#171412" strokeWidth="3.5" />
            <ellipse cx="52" cy="-2" rx="18" ry="13" fill="#ffc43b" stroke="#171412" strokeWidth="3.5" />
            <circle cx="46" cy="-2" r="2.8" fill="#171412" />
            <circle cx="58" cy="-2" r="2.8" fill="#171412" />
            {/* Foreground Crate + Big Glowing Pumpkin */}
            <rect x="86" y="72" width="84" height="58" fill="#593620" stroke="#171412" strokeWidth="4" />
            <ellipse cx="128" cy="56" rx="28" ry="19" fill="#ff9f1a" stroke="#171412" strokeWidth="3.8" />
            <circle cx="119" cy="56" r="4" fill="#ffe97d" />
            <circle cx="137" cy="56" r="4" fill="#ffe97d" />
          </g>
        </svg>

        {/* Left Wall Totem Cameo */}
        <div
          style={{
            position: 'absolute',
            left: '1.2%',
            bottom: '28%',
            width: 68,
            pointerEvents: 'none',
            opacity: 0.92,
            zIndex: 3,
          }}
        >
          <SpookyPumpkinTotem />
        </div>

        {/* Top-left ZZZ Charge Suitcase + Phoenix Co-Pilot Badge */}
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 16,
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 14,
              overflow: 'hidden',
              border: vanFiring ? '3px solid #d8ff00' : '3px solid #0b0d12',
              boxShadow: vanFiring ? '0 0 16px rgba(216,255,0,0.65)' : '0 4px 10px rgba(0,0,0,0.5)',
              transition: 'all 0.14s ease',
            }}
            title="出战代理人：菲欧妮（PHOENIX）"
          >
            <PhoenixAvatar showTag={false} />
          </div>

          <div
            style={{
              minWidth: 74,
              borderRadius: 14,
              background: 'linear-gradient(180deg, #2b233d 0%, #161322 100%)',
              border: '3px solid #c06bff',
              boxShadow: '0 0 16px rgba(192,107,255,0.42)',
              padding: '5px 10px 4px',
              textAlign: 'center',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4 }}>
              <Zap size={15} fill="#e291ff" color="#fff" />
              <span style={{ fontFamily: 'var(--font-tech)', fontWeight: 900, fontSize: 17, color: '#ffe226' }}>
                {charge}
              </span>
            </div>
            <div style={{ fontSize: 11, fontWeight: 900, color: '#e5d4ff' }}>
              蓄能 {charge >= 10 ? `(+${Math.floor(charge / 10)}段)` : ''}
            </div>
          </div>
        </div>

        {/* Live Action Callout Pill */}
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 12,
            background: 'rgba(13, 16, 24, 0.9)',
            border: '2.5px solid #d8ff00',
            borderRadius: 999,
            padding: '6px 22px',
            fontWeight: 900,
            fontSize: 14,
            color: '#fff',
            whiteSpace: 'nowrap',
            boxShadow: '0 6px 18px rgba(0,0,0,0.55)',
          }}
        >
          {callout}
        </div>

        {/* Combo Salvo Counter */}
        {comboCount >= 2 && (
          <div className="combo-badge-pop">
            <div className="combo-num">{comboCount}</div>
            <div className="combo-label">HITS SALVO!</div>
          </div>
        )}

        {/* Left: Trick Van */}
        <div
          style={{
            position: 'absolute',
            left: '6%',
            bottom: '8%',
            width: 'clamp(235px, 27vw, 355px)',
            zIndex: 5,
            transform: vanFiring ? 'translateX(-9px) rotate(-1.8deg)' : 'none',
            transition: 'transform 0.07s ease',
          }}
        >
          <TrickVanArt firing={vanFiring} />
        </div>

        {/* Arcing Missiles with Exhaust Trails */}
        {projectiles.map((p) => (
          <div
            key={p.id}
            className="missile-projectile"
            style={
              {
                left: '26%',
                top: '44%',
                '--arc-y': `${p.arcY}px`,
                '--end-y': `${p.endY}px`,
              } as React.CSSProperties
            }
          >
            <svg width="86" height="28" viewBox="0 0 86 28" fill="none">
              <line x1="0" y1="14" x2="28" y2="14" stroke="#ff2ea6" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
              <path d="M18 14 L36 4 L31 14 L36 24 Z" fill="#ff2ea6" />
              <path d="M28 14 L42 8 L39 14 L42 20 Z" fill="#ffe226" />
              <path d="M40 7 C58 4 74 7 84 14 C74 21 58 24 40 21 Z" fill="#171920" stroke="#ffe226" strokeWidth="2.6" />
              <circle cx="67" cy="14" r="3" fill="#ff3eb5" />
            </svg>
          </div>
        ))}

        {/* Right: Animated Mechanical Monster / Boss (persistent mount so idle anims stay silky smooth!) */}
        <div
          style={{
            position: 'absolute',
            right: '7%',
            bottom: '8%',
            width: 'clamp(215px, 24vw, 310px)',
            zIndex: 5,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              marginBottom: 4,
              background: roundCfg.isBoss
                ? 'linear-gradient(90deg, #591644 0%, #241538 100%)'
                : 'rgba(14, 16, 22, 0.88)',
              border: roundCfg.isBoss ? '2px solid #ff4da6' : '2px solid #0b0d12',
              borderRadius: 999,
              padding: '3px 14px',
              fontSize: 12,
              fontWeight: 900,
              color: roundCfg.isBoss ? '#ff8ac4' : '#e5ebf7',
              boxShadow: '0 4px 10px rgba(0,0,0,0.45)',
            }}
          >
            {roundCfg.isBoss ? '★ BOSS · ' : ''}
            {roundCfg.enemyName}
          </div>
          <EnemyArt
            variant={roundCfg.enemyVariant}
            hit={enemyHit}
            defeated={m1Hit && activeSlot === null}
          />
        </div>

        {/* Comic Impact Explosion Bursts */}
        {impacts.map((imp) => (
          <div
            key={imp.id}
            className="impact-burst"
            style={{
              left: `${imp.x}%`,
              top: `${imp.y}%`,
              transform: `translate(-50%, -50%) scale(${imp.scale})`,
            }}
          >
            <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
              <circle cx="55" cy="55" r="42" stroke="#ffe226" strokeWidth="4" opacity="0.7" />
              <path
                d="M55 6 L66 34 L98 20 L78 48 L104 66 L74 72 L84 102 L55 80 L28 102 L36 72 L8 64 L34 46 L16 20 L46 34 Z"
                fill="#ff5e1a"
                stroke="#111"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path
                d="M55 22 L62 42 L82 34 L70 52 L86 64 L66 66 L70 84 L55 70 L40 84 L44 66 L24 62 L40 50 L30 34 L48 42 Z"
                fill="#ffe94d"
              />
            </svg>
          </div>
        ))}

        {/* ZZZ Slanted Comic Graffiti Damage Popups */}
        {floatingDmgs.map((d) => (
          <div
            key={d.id}
            className={`dmg-popup ${d.big ? 'dmg-popup-big' : ''}`}
            style={{ left: `${d.x}%`, top: `${d.y}%` }}
          >
            {d.value}!
          </div>
        ))}
      </div>

      {/* Bottom 6-Slot ZZZ Bolted Battle Strip */}
      <div className="battle-board-chassis">
        <div className="chassis-sticker-left" aria-hidden="true">
          SPOOKY!
        </div>
        <div className="chassis-sticker-right" aria-hidden="true">
          CAT★
        </div>

        {Array.from({ length: MAX_BOARD_SLOTS }).map((_, idx) => {
          const isUnlocked = idx < roundCfg.unlockedSlots;
          const card = displayBoard[idx];
          const override = slotOverrides[idx];
          const isResolved = resolvedSlots.has(idx);
          const isActive = activeSlot === idx;
          const slotTag = [...slotFxTags].reverse().find((t) => t.slotIndex === idx);

          if (!isUnlocked) {
            return (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div className="battle-locked-slot">
                  <Lock size={22} />
                  <span style={{ fontSize: 12 }}>LOCKED</span>
                </div>
                <div className="battle-slot-num muted">{idx + 1}</div>
              </div>
            );
          }

          if (!card) {
            return (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div className="battle-empty-slot">EMPTY</div>
                <div className="battle-slot-num">{idx + 1}</div>
              </div>
            );
          }

          const def = getCardDef(card.cardId);
          const base = getCardStarStats(card.cardId, card.star);
          const previewDmg =
            override?.dmg ??
            (def.category === 'attack' && base.damage !== undefined
              ? base.damage + (isResolved ? 0 : globalBuff)
              : undefined);

          return (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 4, position: 'relative' }}>
              {slotTag && (
                <div key={slotTag.id} className={`slot-fx-callout tone-${slotTag.tone}`}>
                  {slotTag.text}
                </div>
              )}
              <GameCard
                cardId={card.cardId}
                star={card.star}
                compact
                battleMode
                overrideDamage={previewDmg}
                overrideHits={override?.hits}
                isBuffed={Boolean(
                  def.category === 'attack' &&
                    previewDmg !== undefined &&
                    base.damage !== undefined &&
                    previewDmg > base.damage,
                )}
                isHitsBoosted={Boolean(override?.boosted)}
                activeFiring={isActive}
                resolvedDim={isResolved}
              />
              <div className={`battle-slot-num ${isActive ? 'active' : ''}`}>{idx + 1}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
