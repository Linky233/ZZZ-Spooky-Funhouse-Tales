import React, { useLayoutEffect, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Sparkles, ThumbsUp, X } from 'lucide-react';
import {
  CARDS,
  FACTION_META,
  getCardsByCharacter,
  KEYWORD_GLOSSARY,
  RARITY_META,
  UNIVERSAL_CARD_IDS,
} from '../data/cards';
import { ARCHETYPE_GUIDES, CHARACTER_ORDER, CHARACTERS } from '../data/characters';
import { getSellCoinPrice } from '../engine/merge';
import { sound } from '../engine/sound';
import type { ArchetypeFaction, CardId, CharacterId, StarLevel } from '../types/game';
import { GameCard, StarGlyph } from './GameCard';

interface CodexModalProps {
  initialCharacter?: CharacterId;
  initialArchetype?: ArchetypeFaction | null;
  onClose: () => void;
}

type CodexTab = 'universal' | CharacterId;

export const CodexModal: React.FC<CodexModalProps> = ({
  initialCharacter = 'phoenix',
  initialArchetype = null,
  onClose,
}) => {
  const [mode, setMode] = useState<'codex' | 'guide'>('codex');
  const dialog = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    dialog.current?.focus({ preventScroll: true });
  }, []);
  const [codexTab, setCodexTab] = useState<CodexTab>(initialCharacter);
  const [guideChar, setGuideChar] = useState<CharacterId>(initialCharacter);
  const [guideFaction, setGuideFaction] = useState<ArchetypeFaction>(
    initialArchetype ?? CHARACTERS[initialCharacter].factions[0],
  );
  const [showEarlyLineup, setShowEarlyLineup] = useState(false);

  const getTabCards = (t: CodexTab): CardId[] =>
    t === 'universal' ? UNIVERSAL_CARD_IDS : getCardsByCharacter(t);

  const [selectedId, setSelectedId] = useState<CardId>(() => getTabCards(initialCharacter)[0] ?? 'power_strike');
  const [star, setStar] = useState<StarLevel>(1);

  const list = getTabCards(codexTab);
  const activeDef = CARDS[selectedId];
  const clampedStar = Math.min(star, activeDef.maxStar) as StarLevel;

  const handleSelectCard = (id: CardId) => {
    sound.click();
    setSelectedId(id);
    setStar((prev) => Math.min(prev, CARDS[id].maxStar) as StarLevel);
  };

  const handleSwitchCodexTab = (t: CodexTab) => {
    sound.click();
    setCodexTab(t);
    const cards = getTabCards(t);
    if (cards.length > 0) {
      setSelectedId(cards[0]);
      setStar((prev) => Math.min(prev, CARDS[cards[0]].maxStar) as StarLevel);
    }
  };

  const handleSwitchGuideChar = (cid: CharacterId) => {
    sound.click();
    setGuideChar(cid);
    const firstFaction = CHARACTERS[cid].factions[0];
    setGuideFaction(firstFaction);
    const firstCard = ARCHETYPE_GUIDES[firstFaction].lineup6[0];
    handleSelectCard(firstCard);
  };

  const guide = ARCHETYPE_GUIDES[guideFaction];
  const activeKeywords = activeDef.keywords.filter((kw) => Boolean(KEYWORD_GLOSSARY[kw]));

  const renderInspector = () => (
    <div
      style={{
        height: '100%',
        minHeight: 0,
        background: 'linear-gradient(180deg, #4b5266 0%, #2b303f 100%)',
        border: '3px solid #0b0d12',
        borderRadius: 18,
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 9,
        overflow: 'hidden',
      }}
    >
      {/* Star Switcher Pill */}
      <div
        style={{
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#141720',
          border: '2.5px solid #0b0d12',
          borderRadius: 999,
          padding: '5px 8px',
        }}
      >
        <button
          className="zzz-btn"
          style={{ padding: '4px 9px', borderRadius: 999 }}
          disabled={clampedStar <= 1}
          onClick={() => {
            sound.click();
            setStar((s) => Math.max(1, s - 1) as StarLevel);
          }}
        >
          <ChevronLeft size={16} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <StarGlyph star={clampedStar} size={15} staticFlow />
          <span style={{ fontWeight: 900, fontSize: 12.5, color: clampedStar === 4 ? '#7ce8ff' : '#9aa4ba' }}>
            {clampedStar === 4 ? '(4★ 狂欢限定)' : `(${clampedStar}/${activeDef.maxStar}★)`}
          </span>
        </div>
        <button
          className="zzz-btn"
          style={{ padding: '4px 9px', borderRadius: 999 }}
          disabled={clampedStar >= activeDef.maxStar}
          onClick={() => {
            sound.click();
            setStar((s) => Math.min(activeDef.maxStar, s + 1) as StarLevel);
          }}
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="codex-preview-card">
        <GameCard cardId={selectedId} star={clampedStar} />
      </div>

      {/* Fixed-flex Keyword Glossary Box (`名词解析`) so layout never jumps */}
      <div
        style={{
          flex: '1 1 0',
          minHeight: 0,
          overflowY: 'auto',
          background: '#171b26',
          border: '2px solid #0b0d12',
          borderRadius: 12,
          padding: '8px 10px',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <div style={{ fontSize: 11, fontWeight: 900, color: '#9aa4ba', flexShrink: 0 }}>名词解析</div>
        {activeKeywords.length > 0 ? (
          activeKeywords.map((kw) => (
            <div key={kw} style={{ fontSize: 12, lineHeight: 1.45, color: '#dce4f5' }}>
              <strong style={{ color: '#ffd633' }}>【{kw}】</strong>：{KEYWORD_GLOSSARY[kw]}
            </div>
          ))
        ) : (
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
              color: '#6b748a',
              fontWeight: 700,
            }}
          >
            该卡牌无额外关键词机制
          </div>
        )}
      </div>

      <div
        style={{
          flexShrink: 0,
          background: '#151822',
          border: '2px solid #0b0d12',
          borderRadius: 10,
          padding: '8px 10px',
          fontSize: 12,
          color: '#c8d1e4',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>
          稀有度：<strong style={{ color: RARITY_META[activeDef.rarity].color }}>{RARITY_META[activeDef.rarity].rank}级</strong> ·{' '}
          {activeDef.shopPoolExclude ? '进化获得' : `买 ${activeDef.buyPrice}金`}
        </span>
        <span>
          {clampedStar}★ 售：
          {getSellCoinPrice(selectedId, clampedStar) > 0
            ? `${getSellCoinPrice(selectedId, clampedStar)}金`
            : '蓄能效果'}
        </span>
      </div>
    </div>
  );

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        background: 'rgba(8, 10, 16, 0.84)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
      onClick={() => {
        sound.click();
        onClose();
      }}
    >
      <div
        className="modal-pop-in"
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label="卡牌图鉴与流派攻略"
        tabIndex={-1}
        style={{
          width: 'min(1120px, 95cqw)',
          height: 'min(686px, 90cqh)',
          background: '#2b303d',
          border: '4px solid #0b0d12',
          borderRadius: 24,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 24px 64px rgba(0,0,0,0.78)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top ZZZ Header Bar: Mode Switch (`图鉴` / `推荐`) + 4 Agent Folder Tabs */}
        <div
          style={{
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '11px 18px',
            background: 'linear-gradient(90deg, #4f1fa3 0%, #242a3d 100%)',
            borderBottom: '3px solid #0b0d12',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {/* Mode Toggle */}
            <button
              className={`zzz-btn ${mode === 'guide' ? 'zzz-btn-lime' : ''}`}
              style={{ padding: '6px 14px', fontSize: 13.5, borderRadius: 999 }}
              onClick={() => {
                sound.click();
                setMode(mode === 'guide' ? 'codex' : 'guide');
              }}
            >
              {mode === 'guide' ? <BookOpen size={15} /> : <ThumbsUp size={15} />}
              <span>{mode === 'guide' ? '返回 61 卡全图鉴' : '推荐流派攻略'}</span>
            </button>

            <div style={{ width: 2, height: 24, background: 'rgba(255,255,255,0.18)', margin: '0 4px' }} />

            {mode === 'codex' ? (
              <>
                <button
                  className={`zzz-btn ${codexTab === 'universal' ? 'zzz-btn-lime' : ''}`}
                  style={{ padding: '6px 15px', fontSize: 13.5 }}
                  onClick={() => handleSwitchCodexTab('universal')}
                >
                  通用 ({UNIVERSAL_CARD_IDS.length})
                </button>
                {CHARACTER_ORDER.map((cid) => (
                  <button
                    key={cid}
                    className={`zzz-btn ${codexTab === cid ? 'zzz-btn-lime' : ''}`}
                    style={{ padding: '6px 15px', fontSize: 13.5 }}
                    onClick={() => handleSwitchCodexTab(cid)}
                  >
                    {CHARACTERS[cid].name} (18)
                  </button>
                ))}
              </>
            ) : (
              CHARACTER_ORDER.map((cid) => (
                <button
                  key={cid}
                  className={`zzz-btn ${guideChar === cid ? 'zzz-btn-lime' : ''}`}
                  style={{ padding: '6px 15px', fontSize: 13.5 }}
                  onClick={() => handleSwitchGuideChar(cid)}
                >
                  <Sparkles size={14} />
                  <span>{CHARACTERS[cid].name}流派推荐</span>
                </button>
              ))
            )}
          </div>

          <button
            className="zzz-btn"
            style={{ padding: '6px 10px', background: '#e03526' }}
            onClick={() => {
              sound.click();
              onClose();
            }}
            aria-label="关闭"
          >
            <X size={18} />
          </button>
        </div>

        {mode === 'guide' ? (
          <div
            style={{
              flex: '1 1 0',
              minHeight: 0,
              display: 'grid',
              gridTemplateColumns: '1fr 330px',
              gap: 14,
              padding: 14,
              overflow: 'hidden',
              background: '#191d28',
            }}
          >
            {/* Left Recommended Lineup & Archetype Overview */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%', minHeight: 0, overflowY: 'auto', paddingRight: 2 }}>
              {/* Sub-tabs for the character's 2 archetypes + Early/Final Lineup Toggle */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, flexShrink: 0 }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  {CHARACTERS[guideChar].factions.map((fac) => {
                    const active = guideFaction === fac;
                    return (
                      <button
                        key={fac}
                        className={`zzz-btn ${active ? 'zzz-btn-primary' : ''}`}
                        style={{ padding: '7px 20px', fontSize: 14 }}
                        onClick={() => {
                          sound.click();
                          setGuideFaction(fac);
                          handleSelectCard(ARCHETYPE_GUIDES[fac].lineup6[0]);
                        }}
                      >
                        <span>{ARCHETYPE_GUIDES[fac].title}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  className="zzz-pill"
                  style={{ cursor: 'pointer', fontSize: 12.5, borderColor: showEarlyLineup ? '#d8ff00' : undefined }}
                  onClick={() => {
                    sound.click();
                    setShowEarlyLineup((v) => !v);
                  }}
                >
                  <span>切换回合阵容：</span>
                  <strong style={{ color: '#d8ff00' }}>{showEarlyLineup ? '前期过渡 (3槽)' : '6槽成型阵容'}</strong>
                </button>
              </div>

              {/* Recommended Cards Row */}
              <div
                style={{
                  flexShrink: 0,
                  background: '#222736',
                  border: '3px solid #0b0d12',
                  borderRadius: 16,
                  padding: 14,
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 900, color: '#9aa4ba', marginBottom: 10 }}>
                  {showEarlyLineup ? '前期过渡推荐站位（点击卡牌可在右侧预览各星级详情）' : '6槽终局成型推荐阵容（从左至右依次结算）'}
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: showEarlyLineup ? 'repeat(3, minmax(0, 150px))' : 'repeat(6, minmax(0, 1fr))',
                    gap: 10,
                  }}
                >
                  {(showEarlyLineup ? guide.earlyLineup3 : guide.lineup6).map((cid, idx) => {
                    const isSel = cid === selectedId;
                    return (
                      <div key={`${cid}-${idx}`} style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
                        <div
                          className="codex-guide-card"
                          onClick={() => handleSelectCard(cid)}
                          onMouseEnter={() => sound.hover()}
                          style={{
                            width: '100%',
                            height: 158,
                            borderRadius: 13,
                            padding: 2,
                            border: isSel ? '3px solid #d8ff00' : '3px solid transparent',
                            cursor: 'pointer',
                            display: 'flex',
                          }}
                        >
                          <GameCard cardId={cid} star={showEarlyLineup ? 1 : 3} compact battleMode />
                        </div>
                        <span
                          style={{
                            fontFamily: 'var(--font-tech)',
                            fontSize: 12,
                            fontWeight: 900,
                            background: '#141720',
                            border: '2px solid #0b0d12',
                            borderRadius: 999,
                            padding: '1px 10px',
                            color: '#d8ff00',
                          }}
                        >
                          #{idx + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Verbatim 流派概述 + 运营技巧 */}
              <div
                style={{
                  flex: '1 1 0',
                  minHeight: 0,
                  background: '#222736',
                  border: '3px solid #0b0d12',
                  borderRadius: 16,
                  padding: 15,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      background: FACTION_META[guideFaction].bg,
                      color: FACTION_META[guideFaction].text,
                      border: '2px solid #111',
                      borderRadius: 999,
                      padding: '2px 12px',
                      fontSize: 12.5,
                      fontWeight: 900,
                    }}
                  >
                    {guide.title}
                  </span>
                  <span style={{ fontSize: 16, fontWeight: 900, color: '#ffe226' }}>流派概述与实战要点</span>
                </div>
                <div
                  style={{
                    background: '#161923',
                    border: '2px solid #0b0d12',
                    borderRadius: 12,
                    padding: '10px 14px',
                    fontSize: 13.5,
                    lineHeight: 1.62,
                    color: '#f3f6fc',
                    fontWeight: 700,
                  }}
                >
                  {guide.summary}
                </div>
                <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.68, fontSize: 13, color: '#d7dfef' }}>
                  {guide.tips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            {renderInspector()}
          </div>
        ) : (
          <div
            style={{
              flex: '1 1 0',
              minHeight: 0,
              display: 'grid',
              gridTemplateColumns: '1fr 330px',
              gap: 14,
              padding: 14,
              overflow: 'hidden',
              background: '#1c202c',
            }}
          >
            {/* Left 6×3 ZZZ HOLLOW Binder Grid (always 18 fixed-height slots across all 4 tabs) */}
            <div
              style={{
                height: '100%',
                minHeight: 0,
                background: '#e5e8f0',
                borderRadius: 16,
                border: '3px solid #0b0d12',
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px', flexShrink: 0, minHeight: 26 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontWeight: 900, fontSize: 14, color: '#141720' }}>
                    {codexTab === 'universal'
                      ? `通用卡池（共 ${UNIVERSAL_CARD_IDS.length} 张）`
                      : `${CHARACTERS[codexTab].fullName}专属卡池（共 18 张）`}
                  </span>
                  {codexTab === 'universal' ? (
                    <span
                      style={{
                        background: FACTION_META.universal.bg,
                        color: FACTION_META.universal.text,
                        border: '1.8px solid #111',
                        borderRadius: 999,
                        padding: '1px 10px',
                        fontSize: 11.5,
                        fontWeight: 900,
                      }}
                    >
                      通用 ({UNIVERSAL_CARD_IDS.length})
                    </span>
                  ) : (
                    CHARACTERS[codexTab].factions.map((f) => (
                      <span
                        key={f}
                        style={{
                          background: FACTION_META[f].bg,
                          color: FACTION_META[f].text,
                          border: '1.8px solid #111',
                          borderRadius: 999,
                          padding: '1px 10px',
                          fontSize: 11.5,
                          fontWeight: 900,
                        }}
                      >
                        {FACTION_META[f].label} (9)
                      </span>
                    ))
                  )}
                </div>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#4e5669' }}>
                  点击右侧星级箭头可预览 1★ ~ 4★
                </span>
              </div>

              <div
                style={{
                  flex: '1 1 0',
                  minHeight: 0,
                  background: '#181b24',
                  borderRadius: 12,
                  border: '2.5px solid #0b0d12',
                  padding: 10,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
                  gridTemplateRows: 'repeat(3, minmax(0, 1fr))',
                  gap: 8,
                }}
              >
                {Array.from({ length: 18 }).map((_, slotIdx) => {
                  const id = list[slotIdx];
                  if (!id) {
                    return (
                      <div key={`empty-${slotIdx}`} className="codex-binder-empty" aria-hidden="true">
                        <span style={{ fontSize: 28, lineHeight: 1, fontWeight: 400 }}>×</span>
                        <span>EMPTY</span>
                      </div>
                    );
                  }
                  const isSelected = id === selectedId;
                  return (
                    <div
                      key={id}
                      className="codex-binder-cell"
                      onMouseEnter={() => sound.hover()}
                      onClick={() => handleSelectCard(id)}
                      style={{
                        border: isSelected ? '3px solid #d8ff00' : '3px solid transparent',
                        boxShadow: isSelected ? '0 0 14px rgba(216,255,0,0.4)' : 'none',
                      }}
                    >
                      <GameCard cardId={id} star={1} compact battleMode />
                    </div>
                  );
                })}
              </div>
            </div>

            {renderInspector()}
          </div>
        )}
      </div>
    </div>
  );
};
