import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Coins,
  Dumbbell,
  FastForward,
  Flame,
  Heart,
  Link2,
  Lock,
  Music,
  PartyPopper,
  Pause,
  Play,
  ShieldAlert,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { getCardDef } from '../data/cards';
import { CHARACTERS } from '../data/characters';
import { MAX_BOARD_SLOTS, MAX_HEARTS, MAX_ROUNDS } from '../data/rounds';
import { sound } from '../engine/sound';
import type {
  BattleResult,
  CardFaction,
  CardInstance,
  CharacterId,
  RoundConfig,
  SlotStatSnapshot,
} from '../types/game';
import { GameCard } from './GameCard';
import { AssistAgentDashArt, CharacterAvatar, EnemyArt, SpookyPumpkinTotem, TrickVanArt } from './SceneArt';

interface BattleViewProps {
  characterId?: CharacterId;
  roundCfg: RoundConfig;
  hearts: number;
  charge: number;
  initialPermanentPower?: number;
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
  faction: CardFaction;
  arcY: number;
  endY: number;
}

interface ImpactBurst {
  id: number;
  faction: CardFaction;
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

const ProjectileSvg: React.FC<{ faction: CardFaction }> = ({ faction }) => {
  switch (faction) {
    case 'fireball':
      return (
        <svg width="92" height="40" viewBox="0 0 92 40" fill="none">
          <path d="M4 20 L38 6 L28 20 L40 34 Z" fill="#ff2970" />
          <path d="M22 20 L52 10 L44 20 L52 30 Z" fill="#ff7b1a" />
          <circle cx="66" cy="20" r="15" fill="#ffea3b" stroke="#111" strokeWidth="3.2" />
          <circle cx="70" cy="18" r="6" fill="#fff" />
        </svg>
      );
    case 'candy':
      return (
        <svg width="84" height="36" viewBox="0 0 84 36" fill="none">
          <line x1="4" y1="18" x2="36" y2="18" stroke="#38e8ff" strokeWidth="5" strokeLinecap="round" />
          <polygon points="62,4 80,18 62,32 44,18" fill="#ff47b8" stroke="#111" strokeWidth="3" />
          <polygon points="62,9 73,18 62,27 51,18" fill="#7ce8ff" />
        </svg>
      );
    case 'tanuki':
      return (
        <svg width="88" height="42" viewBox="0 0 88 42" fill="none">
          <path d="M12 34 C34 8 58 6 82 18 C58 20 38 28 24 38 Z" fill="#ff2ea6" stroke="#111" strokeWidth="3" />
          <path d="M24 38 C44 16 64 14 84 24 C64 26 46 32 34 40 Z" fill="#ffe226" stroke="#111" strokeWidth="2.5" />
        </svg>
      );
    case 'cheer':
      return (
        <svg width="86" height="36" viewBox="0 0 86 36" fill="none">
          <line x1="6" y1="18" x2="40" y2="18" stroke="#ffe226" strokeWidth="4" strokeDasharray="6 4" />
          <path d="M64 4 L69 14 L80 15 L72 22 L74 33 L64 27 L54 33 L56 22 L48 15 L59 14 Z" fill="#ffd226" stroke="#111" strokeWidth="2.8" />
        </svg>
      );
    case 'chain':
      return (
        <svg width="92" height="36" viewBox="0 0 92 36" fill="none">
          <path d="M6 26 L62 8 L86 18 L58 28 Z" fill="#38e8ff" stroke="#111" strokeWidth="3" />
          <line x1="16" y1="22" x2="72" y2="17" stroke="#fff" strokeWidth="3" />
        </svg>
      );
    default:
      return (
        <svg width="86" height="28" viewBox="0 0 86 28" fill="none">
          <line x1="0" y1="14" x2="28" y2="14" stroke="#ff2ea6" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
          <path d="M18 14 L36 4 L31 14 L36 24 Z" fill="#ff2ea6" />
          <path d="M28 14 L42 8 L39 14 L42 20 Z" fill="#ffe226" />
          <path d="M40 7 C58 4 74 7 84 14 C74 21 58 24 40 21 Z" fill="#171920" stroke="#ffe226" strokeWidth="2.6" />
          <circle cx="67" cy="14" r="3" fill="#ff3eb5" />
        </svg>
      );
  }
};

export const BattleView: React.FC<BattleViewProps> = ({
  characterId = 'phoenix',
  roundCfg,
  hearts,
  charge,
  initialPermanentPower = 0,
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
  const [snapshots, setSnapshots] = useState<Record<number, SlotStatSnapshot>>({});
  const [livePower, setLivePower] = useState(initialPermanentPower);
  const [liveCheer, setLiveCheer] = useState(0);
  const [liveChain, setLiveChain] = useState(0);
  const [activeAssistAgent, setActiveAssistAgent] = useState<
    'alice' | 'liuyin' | 'anby' | 'yuzuha' | 'phoenix' | 'nekomata' | 'billy' | null
  >(null);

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
    setSnapshots({});
    setLivePower(initialPermanentPower);
    setLiveCheer(0);
    setLiveChain(0);
    setActiveAssistAgent(null);
    setCurrentScore(0);
    setComboCount(0);
    setProjectiles([]);
    setImpacts([]);
    setFloatingDmgs([]);
    setSlotFxTags([]);

    const applyBoardSnapshots = (list?: SlotStatSnapshot[]) => {
      if (!list) return;
      const map: Record<number, SlotStatSnapshot> = {};
      for (const s of list) {
        map[s.slotIndex] = s;
      }
      setSnapshots(map);
    };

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
      await waitMs(400);
      if (cancelled) return;

      let runningScore = 0;

      for (const step of result.steps) {
        if (cancelled) return;
        if (skippedRef.current) break;

        if (step.type === 'transform') {
          setActiveSlot(step.slotIndex);
          setCallout(step.message);
          sound.transform();
          applyBoardSnapshots(step.boardSnapshots);
          pushSlotTag(step.slotIndex, `${getCardDef(step.fromCard.cardId).name}!`, 'transform');
          setDisplayBoard((prev) => {
            const next = [...prev];
            next[step.slotIndex] = { ...step.toCard };
            return next;
          });
          await waitMs(520);
          continue;
        }

        if (step.type === 'slot_skip') {
          setActiveSlot(step.slotIndex);
          if (step.card) {
            setCallout(`${getCardDef(step.card.cardId).name}：${step.reason}`);
            await waitMs(220);
          }
          setResolvedSlots((prev) => new Set(prev).add(step.slotIndex));
          continue;
        }

        if (step.type === 'support_buff') {
          setActiveSlot(step.slotIndex);
          setCallout(step.message);
          applyBoardSnapshots(step.boardSnapshots);
          if (step.powerAfter !== undefined) setLivePower(step.powerAfter);
          if (step.cheerAfter !== undefined) setLiveCheer(step.cheerAfter);
          if (step.chainCountAfter !== undefined) setLiveChain(step.chainCountAfter);

          const def = getCardDef(step.card.cardId);
          if (def.faction === 'cheer') {
            sound.cheerPop();
          } else if (def.faction === 'tanuki') {
            sound.powerUp();
          } else {
            sound.buff();
          }

          pushSlotTag(
            step.slotIndex,
            step.totalCasts && step.totalCasts > 1
              ? `${def.name} (${(step.castIndex ?? 0) + 1}/${step.totalCasts})`
              : `${def.name}!`,
            'buff',
          );
          if (step.targetSlots && step.targetSlots.length > 0 && step.targetSlots.length <= 3) {
            for (const ts of step.targetSlots) {
              pushSlotTag(ts, '强化!', 'buff');
            }
          }

          await waitMs(460);
          if (step.castIndex === undefined || step.castIndex === (step.totalCasts ?? 1) - 1) {
            setResolvedSlots((prev) => new Set(prev).add(step.slotIndex));
          }
          continue;
        }

        if (step.type === 'pre_attack') {
          setActiveSlot(step.slotIndex);
          setCallout(step.message);
          applyBoardSnapshots(step.boardSnapshots);
          if (step.powerAfter !== undefined) setLivePower(step.powerAfter);
          if (step.cheerAfter !== undefined) setLiveCheer(step.cheerAfter);
          if (step.chainCountAfter !== undefined) setLiveChain(step.chainCountAfter);

          if (step.goldGained > 0) {
            sound.sellCoin();
            pushSlotTag(step.slotIndex, `金币 +${step.goldGained}`, 'gold');
          } else if (step.spawnedCards.length > 0) {
            sound.cardSpawn();
            pushSlotTag(step.slotIndex, `获得衍生卡!`, 'spawn');
          } else {
            sound.buff();
            pushSlotTag(step.slotIndex, step.damageAdded > 0 ? `伤害 +${step.damageAdded}!` : '特效触发!', 'buff');
          }

          if (step.targetSlots && step.targetSlots.length > 0 && step.targetSlots.length <= 3) {
            for (const ts of step.targetSlots) {
              pushSlotTag(ts, '连携强化!', 'buff');
            }
          }

          await waitMs(360);
          continue;
        }

        if (step.type === 'attack') {
          setActiveSlot(step.slotIndex);
          const def = getCardDef(step.card.cardId);
          applyBoardSnapshots(step.boardSnapshots);
          if (step.powerAfter !== undefined) setLivePower(step.powerAfter);
          if (step.chainCountAfter !== undefined) setLiveChain(step.chainCountAfter);

          const castLabel =
            step.totalCasts && step.totalCasts > 1 ? `[${(step.castIndex ?? 0) + 1}/${step.totalCasts}] ` : '';
          setCallout(
            `${castLabel}${def.name} 出手！${step.perHitDamage.toLocaleString()} × ${step.totalHits} = ${step.totalDamage.toLocaleString()}`,
          );

          if (def.assistAgent) {
            setActiveAssistAgent(def.assistAgent);
          }

          const perHitDelay =
            step.totalHits > 22
              ? 48
              : step.totalHits > 12
                ? 78
                : step.totalHits > 6
                  ? 118
                  : step.totalHits > 3
                    ? 155
                    : 205;

          for (let h = 0; h < step.totalHits; h++) {
            if (cancelled || skippedRef.current) break;
            setVanFiring(true);
            setEnemyHit(true);
            setStageShake(true);
            setComboCount(h + 1);

            if (h % 2 === 0 || step.totalHits <= 3) {
              sound.factionLaunch(def.faction);
            }
            sound.factionHit(def.faction, h);

            const pid = popupSeq.current++;
            const arcY = -36 - (h % 4) * 18;
            const endY = ((h * 17) % 44) - 22;
            const impactX = 72 + ((h * 13) % 14) - 7;
            const impactY = 44 + ((h * 19) % 24) - 12;

            setProjectiles((prev) => [...prev.slice(-10), { id: pid, faction: def.faction, arcY, endY }]);
            setImpacts((prev) => [
              ...prev.slice(-8),
              {
                id: pid,
                faction: def.faction,
                x: impactX,
                y: impactY,
                scale: step.perHitDamage >= 500 ? 1.38 : step.perHitDamage >= 120 ? 1.2 : 0.95,
              },
            ]);
            setFloatingDmgs((prev) => [
              ...prev.slice(-14),
              {
                id: pid,
                value: step.perHitDamage,
                x: 69 + ((h * 19) % 18) - 9,
                y: 30 + ((h * 23) % 24) - 10,
                big: step.perHitDamage >= 200 || h === step.totalHits - 1,
              },
            ]);

            runningScore += step.perHitDamage;
            setCurrentScore(runningScore);
            checkMilestones(runningScore);

            await waitMs(Math.max(25, Math.floor(perHitDelay * 0.55)));
            setVanFiring(false);
            setStageShake(false);
            await waitMs(Math.max(20, perHitDelay - Math.floor(perHitDelay * 0.55)));
            setEnemyHit(false);
          }

          if (step.cheerAfter !== undefined) {
            setLiveCheer(step.cheerAfter);
          }
          if (step.cheerRefunded) {
            pushSlotTag(step.slotIndex, `返还欢呼 +${step.cheerRefunded}!`, 'buff');
          }

          setActiveAssistAgent(null);

          if (!cancelled && !skippedRef.current) {
            runningScore = step.cumulativeScore;
            setCurrentScore(runningScore);
            checkMilestones(runningScore);
            await waitMs(200);
            setComboCount(0);
            if (step.castIndex === undefined || step.castIndex === (step.totalCasts ?? 1) - 1) {
              setResolvedSlots((prev) => new Set(prev).add(step.slotIndex));
            }
          }
          continue;
        }

        if (step.type === 'post_attack') {
          setActiveSlot(step.slotIndex);
          setCallout(step.message);
          applyBoardSnapshots(step.boardSnapshots);
          sound.cardSpawn();
          pushSlotTag(step.slotIndex, '谢幕衍生卡!', 'spawn');
          await waitMs(400);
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
      setActiveAssistAgent(null);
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
        await waitMs(700);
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
  const charMeta = CHARACTERS[characterId];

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

      {/* Main Spooky Night Arena */}
      <div className={`battle-stage ${stageShake ? 'stage-shake' : ''}`}>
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
          <circle cx="845" cy="85" r="135" fill="url(#moonGlow)" />
          <circle cx="845" cy="85" r="88" fill="#d9f5f2" opacity="0.72" />
          <path
            d="M0 275 L120 190 L240 235 L410 175 L540 245 L655 155 L730 160 L765 235 L920 185 L1060 225 L1200 195 L1200 310 L0 310 Z"
            fill="#142d38"
            opacity="0.85"
          />
          <polygon points="0,128 310,106 385,152 385,305 0,315" fill="#703e29" stroke="#141820" strokeWidth="4" />
          <polygon points="0,122 314,98 392,148 384,156 310,108 0,132" fill="#2c4a47" stroke="#141820" strokeWidth="3" />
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
          <rect x="0" y="286" width="1200" height="154" fill="url(#desertRoad)" />
          <g transform="translate(1030, 224)">
            <rect x="0" y="34" width="96" height="68" fill="#6b442b" stroke="#171412" strokeWidth="4" />
            <ellipse cx="52" cy="22" rx="24" ry="16" fill="#ffae24" stroke="#171412" strokeWidth="3.5" />
            <ellipse cx="52" cy="-2" rx="18" ry="13" fill="#ffc43b" stroke="#171412" strokeWidth="3.5" />
          </g>
        </svg>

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

        {/* Top-left Co-Pilot Avatar + Dynamic Archetype Status Badges (蓄能 / 力量 / 欢呼 / 连携) */}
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
            title={`出战角色：${charMeta.fullName}`}
          >
            <CharacterAvatar characterId={characterId} showTag={false} />
          </div>

          {charge > 0 && (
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
          )}

          {livePower > 0 && (
            <div
              style={{
                minWidth: 76,
                borderRadius: 14,
                background: 'linear-gradient(180deg, #3d2817 0%, #1e130b 100%)',
                border: '3px solid #f0b632',
                boxShadow: '0 0 16px rgba(240,182,50,0.45)',
                padding: '5px 10px 4px',
                textAlign: 'center',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4 }}>
                <Dumbbell size={15} color="#ffe226" />
                <span style={{ fontFamily: 'var(--font-tech)', fontWeight: 900, fontSize: 17, color: '#ffe226' }}>
                  {livePower}
                </span>
              </div>
              <div style={{ fontSize: 11, fontWeight: 900, color: '#ffe8b3' }}>力量</div>
            </div>
          )}

          {liveCheer > 0 && (
            <div
              style={{
                minWidth: 76,
                borderRadius: 14,
                background: 'linear-gradient(180deg, #3d2219 0%, #1f110d 100%)',
                border: '3px solid #ff8a2b',
                boxShadow: '0 0 16px rgba(255,138,43,0.45)',
                padding: '5px 10px 4px',
                textAlign: 'center',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4 }}>
                <PartyPopper size={15} color="#ffe226" />
                <span style={{ fontFamily: 'var(--font-tech)', fontWeight: 900, fontSize: 17, color: '#fff' }}>
                  {liveCheer}
                </span>
              </div>
              <div style={{ fontSize: 11, fontWeight: 900, color: '#ffd9bd' }}>欢呼</div>
            </div>
          )}

          {liveChain > 0 && (
            <div
              style={{
                minWidth: 74,
                borderRadius: 14,
                background: 'linear-gradient(180deg, #3b1c17 0%, #1c0d0b 100%)',
                border: '3px solid #ff5c33',
                boxShadow: '0 0 14px rgba(255,92,51,0.4)',
                padding: '5px 10px 4px',
                textAlign: 'center',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4 }}>
                <Link2 size={15} color="#38e8ff" />
                <span style={{ fontFamily: 'var(--font-tech)', fontWeight: 900, fontSize: 17, color: '#ffe226' }}>
                  {liveChain}
                </span>
              </div>
              <div style={{ fontSize: 11, fontWeight: 900, color: '#ffd2c4' }}>连携数</div>
            </div>
          )}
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
            maxWidth: '58%',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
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

        {/* Left: Character-Themed Trick Van */}
        <div
          style={{
            position: 'absolute',
            left: '6%',
            bottom: '8%',
            width: 'clamp(235px, 27cqw, 355px)',
            zIndex: 5,
            transform: vanFiring ? 'translateX(-9px) rotate(-1.8deg)' : 'none',
            transition: 'transform 0.07s ease',
          }}
        >
          <TrickVanArt firing={vanFiring} characterId={characterId} />
        </div>

        {/* Center-Road Agent Chain Assist Dash (when `支援·XXX` attacks!) */}
        {activeAssistAgent && (
          <div className="agent-dash-pop">
            <AssistAgentDashArt agent={activeAssistAgent} />
          </div>
        )}

        {/* Faction-Themed Projectiles */}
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
            <ProjectileSvg faction={p.faction} />
          </div>
        ))}

        {/* Right: Animated Mechanical Monster / Boss */}
        <div
          style={{
            position: 'absolute',
            right: '7%',
            bottom: '8%',
            width: 'clamp(215px, 24cqw, 310px)',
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
          <EnemyArt variant={roundCfg.enemyVariant} hit={enemyHit} defeated={m1Hit && activeSlot === null} />
        </div>

        {/* Faction-Tinted Impact Explosion Bursts */}
        {impacts.map((imp) => {
          const outerFill =
            imp.faction === 'fireball'
              ? '#ff2970'
              : imp.faction === 'candy'
                ? '#ff47b8'
                : imp.faction === 'chain'
                  ? '#38b6ff'
                  : '#ff5e1a';
          const innerFill = imp.faction === 'candy' ? '#7ce8ff' : '#ffe94d';
          return (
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
                  fill={outerFill}
                  stroke="#111"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M55 22 L62 42 L82 34 L70 52 L86 64 L66 66 L70 84 L55 70 L40 84 L44 66 L24 62 L40 50 L30 34 L48 42 Z"
                  fill={innerFill}
                />
              </svg>
            </div>
          );
        })}

        {/* Slanted Graffiti Damage Popups */}
        {floatingDmgs.map((d) => (
          <div
            key={d.id}
            className={`dmg-popup ${d.big ? 'dmg-popup-big' : ''}`}
            style={{ left: `${d.x}%`, top: `${d.y}%` }}
          >
            {d.value.toLocaleString()}!!
          </div>
        ))}
      </div>

      {/* Bottom 6-Slot Battle Card Strip */}
      <div className="battle-board-chassis">
        <div className="chassis-sticker-left" aria-hidden="true">
          SPOOKY!
        </div>
        <div className="chassis-sticker-right" aria-hidden="true">
          CAT★
        </div>

        {Array.from({ length: MAX_BOARD_SLOTS }).map((_, idx) => {
          const isUnlocked = idx < roundCfg.unlockedSlots;
          const roundsUntil = idx + 1 - roundCfg.unlockedSlots;
          const card = displayBoard[idx];
          const isActive = activeSlot === idx;
          const isDone = resolvedSlots.has(idx) && !isActive;
          const snap = snapshots[idx];
          const slotTag = [...slotFxTags].reverse().find((t) => t.slotIndex === idx);

          if (!isUnlocked) {
            return (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div className="battle-locked-slot">
                  <Lock size={22} />
                  <span style={{ fontSize: 12 }}>{roundsUntil}回合后解锁</span>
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
                overrideDamage={snap?.damage}
                overrideHits={snap?.hits}
                isBuffed={Boolean(snap?.buffed)}
                isHitsBoosted={Boolean(snap?.hitsBoosted)}
                candyGlow={Boolean(snap?.candyGlow)}
                activeFiring={isActive}
                resolvedDim={isDone}
              />
              <div className={`battle-slot-num ${isActive ? 'active' : ''}`}>{idx + 1}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
