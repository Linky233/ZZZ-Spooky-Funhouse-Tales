import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import { CARDS, KEYWORD_GLOSSARY, MISSILE_CARD_IDS, RARITY_META, UNIVERSAL_CARD_IDS } from '../data/cards';
import { getSellCoinPrice } from '../engine/merge';
import { sound } from '../engine/sound';
import type { CardId, StarLevel } from '../types/game';
import { GameCard, StarGlyph } from './GameCard';

interface CodexModalProps {
  onClose: () => void;
}

export const CodexModal: React.FC<CodexModalProps> = ({ onClose }) => {
  const [tab, setTab] = useState<'missile' | 'universal' | 'guide'>('missile');
  const [selectedId, setSelectedId] = useState<CardId>('missile_salvo');
  const [star, setStar] = useState<StarLevel>(1);

  const list = tab === 'missile' ? MISSILE_CARD_IDS : UNIVERSAL_CARD_IDS;
  const activeDef = CARDS[selectedId];
  const clampedStar = Math.min(star, activeDef.maxStar) as StarLevel;

  const handleSelectCard = (id: CardId) => {
    sound.click();
    setSelectedId(id);
    setStar((prev) => Math.min(prev, CARDS[id].maxStar) as StarLevel);
  };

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
        style={{
          width: 'min(1060px, 95vw)',
          maxHeight: '88vh',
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
        {/* Top ZZZ Folder Tabs */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 18px',
            background: 'linear-gradient(90deg, #4f1fa3 0%, #242a3d 100%)',
            borderBottom: '3px solid #0b0d12',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                background: '#d8def0',
                color: '#5a32bd',
                border: '2.5px solid #111',
                borderRadius: 999,
                padding: '2px 12px',
                fontFamily: 'var(--font-display)',
                fontSize: 15,
                letterSpacing: 1,
                transform: 'rotate(-4deg)',
              }}
            >
              HOLLOW
            </div>
            <button
              className={`zzz-btn ${tab === 'missile' ? 'zzz-btn-lime' : ''}`}
              style={{ padding: '7px 18px', fontSize: 14 }}
              onClick={() => {
                setTab('missile');
                handleSelectCard('missile_salvo');
              }}
            >
              菲欧妮 · 飞弹 (9)
            </button>
            <button
              className={`zzz-btn ${tab === 'universal' ? 'zzz-btn-lime' : ''}`}
              style={{ padding: '7px 18px', fontSize: 14 }}
              onClick={() => {
                setTab('universal');
                handleSelectCard('power_strike');
              }}
            >
              通用卡池 (7)
            </button>
            <button
              className={`zzz-btn ${tab === 'guide' ? 'zzz-btn-lime' : ''}`}
              style={{ padding: '7px 18px', fontSize: 14 }}
              onClick={() => {
                sound.click();
                setTab('guide');
              }}
            >
              <Sparkles size={14} />
              流派推荐与词条
            </button>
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

        {tab === 'guide' ? (
          <div style={{ padding: 22, overflowY: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, background: '#191d28' }}>
            <div
              style={{
                background: '#222736',
                border: '3px solid #0b0d12',
                borderRadius: 16,
                padding: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 900, color: '#d8ff00' }}>菲欧妮 · 飞弹流运营思路</div>
              <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8, fontSize: 14, color: '#e5ebf7' }}>
                <li>
                  <strong>首尾造能引擎</strong>：把 <strong>「汇能指令」</strong>（开幕）放 1 号位、
                  <strong>「额外收获」</strong>（谢幕）放最末槽位，每回合稳定白嫖高星「动能积蓄」。
                </li>
                <li>
                  <strong>合星再卖更赚</strong>：两张同名同星「动能积蓄」合并再卖，且在「惊吓狂欢」中可一直合到{' '}
                  <strong style={{ color: '#7ce8ff' }}>4★（出售蓄能+24）</strong>！先卖固定数值的「动能积蓄」，最后再卖百分比放大的{' '}
                  <strong>「精准积蓄」</strong>（+16% / +35% / +81%，进一取整）。
                </li>
                <li>
                  <strong>注意「追击指令」站位</strong>：战斗严格从左到右触发，「追击指令」放在 2 号位即可为 3~6 号位全部攻击卡叠加巨额单段基础伤，配合蓄能加段数打出指数级爆炸伤害！
                </li>
                <li>
                  <strong>冲刺终局高分</strong>：后期 5~6 号位配上「伤能转换」「无尽火力」「蓄势技巧」，轻松突破上万惊吓值！
                </li>
              </ol>
            </div>

            <div
              style={{
                background: '#222736',
                border: '3px solid #0b0d12',
                borderRadius: 16,
                padding: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 900, color: '#ffcb2b' }}>核心词条百科</div>
              {Object.entries(KEYWORD_GLOSSARY).map(([term, desc]) => (
                <div
                  key={term}
                  style={{
                    background: '#161923',
                    border: '2px solid #0b0d12',
                    borderRadius: 12,
                    padding: '10px 12px',
                  }}
                >
                  <div style={{ fontWeight: 900, color: '#ffd633', marginBottom: 4 }}>【{term}】</div>
                  <div style={{ fontSize: 13, lineHeight: 1.55, color: '#d7dfef' }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 315px', gap: 16, padding: 16, overflowY: 'auto', background: '#1c202c' }}>
            {/* Left HOLLOW Binder Grid (mirrors Snipaste 22-24-21) */}
            <div
              style={{
                background: '#e5e8f0',
                borderRadius: 16,
                border: '3px solid #0b0d12',
                padding: 12,
              }}
            >
              <div
                style={{
                  background: '#181b24',
                  borderRadius: 12,
                  border: '2.5px solid #0b0d12',
                  padding: 12,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: 10,
                }}
              >
                {list.map((id) => {
                  const isSelected = id === selectedId;
                  return (
                    <div
                      key={id}
                      onMouseEnter={() => sound.hover()}
                      onClick={() => handleSelectCard(id)}
                      style={{
                        borderRadius: 13,
                        padding: 3,
                        border: isSelected ? '3px solid #d8ff00' : '3px solid transparent',
                        boxShadow: isSelected ? '0 0 14px rgba(216,255,0,0.4)' : 'none',
                        cursor: 'pointer',
                        transition: 'transform 0.12s ease',
                      }}
                    >
                      <GameCard cardId={id} star={1} compact battleMode />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Inspector Pod */}
            <div
              style={{
                background: 'linear-gradient(180deg, #4b5266 0%, #2b303f 100%)',
                border: '3px solid #0b0d12',
                borderRadius: 18,
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {/* Star Switcher Pill */}
              <div
                style={{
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
                  <span style={{ fontWeight: 900, fontSize: 13, color: '#9aa4ba' }}>
                    ({clampedStar}/{activeDef.maxStar}★)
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

              <GameCard cardId={selectedId} star={clampedStar} />

              <div
                style={{
                  marginTop: 'auto',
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
                  稀有度：<strong style={{ color: RARITY_META[activeDef.rarity].color }}>{RARITY_META[activeDef.rarity].rank}级</strong> · 买 {activeDef.buyPrice}金
                </span>
                <span>
                  {clampedStar}★ 售：
                  {getSellCoinPrice(selectedId, clampedStar) > 0
                    ? `${getSellCoinPrice(selectedId, clampedStar)}金`
                    : '蓄能效果'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
