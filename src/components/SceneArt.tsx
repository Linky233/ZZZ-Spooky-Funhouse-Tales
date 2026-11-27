import React from 'react';
import type { CharacterId, EnemyVariant } from '../types/game';

/**
 * Detailed anime-style ZZZ Phoenix (菲欧妮) portrait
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
      <linearGradient id="phxHair" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff6e0" />
        <stop offset="55%" stopColor="#eed8b4" />
        <stop offset="100%" stopColor="#cdb08a" />
      </linearGradient>
      <clipPath id="phxFrameClip">
        <rect x="4" y="4" width="152" height="152" rx="18" />
      </clipPath>
    </defs>

    <g clipPath="url(#phxFrameClip)">
      <rect x="4" y="4" width="152" height="152" fill="url(#phxStageBg)" />
      <polygon points="10,4 44,4 96,156 54,156" fill="#ff8da1" opacity="0.28" />
      <g className="char-breathe">
        <path d="M36 62 C14 72 8 112 18 152 L48 152 C42 122 44 92 48 68 Z" fill="url(#phxHair)" stroke="#141419" strokeWidth="3.8" />
        <path d="M124 62 C146 72 152 112 142 152 L112 152 C118 122 116 92 112 68 Z" fill="url(#phxHair)" stroke="#141419" strokeWidth="3.8" />
        <circle cx="34" cy="40" r="14" fill="#d4ad6a" stroke="#141419" strokeWidth="3.8" />
        <circle cx="126" cy="40" r="14" fill="#d4ad6a" stroke="#141419" strokeWidth="3.8" />
        <path d="M26 158 C28 128 42 114 62 112 L98 112 C118 114 132 128 134 158 Z" fill="#232630" stroke="#141419" strokeWidth="4" />
        <path d="M52 114 L80 144 L108 114 L102 158 L58 158 Z" fill="#f7f3eb" stroke="#141419" strokeWidth="3.4" />
        <circle cx="80" cy="132" r="5" fill="#ff5268" stroke="#141419" strokeWidth="2.6" />
        <path d="M34 66 C32 30 52 16 80 16 C108 16 128 30 126 66 L108 104 L52 104 Z" fill="url(#phxHair)" stroke="#141419" strokeWidth="4" />
        <path d="M46 54 C46 38 114 38 114 54 L112 78 C109 94 94 103 80 104 C66 103 51 94 48 78 Z" fill="#fff1e4" stroke="#141419" strokeWidth="3.6" />
        <ellipse cx="64" cy="72" rx="6.5" ry="8" fill="#f5a623" stroke="#141419" strokeWidth="2.2" />
        <ellipse cx="96" cy="72" rx="6.5" ry="8" fill="#f5a623" stroke="#141419" strokeWidth="2.2" />
        <circle cx="62" cy="69" r="2.5" fill="#fff" />
        <circle cx="94" cy="69" r="2.5" fill="#fff" />
        <path d="M75.5 89 Q80 92.5 84.5 89" stroke="#9e4747" strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M40 60 C38 82 42 98 49 108 L54 94 L51 56 L61 68 L67 48 L78 69 L85 46 L94 68 L104 50 L109 64 L106 94 L111 108 C118 98 122 82 120 60 C116 34 98 22 80 22 C62 22 44 34 40 60 Z"
          fill="url(#phxHair)"
          stroke="#141419"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
      </g>
      {showTag && (
        <g transform="translate(96, 128) rotate(-8)">
          <rect x="0" y="0" width="56" height="20" rx="4" fill="#d8ff00" stroke="#111" strokeWidth="3" />
          <text x="28" y="14" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="900" fontFamily="var(--font-tech)">
            PHOENIX
          </text>
        </g>
      )}
    </g>
    <rect x="4" y="4" width="152" height="152" rx="18" stroke="#111" strokeWidth="5" />
  </svg>
);

/**
 * Detailed anime-style ZZZ Yuzuha (浮波柚叶) portrait:
 * crimson twin braids, emerald eyes, sailor collar, parasol & tanuki charm backdrop.
 */
export const YuzuhaAvatar: React.FC<{ className?: string; showTag?: boolean }> = ({
  className,
  showTag = true,
}) => (
  <svg viewBox="0 0 160 160" className={className} fill="none">
    <defs>
      <clipPath id="yzhFrameClip">
        <rect x="4" y="4" width="152" height="152" rx="18" />
      </clipPath>
    </defs>
    <g clipPath="url(#yzhFrameClip)">
      <rect x="4" y="4" width="152" height="152" fill="#36182c" />
      {/* Crimson-black parasol silhouette behind Yuzuha */}
      <circle cx="114" cy="48" r="56" fill="#a81d38" stroke="#111" strokeWidth="4" />
      <path d="M114 48 L62 24 M114 48 L88 98 M114 48 L152 78" stroke="#24141e" strokeWidth="3.5" />
      <g className="char-breathe">
        {/* Twin crimson braids */}
        <path d="M34 68 C20 88 20 124 28 156 L50 156 C44 126 44 96 48 72 Z" fill="#d92648" stroke="#141419" strokeWidth="3.8" />
        <path d="M126 68 C140 88 140 124 132 156 L110 156 C116 126 116 96 112 72 Z" fill="#d92648" stroke="#141419" strokeWidth="3.8" />
        {/* Navy & Pink Sailor Uniform */}
        <path d="M28 158 C32 126 46 112 64 112 L96 112 C114 112 128 126 132 158 Z" fill="#232942" stroke="#141419" strokeWidth="4" />
        <path d="M52 112 L80 140 L108 112" stroke="#ff85b3" strokeWidth="5" strokeLinejoin="round" />
        <circle cx="80" cy="136" r="6" fill="#f0b632" stroke="#141419" strokeWidth="2.5" />
        {/* Face */}
        <path d="M46 54 C46 38 114 38 114 54 L112 78 C109 94 94 103 80 104 C66 103 51 94 48 78 Z" fill="#fff0e6" stroke="#141419" strokeWidth="3.6" />
        <ellipse cx="64" cy="72" rx="6.5" ry="7.8" fill="#2bd968" stroke="#141419" strokeWidth="2.2" />
        <ellipse cx="96" cy="72" rx="6.5" ry="7.8" fill="#2bd968" stroke="#141419" strokeWidth="2.2" />
        <circle cx="62" cy="69" r="2.4" fill="#fff" />
        <circle cx="94" cy="69" r="2.4" fill="#fff" />
        {/* Playful smug smile */}
        <path d="M74 88 Q80 94 87 87" stroke="#9e3b4f" strokeWidth="2.6" strokeLinecap="round" />
        {/* Crimson Bangs & Hairclips */}
        <path
          d="M38 62 C38 30 58 18 80 18 C102 18 122 30 122 62 L110 52 L96 64 L82 46 L68 64 L52 52 Z"
          fill="#eb2f52"
          stroke="#141419"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <circle cx="46" cy="54" r="6" fill="#232633" stroke="#141419" strokeWidth="2.6" />
        <circle cx="114" cy="54" r="6" fill="#232633" stroke="#141419" strokeWidth="2.6" />
      </g>
      {showTag && (
        <g transform="translate(96, 128) rotate(-8)">
          <rect x="0" y="0" width="56" height="20" rx="4" fill="#ff70a6" stroke="#111" strokeWidth="3" />
          <text x="28" y="14" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="900" fontFamily="var(--font-tech)">
            YUZUHA
          </text>
        </g>
      )}
    </g>
    <rect x="4" y="4" width="152" height="152" rx="18" stroke="#111" strokeWidth="5" />
  </svg>
);

/**
 * Detailed anime-style ZZZ Belle (铃 · 法厄同) portrait:
 * dark indigo bob, iconic orange hairpin, cyan-teal eyes, Random Play street hoodie.
 */
export const BelleAvatar: React.FC<{ className?: string; showTag?: boolean }> = ({
  className,
  showTag = true,
}) => (
  <svg viewBox="0 0 160 160" className={className} fill="none">
    <defs>
      <clipPath id="blFrameClip">
        <rect x="4" y="4" width="152" height="152" rx="18" />
      </clipPath>
    </defs>
    <g clipPath="url(#blFrameClip)">
      <rect x="4" y="4" width="152" height="152" fill="#1d2638" />
      <polygon points="0,120 160,40 160,92 0,160" fill="#ff7b1a" opacity="0.24" />
      <g className="char-breathe">
        {/* Random Play Streetwear Jacket */}
        <path d="M24 158 C28 124 44 112 64 110 L96 110 C116 112 132 124 136 158 Z" fill="#e6eaf2" stroke="#141419" strokeWidth="4" />
        <path d="M56 110 L62 158 L98 158 L104 110 Z" fill="#1e222d" stroke="#141419" strokeWidth="3.5" />
        <path d="M46 114 L64 136 M114 114 L96 136" stroke="#ff731a" strokeWidth="6" strokeLinecap="round" />
        {/* Indigo Bob Back */}
        <path d="M34 68 C30 30 52 18 80 18 C108 18 130 30 126 68 L120 104 L40 104 Z" fill="#2b3659" stroke="#141419" strokeWidth="4" />
        {/* Face */}
        <path d="M46 54 C46 38 114 38 114 54 L112 78 C109 94 94 103 80 104 C66 103 51 94 48 78 Z" fill="#fff1e6" stroke="#141419" strokeWidth="3.6" />
        <ellipse cx="64" cy="72" rx="6.5" ry="7.8" fill="#28d4e6" stroke="#141419" strokeWidth="2.2" />
        <ellipse cx="96" cy="72" rx="6.5" ry="7.8" fill="#28d4e6" stroke="#141419" strokeWidth="2.2" />
        <circle cx="62" cy="69" r="2.4" fill="#fff" />
        <circle cx="94" cy="69" r="2.4" fill="#fff" />
        <path d="M74 88 Q80 93 86 88" stroke="#9e4747" strokeWidth="2.6" strokeLinecap="round" />
        {/* Indigo Bangs + Signature Orange Z-Hairpin */}
        <path
          d="M38 66 C38 32 58 20 80 20 C102 20 122 32 122 66 L110 52 L96 66 L82 48 L66 64 L50 52 Z"
          fill="#34426e"
          stroke="#141419"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        <rect
          x="96"
          y="42"
          width="18"
          height="6.5"
          rx="2.5"
          transform="rotate(-22 96 42)"
          fill="#ff731a"
          stroke="#111"
          strokeWidth="2.4"
        />
      </g>
      {showTag && (
        <g transform="translate(96, 128) rotate(-8)">
          <rect x="0" y="0" width="56" height="20" rx="4" fill="#ff8a2b" stroke="#111" strokeWidth="3" />
          <text x="28" y="14" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="900" fontFamily="var(--font-tech)">
            BELLE
          </text>
        </g>
      )}
    </g>
    <rect x="4" y="4" width="152" height="152" rx="18" stroke="#111" strokeWidth="5" />
  </svg>
);

export const CharacterAvatar: React.FC<{ characterId: CharacterId; className?: string; showTag?: boolean }> = ({
  characterId,
  className,
  showTag = true,
}) => {
  if (characterId === 'yuzuha') return <YuzuhaAvatar className={className} showTag={showTag} />;
  if (characterId === 'belle') return <BelleAvatar className={className} showTag={showTag} />;
  return <PhoenixAvatar className={className} showTag={showTag} />;
};

export const CharacterMiniBadge: React.FC<{ who: CharacterId; size?: number }> = ({ who, size = 38 }) => (
  <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '2px solid #111' }}>
    <CharacterAvatar characterId={who} showTag={false} />
  </div>
);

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
    <g transform="translate(110, 186)">
      <path d="M-54 -18 L-68 -32 L-50 -8 Z" fill="#5e4934" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
      <path d="M54 -18 L68 -32 L50 -8 Z" fill="#5e4934" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="0" cy="4" rx="64" ry="44" fill="#f2b632" stroke="#111" strokeWidth="5" />
      <path
        d="M-36 2 C-38 -22 38 -22 36 2 C36 16 24 26 16 26 L10 34 L0 26 L-10 34 L-16 26 C-24 26 -36 16 -36 2 Z"
        fill="#3b2b20"
        stroke="#111"
        strokeWidth="3.5"
      />
      <circle cx="-15" cy="-1" r="8.5" fill="#ffe799" />
      <circle cx="15" cy="-1" r="8.5" fill="#ffe799" />
    </g>

    <g transform="translate(112, 118)">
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

    <g className="char-breathe" transform="translate(114, 62)">
      <path d="M24 -6 L56 -22 L46 -2 L58 6 L28 10 Z" fill="#232733" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
      <path d="M-12 -24 L4 -50 L16 -22 Z" fill="#6b34c9" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
      <path
        d="M-34 8 C-36 -16 -22 -24 -16 -28 L-8 -18 C0 -20 8 -20 16 -18 L26 -28 C34 -22 38 -8 34 12 C28 26 -28 26 -34 8 Z"
        fill="#e61f38"
        stroke="#111"
        strokeWidth="4.8"
        strokeLinejoin="round"
      />
      <path d="M-28 -4 C-12 -10 8 -10 20 -2 C16 10 -16 10 -28 -4 Z" fill="#22252e" stroke="#f7be3b" strokeWidth="3.2" />
      <circle cx="-14" cy="0" r="4" fill="#ffe226" />
      <circle cx="4" cy="0" r="4.5" fill="#ffe226" />
    </g>
  </svg>
);

/**
 * Custom Random Play Trick Van supporting all 3 character liveries verified in video:
 * - phoenix: cream-beige body, crimson cannon, PHOENIX decal, FP·OR plate
 * - yuzuha: pink-cream body, hot-pink cannon, YUZUHA + tanuki decal, FP·FR plate
 * - belle: slate-dark & bright orange Random Play livery, orange cannon + blue megaphone, BELLE&WISE decal, FP·SS plate
 */
export const TrickVanArt: React.FC<{
  firing?: boolean;
  characterId?: CharacterId;
  className?: string;
}> = ({ firing, characterId = 'phoenix', className }) => {
  const skin =
    characterId === 'yuzuha'
      ? {
          bodyTop: '#ffeef5',
          bodyBottom: '#f5bdd4',
          panel: '#ffd9e8',
          cannon: '#ff3ea5',
          horn: '#7b3fe4',
          wingTrim: '#ff3ea5',
          bumper: '#59233b',
          decal: 'YUZUHA',
          decalColor: '#ff2970',
          plate: 'FP·FR',
        }
      : characterId === 'belle'
        ? {
            bodyTop: '#dfe4ef',
            bodyBottom: '#8f9ab2',
            panel: '#c9d1e2',
            cannon: '#ff731a',
            horn: '#2563eb',
            wingTrim: '#ff8a2b',
            bumper: '#d95b16',
            decal: 'BELLE&WISE',
            decalColor: '#ff6a14',
            plate: 'FP·SS',
          }
        : {
            bodyTop: '#f2ece1',
            bodyBottom: '#bfb6a6',
            panel: '#dfd6c5',
            cannon: '#d93226',
            horn: '#3a404f',
            wingTrim: '#ff9114',
            bumper: '#252a36',
            decal: 'PHOENIX',
            decalColor: '#ff551a',
            plate: 'FP·OR',
          };

  const gradId = `vanBody_${characterId}`;

  return (
    <svg viewBox="0 0 340 230" className={className} fill="none">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skin.bodyTop} />
          <stop offset="100%" stopColor={skin.bodyBottom} />
        </linearGradient>
        <linearGradient id="vanGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a4559" />
          <stop offset="100%" stopColor="#12161f" />
        </linearGradient>
        <linearGradient id="headlightCone" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#fff9b8" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#fff9b8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="158" cy="204" rx="128" ry="14" fill="#000" opacity="0.52" />

      {/* Floating Spooky Ghost / Tanuki Buddy */}
      <g className="float-ghost" transform="translate(244, 24)">
        <ellipse cx="34" cy="30" rx="26" ry="24" fill="#ffe875" opacity="0.18" />
        <path
          d="M12 44 C8 20 18 6 34 6 C50 6 58 20 56 44 L49 50 L41 44 L33 50 L24 44 L16 49 Z"
          fill={characterId === 'yuzuha' ? '#ffd6eb' : '#fff3b8'}
          stroke="#111"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        <circle cx="27" cy="25" r="3.2" fill="#111" />
        <circle cx="41" cy="25" r="3.2" fill="#111" />
        <path d="M31 30 Q34 34 37 30" stroke="#111" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      <g className={firing ? '' : 'van-idle'}>
        {/* Rear Roof Megaphone Speaker */}
        <g transform="translate(56, 56) rotate(-14)">
          <path d="M0 18 L34 4 L34 34 L0 24 Z" fill={skin.horn} stroke="#111" strokeWidth="4" strokeLinejoin="round" />
          <ellipse cx="0" cy="21" rx="5" ry="11" fill="#1c2029" stroke="#111" strokeWidth="3.5" />
        </g>

        {/* Roof Main Turret */}
        <g transform={firing ? 'translate(132, 28) rotate(-14)' : 'translate(140, 32) rotate(-8)'}>
          <rect x="8" y="34" width="36" height="20" rx="5" fill="#70798c" stroke="#111" strokeWidth="4" />
          <rect x="0" y="6" width="70" height="32" rx="12" fill={skin.cannon} stroke="#111" strokeWidth="4.5" />
          <ellipse cx="68" cy="22" rx="8" ry="15" fill="#1d2029" stroke="#111" strokeWidth="4" />
          <ellipse cx="68" cy="22" rx="4.5" ry="9" fill={firing ? '#ffe226' : '#ff551a'} />
          {firing && (
            <g transform="translate(74, 22)">
              <path d="M0 -6 L22 -20 L14 -3 L32 0 L14 6 L20 22 L0 8 Z" fill="#ff2ea6" stroke="#111" strokeWidth="3" />
              <path d="M0 -3 L14 -10 L9 0 L18 3 L8 7 L0 4 Z" fill="#ffe226" />
            </g>
          )}
        </g>

        {/* Main Van Body */}
        <path
          d="M32 94 L188 82 L248 124 L268 154 L266 184 L30 184 Z"
          fill={`url(#${gradId})`}
          stroke="#111"
          strokeWidth="5.2"
          strokeLinejoin="round"
        />
        <path d="M36 140 L196 138 L196 178 L34 178 Z" fill={skin.panel} />

        {/* Side Graffiti Emblem */}
        <circle cx="76" cy="158" r="14" fill={skin.decalColor} opacity="0.22" />
        <text
          x="148"
          y="163"
          textAnchor="middle"
          fill={skin.decalColor}
          stroke="#111"
          strokeWidth="2.8"
          paintOrder="stroke"
          fontSize="14"
          fontWeight="900"
          fontFamily="var(--font-display)"
          letterSpacing="0.6"
        >
          {skin.decal}
        </text>

        <rect x="48" y="100" width="56" height="32" rx="5" fill="url(#vanGlass)" stroke="#111" strokeWidth="4" />
        <rect x="114" y="96" width="58" height="34" rx="5" fill="url(#vanGlass)" stroke="#111" strokeWidth="4" />

        {/* Bat Wing Ornament */}
        <path
          d="M46 98 C50 62 80 54 96 72 C106 52 126 52 136 72 C152 54 178 64 182 98 C166 84 150 86 138 98 C126 84 108 84 96 98 C82 86 64 84 46 98 Z"
          fill="#1b1e26"
          stroke={skin.wingTrim}
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {[152, 169, 186, 203].map((cx, i) => (
          <g key={cx} transform={`translate(${cx}, ${83 + i * 0.8})`}>
            <circle cx="0" cy="0" r="7.5" fill="#232733" stroke="#111" strokeWidth="3" />
            <circle cx="1" cy="0" r="4.8" fill="#ffe659" />
          </g>
        ))}

        <polygon points="180,92 214,91 244,124 186,128" fill="url(#vanGlass)" stroke="#111" strokeWidth="4" />
        <text x="186" y="101" fill="#e5ebf5" fontSize="5.6" fontWeight="900" fontFamily="var(--font-tech)">
          RANDOM×PLAY
        </text>

        <polygon points="194,129 248,125 264,148 206,152" fill="#1e222b" stroke="#111" strokeWidth="4" />
        <polygon points="262,150 338,132 338,184 262,166" fill="url(#headlightCone)" />

        <rect x="204" y="152" width="62" height="14" rx="3" fill="#323846" stroke="#111" strokeWidth="3.8" />
        <rect x="206" y="154" width="14" height="9" rx="2" fill="#fff7a8" stroke="#111" strokeWidth="2.5" />
        <rect x="253" y="152" width="13" height="9" rx="2" fill="#fff7a8" stroke="#111" strokeWidth="2.5" />

        <path d="M198 166 L268 164 L266 184 L196 184 Z" fill={skin.bumper} stroke="#111" strokeWidth="4" />
        <g transform="translate(226, 168) rotate(-3)">
          <rect x="0" y="0" width="28" height="12" rx="2" fill="#f2ead8" stroke="#111" strokeWidth="2.2" />
          <text x="14" y="9" textAnchor="middle" fill="#b82525" fontSize="6.8" fontWeight="900" fontFamily="var(--font-tech)">
            {skin.plate}
          </text>
        </g>
      </g>

      {[78, 192].map((wx) => (
        <g key={wx} transform={`translate(${wx}, 184)`}>
          <circle cx="0" cy="0" r="23" fill="#171a22" stroke="#111" strokeWidth="5" />
          <circle cx="0" cy="0" r="14" fill="#4f586b" stroke="#111" strokeWidth="3" />
          <circle cx="4" cy="-3" r="3" fill="#d8ff00" />
        </g>
      ))}
    </svg>
  );
};

/**
 * Dynamic Agent Chain-Assist Dash Silhouette shown on stage when `支援·XXX` cards attack in 连携流!
 */
export const AssistAgentDashArt: React.FC<{
  agent: 'alice' | 'liuyin' | 'anby' | 'yuzuha' | 'phoenix' | 'nekomata' | 'billy';
}> = ({ agent }) => {
  const meta: Record<typeof agent, { name: string; color: string; slash: string }> = {
    anby: { name: 'ANBY · 落雷斩!', color: '#b8f229', slash: '#38e8ff' },
    alice: { name: 'ALICE · 细剑突刺!', color: '#ffe266', slash: '#ff70c8' },
    liuyin: { name: 'DIALYN · 旋音击!', color: '#e9ecf2', slash: '#ff5268' },
    yuzuha: { name: 'YUZUHA · 红伞突进!', color: '#ff4d79', slash: '#ffd226' },
    phoenix: { name: 'PHOENIX · 炽焰连斩!', color: '#ffe226', slash: '#38b6ff' },
    nekomata: { name: 'NEKOMATA · 猫爪乱舞!', color: '#ff3b4e', slash: '#ffe226' },
    billy: { name: 'BILLY · 星徽双枪!', color: '#f4f6fb', slash: '#ff731a' },
  };
  const m = meta[agent];
  return (
    <svg width="210" height="130" viewBox="0 0 210 130" fill="none">
      <path d="M12 96 Q98 22 198 54 Q118 58 36 112 Z" fill={m.slash} stroke="#111" strokeWidth="4" />
      <circle cx="88" cy="64" r="28" fill={m.color} stroke="#111" strokeWidth="4.5" />
      <path d="M72 64 L126 48 L104 82 Z" fill="#171922" />
      <rect x="28" y="92" width="146" height="24" rx="8" fill="#12151e" stroke={m.color} strokeWidth="3" />
      <text x="101" y="108" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="900" fontFamily="var(--font-tech)">
        {m.name}
      </text>
    </svg>
  );
};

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
    case 'crawler':
      return (
        <svg viewBox="0 0 260 230" className={wrapClass} fill="none">
          <ellipse cx="128" cy="206" rx="94" ry="13" fill="#000" opacity="0.52" />
          <g className="enemy-idle-breathe">
            <g className="thruster-flicker">
              <polygon points="186,126 254,162 214,158 242,178 178,144" fill="#4d7cff" opacity="0.88" />
            </g>
            <g transform="translate(24, 108)">
              <path d="M56 8 L92 0 L96 24 L60 30 Z" fill="#e8ecf4" stroke="#111" strokeWidth="4.5" />
              <path d="M58 10 L4 24 L46 24 Z" fill={glow} stroke="#111" strokeWidth="3.5" />
              <path d="M62 18 L8 36 L52 33 Z" fill={glow} stroke="#111" strokeWidth="3.5" />
            </g>
            <path d="M92 92 C98 62 142 56 168 72 L182 126 L122 142 L88 118 Z" fill="#eef2f8" stroke="#111" strokeWidth="5" />
            <g transform="translate(154, 52)">
              <circle cx="0" cy="0" r="28" fill="#eef2f8" stroke="#111" strokeWidth="5" />
              <circle cx="-6" cy="-2" r="16" fill={glow} stroke="#111" strokeWidth="4" />
              <circle cx="-8" cy="-2" r="6" fill="#232733" />
            </g>
          </g>
          <path d="M44 176 C44 162 60 156 84 156 L184 152 C204 152 216 166 212 184 L204 198 L48 198 Z" fill="#566073" stroke="#111" strokeWidth="5" />
        </svg>
      );

    case 'saw_mech':
      return (
        <svg viewBox="0 0 260 230" className={wrapClass} fill="none">
          <ellipse cx="136" cy="208" rx="92" ry="14" fill="#ff551a" opacity="0.28" />
          <g transform="translate(92, 176)">
            <circle cx="0" cy="0" r="24" fill="#3b2622" stroke="#111" strokeWidth="5" />
            <circle cx="0" cy="0" r="14" fill="#ff5e1a" stroke="#111" strokeWidth="3.5" />
          </g>
          <g className="enemy-idle-breathe">
            <path d="M72 48 L142 36 L166 86 L126 124 L76 116 Z" fill="#262b36" stroke="#111" strokeWidth="5" />
            <rect x="94" y="34" width="36" height="18" rx="5" fill="#eef2f8" stroke="#111" strokeWidth="4" />
            <rect x="98" y="40" width="18" height="6" rx="2" fill={hit ? '#ff2ea6' : '#57ff57'} />
            <g transform="translate(194, 172)">
              <g className="saw-spin">
                <circle cx="0" cy="0" r="32" fill="#cdd5e3" stroke="#111" strokeWidth="5" strokeDasharray="10 5" />
                <circle cx="0" cy="0" r="21" fill="#525b70" stroke="#111" strokeWidth="3.5" />
                <circle cx="0" cy="0" r="8" fill="#ff6a14" stroke="#111" strokeWidth="2.5" />
              </g>
            </g>
          </g>
        </svg>
      );

    case 'heavy_trooper':
      return (
        <svg viewBox="0 0 260 230" className={wrapClass} fill="none">
          <ellipse cx="128" cy="206" rx="72" ry="12" fill="#000" opacity="0.52" />
          <path d="M98 152 L126 152 L130 198 L88 202 Z" fill="#232733" stroke="#111" strokeWidth="5" />
          <g className="enemy-idle-breathe">
            <g transform="translate(136, 26) rotate(22)">
              <rect x="0" y="0" width="54" height="106" rx="16" fill="#3a4252" stroke="#111" strokeWidth="5" />
            </g>
            <path d="M78 58 L148 52 L166 158 L72 156 Z" fill="#353d47" stroke="#111" strokeWidth="5" />
            <path d="M82 44 C86 30 116 30 124 46 L128 66 L78 66 Z" fill="#252a34" stroke="#111" strokeWidth="4.5" />
            <rect x="82" y="48" width="22" height="7" rx="2" fill={glow} />
          </g>
        </svg>
      );

    case 'tall_builder':
      return (
        <svg viewBox="0 0 260 230" className={wrapClass} fill="none">
          <ellipse cx="128" cy="206" rx="78" ry="12" fill="#000" opacity="0.5" />
          <path d="M96 132 L78 200 L106 200 L118 138 Z" fill="#dce3ef" stroke="#111" strokeWidth="5" />
          <path d="M134 132 L152 200 L180 200 L158 138 Z" fill="#dce3ef" stroke="#111" strokeWidth="5" />
          <g className="enemy-idle-breathe">
            <rect x="80" y="38" width="76" height="102" rx="10" fill="#2c3240" stroke="#111" strokeWidth="5" />
            <rect x="138" y="26" width="44" height="108" rx="14" fill="#ff621f" stroke="#111" strokeWidth="5" />
            <path d="M142 46 L178 36 M142 68 L178 58 M142 90 L178 80" stroke="#ffe226" strokeWidth="8" />
            <rect x="70" y="50" width="58" height="30" rx="6" fill="#525b70" stroke="#111" strokeWidth="4.5" />
            <circle cx="92" cy="65" r="6" fill={glow} />
          </g>
        </svg>
      );

    case 'rail_hound':
      return (
        <svg viewBox="0 0 270 230" className={wrapClass} fill="none">
          <ellipse cx="136" cy="204" rx="104" ry="13" fill="#000" opacity="0.52" />
          <g className="enemy-idle-breathe">
            <g transform="translate(36, 40)">
              <path d="M0 10 L132 6 L138 28 L24 30 L12 42 L0 36 Z" fill="#eef2f8" stroke="#111" strokeWidth="5" />
              <rect x="18" y="15" width="76" height="7" rx="2" fill="#3b82f6" />
            </g>
            <path d="M78 104 C108 78 164 74 202 104 L218 136 L154 156 L92 142 Z" fill="#3d4454" stroke="#111" strokeWidth="5" />
            <path d="M48 112 L86 90 L98 122 L62 132 Z" fill="#eef2f8" stroke="#111" strokeWidth="4.8" />
            <circle cx="72" cy="108" r="5.5" fill={hit ? '#ff2ea6' : '#38bdf8'} stroke="#111" strokeWidth="2" />
            <path d="M142 118 L206 146 L146 188 L116 198 L148 202 L222 154 L168 110 Z" fill="#dce3ef" stroke="#111" strokeWidth="5" />
          </g>
        </svg>
      );

    case 'biped_walker':
      return (
        <svg viewBox="0 0 260 230" className={wrapClass} fill="none">
          <ellipse cx="132" cy="206" rx="78" ry="12" fill="#000" opacity="0.5" />
          <path d="M108 126 L84 156 L108 194 L126 194 L104 156 L126 130 Z" fill="#3a3659" stroke="#111" strokeWidth="4.8" />
          <path d="M144 126 L118 158 L146 200 L166 200 L142 158 L166 130 Z" fill="#4f487a" stroke="#111" strokeWidth="5" />
          <g className="enemy-idle-breathe">
            <path d="M68 104 L182 54 L208 68 L168 122 L96 132 Z" fill="#56389e" stroke="#111" strokeWidth="5" />
            <path d="M98 62 L212 24 L198 54 L112 82 Z" fill="#eef2f8" stroke="#111" strokeWidth="4.5" />
            <circle cx="88" cy="108" r="7" fill={glow} stroke="#111" strokeWidth="2.5" />
          </g>
        </svg>
      );

    case 'winged_boss':
      return (
        <svg viewBox="0 0 280 240" className={wrapClass} fill="none">
          <ellipse cx="140" cy="216" rx="88" ry="13" fill="#a23bff" opacity="0.32" />
          <g className="enemy-boss-hover">
            <g className="wing-flap">
              <path d="M126 78 L28 24 L54 92 L18 118 L112 114 Z" fill="#eef2fa" stroke="#111" strokeWidth="4.8" strokeLinejoin="round" />
              <path d="M154 78 L252 24 L226 92 L262 118 L168 114 Z" fill="#eef2fa" stroke="#111" strokeWidth="4.8" strokeLinejoin="round" />
            </g>
            <path d="M118 128 C108 164 96 184 82 198 M140 132 L140 206 M162 128 C172 164 184 184 198 198" stroke="#e0245e" strokeWidth="6" strokeLinecap="round" />
            <polygon points="140,32 176,78 158,138 122,138 104,78" fill="#3a205e" stroke="#111" strokeWidth="5.2" strokeLinejoin="round" />
            <circle cx="140" cy="84" r="14" fill={hit ? '#ffe226' : '#ff2ea6'} stroke="#111" strokeWidth="3.8" />
          </g>
        </svg>
      );
  }
};
