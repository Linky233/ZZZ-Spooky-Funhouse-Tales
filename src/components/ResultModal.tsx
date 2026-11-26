import React, { useEffect, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Coins, Flame, Heart, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { getCardDef } from '../data/cards';
import { MAX_HEARTS, MAX_ROUNDS } from '../data/rounds';
import type { BattleResult, CardInstance, RoundConfig } from '../types/game';
import { GameCard } from './GameCard';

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

  const isFinalRound = roundCfg.round === MAX_ROUNDS;
  const scorePct = Math.min(100, Math.round((result.finalScore / Math.max(1, roundCfg.target)) * 100));
  const storedSpawnCount = Math.max(0, result.spawnedCards.length - spawnOverflowCount);

  useEffect(() => {
    if (disabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onContinue();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [disabled, onContinue]);

  return (
    <div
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
      <div className={result.passed ? 'victory-graffiti' : 'defeat-graffiti'}>
        {result.passed ? 'VICTORY' : 'FAILED'}
      </div>

      <div className="zzz-pill" style={{ fontSize: 15 }}>
        回合: {roundCfg.round}/{MAX_ROUNDS}
      </div>

      {/* Hearts Row */}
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

      {/* Blue/Orange Score Ratio Bar */}
      <div
        style={{
          width: 'min(480px, 86vw)',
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
          }}
        />
        <span
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontFamily: 'var(--font-tech)',
            fontWeight: 900,
            fontSize: 15,
            textShadow: '0 2px 3px #000',
          }}
        >
          <Flame size={16} fill="#ffe226" color="#ff621f" />
          {result.finalScore.toLocaleString()} / {roundCfg.target.toLocaleString()}
        </span>
      </div>

      {/* Rewards Breakdown */}
      {!isFinalRound && hearts > 0 && (
        <div style={{ width: 'min(420px, 86vw)', display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
          <div style={{ textAlign: 'center', fontWeight: 900, fontSize: 15, color: '#d8e1f0' }}>获得奖励</div>

          {roundCfg.baseGold > 0 && (
            <div className="zzz-pill" style={{ justifyContent: 'space-between', width: '100%' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Coins size={18} color="#ffe226" /> × {roundCfg.baseGold}
              </span>
              <span style={{ background: '#2691ff', color: '#fff', borderRadius: 999, padding: '2px 12px', fontSize: 12 }}>
                基础
              </span>
            </div>
          )}

          {result.bonus1Hit && (
            <div className="zzz-pill" style={{ justifyContent: 'space-between', width: '100%' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Coins size={18} color="#ffe226" /> × 1
              </span>
              <span style={{ background: '#ffab1a', color: '#111', borderRadius: 999, padding: '2px 12px', fontSize: 12 }}>
                额外里程碑 1
              </span>
            </div>
          )}

          {result.bonus2Hit && (
            <div className="zzz-pill" style={{ justifyContent: 'space-between', width: '100%' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Coins size={18} color="#ffe226" /> × 1
              </span>
              <span style={{ background: '#ffab1a', color: '#111', borderRadius: 999, padding: '2px 12px', fontSize: 12 }}>
                额外里程碑 2
              </span>
            </div>
          )}

          {result.goldFromCards > 0 && (
            <div className="zzz-pill" style={{ justifyContent: 'space-between', width: '100%' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Coins size={18} color="#ffe226" /> × {result.goldFromCards}
              </span>
              <span style={{ background: '#32ff7e', color: '#111', borderRadius: 999, padding: '2px 12px', fontSize: 12 }}>
                卡牌效果
              </span>
            </div>
          )}

          {result.spawnedCards.length > 0 && (
            <div className="zzz-pill" style={{ justifyContent: 'space-between', width: '100%' }}>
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

      {/* Expandable Damage Breakdown */}
      <button
        className="zzz-pill"
        style={{ cursor: 'pointer', fontSize: 12 }}
        onClick={(e) => {
          e.stopPropagation();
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
            width: 'min(540px, 90vw)',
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
      <div style={{ fontSize: 12, color: '#9aa4ba', fontWeight: 700 }}>点击空白区域或按空格键可直接继续</div>
    </div>
  );
};

interface FinalResultModalProps {
  cleared: boolean;
  finalScore: number;
  isNewRecord: boolean;
  bestScore: number;
  charge: number;
  lineup: Array<CardInstance | null>;
  onRestart: () => void;
  onBackHome: () => void;
}

export const FinalResultModal: React.FC<FinalResultModalProps> = ({
  cleared,
  finalScore,
  isNewRecord,
  bestScore,
  charge,
  lineup,
  onRestart,
  onBackHome,
}) => {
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
        style={{
          width: 'min(920px, 95vw)',
          borderRadius: 24,
          border: '4px solid #0b0d12',
          background: '#ebe7dc',
          padding: 8,
          boxShadow: '0 24px 68px rgba(0,0,0,0.75)',
        }}
      >
        <div
          style={{
            borderRadius: 18,
            border: '3px solid #0b0d12',
            background: 'linear-gradient(180deg, #2b1557 0%, #171a33 100%)',
            padding: '22px 24px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <span className={cleared ? 'victory-graffiti' : 'defeat-graffiti'}>
              {cleared ? 'VICTORY' : 'GAME OVER'}
            </span>
            {cleared && (
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 28,
                  color: '#32ff7e',
                  WebkitTextStroke: '1.5px #111',
                  transform: 'rotate(-5deg)',
                }}
              >
                THE END
              </span>
            )}
          </div>

          {/* Score Header Bar */}
          <div
            style={{
              width: '100%',
              background: 'rgba(13, 18, 36, 0.85)',
              border: '3px solid #0b0d12',
              borderRadius: 16,
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Trophy size={24} color="#ffe226" />
              <div>
                <div style={{ fontSize: 18, fontWeight: 900 }}>本次得分（终局惊吓值）</div>
                <div style={{ fontSize: 12, color: '#9aa6c4' }}>
                  最终蓄能：{charge}（飞弹 +{Math.floor(charge / 10)} 段连击） · 历史最高：{bestScore.toLocaleString()}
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
              <span style={{ fontFamily: 'var(--font-tech)', fontSize: 38, fontWeight: 900, color: '#ffe226' }}>
                {finalScore.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Final 6-Card Lineup Showcase */}
          <div
            style={{
              width: '100%',
              display: 'grid',
              gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
              gap: 10,
            }}
          >
            {lineup.slice(0, 6).map((card, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
                {card ? (
                  <GameCard cardId={card.cardId} star={card.star} compact />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      minHeight: 136,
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
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: '#2563eb',
                    border: '2px solid #111',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-tech)',
                    fontSize: 12,
                    fontWeight: 900,
                  }}
                >
                  {idx + 1}
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 14, width: '100%', justifyContent: 'center', marginTop: 4 }}>
            <button className="zzz-btn" style={{ minWidth: 180 }} onClick={onBackHome}>
              返回首页
            </button>
            <button className="zzz-btn zzz-btn-primary" style={{ minWidth: 220 }} onClick={onRestart}>
              <RotateCcw size={18} />
              <span>再来一局「惊吓狂欢」</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
