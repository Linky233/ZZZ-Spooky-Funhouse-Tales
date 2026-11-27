import React from 'react';
import { CATEGORY_META, FACTION_META, getCardDef, getCardStarStats, RARITY_META } from '../data/cards';
import type { CardId, StarLevel } from '../types/game';
import { CardArt } from './CardArt';

export const StarGlyph: React.FC<{
  star: StarLevel;
  size?: number;
  inlineCenter?: boolean;
  staticFlow?: boolean;
}> = ({ star, size = 14, inlineCenter = false, staticFlow = false }) => {
  const palette: Record<StarLevel, { fill: string; glow?: string }> = {
    1: { fill: '#f3f6fc' },
    2: { fill: '#33f2d6', glow: '0 0 6px rgba(51,242,214,0.85)' },
    3: { fill: '#ffd026', glow: '0 0 7px rgba(255,208,38,0.9)' },
    4: { fill: '#7ce8ff', glow: '0 0 10px rgba(124,232,255,0.98)' },
  };
  const { fill, glow } = palette[star];
  const cls = staticFlow ? 'card-stars-static' : inlineCenter ? 'card-stars-inline' : 'card-stars-row';
  return (
    <div className={cls} style={glow ? { filter: `drop-shadow(${glow})` } : undefined}>
      {Array.from({ length: star }).map((_, idx) => (
        <svg key={idx} width={size} height={size} viewBox="0 0 20 20" fill="none">
          <path
            d="M10 1 L12.9 7.1 L19 10 L12.9 12.9 L10 19 L7.1 12.9 L1 10 L7.1 7.1 Z"
            fill={fill}
            stroke="#111"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
};

const HIGHLIGHT_REGEX =
  /(额外释放一次！|动能积蓄|新生之焰|燎原之火|小火苗|开幕|谢幕|蓄能|积蓄|力量|欢呼|连携)/g;

const HIGHLIGHT_SET = new Set([
  '开幕',
  '谢幕',
  '动能积蓄',
  '蓄能',
  '积蓄',
  '力量',
  '欢呼',
  '连携',
  '小火苗',
  '新生之焰',
  '燎原之火',
]);

export function renderHighlightedEffect(text: string): React.ReactNode {
  const tokens = text.split(HIGHLIGHT_REGEX);
  return tokens.map((part, idx) => {
    if (part === '额外释放一次！') {
      return (
        <span key={idx} style={{ color: '#7ce8ff', fontWeight: 900 }}>
          {part}
        </span>
      );
    }
    if (HIGHLIGHT_SET.has(part)) {
      return (
        <span key={idx} className="kw-highlight">
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export interface GameCardProps {
  cardId: CardId;
  star: StarLevel;
  compact?: boolean;
  battleMode?: boolean;
  textOnly?: boolean;
  overrideDamage?: number;
  overrideHits?: number;
  isBuffed?: boolean;
  isHitsBoosted?: boolean;
  candyGlow?: boolean;
  interactive?: boolean;
  selected?: boolean;
  mergeHighlight?: boolean;
  justMerged?: boolean;
  activeFiring?: boolean;
  resolvedDim?: boolean;
  draggable?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd?: (e: React.DragEvent<HTMLDivElement>) => void;
  footerSlot?: React.ReactNode;
}

export const GameCard: React.FC<GameCardProps> = ({
  cardId,
  star,
  compact = false,
  battleMode = false,
  textOnly = false,
  overrideDamage,
  overrideHits,
  isBuffed = false,
  isHitsBoosted = false,
  candyGlow = false,
  interactive = false,
  selected = false,
  mergeHighlight = false,
  justMerged = false,
  activeFiring = false,
  resolvedDim = false,
  draggable = false,
  onClick,
  onMouseEnter,
  onDragStart,
  onDragEnd,
  footerSlot,
}) => {
  const def = getCardDef(cardId);
  const stats = getCardStarStats(cardId, star);
  const rarity = RARITY_META[def.rarity];
  const category = CATEGORY_META[def.category];
  const faction = FACTION_META[def.faction];

  const damageVal = overrideDamage ?? stats.damage;
  const hitsVal = overrideHits ?? stats.hits;
  const hasHolo = def.rarity === 'epic' || def.rarity === 'legendary' || star >= 3;

  const classes = [
    'game-card',
    `rarity-${def.rarity}`,
    `star-lv-${star}`,
    interactive ? 'interactive' : '',
    selected ? 'selected-card' : '',
    mergeHighlight ? 'merge-target' : '',
    justMerged ? 'card-merge-burst' : '',
    candyGlow && !resolvedDim ? 'candy-neon-glow' : '',
    activeFiring ? 'active-firing' : '',
    resolvedDim ? 'resolved-dim' : '',
  ]
    .filter(Boolean)
    .join(' ');

  if (textOnly) {
    return (
      <div
        className={classes}
        draggable={draggable}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
      >
        <div className="card-detail-only">
          <div
            className="card-detail-header"
            style={{
              background: `linear-gradient(155deg, ${rarity.bgFrom} 0%, ${rarity.bgTo} 100%)`,
              color: '#fff',
              textShadow: '0 1px 2px #000',
            }}
          >
            <span>{def.name}</span>
            <span style={{ marginLeft: 4, color: star === 4 ? '#7ce8ff' : '#ffe226' }}>{star}★</span>
          </div>
          <div style={{ fontSize: 11.5, lineHeight: 1.4, color: '#f3f6fc', whiteSpace: 'pre-line' }}>
            {renderHighlightedEffect(stats.effectText)}
          </div>
          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
            <span
              className="card-tag-pill"
              style={{ background: faction.bg, color: faction.text, padding: '0 6px', fontSize: 10 }}
            >
              {faction.label}·{category.label}
            </span>
            {damageVal !== undefined && hitsVal !== undefined && (
              <span style={{ fontFamily: 'var(--font-tech)', fontSize: 12.5, color: '#ffe226', fontWeight: 800 }}>
                {damageVal}×{hitsVal}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={classes}
      draggable={draggable}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <div
        className={`card-art-zone ${hasHolo ? 'holo-foil' : ''} ${star === 4 ? 'prismatic-4star' : ''}`}
        style={{
          background: `linear-gradient(158deg, ${rarity.bgFrom} 0%, ${rarity.bgTo} 100%)`,
        }}
      >
        <svg className="card-art-watermark" viewBox="0 0 160 120" fill="none" aria-hidden="true">
          <circle cx="132" cy="24" r="28" stroke="#fff" strokeWidth="4" opacity="0.1" />
          <path d="M12 98 C24 72 56 68 76 88" stroke="#fff" strokeWidth="5" opacity="0.09" strokeLinecap="round" />
          <text x="10" y="54" fill="#fff" opacity="0.08" fontSize="26" fontWeight="900" fontFamily="var(--font-display)">
            SPOOKY
          </text>
        </svg>

        {damageVal !== undefined && hitsVal !== undefined && (
          <div className={`card-stat-badge ${isBuffed ? 'buffed' : ''}`}>
            <span>{damageVal}</span>
            <span className="card-stat-mul">×</span>
            <span className={isHitsBoosted ? 'card-stat-hits-boost' : ''}>{hitsVal}</span>
          </div>
        )}

        {!battleMode && <StarGlyph star={star} size={compact ? 12 : 13.5} />}

        <CardArt cardId={cardId} className="card-art-svg" />

        {battleMode ? (
          <StarGlyph star={star} size={13} inlineCenter />
        ) : (
          <div className="card-title-strip">{def.name}</div>
        )}
      </div>

      {battleMode ? (
        <div className="card-tags-stacked">
          <span className="card-tag-pill" style={{ background: category.bg, color: category.text }}>
            {category.label}
          </span>
          <span className="card-tag-pill" style={{ background: faction.bg, color: faction.text }}>
            {faction.label}
          </span>
        </div>
      ) : (
        <div className="card-collar-frame">
          <div className="card-cipher-strip" aria-hidden="true">
            <span>100·F25L</span>
          </div>
          <div className="card-tags-bar">
            <span className="card-tag-pill" style={{ background: category.bg, color: category.text }}>
              {category.label}
            </span>
            <span className="card-tag-pill" style={{ background: faction.bg, color: faction.text }}>
              {faction.label}
            </span>
          </div>
        </div>
      )}

      {!compact && (
        <div className="card-effect-box">
          <span className="card-effect-watermark" aria-hidden="true">
            SPOOKY
          </span>
          <div style={{ position: 'relative', zIndex: 1, whiteSpace: 'pre-line' }}>
            {renderHighlightedEffect(stats.effectText)}
          </div>
          <div className="card-micro-stamp" aria-hidden="true">
            <span>CARD</span>
            <span>▮▯▮▮</span>
          </div>
        </div>
      )}
      {footerSlot}
    </div>
  );
};
