import React, { useState } from 'react';
import { BookOpen, Check, Music, Play, RefreshCw, Sparkles, Trophy, Users, Volume2, VolumeX, X } from 'lucide-react';
import { CARDS, FACTION_META } from '../data/cards';
import { CHARACTER_ORDER, CHARACTERS } from '../data/characters';
import { sound } from '../engine/sound';
import type { AllCharacterRecords, CharacterId } from '../types/game';
import { CardArt } from './CardArt';
import { CharacterAvatar, CharacterMiniBadge, SpookyPumpkinTotem, TrickVanArt } from './SceneArt';

interface StartScreenProps {
  records: AllCharacterRecords;
  selectedCharacter: CharacterId;
  muted?: boolean;
  bgmEnabled?: boolean;
  onSelectCharacter: (characterId: CharacterId) => void;
  onToggleMute?: () => void;
  onToggleBgm?: () => void;
  onStart: () => void;
  onOpenCodex: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  records,
  selectedCharacter,
  muted = false,
  bgmEnabled = true,
  onSelectCharacter,
  onToggleMute,
  onToggleBgm,
  onStart,
  onOpenCodex,
}) => {
  const [polaroidScene, setPolaroidScene] = useState<'totem' | 'van'>('totem');
  const [showCharSelectModal, setShowCharSelectModal] = useState(false);
  const [draftChar, setDraftChar] = useState<CharacterId>(selectedCharacter);

  const activeChar = CHARACTERS[selectedCharacter];
  const activeRecord = records[selectedCharacter];
  const totalClears = CHARACTER_ORDER.reduce((sum, id) => sum + (records[id]?.clears ?? 0), 0);

  const openCharModal = () => {
    sound.click();
    setDraftChar(selectedCharacter);
    setShowCharSelectModal(true);
  };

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
          <span>推荐流派与 61 卡全图鉴</span>
          <span className="keycap">Tab</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="zzz-pill" style={{ fontFamily: 'var(--font-tech)', fontSize: 13 }}>
            <Sparkles size={14} color="#ffcb2b" />
            <span>ZZZ · SPOOKY FUNHOUSE TALES · 全六流派完整版</span>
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

      {/* Main ZZZ Hollow Console Frame */}
      <div className="start-console-outer modal-pop-in">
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
            <div className="polaroid-tape">{polaroidScene === 'totem' ? 'ZOMBIE' : activeChar.codeName}</div>

            <div className="polaroid-photo-window">
              {polaroidScene === 'totem' ? (
                <SpookyPumpkinTotem className="polaroid-svg" />
              ) : (
                <TrickVanArt characterId={selectedCharacter} className="polaroid-svg" />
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
                <span>切换预览</span>
              </button>

              <div className="polaroid-notmine-stamp">NOT MINE</div>
            </div>

            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <div style={{ fontWeight: 900, fontSize: 18, color: '#141720' }}>怪奇诡屋惊魂记</div>
                <div style={{ fontFamily: 'var(--font-tech)', fontSize: 11, color: '#565f73', fontWeight: 900, letterSpacing: 1 }}>
                  ▮▯▮▮ 100·F25L · 3 AGENTS · 6 BUILDS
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
                FULL VER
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
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 26, fontWeight: 900, letterSpacing: 1, color: '#141720' }}>惊吓狂欢</span>
                <div style={{ display: 'flex', gap: 5 }}>
                  {activeChar.factions.map((f) => (
                    <span
                      key={f}
                      style={{
                        background: FACTION_META[f].bg,
                        color: FACTION_META[f].text,
                        border: '2px solid #111',
                        borderRadius: 999,
                        padding: '1px 9px',
                        fontSize: 11.5,
                        fontWeight: 900,
                      }}
                    >
                      {FACTION_META[f].label}流
                    </span>
                  ))}
                </div>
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

            {/* Verbatim Stage Trait CRT Box */}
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
                在「<span style={{ color: '#ffe226' }}>惊吓狂欢</span>」中，商店出现的概率将会更高！
                <br />
                同时，<span style={{ color: '#7ce8ff' }}>3星卡牌可以继续合成变为特殊的4星卡牌！</span>
              </div>
            </div>

            {/* Bottom Split: 3-Row Leaderboard + Character Select TV Monitor */}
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
                  <span style={{ fontSize: 12.5, fontWeight: 800, color: '#9aa4ba' }}>最高惊吓值</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {totalClears > 0 && (
                      <span style={{ fontSize: 11, color: '#d8ff00', fontWeight: 800 }}>累计通关 {totalClears} 次</span>
                    )}
                    <Trophy size={15} color="#ffcb2b" />
                  </div>
                </div>

                {/* Interactive 3 Agent Rows (01 YUZUHA / 02 BELLE / 03 PHOENIX) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {CHARACTER_ORDER.map((cid) => {
                    const c = CHARACTERS[cid];
                    const rec = records[cid];
                    const isSelected = cid === selectedCharacter;
                    return (
                      <div
                        key={cid}
                        className={`agent-score-row ${isSelected ? 'active-row' : ''}`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() => sound.hover()}
                        onClick={() => {
                          sound.click();
                          onSelectCharacter(cid);
                        }}
                        title={`点击切换出战角色：${c.fullName}（${c.factions.map((f) => FACTION_META[f].label).join('/')}）`}
                      >
                        <span className="agent-slot-idx" style={{ color: isSelected ? '#d8ff00' : undefined }}>
                          {c.slotCode}
                        </span>
                        <CharacterMiniBadge who={cid} size={32} />
                        <div className={`agent-score-screen ${rec ? '' : 'muted'}`}>
                          {rec ? rec.bestScore.toLocaleString() : '---'}
                        </div>
                        <span className="agent-code" style={{ color: isSelected ? c.themeColor : undefined }}>
                          {c.codeName}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {activeRecord && activeRecord.bestLineup.length > 0 ? (
                  <div style={{ display: 'flex', gap: 5, alignItems: 'center', paddingTop: 2 }}>
                    <span style={{ fontSize: 11, color: '#8f99ad', fontWeight: 800 }}>{activeChar.name}最佳:</span>
                    {activeRecord.bestLineup.map((item, idx) => (
                      <div
                        key={idx}
                        title={`${CARDS[item.cardId]?.name ?? item.cardId} ${item.star}★`}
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
                  <div style={{ fontSize: 11.5, color: '#aeb7c9', lineHeight: 1.38 }}>{activeChar.description}</div>
                )}
              </div>

              {/* Character Select Monitor */}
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
                  cursor: 'pointer',
                }}
                onMouseEnter={() => sound.hover()}
                onClick={openCharModal}
                title="点击打开「选择角色」界面"
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#aeb7c9' }}>出战角色 · {activeChar.name}</span>
                  <span className="console-info-stamp" style={{ borderColor: '#d8ff00', color: '#d8ff00' }}>
                    SELECT
                  </span>
                </div>

                <div style={{ display: 'flex', gap: 8, alignItems: 'stretch', flex: 1 }}>
                  <div className="select-side-bar" aria-hidden="true">
                    <span>•</span>
                    <span className="select-vert-text">SELECT</span>
                    <span>•</span>
                  </div>
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: 138, height: 138 }}>
                      <CharacterAvatar characterId={selectedCharacter} />
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: '#13161f',
                    color: '#d8ff00',
                    border: '2px solid #0b0d12',
                    borderRadius: 8,
                    padding: '4px 8px',
                    fontSize: 11.5,
                    fontWeight: 800,
                    textAlign: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 5,
                  }}
                >
                  <Users size={13} />
                  <span>点击切换角色（{activeChar.factions.map((f) => FACTION_META[f].label).join(' / ')}）</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Start Button */}
      <div style={{ marginTop: 20, position: 'relative', zIndex: 3 }}>
        <button
          className="zzz-btn zzz-btn-primary pulse-lime"
          style={{ fontSize: 19, padding: '13px 48px', borderRadius: 999 }}
          onMouseEnter={() => sound.hover()}
          onClick={onStart}
        >
          <Play size={20} fill="#fff" />
          <span>下一步 · 以「{activeChar.name}」开始挑战</span>
        </button>
      </div>

      {/* Authentic 3-Polaroid Character Selection Modal (`选择角色`) */}
      {showCharSelectModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 75,
            background: 'rgba(8, 10, 16, 0.86)',
            backdropFilter: 'blur(7px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            gap: 22,
          }}
          onClick={() => setShowCharSelectModal(false)}
        >
          <div
            style={{
              width: 'min(980px, 95cqw)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div style={{ fontSize: 12, fontWeight: 900, color: '#d8ff00', letterSpacing: 2 }}>
                SELECT AGENT · 3 CHARACTERS
              </div>
              <h2 style={{ margin: 0, fontSize: 28, fontWeight: 900 }}>选择角色</h2>
            </div>
            <button
              className="zzz-btn"
              style={{ padding: '7px 12px', background: '#e03526' }}
              onClick={() => {
                sound.click();
                setShowCharSelectModal(false);
              }}
            >
              <X size={18} />
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 296px))',
              gap: 22,
              justifyContent: 'center',
              width: 'min(980px, 95cqw)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {CHARACTER_ORDER.map((cid) => {
              const ch = CHARACTERS[cid];
              const isPicked = draftChar === cid;
              return (
                <div
                  key={cid}
                  className="modal-pop-in"
                  style={{
                    background: ch.cardBg,
                    color: '#141720',
                    borderRadius: 20,
                    border: isPicked ? '4px solid #d8ff00' : '4px solid #0b0d12',
                    boxShadow: isPicked
                      ? '0 0 32px rgba(216,255,0,0.5), 0 14px 32px rgba(0,0,0,0.65)'
                      : '0 10px 26px rgba(0,0,0,0.5)',
                    padding: '16px 14px 12px',
                    position: 'relative',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    transform: isPicked ? 'translateY(-6px) scale(1.02)' : 'none',
                    transition: 'all 0.16s ease',
                  }}
                  onMouseEnter={() => sound.hover()}
                  onClick={() => {
                    sound.click();
                    setDraftChar(cid);
                  }}
                  onDoubleClick={() => {
                    onSelectCharacter(cid);
                    setShowCharSelectModal(false);
                  }}
                >
                  <div className="polaroid-tape" style={{ top: -12, left: 16 }}>
                    {ch.codeName}
                  </div>

                  <div
                    style={{
                      height: 196,
                      borderRadius: 14,
                      border: '3px solid #111',
                      background: '#191d28',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <div style={{ width: 168, height: 168 }}>
                      <CharacterAvatar characterId={cid} showTag={false} />
                    </div>
                    <div className="polaroid-notmine-stamp">NOT MINE</div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 21, fontWeight: 900 }}>{ch.name}</span>
                    <div style={{ display: 'flex', gap: 5 }}>
                      {ch.factions.map((f) => (
                        <span
                          key={f}
                          style={{
                            background: FACTION_META[f].bg,
                            color: FACTION_META[f].text,
                            border: '1.8px solid #111',
                            borderRadius: 999,
                            padding: '1px 8px',
                            fontSize: 11,
                            fontWeight: 900,
                          }}
                        >
                          {FACTION_META[f].label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      background: '#181c26',
                      color: '#f2f5fc',
                      borderRadius: 12,
                      border: '2.5px solid #111',
                      padding: '10px 12px',
                      fontSize: 13,
                      lineHeight: 1.55,
                      fontWeight: 700,
                      minHeight: 82,
                    }}
                  >
                    {ch.description}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontFamily: 'var(--font-tech)',
                      fontSize: 11,
                      fontWeight: 900,
                      color: '#4e5669',
                    }}
                  >
                    <span>SLOT {ch.slotCode}</span>
                    <span>{ch.polaroidFooter}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            className="zzz-btn zzz-btn-confirm"
            style={{ fontSize: 17 }}
            onMouseEnter={() => sound.hover()}
            onClick={(e) => {
              e.stopPropagation();
              sound.buy();
              onSelectCharacter(draftChar);
              setShowCharSelectModal(false);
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
            <span>确认出战「{CHARACTERS[draftChar].name}」</span>
          </button>
        </div>
      )}
    </div>
  );
};
