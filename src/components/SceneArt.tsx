import React from 'react';
import type { EnemyVariant } from '../types/game';

/**
 * Detailed anime-style ZZZ Phoenix (菲欧妮) portrait matching reference art:
 * cream-blonde twin-tails, braided golden hair buns, warm amber eyes, gothic ruffle outfit,
 * and stage spotlight backdrop.
 */
export const PhoenixAvatar: React.FC<{ className?: string; showTag?: boolean }> = ({
  className,
  showTag = true,
}) => (
  <svg viewBox="0 0 160 160" className={className} fill="none">
    <defs>
      <linearGradient id="phxStageBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#2c2533" />
        <stop offset="55%" stopColor="#1d1a24" />
        <stop offset="100%" stopColor="#38222e" />
      </linearGradient>
      <linearGradient id="phxBeam1" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0%" stopColor="#ff8da1" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#ffe3b3" stopOpacity="0.08" />
      </linearGradient>
      <linearGradient id="phxHair" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff6e0" />
        <stop offset="55%" stopColor="#eed8b4" />
        <stop offset="100%" stopColor="#cdb08a" />
      </linearGradient>
      <linearGradient id="phxEye" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9c5214" />
        <stop offset="55%" stopColor="#f5a623" />
        <stop offset="100%" stopColor="#ffe97d" />
      </linearGradient>
      <clipPath id="phxFrameClip">
        <rect x="4" y="4" width="152" height="152" rx="18" />
      </clipPath>
    </defs>

    <g clipPath="url(#phxFrameClip)">
      {/* Dark stage background + diagonal concert light beams */}
      <rect x="4" y="4" width="152" height="152" fill="url(#phxStageBg)" />
      <polygon points="10,4 44,4 96,156 54,156" fill="url(#phxBeam1)" />
      <polygon points="0,42 18,24 82,156 42,156" fill="#fff3d6" opacity="0.22" />
      <circle cx="132" cy="34" r="36" fill="#ff5983" opacity="0.16" />

      {/* Twin-tails flowing behind shoulders */}
      <g className="char-breathe">
        <path
          d="M36 62 C14 72 8 112 18 152 L48 152 C42 122 44 92 48 68 Z"
          fill="url(#phxHair)"
          stroke="#141419"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M124 62 C146 72 152 112 142 152 L112 152 C118 122 116 92 112 68 Z"
          fill="url(#phxHair)"
          stroke="#141419"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />

        {/* Braided golden side buns + dark crimson ribbons */}
        <path d="M22 52 L12 68 L28 66 Z" fill="#c92a42" stroke="#141419" strokeWidth="3" strokeLinejoin="round" />
        <path d="M138 52 L148 68 L132 66 Z" fill="#c92a42" stroke="#141419" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="34" cy="40" r="14" fill="#d4ad6a" stroke="#141419" strokeWidth="3.8" />
        <path d="M25 36 Q34 31 43 38 M25 43 Q34 39 43 45" stroke="#8c6229" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="126" cy="40" r="14" fill="#d4ad6a" stroke="#141419" strokeWidth="3.8" />
        <path d="M117 38 Q126 31 135 36 M117 45 Q126 39 135 43" stroke="#8c6229" strokeWidth="2.4" strokeLinecap="round" />

        {/* Gothic Maid / Spooky Frilled Outfit & Shoulders */}
        <path
          d="M26 158 C28 128 42 114 62 112 L98 112 C118 114 132 128 134 158 Z"
          fill="#232630"
          stroke="#141419"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* White puff sleeves */}
        <ellipse cx="36" cy="138" rx="16" ry="20" fill="#f5f1e8" stroke="#141419" strokeWidth="3.6" />
        <ellipse cx="124" cy="138" rx="16" ry="20" fill="#f5f1e8" stroke="#141419" strokeWidth="3.6" />
        {/* White lace apron / chest ruffle */}
        <path
          d="M52 114 L80 144 L108 114 L102 158 L58 158 Z"
          fill="#f7f3eb"
          stroke="#141419"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {/* Neck & Choker */}
        <path d="M70 96 L70 116 L80 124 L90 116 L90 96 Z" fill="#ffe9da" stroke="#141419" strokeWidth="3.2" />
        <path d="M69 107 Q80 112 91 107" stroke="#22252e" strokeWidth="4.5" strokeLinecap="round" />
        {/* Red Heart Ribbon Bow */}
        <path d="M66 126 L80 132 L68 142 Z" fill="#e02844" stroke="#141419" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M94 126 L80 132 L92 142 Z" fill="#e02844" stroke="#141419" strokeWidth="2.6" strokeLinejoin="round" />
        <circle cx="80" cy="132" r="5" fill="#ff5268" stroke="#141419" strokeWidth="2.6" />

        {/* Head Crown Hair */}
        <path
          d="M34 66 C32 30 52 16 80 16 C108 16 128 30 126 66 C126 84 118 98 108 104 L52 104 C42 98 34 84 34 66 Z"
          fill="url(#phxHair)"
          stroke="#141419"
          strokeWidth="4"
        />

        {/* Anime Face */}
        <path
          d="M46 54 C46 38 114 38 114 54 L112 78 C109 94 94 103 80 104 C66 103 51 94 48 78 Z"
          fill="#fff1e4"
          stroke="#141419"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        {/* Soft cheek blush */}
        <ellipse cx="58" cy="81" rx="7.5" ry="4" fill="#ff8ca1" opacity="0.48" />
        <ellipse cx="102" cy="81" rx="7.5" ry="4" fill="#ff8ca1" opacity="0.48" />

        {/* Expressive Golden Anime Eyes */}
        <g>
          {/* Left Eye */}
          <ellipse cx="63" cy="71" rx="8.5" ry="9.5" fill="#fff" />
          <ellipse cx="64" cy="72" rx="6.5" ry="8" fill="url(#phxEye)" stroke="#141419" strokeWidth="2.2" />
          <ellipse cx="64" cy="72.5" rx="3" ry="4" fill="#2b190e" />
          <circle cx="61.5" cy="68.5" r="2.6" fill="#fff" />
          <circle cx="66.5" cy="75.5" r="1.3" fill="#fff" />
          <path d="M53 66 C57 60 68 60 73 65" stroke="#141419" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M55 57 Q63 54 70 57" stroke="#8a7256" strokeWidth="2" strokeLinecap="round" />

          {/* Right Eye */}
          <ellipse cx="97" cy="71" rx="8.5" ry="9.5" fill="#fff" />
          <ellipse cx="96" cy="72" rx="6.5" ry="8" fill="url(#phxEye)" stroke="#141419" strokeWidth="2.2" />
          <ellipse cx="96" cy="72.5" rx="3" ry="4" fill="#2b190e" />
          <circle cx="93.5" cy="68.5" r="2.6" fill="#fff" />
          <circle cx="98.5" cy="75.5" r="1.3" fill="#fff" />
          <path d="M87 65 C92 60 103 60 107 66" stroke="#141419" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M90 57 Q97 54 105 57" stroke="#8a7256" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Delicate nose & cute expression */}
        <path d="M79.5 79 L81 82" stroke="#cca58d" strokeWidth="2" strokeLinecap="round" />
        <path d="M75.5 89 Q80 92.5 84.5 89" stroke="#9e4747" strokeWidth="2.4" strokeLinecap="round" />

        {/* Layered Front Bangs & Side Locks */}
        <path
          d="M40 60 C38 82 42 98 49 108 L54 94 C50 82 49 68 51 56 L61 68 L67 48 L78 69 L85 46 L94 68 L104 50 L109 64 C111 74 110 86 106 94 L111 108 C118 98 122 82 120 60 C116 34 98 22 80 22 C62 22 44 34 40 60 Z"
          fill="url(#phxHair)"
          stroke="#141419"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {/* Halo hair highlight */}
        <path
          d="M54 40 Q66 35 76 40 M86 40 Q96 35 106 40"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* Top cowlick ahoge */}
        <path d="M78 18 C74 6 88 4 92 14" stroke="#141419" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      </g>

      {/* NOT MINE / PHOENIX corner sticker */}
      {showTag && (
        <g transform="translate(96, 128) rotate(-8)">
          <rect x="0" y="0" width="56" height="20" rx="4" fill="#d8ff00" stroke="#111" strokeWidth="3" />
          <text
            x="28"
            y="14"
            textAnchor="middle"
            fill="#111"
            fontSize="10.5"
            fontWeight="900"
            fontFamily="var(--font-tech)"
          >
            PHOENIX
          </text>
        </g>
      )}
    </g>

    <rect x="4" y="4" width="152" height="152" rx="18" stroke="#111" strokeWidth="5" />
  </svg>
);

/**
 * Mini circular character badges for the ZZZ Start Screen Leaderboard (Yuzuha & Belle).
 */
export const CharacterMiniBadge: React.FC<{ who: 'yuzuha' | 'belle' | 'phoenix'; size?: number }> = ({
  who,
  size = 38,
}) => {
  if (who === 'phoenix') {
    return (
      <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
        <PhoenixAvatar showTag={false} />
      </div>
    );
  }
  if (who === 'yuzuha') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" style={{ flexShrink: 0 }}>
        <circle cx="32" cy="32" r="30" fill="#ffb8c9" stroke="#111" strokeWidth="4" />
        <path d="M12 56 C12 24 20 12 32 12 C44 12 52 24 52 56 Z" fill="#e82c4a" stroke="#111" strokeWidth="3.5" />
        <path d="M20 30 C20 22 44 22 44 30 L43 44 C40 52 24 52 21 44 Z" fill="#fff0e5" stroke="#111" strokeWidth="3" />
        <path d="M18 30 L26 20 L32 32 L38 20 L46 30 Z" fill="#ff3b59" stroke="#111" strokeWidth="2.8" strokeLinejoin="round" />
        <circle cx="26" cy="36" r="3.2" fill="#2bd968" stroke="#111" strokeWidth="1.8" />
        <circle cx="38" cy="36" r="3.2" fill="#2bd968" stroke="#111" strokeWidth="1.8" />
        <path d="M29 44 Q32 47 35 44" stroke="#111" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="32" cy="32" r="30" fill="#c9d4e8" stroke="#111" strokeWidth="4" />
      <path d="M13 54 C11 24 20 12 32 12 C45 12 53 24 51 54 Z" fill="#2b334d" stroke="#111" strokeWidth="3.5" />
      <path d="M20 30 C20 22 44 22 44 30 L43 44 C40 52 24 52 21 44 Z" fill="#fff1e6" stroke="#111" strokeWidth="3" />
      <path d="M17 32 L26 21 L33 33 L41 21 L47 32 Z" fill="#364163" stroke="#111" strokeWidth="2.8" strokeLinejoin="round" />
      {/* Belle's signature orange hairpin */}
      <rect x="38" y="21" width="7" height="3.2" rx="1.5" transform="rotate(-24 38 21)" fill="#ff731a" stroke="#111" strokeWidth="1.4" />
      <circle cx="26" cy="36" r="3.2" fill="#28c7d9" stroke="#111" strokeWidth="1.8" />
      <circle cx="38" cy="36" r="3.2" fill="#28c7d9" stroke="#111" strokeWidth="1.8" />
      <path d="M29 44 Q32 47 35 44" stroke="#111" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
};

/**
 * Iconic ZZZ Spooky Stacked Skull-Pumpkins + Red Devil Bangboo Mascot (from Start Screen Polaroid).
 */
export const SpookyPumpkinTotem: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 220 250" className={className} fill="none">
    <defs>
      <radialGradient id="totemMoon" cx="0.7" cy="0.22" r="0.65">
        <stop offset="0%" stopColor="#3596b8" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#0d1e2b" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="220" height="250" fill="url(#totemMoon)" />
    {/* Bottom Giant Skull Pumpkin */}
    <g transform="translate(110, 186)">
      <path d="M-54 -18 L-68 -32 L-50 -8 Z" fill="#5e4934" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
      <path d="M54 -18 L68 -32 L50 -8 Z" fill="#5e4934" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="0" cy="4" rx="64" ry="44" fill="#f2b632" stroke="#111" strokeWidth="5" />
      <path d="M-26 -38 C-38 -10 -38 22 -24 46 M26 -38 C38 -10 38 22 24 46" stroke="#c98818" strokeWidth="3.5" fill="none" />
      {/* Dark skull face stamp */}
      <path
        d="M-36 2 C-38 -22 38 -22 36 2 C36 16 24 26 16 26 L10 34 L0 26 L-10 34 L-16 26 C-24 26 -36 16 -36 2 Z"
        fill="#3b2b20"
        stroke="#111"
        strokeWidth="3.5"
      />
      <circle cx="-15" cy="-1" r="8.5" fill="#ffe799" />
      <circle cx="15" cy="-1" r="8.5" fill="#ffe799" />
      <path d="M0 10 L-4 17 L4 17 Z" fill="#fff" />
    </g>

    {/* Middle Skull Pumpkin */}
    <g transform="translate(112, 118)">
      <path d="M-42 -12 L-54 -24 L-38 -2 Z" fill="#5e4934" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
      <path d="M42 -12 L54 -24 L38 -2 Z" fill="#5e4934" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
      <ellipse cx="0" cy="2" rx="48" ry="33" fill="#f7be3b" stroke="#111" strokeWidth="5" />
      <path
        d="M-28 2 C-30 -16 30 -16 28 2 C28 13 18 20 12 20 L6 26 L0 20 L-6 26 L-12 20 C-18 20 -28 13 -28 2 Z"
        fill="#3b2b20"
        stroke="#111"
        strokeWidth="3"
      />
      <circle cx="-11" cy="0" r="6.5" fill="#ffe799" />
      <circle cx="11" cy="0" r="6.5" fill="#ffe799" />
    </g>

    {/* Top Red Devil-Cat Mascot with Witch Hat & Bat Wings */}
    <g className="char-breathe" transform="translate(114, 62)">
      {/* Bat wing */}
      <path d="M24 -6 L56 -22 L46 -2 L58 6 L28 10 Z" fill="#232733" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
      {/* Tiny striped party/witch hat */}
      <path d="M-12 -24 L4 -50 L16 -22 Z" fill="#6b34c9" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
      <path d="M-7 -33 L11 -31 M-2 -41 L8 -40" stroke="#7ce8ff" strokeWidth="3" />
      {/* Red plush head */}
      <path
        d="M-34 8 C-36 -16 -22 -24 -16 -28 L-8 -18 C0 -20 8 -20 16 -18 L26 -28 C34 -22 38 -8 34 12 C28 26 -28 26 -34 8 Z"
        fill="#e61f38"
        stroke="#111"
        strokeWidth="4.8"
        strokeLinejoin="round"
      />
      {/* Goggle visor */}
      <path d="M-28 -4 C-12 -10 8 -10 20 -2 C16 10 -16 10 -28 -4 Z" fill="#22252e" stroke="#f7be3b" strokeWidth="3.2" />
      <circle cx="-14" cy="0" r="4" fill="#ffe226" />
      <circle cx="4" cy="0" r="4.5" fill="#ffe226" />
    </g>
  </svg>
);

/**
 * Halloween Trick Van (捣蛋车) matching the ZZZ 3D cell-shaded van:
 * bat-wing neon sign, red roof rocket pod + megaphone, 4 yellow rally lights,
 * RANDOM × PLAY windshield, black ghost hood, FP-OR plate, graffiti doors & floating ghost buddy!
 */
export const TrickVanArt: React.FC<{ firing?: boolean; className?: string }> = ({ firing, className }) => (
  <svg viewBox="0 0 340 230" className={className} fill="none">
    <defs>
      <linearGradient id="vanBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f2ece1" />
        <stop offset="68%" stopColor="#ded6c8" />
        <stop offset="100%" stopColor="#bfb6a6" />
      </linearGradient>
      <linearGradient id="vanGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3a4559" />
        <stop offset="55%" stopColor="#1d2330" />
        <stop offset="100%" stopColor="#12161f" />
      </linearGradient>
      <linearGradient id="headlightCone" x1="0" y1="0.5" x2="1" y2="0.5">
        <stop offset="0%" stopColor="#fff9b8" stopOpacity="0.52" />
        <stop offset="100%" stopColor="#fff9b8" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Ground shadow */}
    <ellipse cx="158" cy="204" rx="128" ry="14" fill="#000" opacity="0.52" />

    {/* Floating Spooky Ghost Buddy */}
    <g className="float-ghost" transform="translate(244, 24)">
      <ellipse cx="34" cy="30" rx="26" ry="24" fill="#ffe875" opacity="0.18" />
      <path
        d="M12 44 C8 20 18 6 34 6 C50 6 58 20 56 44 L49 50 L41 44 L33 50 L24 44 L16 49 Z"
        fill="#fff3b8"
        stroke="#111"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      {/* Cute little bat-horn ears */}
      <path d="M22 9 L16 -1 L27 6 Z" fill="#ff9f1a" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M44 9 L50 -1 L39 6 Z" fill="#ff9f1a" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="27" cy="25" r="3.2" fill="#111" />
      <circle cx="41" cy="25" r="3.2" fill="#111" />
      <ellipse cx="22" cy="31" rx="3.8" ry="2.4" fill="#ff6ca8" opacity="0.75" />
      <ellipse cx="46" cy="31" rx="3.8" ry="2.4" fill="#ff6ca8" opacity="0.75" />
      <path d="M31 30 Q34 34 37 30" stroke="#111" strokeWidth="2.4" strokeLinecap="round" />
    </g>

    {/* Van Chassis Group with subtle engine rumble */}
    <g className={firing ? '' : 'van-idle'}>
      {/* Rear Roof Megaphone Speaker */}
      <g transform="translate(56, 56) rotate(-14)">
        <path d="M0 18 L34 4 L34 34 L0 24 Z" fill="#3a404f" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
        <ellipse cx="0" cy="21" rx="5" ry="11" fill="#1c2029" stroke="#111" strokeWidth="3.5" />
      </g>

      {/* Roof Crimson Missile Pod Turret */}
      <g transform={firing ? 'translate(132, 28) rotate(-14)' : 'translate(140, 32) rotate(-8)'}>
        <rect x="8" y="34" width="36" height="20" rx="5" fill="#70798c" stroke="#111" strokeWidth="4" />
        <circle cx="20" cy="43" r="4.5" fill="#232733" stroke="#111" strokeWidth="2.5" />
        {/* Red Rocket Barrel */}
        <rect x="0" y="6" width="70" height="32" rx="12" fill="#d93226" stroke="#111" strokeWidth="4.5" />
        <path d="M10 12 L56 12" stroke="#ff7a6b" strokeWidth="3.5" strokeLinecap="round" opacity="0.75" />
        <ellipse cx="68" cy="22" rx="8" ry="15" fill="#1d2029" stroke="#111" strokeWidth="4" />
        <ellipse cx="68" cy="22" rx="4.5" ry="9" fill={firing ? '#ffe226' : '#ff551a'} />
        {/* Golden rune symbol on barrel */}
        <circle cx="32" cy="18" r="4" stroke="#ffd24d" strokeWidth="2.2" />
        <path d="M32 22 L32 31 M27 26 L37 26" stroke="#ffd24d" strokeWidth="2.2" strokeLinecap="round" />

        {/* Muzzle Burst when Firing */}
        {firing && (
          <g transform="translate(74, 22)">
            <path
              d="M0 -6 L22 -20 L14 -3 L32 0 L14 6 L20 22 L0 8 Z"
              fill="#ff2ea6"
              stroke="#111"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M0 -3 L14 -10 L9 0 L18 3 L8 7 L0 4 Z" fill="#ffe226" />
          </g>
        )}
      </g>

      {/* Main Van Body */}
      <path
        d="M32 94 L188 82 L248 124 L268 154 L266 184 L30 184 Z"
        fill="url(#vanBody)"
        stroke="#111"
        strokeWidth="5.2"
        strokeLinejoin="round"
      />

      {/* Side Recessed Panel & Graffiti Artwork */}
      <path d="M36 140 L196 138 L196 178 L34 178 Z" fill="#dfd6c5" />
      {/* Spray-painted giant red heart + skull doodle */}
      <path
        d="M66 164 C48 146 64 130 78 144 C92 130 108 146 90 164 L78 176 Z"
        fill="none"
        stroke="#d93226"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <circle cx="116" cy="152" r="8" stroke="#d93226" strokeWidth="3" />
      <path d="M111 164 L121 164 M113 160 L113 168 M119 160 L119 168" stroke="#d93226" strokeWidth="2.4" />
      {/* Mini white ghost sticker */}
      <path d="M62 176 C62 162 74 162 74 176 L70 173 L66 176 Z" fill="#fff" stroke="#111" strokeWidth="2" />
      {/* PHOENIX Door Stencil */}
      <text
        x="166"
        y="162"
        textAnchor="middle"
        fill="#ff551a"
        stroke="#111"
        strokeWidth="2.8"
        paintOrder="stroke"
        fontSize="15"
        fontWeight="900"
        fontFamily="var(--font-display)"
        letterSpacing="0.8"
      >
        PHOENIX
      </text>

      {/* Side Windows */}
      <rect x="48" y="100" width="56" height="32" rx="5" fill="url(#vanGlass)" stroke="#111" strokeWidth="4" />
      <rect x="114" y="96" width="58" height="34" rx="5" fill="url(#vanGlass)" stroke="#111" strokeWidth="4" />
      <path d="M56 106 L72 126 M124 102 L142 124" stroke="#fff" strokeWidth="3" opacity="0.16" strokeLinecap="round" />

      {/* Neon Orange-Trimmed Bat Wing Ornament over Side Roof */}
      <path
        d="M46 98 C50 62 80 54 96 72 C106 52 126 52 136 72 C152 54 178 64 182 98 C166 84 150 86 138 98 C126 84 108 84 96 98 C82 86 64 84 46 98 Z"
        fill="#1b1e26"
        stroke="#ff9114"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M114 106 C109 100 114 95 118 99 C122 95 127 100 122 106 L118 110 Z" fill="#ff731a" stroke="#111" strokeWidth="2" />

      {/* 4 Yellow Rally Roof Spotlights */}
      {[152, 169, 186, 203].map((cx, i) => (
        <g key={cx} transform={`translate(${cx}, ${83 + i * 0.8})`}>
          <circle cx="0" cy="0" r="7.5" fill="#232733" stroke="#111" strokeWidth="3" />
          <circle cx="1" cy="0" r="4.8" fill="#ffe659" />
        </g>
      ))}

      {/* Angled Windshield with RANDOM × PLAY */}
      <polygon points="180,92 214,91 244,124 186,128" fill="url(#vanGlass)" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
      <text
        x="186"
        y="101"
        fill="#e5ebf5"
        fontSize="5.6"
        fontWeight="900"
        fontFamily="var(--font-tech)"
        letterSpacing="0.5"
      >
        RANDOM×PLAY
      </text>

      {/* Black Hood Panel with White Ghost Stencil */}
      <polygon points="194,129 248,125 264,148 206,152" fill="#1e222b" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
      <path d="M214 146 C212 136 222 135 225 144 L220 147 Z" fill="#f4f6fb" opacity="0.9" />

      {/* Volumetric Headlight Beams */}
      <polygon points="262,150 338,132 338,184 262,166" fill="url(#headlightCone)" />

      {/* Headlights, Amber Indicators & Dark Bumper */}
      <rect x="204" y="152" width="62" height="14" rx="3" fill="#323846" stroke="#111" strokeWidth="3.8" />
      <rect x="206" y="154" width="14" height="9" rx="2" fill="#fff7a8" stroke="#111" strokeWidth="2.5" />
      <rect x="194" y="155" width="9" height="7" rx="1.5" fill="#ff9419" stroke="#111" strokeWidth="2" />
      <rect x="253" y="152" width="13" height="9" rx="2" fill="#fff7a8" stroke="#111" strokeWidth="2.5" />

      {/* Lower Front Skirt & FP-OR License Plate */}
      <path d="M198 166 L268 164 L266 184 L196 184 Z" fill="#252a36" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="212" cy="175" r="5" fill="#ffe226" stroke="#111" strokeWidth="2.2" />
      <g transform="translate(226, 168) rotate(-3)">
        <rect x="0" y="0" width="28" height="12" rx="2" fill="#f2ead8" stroke="#111" strokeWidth="2.2" />
        <text x="14" y="9" textAnchor="middle" fill="#b82525" fontSize="6.8" fontWeight="900" fontFamily="var(--font-tech)">
          FP·OR
        </text>
      </g>
    </g>

    {/* Deep-Dish Alloy Wheels */}
    {[78, 192].map((wx) => (
      <g key={wx} transform={`translate(${wx}, 184)`}>
        <circle cx="0" cy="0" r="23" fill="#171a22" stroke="#111" strokeWidth="5" />
        <circle cx="0" cy="0" r="14" fill="#4f586b" stroke="#111" strokeWidth="3" />
        <circle cx="0" cy="0" r="9" fill="#252a36" />
        <circle cx="4" cy="-3" r="3" fill="#d8ff00" />
        <circle cx="0" cy="0" r="4" fill="#9aa4ba" stroke="#111" strokeWidth="2" />
      </g>
    ))}
  </svg>
);

/**
 * High-detail animated ZZZ Hollow mechanical monsters & bosses for all 7 variants.
 */
export const EnemyArt: React.FC<{ variant: EnemyVariant; hit?: boolean; defeated?: boolean; className?: string }> = ({
  variant,
  hit,
  defeated,
  className,
}) => {
  const glow = hit ? '#ff2ea6' : '#ffe226';
  const wrapClass = ['enemy-art-svg', className ?? '', hit ? 'enemy-hit-shake' : '', defeated ? 'enemy-defeated' : '']
    .filter(Boolean)
    .join(' ');

  switch (variant) {
    // R1 & R2: 夜巡独眼履带机 (White curved carapace, yellow cyclops orb head, plasma claw, blue jet thrusters, tank treads)
    case 'crawler':
      return (
        <svg viewBox="0 0 260 230" className={wrapClass} fill="none">
          <ellipse cx="128" cy="206" rx="94" ry="13" fill="#000" opacity="0.52" />

          <g className="enemy-idle-breathe">
            {/* Twin Rear Blue Plasma Thruster Plumes */}
            <g className="thruster-flicker">
              <polygon points="186,126 254,162 214,158 242,178 178,144" fill="#4d7cff" opacity="0.88" />
              <polygon points="188,130 232,156 206,154 182,140" fill="#a8dcff" />
            </g>

            {/* Right Exhaust Pod */}
            <g transform="translate(164, 96) rotate(32)">
              <rect x="0" y="0" width="34" height="44" rx="10" fill="#2a2f3d" stroke="#111" strokeWidth="4.5" />
              <path d="M2 30 L32 30 M8 18 L24 30" stroke="#e6b84c" strokeWidth="4" />
            </g>

            {/* Left Energy Claw Arm */}
            <g transform="translate(24, 108)">
              <path d="M56 8 L92 0 L96 24 L60 30 Z" fill="#e8ecf4" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
              {/* Triple glowing yellow plasma blades */}
              <path d="M58 10 L4 24 L46 24 Z" fill={glow} stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M62 18 L8 36 L52 33 Z" fill={glow} stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M64 26 L22 44 L58 40 Z" fill="#ffb81c" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
            </g>

            {/* Curved White & Gunmetal Upper Torso */}
            <path
              d="M92 92 C98 62 142 56 168 72 L182 126 L122 142 L88 118 Z"
              fill="#eef2f8"
              stroke="#111"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d="M84 96 L124 88 L130 112 L88 116 Z" fill="#2c3240" stroke="#111" strokeWidth="4" />
            <path d="M90 102 L116 98 L118 108 L92 110 Z" fill={glow} />

            {/* Spherical Cyclops Sensor Head */}
            <g transform="translate(154, 52)">
              <circle cx="0" cy="0" r="28" fill="#eef2f8" stroke="#111" strokeWidth="5" />
              <path d="M-16 -22 C0 -28 18 -18 22 0" stroke="#bac4d6" strokeWidth="4" strokeLinecap="round" />
              <circle cx="-6" cy="-2" r="16" fill={glow} stroke="#111" strokeWidth="4" />
              <circle cx="-8" cy="-2" r="6" fill="#232733" />
              <circle cx="-11" cy="-5" r="2.5" fill="#fff" />
            </g>

            {/* Heavy Thigh Armor */}
            <ellipse cx="142" cy="144" rx="34" ry="24" transform="rotate(-24 142 144)" fill="#2a303d" stroke="#111" strokeWidth="5" />
            <rect x="134" y="134" width="14" height="10" rx="2" transform="rotate(-24 134 134)" fill="#525b70" />
          </g>

          {/* Detailed Segmented Tank Tracks */}
          <path
            d="M44 176 C44 162 60 156 84 156 L184 152 C204 152 216 166 212 184 L204 198 L48 198 C40 192 40 184 44 176 Z"
            fill="#566073"
            stroke="#111"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <rect x="52" y="172" width="148" height="20" rx="10" fill="#252a36" stroke="#111" strokeWidth="3.5" />
          {[68, 102, 136, 170, 194].map((cx) => (
            <circle key={cx} cx={cx} cy="182" r="8" fill="#7c879e" stroke="#111" strokeWidth="3" />
          ))}
        </svg>
      );

    // R3 Boss: 重型锯轮暴走机 (Mono-wheel juggernaut with blazing twin circular buzzsaws!)
    case 'saw_mech':
      return (
        <svg viewBox="0 0 260 230" className={wrapClass} fill="none">
          <ellipse cx="136" cy="208" rx="92" ry="14" fill="#ff551a" opacity="0.28" />
          <ellipse cx="136" cy="208" rx="74" ry="10" fill="#000" opacity="0.5" />

          {/* Mono-Wheel Leg + Ground Sparks */}
          <g transform="translate(92, 176)">
            <path d="M-24 18 L-46 2 L-18 8 L-34 -12 L0 6 Z" fill="#ff6a14" opacity="0.85" />
            <circle cx="0" cy="0" r="24" fill="#3b2622" stroke="#111" strokeWidth="5" />
            <circle cx="0" cy="0" r="14" fill="#ff5e1a" stroke="#111" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="5" fill="#ffe226" />
          </g>

          <g className="enemy-idle-breathe">
            {/* Articulated Mono-Leg Strut */}
            <path d="M84 114 L112 114 L104 176 L80 176 Z" fill="#2c3240" stroke="#111" strokeWidth="5" strokeLinejoin="round" />

            {/* Hulking Ribbed Industrial Torso */}
            <path
              d="M72 48 L142 36 L166 86 L126 124 L76 116 Z"
              fill="#262b36"
              stroke="#111"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* Ribbed grille & glowing core */}
            <path d="M80 64 L116 60 M82 74 L118 70 M84 84 L120 80" stroke="#5d667a" strokeWidth="4" strokeLinecap="round" />
            <rect x="94" y="34" width="36" height="18" rx="5" fill="#eef2f8" stroke="#111" strokeWidth="4" />
            <rect x="98" y="40" width="18" height="6" rx="2" fill={hit ? '#ff2ea6' : '#57ff57'} />

            {/* Left Hydraulic Arm + Twin Spinning Buzzsaws */}
            <path
              d="M136 46 L178 58 L192 108 L158 112 L148 76 Z"
              fill="#495163"
              stroke="#111"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <rect x="156" y="72" width="24" height="32" rx="4" transform="rotate(-10 156 72)" fill="#ffb81c" stroke="#111" strokeWidth="4" />

            {/* Back Sawblade */}
            <g transform="translate(152, 166)">
              <g className="saw-spin">
                <circle cx="0" cy="0" r="28" fill="#9aa4ba" stroke="#111" strokeWidth="4.5" strokeDasharray="9 5" />
                <circle cx="0" cy="0" r="18" fill="#464e61" stroke="#111" strokeWidth="3.5" />
                <circle cx="0" cy="0" r="6" fill="#ff5e1a" />
              </g>
            </g>
            {/* Front Giant Sawblade + Saw Rig Frame */}
            <g transform="translate(194, 172)">
              <g className="saw-spin">
                <circle cx="0" cy="0" r="32" fill="#cdd5e3" stroke="#111" strokeWidth="5" strokeDasharray="10 5" />
                <circle cx="0" cy="0" r="21" fill="#525b70" stroke="#111" strokeWidth="3.5" />
                <circle cx="0" cy="0" r="8" fill="#ff6a14" stroke="#111" strokeWidth="2.5" />
              </g>
            </g>
            <path d="M142 114 L214 128 L200 176 L186 172 L196 138 L156 130 L148 168 L136 164 Z" fill="#687287" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
            {/* Fire sparks around saws */}
            <path d="M218 192 L248 166 L228 198 L244 188 L212 204 Z" fill="#ff7b1a" />
          </g>
        </svg>
      );

    // R4 & R8: 重装喷火防暴兵 (Heavy riot juggernaut with angled cylindrical fuel tank & power gauntlet)
    case 'heavy_trooper':
      return (
        <svg viewBox="0 0 260 230" className={wrapClass} fill="none">
          <ellipse cx="128" cy="206" rx="72" ry="12" fill="#000" opacity="0.52" />

          {/* Heavy Combat Boots */}
          <path d="M98 152 L126 152 L130 198 L88 202 C86 192 94 186 98 182 Z" fill="#232733" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path d="M124 152 L148 152 L152 194 L118 196 Z" fill="#1b1e26" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />

          <g className="enemy-idle-breathe">
            {/* Giant Tilted Cylindrical Pressurized Fuel Drum Backpack */}
            <g transform="translate(136, 26) rotate(22)">
              <rect x="0" y="0" width="54" height="106" rx="16" fill="#3a4252" stroke="#111" strokeWidth="5" />
              <ellipse cx="27" cy="10" rx="26" ry="9" fill="#232833" stroke="#111" strokeWidth="4" />
              <rect x="8" y="34" width="38" height="16" rx="3" fill="#6c778c" stroke="#111" strokeWidth="3" />
              <circle cx="27" cy="78" r="8" fill="#ff5e1a" stroke="#111" strokeWidth="3" />
            </g>

            {/* Heavy Armored Riot Coat & Skirt */}
            <path
              d="M78 58 L148 52 L166 158 L72 156 Z"
              fill="#353d47"
              stroke="#111"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d="M72 132 L164 134 L168 158 L68 156 Z" fill="#262b36" stroke="#111" strokeWidth="4.5" />
            <path d="M84 144 L156 145" stroke="#6c778c" strokeWidth="3" strokeDasharray="8 6" />

            {/* Hunched Collar & Glowing Visor Helmet */}
            <path d="M82 44 C86 30 116 30 124 46 L128 66 L78 66 Z" fill="#252a34" stroke="#111" strokeWidth="4.5" />
            <rect x="82" y="48" width="22" height="7" rx="2" fill={glow} />
            <circle cx="110" cy="32" r="4" fill="#ffe226" stroke="#111" strokeWidth="2" />

            {/* Left Armored Shoulder & Hydraulic Power Gauntlet */}
            <path d="M104 62 L144 64 L150 108 L108 106 Z" fill="#9aa4b8" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
            <g transform="translate(94, 98) rotate(14)">
              <rect x="0" y="0" width="52" height="34" rx="8" fill="#232833" stroke="#111" strokeWidth="4.5" />
              <rect x="8" y="8" width="18" height="18" rx="3" fill="#ffb81c" stroke="#111" strokeWidth="3" />
              <circle cx="46" cy="24" r="14" fill="#6c778c" stroke="#111" strokeWidth="4" />
              <circle cx="46" cy="24" r="6" fill={glow} />
            </g>
          </g>
        </svg>
      );

    // R5: 高塔重臂打桩机 (Industrial hazard-striped pile-driver mech)
    case 'tall_builder':
      return (
        <svg viewBox="0 0 260 230" className={wrapClass} fill="none">
          <ellipse cx="128" cy="206" rx="78" ry="12" fill="#000" opacity="0.5" />

          {/* Heavy Hydraulic Legs */}
          <path d="M96 132 L78 200 L106 200 L118 138 Z" fill="#dce3ef" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path d="M134 132 L152 200 L180 200 L158 138 Z" fill="#dce3ef" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <rect x="74" y="190" width="36" height="12" rx="4" fill="#3a4152" stroke="#111" strokeWidth="4" />
          <rect x="148" y="190" width="36" height="12" rx="4" fill="#3a4152" stroke="#111" strokeWidth="4" />

          <g className="enemy-idle-breathe">
            {/* Industrial Core Chassis */}
            <rect x="80" y="38" width="76" height="102" rx="10" fill="#2c3240" stroke="#111" strokeWidth="5" />
            {/* Warning Beacon */}
            <path d="M104 22 L122 22 L126 38 L100 38 Z" fill="#ff551a" stroke="#111" strokeWidth="4" />
            <circle cx="113" cy="30" r="5" fill="#ffe226" />

            {/* Giant Hazard-Striped Pile-Driver Cylinder */}
            <rect x="138" y="26" width="44" height="108" rx="14" fill="#ff621f" stroke="#111" strokeWidth="5" />
            <path d="M142 46 L178 36 M142 68 L178 58 M142 90 L178 80 M142 112 L178 102" stroke="#ffe226" strokeWidth="8" />

            {/* Caged Sensor Visor */}
            <rect x="70" y="50" width="58" height="30" rx="6" fill="#525b70" stroke="#111" strokeWidth="4.5" />
            <rect x="76" y="58" width="38" height="14" rx="3" fill="#171a22" />
            <circle cx="92" cy="65" r="6" fill={glow} />

            {/* Pneumatic Crusher Arm & Drill Spike */}
            <path d="M84 96 L38 118 L52 142 L94 120 Z" fill="#ffb81c" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
            <polygon points="38,118 12,136 46,138" fill="#dce3ef" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
          </g>
        </svg>
      );

    // R6 Boss: 磁轨猎犬原型体 (Quadruped cyber-beast with lupine jaws, blue ether tubes & massive white dorsal railgun!)
    case 'rail_hound':
      return (
        <svg viewBox="0 0 270 230" className={wrapClass} fill="none">
          <ellipse cx="136" cy="204" rx="104" ry="13" fill="#000" opacity="0.52" />

          {/* Rear Mechanical Hind Legs */}
          <path d="M174 124 L218 152 L198 196 L178 196 L192 158 L158 142 Z" fill="#dce3ef" stroke="#111" strokeWidth="4.8" strokeLinejoin="round" />

          <g className="enemy-idle-breathe">
            {/* Dorsal Electromagnetic Railgun Cannon */}
            <g transform="translate(36, 40)">
              <path d="M0 10 L132 6 L138 28 L24 30 L12 42 L0 36 Z" fill="#eef2f8" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
              <rect x="18" y="15" width="76" height="7" rx="2" fill="#3b82f6" />
              <path d="M98 30 L118 54 L94 54 Z" fill="#495266" stroke="#111" strokeWidth="4" />
            </g>

            {/* Muscular Synthetic Cyber-Beast Torso + Swept Black Dorsal Fins */}
            <path
              d="M78 104 C108 78 164 74 202 104 L218 136 L154 156 L92 142 Z"
              fill="#3d4454"
              stroke="#111"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d="M148 92 L208 58 L194 96 L216 78 L188 112 Z" fill="#232833" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
            {/* Glowing Blue Ether Conduits */}
            <path d="M108 102 C112 124 126 138 146 142" stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
            <path d="M120 98 C124 118 138 130 156 134" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round" />

            {/* Lupine Mechanical Skull & Fangs */}
            <path d="M48 112 L86 90 L98 122 L62 132 Z" fill="#eef2f8" stroke="#111" strokeWidth="4.8" strokeLinejoin="round" />
            <path d="M56 128 L84 124 L76 138 Z" fill="#9aa4b8" stroke="#111" strokeWidth="3.5" />
            <circle cx="72" cy="108" r="5.5" fill={hit ? '#ff2ea6' : '#38bdf8'} stroke="#111" strokeWidth="2" />

            {/* Foreleg Gauntlets & Sharp Claws */}
            <path d="M104 134 L56 168 L36 172 L58 180 L118 148 Z" fill="#687287" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
            <path
              d="M142 118 L206 146 L146 188 L116 198 L148 202 L222 154 L168 110 Z"
              fill="#dce3ef"
              stroke="#111"
              strokeWidth="5"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    // R7: 双足重炮哨兵 (Purple, white & gold reverse-jointed strider walker with twin dorsal rail-wings)
    case 'biped_walker':
      return (
        <svg viewBox="0 0 260 230" className={wrapClass} fill="none">
          <ellipse cx="132" cy="206" rx="78" ry="12" fill="#000" opacity="0.5" />

          {/* Reverse-Jointed Digitigrade Strider Legs + White Talon Feet */}
          <path d="M108 126 L84 156 L108 194 L126 194 L104 156 L126 130 Z" fill="#3a3659" stroke="#111" strokeWidth="4.8" strokeLinejoin="round" />
          <path d="M84 198 L128 198 L118 186 L96 186 Z" fill="#eef2f8" stroke="#111" strokeWidth="4" strokeLinejoin="round" />

          <path d="M144 126 L118 158 L146 200 L166 200 L142 158 L166 130 Z" fill="#4f487a" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path d="M122 202 L172 202 L160 188 L136 188 Z" fill="#eef2f8" stroke="#111" strokeWidth="4.2" strokeLinejoin="round" />

          <g className="enemy-idle-breathe">
            {/* Underslung Rotary Barrels */}
            <rect x="52" y="138" width="54" height="10" rx="3" transform="rotate(-8 52 138)" fill="#3b3659" stroke="#111" strokeWidth="3.5" />
            <rect x="60" y="148" width="52" height="10" rx="3" transform="rotate(-8 60 148)" fill="#595085" stroke="#111" strokeWidth="3.5" />

            {/* Angular Purple & Gold Armored Pod */}
            <path
              d="M68 104 L182 54 L208 68 L168 122 L96 132 Z"
              fill="#56389e"
              stroke="#111"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <polygon points="128,96 138,112 118,112" fill="none" stroke="#e6c85c" strokeWidth="3" />

            {/* Dorsal Gold-Bladed Rail Cannon */}
            <path
              d="M42 62 L188 26 L214 38 L168 62 L58 76 Z"
              fill="#6742bd"
              stroke="#111"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d="M42 62 L148 40 L144 58 L54 74 Z" fill="#e8c858" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
            <circle cx="88" cy="108" r="6" fill={glow} stroke="#111" strokeWidth="2.5" />
          </g>
        </svg>
      );

    // R9 Final Boss: 紫翼以太浮游魔机 (Levitating Etheric Valkyrie/Archon Mecha with glowing purple-gold wings)
    case 'winged_boss':
      return (
        <svg viewBox="0 0 260 240" className={wrapClass} fill="none">
          {/* Pulsing Etheric Ground Vortex */}
          <ellipse cx="132" cy="216" rx="76" ry="12" fill="#7c2eff" opacity="0.38" />
          <ellipse cx="132" cy="216" rx="46" ry="6" fill="#d98aff" opacity="0.45" />

          <g className="enemy-boss-hover">
            {/* Swept-Back Glowing Etheric Wings */}
            <g className="wing-flap">
              {/* Left Back Wing */}
              <path d="M122 76 L46 28 L72 78 L36 102 L106 98 Z" fill="#5e2cc9" stroke="#111" strokeWidth="4.8" strokeLinejoin="round" />
              <path d="M58 38 L112 74" stroke="#ffe226" strokeWidth="5" strokeLinecap="round" />
              {/* Right Prominent Blade Wing + Blue Plasma Plume */}
              <path d="M138 74 L236 18 L194 74 L224 92 L150 96 Z" fill="#6b34db" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
              <path d="M224 24 L148 70" stroke="#ffe226" strokeWidth="6" strokeLinecap="round" />
              <polygon points="154,96 188,158 164,126 144,104" fill="#5e8bff" opacity="0.78" />
            </g>

            {/* Hovering Hip Fins & Clawed Greaves */}
            <path d="M118 136 L76 116 L98 148 Z" fill="#5e2cc9" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
            <path d="M116 138 L108 196 L122 212 L130 184 L138 210 L152 192 L144 138 Z" fill="#252938" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
            <path d="M112 184 L122 212 M146 182 L138 210" stroke="#7c4dff" strokeWidth="4" strokeLinecap="round" />

            {/* Sculpted Violet & Silver Armored Torso + Radiant Core */}
            <path
              d="M98 66 L162 66 L148 140 L130 156 L112 140 Z"
              fill="#232638"
              stroke="#111"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d="M104 72 L156 72 L146 116 L114 116 Z" fill="#dce3f2" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
            <polygon points="130,78 144,98 130,120 116,98" fill="#ff2ea6" stroke="#111" strokeWidth="3.8" />
            <polygon points="130,86 137,98 130,110 123,98" fill={glow} />

            {/* Horned Golden-Crowned Visor Head */}
            <path d="M98 34 L122 50 L138 50 L162 32 L148 64 L112 64 Z" fill="#ffe226" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="114" y="48" width="32" height="12" rx="4" fill="#171924" stroke="#111" strokeWidth="3" />
            <circle cx="130" cy="54" r="4.5" fill={hit ? '#ff2ea6' : '#38ff9c'} />
          </g>
        </svg>
      );
  }
};
