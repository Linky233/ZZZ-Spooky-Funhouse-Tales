import React, { useEffect, useRef, useState } from 'react';
import { Check, Coins, FastForward, Flame, Heart, Lock, Pause, Play, ShieldAlert, Zap } from 'lucide-react';
import { getCardDef, getCardStarStats } from '../data/cards';
import { MAX_BOARD_SLOTS, MAX_HEARTS, MAX_ROUNDS } from '../data/rounds';
import { sound } from '../engine/sound';
import type { BattleResult, CardInstance, RoundConfig } from '../types/game';
import { GameCard } from './GameCard';
import { EnemyArt, TrickVanArt } from './SceneArt';

interface BattleViewProps {
  roundCfg: RoundConfig;
  hearts: number;
  charge: number;
  initialBoard: Array<CardInstance | null>;
  result: BattleResult;
  onComplete: () => void;
}

interface FloatingDmg {
  id: number;
  value: number;
  x: number;
  y: number;
}

interface Projectile {
  id: number;
  topOffset: number;
}

export const BattleView: React.FC<BattleViewProps> = ({
  roundCfg,
  hearts,
  charge,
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
  const [enemyHitKey, setEnemyHitKey] = useState(0);
  const [floatingDmgs, setFloatingDmgs] = useState<FloatingDmg[]>([]);
  const [projectiles, setProjectiles] = useState<Projectile[]>([]);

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
    setProjectiles([]);
    setFloatingDmgs([]);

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
        sound.milestone();
        played = true;
      }
      if (!reachedRef.current.m2 && score >= roundCfg.bonus1) {
        reachedRef.current.m2 = true;
        if (!silentMulti || !played) {
          sound.milestone();
          played = true;
        }
      }
      if (!reachedRef.current.m3 && score >= roundCfg.bonus2) {
        reachedRef.current.m3 = true;
        if (!silentMulti || !played) {
          sound.milestone();
        }
      }
    };

    const run = async () => {
      await waitMs(480);
      if (cancelled) return;

      let runningScore = 0;
      let runningGlobalBuff = 0;

      for (const step of result.steps) {
        if (cancelled) return;
        if (skippedRef.current) break;

        if (step.type === 'transform') {
          setActiveSlot(step.slotIndex);
          setCallout(step.message);
          sound.buff();
          setDisplayBoard((prev) => {
            const next = [...prev];
            next[step.slotIndex] = { ...step.toCard };
            return next;
          });
          await waitMs(580);
          continue;
        }

        if (step.type === 'slot_skip') {
          setActiveSlot(step.slotIndex);
          if (step.card) {
            setCallout(`${getCardDef(step.card.cardId).name}：${step.reason}`);
            await waitMs(280);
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
          await waitMs(560);
          setResolvedSlots((prev) => new Set(prev).add(step.slotIndex));
          continue;
        }

        if (step.type === 'pre_attack') {
          setActiveSlot(step.slotIndex);
          setCallout(step.message);
          sound.buff();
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
          await waitMs(420);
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

          // Animate individual hits (cap visual pacing so 14+ hits feels crisp and punchy!)
          const perHitDelay = step.totalHits > 8 ? 115 : step.totalHits > 4 ? 155 : 210;

          for (let h = 0; h < step.totalHits; h++) {
            if (cancelled || skippedRef.current) break;
            setVanFiring(true);
            setEnemyHitKey((k) => k + 1);
            sound.missileHit(h);

            const pid = popupSeq.current++;
            setProjectiles((prev) => [...prev.slice(-10), { id: pid, topOffset: ((h % 5) - 2) * 14 }]);
            setFloatingDmgs((prev) => [
              ...prev.slice(-14),
              {
                id: pid,
                value: step.perHitDamage,
                x: 68 + ((h * 19) % 18) - 9,
                y: 34 + ((h * 23) % 24) - 10,
              },
            ]);

            runningScore += step.perHitDamage;
            setCurrentScore(runningScore);
            checkMilestones(runningScore);

            await waitMs(perHitDelay);
            setVanFiring(false);
          }

          if (!cancelled && !skippedRef.current) {
            runningScore = step.cumulativeScore;
            setCurrentScore(runningScore);
            checkMilestones(runningScore);
            await waitMs(220);
            setResolvedSlots((prev) => new Set(prev).add(step.slotIndex));
          }
          continue;
        }

        if (step.type === 'post_attack') {
          setActiveSlot(step.slotIndex);
          setCallout(step.message);
          sound.buy();
          await waitMs(460);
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

      // Final snap to exact result
      setCurrentScore(result.finalScore);
      checkMilestones(result.finalScore, true);
      setActiveSlot(null);
      setVanFiring(false);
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
        await waitMs(750);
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

  // Compute progress bar percentage mapped across [0 -> M1(50%) -> M2(75%) -> M3(100%)]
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
    <div className="screen-layer" style={{ paddingBottom: 12, gap: 10 }}>
      {/* Top Battle HUD with 3-Milestone Scare Bar */}
      <div className="top-hud" style={{ paddingBottom: 20 }}>
        <div className="hud-group">
          <button
            className="zzz-pill"
            style={{ cursor: 'pointer', padding: '6px 10px' }}
            onClick={() => setPaused((p) => !p)}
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

          {/* Current Score Flame Marker at Left */}
          <div className="scare-milestone" style={{ left: '0%' }}>
            <div className="scare-milestone-dot" style={{ background: '#171b26', width: 34, height: 34 }}>
              <Flame size={19} fill="#ffe226" color="#ff621f" />
            </div>
            <div className="scare-milestone-val" style={{ color: '#ffe226', fontSize: 15 }}>
              {currentScore.toLocaleString()}
            </div>
          </div>

          {/* Milestone 1: Pass Target */}
          <div className="scare-milestone" style={{ left: '50%' }}>
            <div className={`scare-milestone-dot ${m1Hit ? 'reached' : ''}`}>
              {m1Hit ? <Check size={17} color="#111" strokeWidth={3.5} /> : <ShieldAlert size={16} color="#ff802b" />}
            </div>
            <div className="scare-milestone-val">{roundCfg.target.toLocaleString()}</div>
          </div>

          {/* Milestone 2: Bonus Coin 1 */}
          <div className="scare-milestone" style={{ left: '75%' }}>
            <div className={`scare-milestone-dot ${m2Hit ? 'reached' : ''}`}>
              {m2Hit ? <Check size={17} color="#111" strokeWidth={3.5} /> : <Coins size={16} color="#ffcb2b" />}
            </div>
            <div className="scare-milestone-val">{roundCfg.bonus1.toLocaleString()}</div>
          </div>

          {/* Milestone 3: Bonus Coin 2 */}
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
            onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
          >
            <FastForward size={15} color={speed === 2 ? '#d8ff00' : '#fff'} />
            <span>{speed}× 倍速</span>
          </button>
          <button
            className="zzz-pill"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              skippedRef.current = true;
              setPaused(false);
            }}
          >
            <span>跳过</span>
          </button>
        </div>
      </div>

      {/* Main Spooky Arena Stage */}
      <div className="battle-stage">
        {/* Moon & Spooky Skyline */}
        <svg
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        >
          {/* Giant glowing Halloween moon */}
          <circle cx="880" cy="95" r="96" fill="#d9f5ff" opacity="0.22" />
          <circle cx="880" cy="95" r="72" fill="#e8fbff" opacity="0.28" />
          {/* Distant silhouettes */}
          <path d="M0 280 L140 220 L260 250 L420 190 L560 240 L740 165 L900 225 L1080 185 L1200 235 L1200 420 L0 420 Z" fill="#0d1e29" opacity="0.72" />
          {/* Ground road */}
          <rect x="0" y="295" width="1200" height="125" fill="#5d422c" opacity="0.58" />
          {/* Halloween fairy lights left */}
          <path d="M0 90 Q180 140 340 105" stroke="#111" strokeWidth="3" fill="none" />
          {[55, 115, 175, 235, 295].map((x, idx) => (
            <circle key={x} cx={x} cy={104 + Math.sin(idx) * 14} r="6" fill={idx % 2 === 0 ? '#ffe226' : '#ff6a14'} />
          ))}
          {/* Cute stacked pumpkins right */}
          <g transform="translate(1070, 225)">
            <ellipse cx="26" cy="52" rx="28" ry="20" fill="#ff9f1a" stroke="#111" strokeWidth="4" />
            <ellipse cx="26" cy="24" rx="22" ry="16" fill="#ffb82b" stroke="#111" strokeWidth="4" />
            <circle cx="19" cy="24" r="3" fill="#111" />
            <circle cx="33" cy="24" r="3" fill="#111" />
            <circle cx="18" cy="52" r="4" fill="#111" />
            <circle cx="34" cy="52" r="4" fill="#111" />
          </g>
        </svg>

        {/* Top-left Charge Square Badge (mirrors screenshot) */}
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 16,
            zIndex: 10,
            width: 72,
            borderRadius: 14,
            background: 'linear-gradient(180deg, #32214a 0%, #171324 100%)',
            border: '3px solid #c06bff',
            boxShadow: '0 0 16px rgba(192,107,255,0.45)',
            padding: '6px 6px 5px',
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 2px' }}>
            <Zap size={16} fill="#e291ff" color="#fff" />
            <span style={{ fontFamily: 'var(--font-tech)', fontWeight: 900, fontSize: 16, color: '#ffe226' }}>
              {charge}
            </span>
          </div>
          <div style={{ fontSize: 11, fontWeight: 800, color: '#e5d4ff', marginTop: 2 }}>蓄能</div>
        </div>

        {/* Live Action Callout Banner */}
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 12,
            background: 'rgba(13, 16, 24, 0.88)',
            border: '2.5px solid #d8ff00',
            borderRadius: 999,
            padding: '6px 22px',
            fontWeight: 900,
            fontSize: 14,
            color: '#fff',
            whiteSpace: 'nowrap',
            boxShadow: '0 6px 18px rgba(0,0,0,0.5)',
          }}
        >
          {callout}
        </div>

        {/* Left: Trick Van */}
        <div
          style={{
            position: 'absolute',
            left: '7%',
            bottom: '10%',
            width: 'clamp(220px, 26vw, 330px)',
            zIndex: 5,
            transform: vanFiring ? 'translateX(-8px) rotate(-1.5deg)' : 'none',
            transition: 'transform 0.08s ease',
          }}
        >
          <TrickVanArt firing={vanFiring} />
        </div>

        {/* Flying Missiles */}
        {projectiles.map((p) => (
          <div
            key={p.id}
            className="missile-projectile"
            style={{ left: '26%', top: `calc(42% + ${p.topOffset}px)` }}
          >
            <svg width="64" height="24" viewBox="0 0 64 24" fill="none">
              <path d="M2 12 L18 4 L14 12 L18 20 Z" fill="#ff2ea6" />
              <path d="M12 12 L24 7 L21 12 L24 17 Z" fill="#ffe226" />
              <path d="M22 6 C38 4 54 6 62 12 C54 18 38 20 22 18 Z" fill="#171920" stroke="#ffe226" strokeWidth="2.5" />
            </svg>
          </div>
        ))}

        {/* Right: Mechanical Ghost Enemy */}
        <div
          key={enemyHitKey}
          style={{
            position: 'absolute',
            right: '8%',
            bottom: '10%',
            width: 'clamp(200px, 22vw, 280px)',
            zIndex: 5,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              marginBottom: 4,
              background: 'rgba(14, 16, 22, 0.85)',
              border: '2px solid #0b0d12',
              borderRadius: 999,
              padding: '2px 12px',
              fontSize: 12,
              fontWeight: 900,
              color: roundCfg.isBoss ? '#ff70b8' : '#e5ebf7',
            }}
          >
            {roundCfg.isBoss ? 'BOSS · ' : ''}
            {roundCfg.enemyName}
          </div>
          <EnemyArt variant={roundCfg.enemyVariant} hit={enemyHitKey > 0 && vanFiring} defeated={m1Hit && activeSlot === null} />
        </div>

        {/* Graffiti Floating Damage Popups */}
        {floatingDmgs.map((d) => (
          <div key={d.id} className="dmg-popup" style={{ left: `${d.x}%`, top: `${d.y}%` }}>
            {d.value}!
          </div>
        ))}
      </div>

      {/* Bottom 6-Slot Battle Strip */}
      <div
        style={{
          margin: '0 18px',
          background: 'linear-gradient(180deg, #272b38 0%, #171a24 100%)',
          border: '3px solid #0b0d12',
          borderRadius: 16,
          padding: '10px 14px',
          display: 'grid',
          gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
          gap: 12,
          flexShrink: 0,
        }}
      >
        {Array.from({ length: MAX_BOARD_SLOTS }).map((_, idx) => {
          const isUnlocked = idx < roundCfg.unlockedSlots;
          const card = displayBoard[idx];
          const override = slotOverrides[idx];
          const isResolved = resolvedSlots.has(idx);
          const isActive = activeSlot === idx;

          if (!isUnlocked) {
            return (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div
                  style={{
                    flex: 1,
                    borderRadius: 12,
                    border: '2.5px solid #0d0f15',
                    background: '#141720',
                    minHeight: 132,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#5f687d',
                    gap: 6,
                    fontFamily: 'var(--font-tech)',
                    fontWeight: 800,
                  }}
                >
                  <Lock size={22} />
                  <span style={{ fontSize: 12 }}>LOCKED</span>
                </div>
                <div style={{ textAlign: 'center', fontFamily: 'var(--font-tech)', fontSize: 12, color: '#50586c', fontWeight: 800 }}>
                  {idx + 1}
                </div>
              </div>
            );
          }

          if (!card) {
            return (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div
                  style={{
                    flex: 1,
                    borderRadius: 12,
                    border: '2.5px dashed #32384a',
                    background: '#161923',
                    minHeight: 132,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#5c6478',
                    fontFamily: 'var(--font-tech)',
                    fontWeight: 800,
                  }}
                >
                  EMPTY
                </div>
                <div style={{ textAlign: 'center', fontFamily: 'var(--font-tech)', fontSize: 12, color: '#8e98ad', fontWeight: 800 }}>
                  {idx + 1}
                </div>
              </div>
            );
          }

          const def = getCardDef(card.cardId);
          const base = getCardStarStats(card.cardId, card.star);
          const previewDmg =
            override?.dmg ?? (def.category === 'attack' && base.damage !== undefined ? base.damage + (isResolved ? 0 : globalBuff) : undefined);

          return (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <GameCard
                cardId={card.cardId}
                star={card.star}
                compact
                overrideDamage={previewDmg}
                overrideHits={override?.hits}
                isBuffed={Boolean(def.category === 'attack' && previewDmg !== undefined && base.damage !== undefined && previewDmg > base.damage)}
                isHitsBoosted={Boolean(override?.boosted)}
                activeFiring={isActive}
                resolvedDim={isResolved}
              />
              <div style={{ textAlign: 'center', fontFamily: 'var(--font-tech)', fontSize: 12, color: isActive ? '#d8ff00' : '#8e98ad', fontWeight: 800 }}>
                {idx + 1}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
