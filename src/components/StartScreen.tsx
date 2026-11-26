import React, { useState } from 'react';
import { BookOpen, Music, Play, RefreshCw, Sparkles, Trophy, Volume2, VolumeX } from 'lucide-react';
import { CARDS } from '../data/cards';
import { sound } from '../engine/sound';
import type { RunRecord } from '../types/game';
import { CardArt } from './CardArt';
import { CharacterMiniBadge, PhoenixAvatar, SpookyPumpkinTotem, TrickVanArt } from './SceneArt';

interface StartScreenProps {
  record: RunRecord | null;
  muted?: boolean;
  bgmEnabled?: boolean;
  onToggleMute?: () => void;
  onToggleBgm?: () => void;
  onStart: () => void;
  onOpenCodex: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  record,
  muted = false,
  bgmEnabled = true,
  onToggleMute,
  onToggleBgm,
  onStart,
  onOpenCodex,
}) => {
  const [polaroidScene, setPolaroidScene] = useState<'totem' | 'van'>('totem');

  return (
    <div
      className="screen-layer start-screen-bg"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        padding: 22,
      }}
    >
      {/* Top Action Bar */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 22,
          right: 22,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 5,
        }}
      >
        <button
          className="zzz-pill"
          style={{ cursor: 'pointer' }}
          onMouseEnter={() => sound.hover()}
          onClick={onOpenCodex}
        >
          <BookOpen size={15} color="#d8ff00" />
          <span>推荐流派与图鉴</span>
          <span className="keycap">Tab</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="zzz-pill" style={{ fontFamily: 'var(--font-tech)', fontSize: 13 }}>
            <Sparkles size={14} color="#ffcb2b" />
            <span>ZZZ · SPOOKY FUNHOUSE TALES</span>
          </div>
          {onToggleBgm && (
            <button
              className="zzz-pill"
              style={{ cursor: 'pointer', padding: '6px 10px', opacity: bgmEnabled && !muted ? 1 : 0.55 }}
              onClick={onToggleBgm}
              title={bgmEnabled ? '关闭背景音乐' : '开启背景音乐'}
            >
              <Music size={16} color={bgmEnabled && !muted ? '#33f2d6' : '#8a94a8'} />
            </button>
          )}
          {onToggleMute && (
            <button
              className="zzz-pill"
              style={{ cursor: 'pointer', padding: '6px 10px' }}
              onClick={onToggleMute}
              title={muted ? '开启音效' : '静音'}
            >
              {muted ? <VolumeX size={16} color="#9aa3b5" /> : <Volume2 size={16} color="#d8ff00" />}
            </button>
          )}
        </div>
      </div>

      {/* Main ZZZ Hollow Console Frame (mirrors Snipaste 22-26-30) */}
      <div className="start-console-outer modal-pop-in">
        {/* Decorative right-edge street sticker strip */}
        <div className="console-edge-stickers" aria-hidden="true">
          <span>★</span>
          <span>CAT</span>
          <span>▮▯</span>
        </div>

        <div className="start-console-inner">
          {/* Left Tilted Polaroid Photo Card */}
          <div
            className="polaroid-card"
            onClick={() => {
              sound.click();
              setPolaroidScene((s) => (s === 'totem' ? 'van' : 'totem'));
            }}
            title="点击切换诡屋拍立得照片"
          >
            {/* Masking Tape Sticker */}
            <div className="polaroid-tape">
              {polaroidScene === 'totem' ? 'ZOMBIE!' : 'SPOOKY VAN'}
            </div>

            <div className="polaroid-photo-window">
              {polaroidScene === 'totem' ? (
                <SpookyPumpkinTotem className="polaroid-svg" />
              ) : (
                <TrickVanArt className="polaroid-svg" />
              )}

              <button
                type="button"
                className="polaroid-flip-chip"
                onClick={(e) => {
                  e.stopPropagation();
                  sound.click();
                  setPolaroidScene((s) => (s === 'totem' ? 'van' : 'totem'));
                }}
              >
                <RefreshCw size={11} />
                <span>切换照片</span>
              </button>

              <div className="polaroid-notmine-stamp">NOT MINE</div>
            </div>

            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <div style={{ fontWeight: 900, fontSize: 18, color: '#141720' }}>怪奇诡屋惊魂记</div>
                <div style={{ fontFamily: 'var(--font-tech)', fontSize: 11, color: '#565f73', fontWeight: 900, letterSpacing: 1 }}>
                  ▮▯▮▮ 100·F25L · VR EVENT
                </div>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-tech)',
                  fontSize: 11,
                  fontWeight: 900,
                  background: '#111',
                  color: '#d8ff00',
                  padding: '3px 8px',
                  borderRadius: 6,
                }}
              >
                WEB VER
              </div>
            </div>
          </div>

          {/* Right Mode Info & Character Select Console */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Top Cream Header Strip */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#f3f1ea',
                border: '2.5px solid #111',
                borderRadius: 12,
                padding: '8px 14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                <span style={{ fontSize: 26, fontWeight: 900, letterSpacing: 1, color: '#141720' }}>惊吓狂欢</span>
                <span style={{ fontSize: 12, color: '#5c6578', fontWeight: 800 }}>挑战模式 · 菲欧妮「飞弹流」</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '2.5px solid #111',
                  borderRadius: 9,
                  overflow: 'hidden',
                  fontWeight: 900,
                }}
              >
                <span style={{ background: '#171920', color: '#fff', padding: '4px 12px', fontSize: 13 }}>回合数</span>
                <span
                  style={{
                    background: '#e84d1a',
                    color: '#fff',
                    padding: '4px 14px',
                    fontFamily: 'var(--font-tech)',
                    fontSize: 18,
                  }}
                >
                  9
                </span>
              </div>
            </div>

            {/* Stage Trait CRT Box */}
            <div
              style={{
                background: 'linear-gradient(180deg, #161922 0%, #0e1017 100%)',
                color: '#f4f6fb',
                borderRadius: 14,
                border: '3px solid #111',
                padding: '12px 16px',
                boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.6)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: '#8f99ad', fontWeight: 800 }}>关卡特性</span>
                <span className="console-info-stamp">INFO</span>
              </div>
              <div style={{ fontSize: 14.5, lineHeight: 1.62, fontWeight: 700 }}>
                在「<span style={{ color: '#ffe226' }}>惊吓狂欢</span>」中，商店高阶卡牌出现的概率更高！
                <br />
                同时，<span style={{ color: '#7ce8ff' }}>3星「动能积蓄」可以继续合成变为特殊的 4星卡牌</span>（出售蓄能 +24）！
              </div>
            </div>

            {/* Bottom Split: 3-Row Leaderboard + Phoenix Character TV Monitor */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 228px', gap: 12, flex: 1 }}>
              {/* Highest Scare Score Panel */}
              <div
                style={{
                  background: '#1c202b',
                  borderRadius: 14,
                  border: '3px solid #111',
                  padding: '10px 12px',
                  color: '#fff',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12.5, fontWeight: 800, color: '#9aa4ba' }}>最高惊吓值记录</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {record && record.clears > 0 && (
                      <span style={{ fontSize: 11, color: '#d8ff00', fontWeight: 800 }}>
                        已通关 {record.clears} 次
                      </span>
                    )}
                    <Trophy size={15} color="#ffcb2b" />
                  </div>
                </div>

                {/* 3 Agent Slots mirroring ZZZ console (01 YUZUHA / 02 BELLE / 03 PHOENIX) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div className="agent-score-row locked-row" title="当前版本实装菲欧妮飞弹流">
                    <span className="agent-slot-idx">01</span>
                    <CharacterMiniBadge who="yuzuha" size={32} />
                    <div className="agent-score-screen muted">---</div>
                    <span className="agent-code">YUZUHA</span>
                  </div>

                  <div className="agent-score-row locked-row" title="当前版本实装菲欧妮飞弹流">
                    <span className="agent-slot-idx">02</span>
                    <CharacterMiniBadge who="belle" size={32} />
                    <div className="agent-score-screen muted">---</div>
                    <span className="agent-code">BELLE</span>
                  </div>

                  <div className="agent-score-row active-row">
                    <span className="agent-slot-idx" style={{ color: '#d8ff00' }}>03</span>
                    <CharacterMiniBadge who="phoenix" size={34} />
                    <div className="agent-score-screen">
                      {record ? record.bestScore.toLocaleString() : 'READY'}
                    </div>
                    <span className="agent-code" style={{ color: '#ffe226' }}>PHOENIX</span>
                  </div>
                </div>

                {record && record.bestLineup.length > 0 ? (
                  <div style={{ display: 'flex', gap: 5, alignItems: 'center', paddingTop: 2 }}>
                    <span style={{ fontSize: 11, color: '#8f99ad', fontWeight: 800 }}>最佳阵容:</span>
                    {record.bestLineup.map((item, idx) => (
                      <div
                        key={idx}
                        title={`${CARDS[item.cardId].name} ${item.star}★`}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 7,
                          background: '#2f3545',
                          border: '1.8px solid #111',
                          padding: 2,
                        }}
                      >
                        <CardArt cardId={item.cardId} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ fontSize: 11.5, color: '#8d97ac', lineHeight: 1.35 }}>
                    运营核心：首尾造「动能积蓄」合高星出售叠蓄能，配合「追击指令」打出满屏飞弹连击！
                  </div>
                )}
              </div>

              {/* Character Select Monitor (菲欧妮) */}
              <div
                style={{
                  background: '#262b38',
                  borderRadius: 14,
                  border: '3px solid #111',
                  padding: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#aeb7c9' }}>出战角色</span>
                  <span className="console-info-stamp">SELECT</span>
                </div>

                <div style={{ display: 'flex', gap: 8, alignItems: 'stretch', flex: 1 }}>
                  <div className="select-side-bar" aria-hidden="true">
                    <span>•</span>
                    <span className="select-vert-text">SELECT</span>
                    <span>•</span>
                  </div>
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: 138, height: 138 }}>
                      <PhoenixAvatar />
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: '#13161f',
                    color: '#ffe226',
                    border: '2px solid #0b0d12',
                    borderRadius: 8,
                    padding: '4px 8px',
                    fontSize: 11.5,
                    fontWeight: 800,
                    textAlign: 'center',
                  }}
                >
                  每 10 点蓄能：飞弹攻击连击 +1
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Start Button */}
      <div style={{ marginTop: 20 }}>
        <button
          className="zzz-btn zzz-btn-primary pulse-lime"
          style={{ fontSize: 19, padding: '13px 48px', borderRadius: 999 }}
          onMouseEnter={() => sound.hover()}
          onClick={onStart}
        >
          <Play size={20} fill="#fff" />
          <span>下一步 · 开始「惊吓狂欢」</span>
        </button>
      </div>
    </div>
  );
};
