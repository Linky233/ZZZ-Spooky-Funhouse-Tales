import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import { CARDS, KEYWORD_GLOSSARY, MISSILE_CARD_IDS, RARITY_META, UNIVERSAL_CARD_IDS } from '../data/cards';
import { getSellCoinPrice } from '../engine/merge';
import type { CardId, StarLevel } from '../types/game';
import { CardArt } from './CardArt';
import { GameCard } from './GameCard';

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
    setSelectedId(id);
    setStar((prev) => Math.min(prev, CARDS[id].maxStar) as StarLevel);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        background: 'rgba(8, 10, 16, 0.82)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: 'min(1040px, 95vw)',
          maxHeight: '88vh',
          background: '#191d28',
          border: '4px solid #0b0d12',
          borderRadius: 22,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 24px 64px rgba(0,0,0,0.75)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Tabs */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 18px',
            background: 'linear-gradient(90deg, #4b1d9c 0%, #242a3d 100%)',
            borderBottom: '3px solid #0b0d12',
          }}
        >
          <div style={{ display: 'flex', gap: 10 }}>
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
              onClick={() => setTab('guide')}
            >
              <Sparkles size={14} />
              流派攻略与词条
            </button>
          </div>

          <button
            className="zzz-btn"
            style={{ padding: '6px 10px', background: '#e03526' }}
            onClick={onClose}
            aria-label="关闭"
          >
            <X size={18} />
          </button>
        </div>

        {tab === 'guide' ? (
          <div style={{ padding: 22, overflowY: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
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
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 310px', gap: 16, padding: 18, overflowY: 'auto' }}>
            {/* Card Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, alignContent: 'start' }}>
              {list.map((id) => {
                const def = CARDS[id];
                const rarity = RARITY_META[def.rarity];
                const isSelected = id === selectedId;
                return (
                  <div
                    key={id}
                    onClick={() => handleSelectCard(id)}
                    style={{
                      borderRadius: 14,
                      border: isSelected ? '3px solid #d8ff00' : '3px solid #0b0d12',
                      background: '#262b38',
                      padding: 8,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      boxShadow: isSelected ? '0 0 14px rgba(216,255,0,0.35)' : 'none',
                    }}
                  >
                    <div
                      style={{
                        width: 62,
                        height: 52,
                        borderRadius: 10,
                        border: '2px solid #111',
                        background: `linear-gradient(150deg, ${rarity.bgFrom}, ${rarity.bgTo})`,
                        flexShrink: 0,
                        padding: 2,
                      }}
                    >
                      <CardArt cardId={id} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 900, fontSize: 14, color: '#fff' }}>{def.name}</div>
                      <div style={{ fontSize: 11, color: rarity.color, fontWeight: 800 }}>
                        {rarity.label} ({rarity.rank}级) · 买 {def.buyPrice}金
                      </div>
                      <div style={{ fontSize: 11, color: '#9aa4ba' }}>最高 {def.maxStar}★</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Inspector */}
            <div
              style={{
                background: '#222736',
                border: '3px solid #0b0d12',
                borderRadius: 16,
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {/* Star switcher */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <button
                  className="zzz-btn"
                  style={{ padding: '5px 10px' }}
                  disabled={clampedStar <= 1}
                  onClick={() => setStar((s) => Math.max(1, s - 1) as StarLevel)}
                >
                  <ChevronLeft size={16} />
                </button>
                <div style={{ fontWeight: 900, fontSize: 15, color: '#ffe226' }}>
                  {clampedStar}★ / {activeDef.maxStar}★
                </div>
                <button
                  className="zzz-btn"
                  style={{ padding: '5px 10px' }}
                  disabled={clampedStar >= activeDef.maxStar}
                  onClick={() => setStar((s) => Math.min(activeDef.maxStar, s + 1) as StarLevel)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              <GameCard cardId={selectedId} star={clampedStar} />

              <div
                style={{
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
                <span>商店买价：{activeDef.buyPrice} 金币</span>
                <span>
                  {clampedStar}★ 售价：
                  {getSellCoinPrice(selectedId, clampedStar) > 0
                    ? `${getSellCoinPrice(selectedId, clampedStar)} 金币`
                    : '特殊蓄能效果'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
