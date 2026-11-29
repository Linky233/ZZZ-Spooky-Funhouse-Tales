import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Coins, Dumbbell, Flame, Heart, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { FACTION_META, getCardDef } from '../data/cards';
import { CHARACTERS } from '../data/characters';
import { MAX_HEARTS, MAX_ROUNDS } from '../data/rounds';
import { sound } from '../engine/sound';
import type { ArchetypeFaction, BattleResult, CardInstance, CharacterId, RoundConfig } from '../types/game';
import { GameCard } from './GameCard';
import { CharacterMiniBadge } from './SceneArt';

function useAnimatedCounter(target: number, durationMs = 520): number {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    let lastTickStep = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(target * eased);
      setVal(next);

      const tickBucket = Math.floor(t * 7);
      if (tickBucket > lastTickStep && target > 0) {
        lastTickStep = tickBucket;
        sound.scoreTick();
      }

      if (t < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [durationMs, target]);

  return val;
}

interface RoundResultModalProps {
  roundCfg: RoundConfig;
  hearts: number;
  result: BattleResult;
  spawnOverflowCount?: number;
  disabled?: boolean;
  onContinue: () => void;
}

export const RoundResultModal: React.FC<RoundResultModalProps> = ({
  roundCfg,
  hearts,
  result,
  spawnOverflowCount = 0,
  disabled = false,
  onContinue,
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const animatedScore = useAnimatedCounter(result.finalScore, 520);

  const isFinalRound = roundCfg.round === MAX_ROUNDS;
  const scorePct = Math.min(100, Math.round((animatedScore / Math.max(1, roundCfg.target)) * 100));
  const storedSpawnCount = Math.max(0, result.spawnedCards.length - spawnOverflowCount);

  useLayoutEffect(() => {
    if (!disabled) dialog.current?.focus({ preventScroll: true });
  }, [disabled]);

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="回合结算"
      tabIndex={-1}
      onKeyDown={(e) => {
        if (disabled || e.defaultPrevented || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
        if (
          e.target instanceof Element &&
          e.target.closest('button, a, input, select, textarea, [contenteditable="true"]')
        ) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          onContinue();
        }
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        background: 'rgba(10, 12, 18, 0.86)',
        backdropFilter: 'blur(7px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflowY: 'auto',
        padding: 20,
        gap: 12,
      }}
      onClick={onContinue}
    >
      <div className={`${result.passed ? 'victory-graffiti' : 'defeat-graffiti'} modal-pop-in`}>
        {result.passed ? 'VICTORY' : 'FAILED'}
      </div>

      <div className="zzz-pill" style={{ fontSize: 15 }}>
        回合: {roundCfg.round}/{MAX_ROUNDS}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        {Array.from({ length: MAX_HEARTS }).map((_, idx) => (
          <Heart
            key={idx}
            size={28}
            fill={idx < hearts ? '#ff3377' : '#252936'}
            color={idx < hearts ? '#111' : '#555d73'}
            strokeWidth={2.5}
          />
        ))}
      </div>

      {!result.passed && (
        <div style={{ color: '#ff6e8a', fontWeight: 900, fontSize: 14 }}>
          {isFinalRound
            ? '未达到终局首领目标惊吓值，扣除 1 颗红心，挑战结束！'
            : `未达到目标惊吓值，扣除 1 颗红心！（${hearts > 0 ? '将发放基础金币并进入下一回合' : '红心已耗尽'}）`}
        </div>
      )}

      {/* Score Ratio Bar */}
      <div style={{ position: 'relative', width: 'min(490px, 86cqw)', display: 'flex', alignItems: 'center' }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: '#171b26',
            border: '3px solid #0b0d12',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 3,
            marginRight: -16,
            boxShadow: '0 3px 0 #090b10',
          }}
        >
          <Flame size={20} fill="#ffe226" color="#ff621f" />
        </div>
        <div
          style={{
            flex: 1,
            height: 28,
            borderRadius: 999,
            background: '#171b26',
            border: '3px solid #0b0d12',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: `${scorePct}%`,
              background: result.passed
                ? 'linear-gradient(90deg, #4b5eff 0%, #27c7ff 100%)'
                : 'linear-gradient(90deg, #ff385c 0%, #ff8224 100%)',
              transition: 'width 0.08s linear',
            }}
          />
          <span
            style={{
              position: 'relative',
              zIndex: 2,
              fontFamily: 'var(--font-tech)',
              fontWeight: 900,
              fontSize: 15,
              textShadow: '0 2px 3px #000, 1px 0 0 #000, -1px 0 0 #000',
            }}
          >
            {animatedScore.toLocaleString()} / {roundCfg.target.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Staggered Rewards Breakdown */}
      {!isFinalRound && hearts > 0 && (
        <div style={{ width: 'min(430px, 86cqw)', display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
          <div style={{ textAlign: 'center', fontWeight: 900, fontSize: 15, color: '#d8e1f0' }}>获得奖励</div>

          {roundCfg.baseGold > 0 && (
            <div className="zzz-pill reward-row-anim" style={{ justifyContent: 'space-between', width: '100%' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-tech)', fontSize: 16 }}>
                <Coins size={18} color="#ffe226" /> × {roundCfg.baseGold}
              </span>
              <span style={{ background: '#2691ff', color: '#111', fontWeight: 900, borderRadius: 999, padding: '2px 14px', fontSize: 12 }}>
                基础
              </span>
            </div>
          )}

          {result.bonus1Hit && (
            <div className="zzz-pill reward-row-anim" style={{ justifyContent: 'space-between', width: '100%', animationDelay: '0.08s' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-tech)', fontSize: 16 }}>
                <Coins size={18} color="#ffe226" /> × 1
              </span>
              <span style={{ background: '#ffab1a', color: '#111', fontWeight: 900, borderRadius: 999, padding: '2px 14px', fontSize: 12 }}>
                额外
              </span>
            </div>
          )}

          {result.bonus2Hit && (
            <div className="zzz-pill reward-row-anim" style={{ justifyContent: 'space-between', width: '100%', animationDelay: '0.16s' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-tech)', fontSize: 16 }}>
                <Coins size={18} color="#ffe226" /> × 1
              </span>
              <span style={{ background: '#ffab1a', color: '#111', fontWeight: 900, borderRadius: 999, padding: '2px 14px', fontSize: 12 }}>
                额外
              </span>
            </div>
          )}

          {result.goldFromCards > 0 && (
            <div className="zzz-pill reward-row-anim" style={{ justifyContent: 'space-between', width: '100%', animationDelay: '0.22s' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-tech)', fontSize: 16 }}>
                <Coins size={18} color="#ffe226" /> × {result.goldFromCards}
              </span>
              <span style={{ background: '#32ff7e', color: '#111', fontWeight: 900, borderRadius: 999, padding: '2px 14px', fontSize: 12 }}>
                卡牌效果
              </span>
            </div>
          )}

          {result.permanentPowerGained > 0 && (
            <div className="zzz-pill reward-row-anim" style={{ justifyContent: 'space-between', width: '100%', animationDelay: '0.25s' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-tech)', fontSize: 15 }}>
                <Dumbbell size={17} color="#ffe226" /> 永久力量 +{result.permanentPowerGained}（现为 {result.finalPermanentPower}）
              </span>
              <span style={{ background: '#f0b632', color: '#111', fontWeight: 900, borderRadius: 999, padding: '2px 14px', fontSize: 12 }}>
                跨回合保留
              </span>
            </div>
          )}

          {result.spawnedCards.length > 0 && (
            <div className="zzz-pill reward-row-anim" style={{ justifyContent: 'space-between', width: '100%', animationDelay: '0.28s' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                <Sparkles size={15} color="#7ce8ff" />
                {result.spawnedCards.map((c) => `${c.star}★${getCardDef(c.cardId).name}`).join('、')}
              </span>
              <span
                style={{
                  background: spawnOverflowCount > 0 ? '#e64615' : '#a64dff',
                  color: '#fff',
                  borderRadius: 999,
                  padding: '2px 10px',
                  fontSize: 12,
                }}
              >
                {spawnOverflowCount > 0
                  ? storedSpawnCount > 0
                    ? `入库${storedSpawnCount} · 满仓舍弃${spawnOverflowCount}`
                    : '仓库满未入库'
                  : '已入库'}
              </span>
            </div>
          )}
        </div>
      )}

      <button
        className="zzz-pill"
        style={{ cursor: 'pointer', fontSize: 12 }}
        aria-expanded={showDetails}
        onClick={(e) => {
          e.stopPropagation();
          sound.click();
          setShowDetails((s) => !s);
        }}
      >
        <span>查看各槽位伤害贡献</span>
        {showDetails ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
      </button>

      {showDetails && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            width: 'min(560px, 92cqw)',
            background: '#191d28',
            border: '2.5px solid #0b0d12',
            borderRadius: 14,
            padding: 12,
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 8,
            fontSize: 12,
          }}
        >
          {result.resolvedBoard.map((card, idx) => (
            <div
              key={idx}
              style={{
                background: '#232836',
                borderRadius: 10,
                padding: '6px 10px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>
                #{idx + 1} {card ? `${getCardDef(card.cardId).name}(${card.star}★)` : '空'}
              </span>
              <strong style={{ color: '#ffe226', fontFamily: 'var(--font-tech)' }}>
                {result.slotContributions[idx].toLocaleString()}
              </strong>
            </div>
          ))}
        </div>
      )}

      <button
        className="zzz-btn zzz-btn-confirm"
        style={{ marginTop: 4, fontSize: 17 }}
        onClick={(e) => {
          e.stopPropagation();
          onContinue();
        }}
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
        <span>{isFinalRound || hearts <= 0 ? '查看终局结算' : '进入下一回合'}</span>
      </button>
      <div style={{ fontSize: 12, color: '#9aa4ba', fontWeight: 700 }}>点击空白区域或按空格键可直接关闭</div>
    </div>
  );
};

interface FinalResultModalProps {
  characterId: CharacterId;
  archetype: ArchetypeFaction | null;
  cleared: boolean;
  finalScore: number;
  isNewRecord: boolean;
  bestScore: number;
  charge: number;
  permanentPower?: number;
  lineup: Array<CardInstance | null>;
  onRestart: () => void;
  onBackHome: () => void;
}

export const FinalResultModal: React.FC<FinalResultModalProps> = ({
  characterId,
  archetype,
  cleared,
  finalScore,
  isNewRecord,
  bestScore,
  charge,
  permanentPower = 0,
  lineup,
  onRestart,
  onBackHome,
}) => {
  const animatedFinal = useAnimatedCounter(finalScore, 750);
  const charDef = CHARACTERS[characterId];

  useEffect(() => {
    if (cleared) {
      sound.finalVictory();
    }
  }, [cleared]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(8, 10, 16, 0.88)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        className="modal-pop-in"
        style={{
          width: 'min(900px, 95cqw)',
          borderRadius: 24,
          border: '4px solid #0b0d12',
          background: '#ebe7dc',
          padding: 9,
          boxShadow: '0 24px 68px rgba(0,0,0,0.78)',
        }}
      >
        <div
          style={{
            borderRadius: 18,
            border: '3px solid #0b0d12',
            background: 'linear-gradient(180deg, #2d135e 0%, #141936 100%)',
            padding: '22px 24px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span className={cleared ? 'victory-graffiti' : 'defeat-graffiti'}>
              {cleared ? 'VICTORY' : 'GAME OVER'}
            </span>
            {cleared && (
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 30,
                  color: '#32ff7e',
                  WebkitTextStroke: '2px #111',
                  transform: 'rotate(5deg)',
                  marginLeft: -8,
                  filter: 'drop-shadow(0 3px 0 #111)',
                }}
              >
                THE END
              </span>
            )}
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              width: '100%',
              background: 'linear-gradient(90deg, rgba(16, 26, 62, 0.94) 0%, rgba(36, 128, 150, 0.55) 100%)',
              border: '3px solid #0b0d12',
              borderRadius: 16,
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <CharacterMiniBadge who={characterId} size={42} />
              <Trophy size={22} color="#ffe226" />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 19, fontWeight: 900 }}>本次得分（{charDef.name}）</span>
                  {archetype && (
                    <span
                      style={{
                        background: FACTION_META[archetype].bg,
                        color: FACTION_META[archetype].text,
                        border: '1.8px solid #111',
                        borderRadius: 999,
                        padding: '1px 9px',
                        fontSize: 11.5,
                        fontWeight: 900,
                      }}
                    >
                      {FACTION_META[archetype].label}流
                    </span>
                  )}
                </div>
                <div style={{ fontSize: 12, color: '#b4c2e0' }}>
                  {charge > 0 ? `最终蓄能：${charge}（飞弹 +${Math.floor(charge / 10)} 段） · ` : ''}
                  {permanentPower > 0 ? `永久力量：${permanentPower} · ` : ''}
                  该角色最高：{bestScore.toLocaleString()}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {isNewRecord && cleared && (
                <span
                  style={{
                    background: '#d8ff00',
                    color: '#111',
                    border: '2px solid #111',
                    borderRadius: 999,
                    padding: '3px 10px',
                    fontFamily: 'var(--font-tech)',
                    fontSize: 12,
                    fontWeight: 900,
                  }}
                >
                  NEW RECORD!
                </span>
              )}
              <span
                style={{
                  fontFamily: 'var(--font-tech)',
                  fontSize: 38,
                  fontWeight: 900,
                  color: '#fff',
                  textShadow: '0 3px 0 #111',
                }}
              >
                {animatedFinal.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Final 6-Card Lineup Showcase */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              width: '100%',
              background: 'rgba(11, 16, 38, 0.72)',
              border: '2.5px solid #243875',
              borderRadius: 16,
              padding: '14px 14px 12px',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: 10 }}>
              {lineup.slice(0, 6).map((card, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
                  {card ? (
                    <div className="final-showcase-card" style={{ width: '100%', height: 146 }}>
                      <GameCard cardId={card.cardId} star={card.star} compact battleMode />
                    </div>
                  ) : (
                    <div
                      style={{
                        width: '100%',
                        height: 146,
                        borderRadius: 12,
                        border: '2px dashed #3e4763',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#697494',
                        fontFamily: 'var(--font-tech)',
                        fontSize: 12,
                      }}
                    >
                      EMPTY
                    </div>
                  )}
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: '50%',
                      background: '#2563eb',
                      border: '2px solid #0b0d12',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-tech)',
                      fontSize: 13,
                      fontWeight: 900,
                    }}
                  >
                    {idx + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: 'relative', zIndex: 2, display: 'flex', gap: 14, width: '100%', justifyContent: 'center', marginTop: 2 }}>
            <button className="zzz-btn" style={{ minWidth: 170 }} onClick={onBackHome}>
              返回选角首页
            </button>
            <button
              className="zzz-btn zzz-btn-primary"
              style={{ minWidth: 240, background: 'linear-gradient(180deg, #3b82f6 0%, #1d4ed8 100%)' }}
              onClick={onRestart}
            >
              <RotateCcw size={18} />
              <span>继续 · 再来一局</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
