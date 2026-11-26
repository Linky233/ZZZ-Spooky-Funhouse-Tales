import React from 'react';
import { BookOpen, Play, Sparkles, Trophy } from 'lucide-react';
import { CARDS } from '../data/cards';
import type { RunRecord } from '../types/game';
import { CardArt } from './CardArt';
import { PhoenixAvatar, TrickVanArt } from './SceneArt';

interface StartScreenProps {
  record: RunRecord | null;
  onStart: () => void;
  onOpenCodex: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ record, onStart, onOpenCodex }) => {
  return (
    <div
      className="screen-layer"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        background:
          'radial-gradient(circle at 25% 20%, rgba(138, 43, 226, 0.35), transparent 50%), radial-gradient(circle at 80% 80%, rgba(0, 210, 255, 0.22), transparent 48%)',
      }}
    >
      {/* Top Action Bar */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 20,
          right: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <button className="zzz-pill" style={{ cursor: 'pointer' }} onClick={onOpenCodex}>
          <BookOpen size={15} color="#d8ff00" />
          <span>流派推荐与图鉴</span>
          <span className="keycap">Tab</span>
        </button>
        <div className="zzz-pill" style={{ fontFamily: 'var(--font-tech)', fontSize: 13 }}>
          <Sparkles size={14} color="#ffcb2b" />
          <span>ZZZ · SPOOKY FUNHOUSE TALES</span>
        </div>
      </div>

      {/* Main ZZZ Hollow Console Frame (mirrors Snipaste 22-26-30) */}
      <div
        style={{
          width: 'min(980px, 94vw)',
          borderRadius: 24,
          border: '4px solid #0b0d12',
          background: 'linear-gradient(135deg, #b833ff 0%, #7c2ae8 50%, #242938 100%)',
          padding: 8,
          boxShadow: '0 22px 60px rgba(0,0,0,0.7), 0 0 0 2px rgba(255,255,255,0.08)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '300px 1fr',
            gap: 14,
            background: '#e9ecf2',
            borderRadius: 18,
            border: '3px solid #0b0d12',
            padding: 16,
            color: '#111',
          }}
        >
          {/* Left Polaroid Card */}
          <div
            style={{
              background: '#f7f5ef',
              border: '3px solid #111',
              borderRadius: 14,
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              boxShadow: '0 6px 0 #111',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -10,
                left: 14,
                zIndex: 5,
                background: '#d8ff00',
                border: '2.5px solid #111',
                padding: '2px 10px',
                fontFamily: 'var(--font-display)',
                fontSize: 18,
                color: '#d92626',
                transform: 'rotate(-6deg)',
                letterSpacing: 1,
                boxShadow: '0 3px 0 #111',
              }}
            >
              SPOOKY NIGHT!
            </div>

            <div
              style={{
                borderRadius: 10,
                border: '3px solid #111',
                background: 'linear-gradient(180deg, #0d2230 0%, #1c4459 55%, #4a3525 100%)',
                height: 250,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <TrickVanArt className="w-full" />
              <div
                style={{
                  position: 'absolute',
                  bottom: 8,
                  right: 8,
                  background: '#cc1f2b',
                  color: '#fff',
                  border: '2px solid #111',
                  padding: '2px 7px',
                  fontFamily: 'var(--font-tech)',
                  fontSize: 11,
                  fontWeight: 900,
                  transform: 'rotate(-8deg)',
                }}
              >
                NOT MINE
              </div>
            </div>

            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 900, fontSize: 18 }}>怪奇诡屋惊魂记</div>
                <div style={{ fontSize: 12, color: '#555d6e', fontWeight: 700 }}>VR 惊吓策略卡牌挑战</div>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-tech)',
                  fontSize: 11,
                  fontWeight: 900,
                  background: '#111',
                  color: '#d8ff00',
                  padding: '3px 7px',
                  borderRadius: 6,
                }}
              >
                WEB VER
              </div>
            </div>
          </div>

          {/* Right Mode Info Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: 1 }}>惊吓狂欢</div>
                <div style={{ fontSize: 12, color: '#5a6375', fontWeight: 700 }}>挑战模式 · 菲欧妮「飞弹流」完整复刻</div>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '2.5px solid #111',
                  borderRadius: 10,
                  overflow: 'hidden',
                  fontWeight: 900,
                }}
              >
                <span style={{ background: '#171920', color: '#fff', padding: '5px 12px', fontSize: 14 }}>回合数</span>
                <span style={{ background: '#ff551a', color: '#fff', padding: '5px 14px', fontFamily: 'var(--font-tech)', fontSize: 18 }}>
                  9
                </span>
              </div>
            </div>

            {/* Stage Trait Box */}
            <div
              style={{
                background: '#141720',
                color: '#f4f6fb',
                borderRadius: 14,
                border: '3px solid #111',
                padding: '14px 16px',
              }}
            >
              <div style={{ fontSize: 12, color: '#8f99ad', fontWeight: 800, marginBottom: 6 }}>关卡特性</div>
              <div style={{ fontSize: 15, lineHeight: 1.6, fontWeight: 700 }}>
                在「<span style={{ color: '#ffe226' }}>惊吓狂欢</span>」中，商店出现的概率将会更高！
                <br />
                同时，<span style={{ color: '#7ce8ff' }}>3星「动能积蓄」可以继续合成变为特殊的 4星卡牌</span>（出售蓄能 +24）！
              </div>
            </div>

            {/* Bottom Split: Record + Character */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px', gap: 12, flex: 1 }}>
              {/* Highest Score Panel */}
              <div
                style={{
                  background: '#222633',
                  borderRadius: 14,
                  border: '3px solid #111',
                  padding: 14,
                  color: '#fff',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: '#9aa4ba' }}>最高惊吓值记录</span>
                  <Trophy size={16} color="#ffcb2b" />
                </div>

                <div
                  style={{
                    background: '#13161f',
                    border: '2px solid #0b0d12',
                    borderRadius: 12,
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 11, color: '#8f99ad', fontWeight: 700 }}>PHOENIX · 菲欧妮</div>
                    <div style={{ fontFamily: 'var(--font-tech)', fontSize: 30, fontWeight: 900, color: '#d8ff00' }}>
                      {record ? record.bestScore.toLocaleString() : '---'}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: 12, color: '#a5b0c7' }}>
                    通关次数
                    <div style={{ fontFamily: 'var(--font-tech)', fontSize: 18, color: '#fff', fontWeight: 800 }}>
                      {record?.clears ?? 0}
                    </div>
                  </div>
                </div>

                {record && record.bestLineup.length > 0 ? (
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    {record.bestLineup.map((item, idx) => (
                      <div
                        key={idx}
                        title={`${CARDS[item.cardId].name} ${item.star}★`}
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 8,
                          background: '#323747',
                          border: '2px solid #111',
                          padding: 2,
                        }}
                      >
                        <CardArt cardId={item.cardId} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ fontSize: 12, color: '#8d97ac' }}>
                    核心思路：利用「汇能指令」「额外收获」产「动能积蓄」，配合「精准积蓄」叠高蓄能，打出满屏飞弹连击！
                  </div>
                )}
              </div>

              {/* Character Card (菲欧妮) */}
              <div
                style={{
                  background: '#f7e5c6',
                  borderRadius: 14,
                  border: '3px solid #111',
                  boxShadow: '0 0 0 3px #d8ff00',
                  padding: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <div style={{ width: 98, height: 98 }}>
                  <PhoenixAvatar />
                </div>
                <div
                  style={{
                    width: '100%',
                    textAlign: 'center',
                    background: '#171920',
                    color: '#fff',
                    borderRadius: 999,
                    padding: '3px 10px',
                    fontWeight: 900,
                    fontSize: 14,
                  }}
                >
                  菲欧妮 · 飞弹流
                </div>
                <div style={{ fontSize: 11, color: '#3b3326', lineHeight: 1.4, fontWeight: 700, textAlign: 'center' }}>
                  每 10 点蓄能令所有「飞弹」攻击卡连击 +1，火力充沛！
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Start Button */}
      <div style={{ marginTop: 22 }}>
        <button
          className="zzz-btn zzz-btn-primary pulse-lime"
          style={{ fontSize: 19, padding: '14px 48px', borderRadius: 999 }}
          onClick={onStart}
        >
          <Play size={20} fill="#fff" />
          <span>开始挑战「惊吓狂欢」</span>
        </button>
      </div>
    </div>
  );
};
