import React from 'react';
import { CATEGORY_META, FACTION_META, getCardDef, getCardStarStats, RARITY_META } from '../data/cards';
import type { CardId, StarLevel } from '../types/game';
import { CardArt } from './CardArt';

export const StarGlyph: React.FC<{ star: StarLevel; size?: number }> = ({ star, size = 14 }) => {
  const palette: Record<StarLevel, { fill: string; glow?: string }> = {
    1: { fill: '#eef2f9' },
    2: { fill: '#33f2d6', glow: '0 0 6px rgba(51,242,214,0.8)' },
    3: { fill: '#ffd026', glow: '0 0 6px rgba(255,208,38,0.85)' },
    4: { fill: '#7ce8ff', glow: '0 0 10px rgba(124,232,255,0.95)' },
  };
  const { fill, glow } = palette[star];
  return (
    <div className="card-stars-row" style={glow ? { filter: `drop-shadow(${glow})` } : undefined}>
      {Array.from({ length: star }).map((_, idx) => (
        <svg key={idx} width={size} height={size} viewBox="0 0 20 20" fill="none">
          <path
            d="M10 1 L12.8 7.2 L19 10 L12.8 12.8 L10 19 L7.2 12.8 L1 10 L7.2 7.2 Z"
            fill={fill}
            stroke="#111"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
};

export function renderHighlightedEffect(text: string): React.ReactNode {
  const tokens = text.split(/(开幕|谢幕|动能积蓄|蓄能|积蓄)/g);
  return tokens.map((part, idx) => {
    if (part === '开幕' || part === '谢幕' || part === '动能积蓄' || part === '蓄能' || part === '积蓄') {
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
  compact?: boolean; // Used in bench / battle slots where effect text can be hidden
  textOnly?: boolean; // F-key toggle in bench view
  overrideDamage?: number;
  overrideHits?: number;
  isBuffed?: boolean;
  isHitsBoosted?: boolean;
  interactive?: boolean;
  selected?: boolean;
  mergeHighlight?: boolean;
  activeFiring?: boolean;
  resolvedDim?: boolean;
  draggable?: boolean;
  onClick?: () => void;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd?: (e: React.DragEvent<HTMLDivElement>) => void;
  footerSlot?: React.ReactNode;
}

export const GameCard: React.FC<GameCardProps> = ({
  cardId,
  star,
  compact = false,
  textOnly = false,
  overrideDamage,
  overrideHits,
  isBuffed = false,
  isHitsBoosted = false,
  interactive = false,
  selected = false,
  mergeHighlight = false,
  activeFiring = false,
  resolvedDim = false,
  draggable = false,
  onClick,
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

  const classes = [
    'game-card',
    interactive ? 'interactive' : '',
    selected ? 'selected-card' : '',
    mergeHighlight ? 'merge-target' : '',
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
            <span style={{ marginLeft: 4, color: '#ffe226' }}>{star}★</span>
          </div>
          <div style={{ fontSize: 11.5, lineHeight: 1.4, color: '#f3f6fc' }}>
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
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <div
        className="card-art-zone"
        style={{
          background: `linear-gradient(155deg, ${rarity.bgFrom} 0%, ${rarity.bgTo} 100%)`,
        }}
      >
        {damageVal !== undefined && hitsVal !== undefined && (
          <div className={`card-stat-badge ${isBuffed ? 'buffed' : ''}`}>
            {damageVal}
            <span style={{ opacity: 0.75, margin: '0 2px' }}>×</span>
            <span className={isHitsBoosted ? 'card-stat-hits-boost' : ''}>{hitsVal}</span>
          </div>
        )}
        <StarGlyph star={star} size={compact ? 12 : 14} />
        <CardArt cardId={cardId} className="card-art-svg" />
        <div className="card-title-strip">{def.name}</div>
      </div>

      <div className="card-tags-bar">
        <span className="card-tag-pill" style={{ background: category.bg, color: category.text }}>
          {category.label}
        </span>
        <span className="card-tag-pill" style={{ background: faction.bg, color: faction.text }}>
          {faction.label}
        </span>
      </div>

      {!compact && <div className="card-effect-box">{renderHighlightedEffect(stats.effectText)}</div>}
      {footerSlot}
    </div>
  );
};
