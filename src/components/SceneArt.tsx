import React from 'react';
import type { EnemyVariant } from '../types/game';

/**
 * Stylized ZZZ Phoenix (菲欧妮) avatar badge for Start Screen & HUD.
 */
export const PhoenixAvatar: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 120 120" className={className} fill="none">
    <defs>
      <linearGradient id="phxBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffe2a8" />
        <stop offset="100%" stopColor="#ff9a52" />
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="112" height="112" rx="18" fill="url(#phxBg)" stroke="#111" strokeWidth="5" />
    {/* Diagonal speed stripe */}
    <path d="M12 104 L68 12 L92 12 L36 104 Z" fill="#fff2d6" opacity="0.45" />
    {/* Blonde hair back */}
    <path d="M26 78 C24 38 42 18 62 18 C86 18 98 38 96 78 L86 98 L34 98 Z" fill="#f5deb3" stroke="#111" strokeWidth="4.5" />
    {/* Hair buns / mechanical ear ornaments */}
    <circle cx="30" cy="34" r="11" fill="#e8c88b" stroke="#111" strokeWidth="4" />
    <circle cx="90" cy="34" r="11" fill="#e8c88b" stroke="#111" strokeWidth="4" />
    <circle cx="30" cy="34" r="4" fill="#ff551a" />
    <circle cx="90" cy="34" r="4" fill="#ff551a" />
    {/* Face */}
    <path d="M38 48 C38 36 82 36 82 48 L80 74 C76 88 44 88 40 74 Z" fill="#fff1e3" stroke="#111" strokeWidth="4" />
    {/* Bangs */}
    <path d="M36 48 L48 34 L54 52 L64 32 L72 52 L84 38 L86 52 C74 44 48 44 36 48 Z" fill="#f7e3bd" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Golden eyes */}
    <ellipse cx="50" cy="61" rx="5.5" ry="6.5" fill="#ffb81c" stroke="#111" strokeWidth="2.5" />
    <ellipse cx="70" cy="61" rx="5.5" ry="6.5" fill="#ffb81c" stroke="#111" strokeWidth="2.5" />
    <circle cx="51" cy="59" r="2.2" fill="#fff" />
    <circle cx="71" cy="59" r="2.2" fill="#fff" />
    {/* Confident smile */}
    <path d="M56 73 Q60 77 64 73" stroke="#111" strokeWidth="2.8" strokeLinecap="round" />
    {/* Collar & outfit */}
    <path d="M30 112 L42 88 L78 88 L90 112 Z" fill="#23262f" stroke="#111" strokeWidth="4.5" />
    <path d="M50 88 L60 104 L70 88 Z" fill="#ff4d2e" stroke="#111" strokeWidth="3" />
    {/* Graffiti tag */}
    <rect x="66" y="92" width="48" height="18" rx="4" fill="#d4ff00" stroke="#111" strokeWidth="3" transform="rotate(-6 90 100)" />
    <text x="90" y="105" textAnchor="middle" fill="#111" fontSize="9.5" fontWeight="900" fontFamily="var(--font-tech)" transform="rotate(-6 90 100)">
      PHOENIX
    </text>
  </svg>
);

/**
 * Halloween Trick Van (捣蛋车) with bat-wings, roof missile turret, RANDOM PLAY windshield,
 * and floating ghost buddy. Supports firing recoil animation.
 */
export const TrickVanArt: React.FC<{ firing?: boolean; className?: string }> = ({ firing, className }) => (
  <svg viewBox="0 0 320 220" className={className} fill="none">
    {/* Ground shadow */}
    <ellipse cx="152" cy="196" rx="116" ry="14" fill="#000" opacity="0.45" />

    {/* Floating spooky ghost buddy */}
    <g className="float-ghost" transform="translate(238, 36)">
      <path d="M12 42 C10 18 20 6 34 6 C48 6 56 18 54 42 L48 48 L40 42 L32 48 L24 42 Z" fill="#fff2b2" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="28" cy="24" r="3" fill="#111" />
      <circle cx="40" cy="24" r="3" fill="#111" />
      <circle cx="24" cy="30" r="3" fill="#ff73b9" opacity="0.7" />
      <circle cx="44" cy="30" r="3" fill="#ff73b9" opacity="0.7" />
      <path d="M22 8 L17 0 M42 8 L47 0" stroke="#ff9f1a" strokeWidth="3" strokeLinecap="round" />
    </g>

    {/* Roof missile launcher turret */}
    <g transform={firing ? 'translate(142, 34) rotate(-14)' : 'translate(148, 36) rotate(-8)'}>
      <rect x="8" y="34" width="32" height="18" rx="4" fill="#4f5666" stroke="#111" strokeWidth="4" />
      <rect x="0" y="8" width="66" height="30" rx="10" fill="#e83b2c" stroke="#111" strokeWidth="4.5" />
      <ellipse cx="64" cy="23" rx="8" ry="14" fill="#23262f" stroke="#111" strokeWidth="4" />
      <ellipse cx="64" cy="23" rx="4" ry="8" fill={firing ? '#ffe226' : '#ff6b2b'} />
      {/* Little graffiti mark */}
      <circle cx="28" cy="23" r="6" fill="#ffe226" stroke="#111" strokeWidth="2.5" />
    </g>

    {/* Bat wing roof ornament */}
    <path
      d="M54 90 C60 60 88 54 102 72 C110 56 128 56 136 72 C152 54 176 62 180 90 C166 80 150 82 138 92 C126 82 110 82 98 92 C86 82 68 80 54 90 Z"
      fill="#1b1d24"
      stroke="#ff9114"
      strokeWidth="5"
      strokeLinejoin="round"
    />

    {/* Main Van Body */}
    <path
      d="M36 96 L186 84 L244 122 L256 164 L252 178 L36 178 Z"
      fill="#ece6da"
      stroke="#111"
      strokeWidth="5.5"
      strokeLinejoin="round"
    />
    {/* Roof light bar */}
    <g>
      <circle cx="154" cy="84" r="7" fill="#ffe873" stroke="#111" strokeWidth="3" />
      <circle cx="170" cy="83" r="7" fill="#ffe873" stroke="#111" strokeWidth="3" />
      <circle cx="186" cy="84" r="7" fill="#ffe873" stroke="#111" strokeWidth="3" />
    </g>
    {/* Windshield */}
    <path d="M180 94 L232 124 L182 128 Z" fill="#232a36" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
    <text
      x="183"
      y="104"
      fill="#d4ff00"
      fontSize="5.1"
      fontWeight="900"
      fontFamily="var(--font-tech)"
      transform="rotate(30 183 104)"
    >
      RANDOM PLAY
    </text>
    {/* Side windows */}
    <rect x="52" y="102" width="54" height="30" rx="5" fill="#272e3a" stroke="#111" strokeWidth="4" />
    <rect x="116" y="98" width="52" height="32" rx="5" fill="#272e3a" stroke="#111" strokeWidth="4" />
    {/* Graffiti heart & PHOENIX on door */}
    <path d="M68 158 C56 144 68 134 78 144 C88 134 100 144 88 158 L78 168 Z" fill="#ff3b2f" stroke="#111" strokeWidth="3" />
    <text
      x="156"
      y="155"
      textAnchor="middle"
      fill="#ff551a"
      stroke="#111"
      strokeWidth="2.5"
      paintOrder="stroke"
      fontSize="14"
      fontWeight="900"
      fontFamily="var(--font-display)"
      letterSpacing="0.5"
    >
      PHOENIX
    </text>
    {/* Front hood & bumper */}
    <path d="M206 132 L248 132 L254 152 L206 152 Z" fill="#22252e" stroke="#111" strokeWidth="4" />
    {/* Glowing headlight */}
    <polygon points="244,148 260,148 260,162 244,162" fill="#fff6a1" stroke="#111" strokeWidth="3.5" />
    <polygon points="260,148 315,134 315,178 260,162" fill="#fff6a1" opacity="0.16" />
    {/* Front bumper bar */}
    <rect x="206" y="164" width="54" height="16" rx="4" fill="#3a404f" stroke="#111" strokeWidth="4" />
    {/* License plate */}
    <rect x="220" y="167" width="26" height="10" rx="2" fill="#ffe226" stroke="#111" strokeWidth="2" />

    {/* Wheels */}
    <g transform="translate(82, 178)">
      <circle cx="0" cy="0" r="22" fill="#191c22" stroke="#111" strokeWidth="5" />
      <circle cx="0" cy="0" r="11" fill="#8b95a8" stroke="#111" strokeWidth="3" />
      <circle cx="0" cy="0" r="4" fill="#d4ff00" />
    </g>
    <g transform="translate(196, 178)">
      <circle cx="0" cy="0" r="22" fill="#191c22" stroke="#111" strokeWidth="5" />
      <circle cx="0" cy="0" r="11" fill="#8b95a8" stroke="#111" strokeWidth="3" />
      <circle cx="0" cy="0" r="4" fill="#d4ff00" />
    </g>
  </svg>
);

/**
 * Stylized ZZZ Hollow mechanical enemy art matching each round's enemy silhouette.
 */
export const EnemyArt: React.FC<{ variant: EnemyVariant; hit?: boolean; defeated?: boolean; className?: string }> = ({
  variant,
  hit,
  defeated,
  className,
}) => {
  const glow = hit ? '#ff3878' : '#ffe226';
  const wrapClass = `${className ?? ''} ${hit ? 'enemy-hit-shake' : ''} ${defeated ? 'enemy-defeated' : ''}`;

  switch (variant) {
    case 'crawler':
      return (
        <svg viewBox="0 0 240 220" className={wrapClass} fill="none">
          <ellipse cx="122" cy="196" rx="84" ry="12" fill="#000" opacity="0.45" />
          {/* Thruster flame */}
          <path d="M180 128 L224 152 L192 158 L216 172 L172 150 Z" fill="#5983ff" opacity="0.85" />
          {/* Tank tracks */}
          <rect x="46" y="156" width="144" height="36" rx="18" fill="#3a414f" stroke="#111" strokeWidth="5" />
          <circle cx="70" cy="174" r="11" fill="#70798c" stroke="#111" strokeWidth="3.5" />
          <circle cx="118" cy="174" r="11" fill="#70798c" stroke="#111" strokeWidth="3.5" />
          <circle cx="166" cy="174" r="11" fill="#70798c" stroke="#111" strokeWidth="3.5" />
          {/* Chassis */}
          <path d="M74 156 L86 92 L162 84 L182 146 Z" fill="#e5e9f0" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path d="M98 110 L158 106 L168 150 L92 150 Z" fill="#2c313d" stroke="#111" strokeWidth="4" />
          {/* Giant yellow cyclops eye turret */}
          <circle cx="144" cy="58" r="28" fill="#f0f4f8" stroke="#111" strokeWidth="5" />
          <circle cx="136" cy="58" r="16" fill={glow} stroke="#111" strokeWidth="4" />
          <circle cx="133" cy="58" r="6" fill="#111" />
          {/* Front claw arm */}
          <path d="M84 126 L36 116 L54 134 L30 142 L84 146 Z" fill="#ffd226" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
        </svg>
      );

    case 'saw_mech':
      return (
        <svg viewBox="0 0 240 220" className={wrapClass} fill="none">
          <ellipse cx="122" cy="198" rx="76" ry="12" fill="#000" opacity="0.45" />
          {/* Twin saw wheels */}
          <g transform="translate(88, 174)">
            <circle cx="0" cy="0" r="24" fill="#ff551a" stroke="#111" strokeWidth="5" strokeDasharray="8 5" />
            <circle cx="0" cy="0" r="15" fill="#2a2f3a" stroke="#111" strokeWidth="4" />
          </g>
          <g transform="translate(154, 170)">
            <circle cx="0" cy="0" r="26" fill="#9ea8b8" stroke="#111" strokeWidth="5" strokeDasharray="9 5" />
            <circle cx="0" cy="0" r="12" fill="#ff551a" stroke="#111" strokeWidth="3.5" />
          </g>
          {/* Tall industrial body */}
          <path d="M82 52 L154 44 L168 134 L90 140 Z" fill="#252933" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <rect x="96" y="58" width="50" height="24" rx="4" fill="#ffe226" stroke="#111" strokeWidth="4" />
          {/* Visor */}
          <rect x="86" y="34" width="44" height="20" rx="6" fill="#e8edf5" stroke="#111" strokeWidth="4.5" />
          <rect x="90" y="40" width="22" height="8" rx="2" fill={glow} />
          {/* Giant chainsaw arm */}
          <path d="M148 76 L192 118 L174 166 L142 152 L160 120 L136 96 Z" fill="#ff731a" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
        </svg>
      );

    case 'heavy_trooper':
      return (
        <svg viewBox="0 0 240 220" className={wrapClass} fill="none">
          <ellipse cx="122" cy="198" rx="66" ry="11" fill="#000" opacity="0.45" />
          {/* Heavy legs */}
          <rect x="88" y="140" width="28" height="52" rx="6" fill="#222630" stroke="#111" strokeWidth="5" />
          <rect x="128" y="140" width="28" height="52" rx="6" fill="#222630" stroke="#111" strokeWidth="5" />
          {/* Fuel tank backpack */}
          <rect x="138" y="42" width="46" height="92" rx="14" fill="#4f5869" stroke="#111" strokeWidth="5" />
          <rect x="148" y="54" width="26" height="14" fill="#ff6a14" stroke="#111" strokeWidth="3" />
          {/* Armored torso */}
          <path d="M68 62 L148 54 L154 146 L66 146 Z" fill="#2e3440" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path d="M66 66 L108 66 L102 108 L64 102 Z" fill="#d8dee9" stroke="#111" strokeWidth="4.5" />
          {/* Helmet & visor */}
          <rect x="78" y="36" width="42" height="32" rx="10" fill="#252a34" stroke="#111" strokeWidth="4.5" />
          <rect x="82" y="48" width="22" height="8" rx="2" fill={glow} />
          {/* Heavy gauntlet cannon */}
          <rect x="44" y="106" width="66" height="24" rx="6" fill="#ff9f1a" stroke="#111" strokeWidth="4.5" />
        </svg>
      );

    case 'tall_builder':
      return (
        <svg viewBox="0 0 240 220" className={wrapClass} fill="none">
          <ellipse cx="122" cy="198" rx="68" ry="11" fill="#000" opacity="0.45" />
          {/* Articulated legs */}
          <path d="M98 128 L84 192 L106 192 L116 134 Z" fill="#d8dee9" stroke="#111" strokeWidth="4.5" />
          <path d="M132 128 L148 192 L170 192 L152 134 Z" fill="#d8dee9" stroke="#111" strokeWidth="4.5" />
          {/* Tall frame */}
          <rect x="82" y="32" width="68" height="104" rx="8" fill="#2e3440" stroke="#111" strokeWidth="5" />
          {/* Orange-yellow warning shoulder cylinder */}
          <rect x="134" y="28" width="38" height="94" rx="14" fill="#ff5e1a" stroke="#111" strokeWidth="5" />
          <path d="M138 48 L168 48 M138 66 L168 66 M138 84 L168 84" stroke="#ffe226" strokeWidth="7" />
          {/* Head visor */}
          <path d="M74 44 L126 38 L126 68 L74 64 Z" fill="#4f5869" stroke="#111" strokeWidth="4.5" />
          <circle cx="88" cy="54" r="6" fill={glow} stroke="#111" strokeWidth="2.5" />
          {/* Claws */}
          <path d="M84 96 L42 128 L56 140 L92 114 Z" fill="#8b95a8" stroke="#111" strokeWidth="4.5" />
        </svg>
      );

    case 'rail_hound':
      return (
        <svg viewBox="0 0 240 220" className={wrapClass} fill="none">
          <ellipse cx="124" cy="196" rx="92" ry="12" fill="#000" opacity="0.45" />
          {/* Dorsal railgun */}
          <rect x="44" y="42" width="120" height="24" rx="6" fill="#edf2f7" stroke="#111" strokeWidth="5" />
          <rect x="48" y="49" width="54" height="10" fill="#3b82f6" />
          {/* Quadruped mech hound body */}
          <path d="M76 92 L178 80 L204 128 L160 144 L92 136 Z" fill="#3a404f" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path d="M120 78 L178 72 L190 104 L128 106 Z" fill="#e5e9f0" stroke="#111" strokeWidth="4.5" />
          {/* Front & rear legs */}
          <path d="M86 126 L44 166 L64 178 L104 142 Z" fill="#5e677a" stroke="#111" strokeWidth="4.5" />
          <path d="M168 128 L188 186 L212 182 L192 124 Z" fill="#d8dee9" stroke="#111" strokeWidth="4.5" />
          {/* Wolf mech head */}
          <path d="M52 104 L98 86 L108 118 L58 124 Z" fill="#e5e9f0" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
          <circle cx="74" cy="105" r="6" fill={glow} stroke="#111" strokeWidth="2.5" />
        </svg>
      );

    case 'biped_walker':
      return (
        <svg viewBox="0 0 240 220" className={wrapClass} fill="none">
          <ellipse cx="124" cy="198" rx="72" ry="11" fill="#000" opacity="0.45" />
          {/* Reverse-joint walker legs */}
          <path d="M104 122 L80 156 L104 190 L122 190 L102 156 L124 126 Z" fill="#4f5666" stroke="#111" strokeWidth="4.5" />
          <path d="M142 122 L120 156 L146 190 L164 190 L144 156 L162 126 Z" fill="#d8dee9" stroke="#111" strokeWidth="4.5" />
          {/* Purple & gold armored cannon pod */}
          <path d="M46 56 L176 42 L196 112 L94 126 L70 96 Z" fill="#6b34c9" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path d="M44 52 L148 40 L148 64 L44 74 Z" fill="#ffd226" stroke="#111" strokeWidth="4.5" />
          {/* Sensor eye */}
          <rect x="74" y="78" width="28" height="14" rx="4" fill="#171920" stroke="#111" strokeWidth="3.5" />
          <circle cx="88" cy="85" r="5" fill={glow} />
        </svg>
      );

    case 'winged_boss':
      return (
        <svg viewBox="0 0 240 220" className={wrapClass} fill="none">
          <ellipse cx="122" cy="202" rx="70" ry="10" fill="#7c2eff" opacity="0.35" />
          {/* Etheric wings */}
          <path d="M116 74 L34 26 L56 82 L26 110 L96 106 Z" fill="#7b32e6" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path d="M128 74 L212 22 L188 82 L218 112 L148 106 Z" fill="#7b32e6" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path d="M48 40 L104 74 M196 36 L140 74" stroke="#ffe226" strokeWidth="6" strokeLinecap="round" />
          {/* Floating torso & core */}
          <path d="M92 60 L152 60 L140 144 L122 178 L104 144 Z" fill="#1e2130" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <polygon points="122,74 138,98 122,122 106,98" fill="#ff2ea6" stroke="#111" strokeWidth="4" />
          <polygon points="122,84 130,98 122,112 114,98" fill={glow} />
          {/* Crowned head */}
          <path d="M98 44 L122 24 L146 44 L138 66 L106 66 Z" fill="#ffe226" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M108 50 L136 50 L132 58 L112 58 Z" fill="#111" />
          <circle cx="122" cy="54" r="4" fill="#32ff7e" />
        </svg>
      );
  }
};
