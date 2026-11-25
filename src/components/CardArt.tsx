import React from 'react';
import type { CardId } from '../types/game';

interface CardArtProps {
  cardId: CardId;
  className?: string;
}

/**
 * Hand-crafted ZZZ street-graffiti sticker SVG artwork for all 16 cards
 * (9 飞弹 + 7 通用), inspired directly by the in-game catalog motifs:
 * thick comic ink outlines (#111), neon high-contrast fills, dynamic sparks.
 */
export const CardArt: React.FC<CardArtProps> = ({ cardId, className }) => {
  switch (cardId) {
    // 1. 飞弹连射: 3 cartoon missiles diving down-right with pink/yellow spiky exhaust
    case 'missile_salvo':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Upper back missile */}
          <g transform="translate(56, 12) rotate(24)">
            <path d="M2 14 L-12 6 L-6 18 L-14 26 L2 24 Z" fill="#ff2da6" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M0 16 L-7 13 L-3 20 Z" fill="#ffe138" />
            <path d="M4 10 C22 6 42 10 54 20 C42 30 22 32 4 28 Z" fill="#4e5563" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
            <ellipse cx="36" cy="20" rx="4" ry="6" fill="#111" />
            <circle cx="37" cy="18" r="1.8" fill="#ff5ac4" />
          </g>
          {/* Lower back missile */}
          <g transform="translate(18, 42) rotate(26)">
            <path d="M2 14 L-12 6 L-6 18 L-14 26 L2 24 Z" fill="#a84dff" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M4 10 C20 7 36 10 46 19 C36 28 20 30 4 26 Z" fill="#464d59" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
          </g>
          {/* Main foreground black missile */}
          <g transform="translate(40, 26) rotate(26)">
            {/* Flame burst */}
            <path d="M6 20 L-22 2 L-10 22 L-28 32 L-8 36 L-18 52 L8 38 Z" fill="#ff2da6" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M6 23 L-12 12 L-4 26 L-15 33 L4 35 Z" fill="#ffe63b" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
            {/* Body */}
            <path d="M8 14 C34 4 64 12 82 32 C62 49 32 52 8 42 Z" fill="#17191f" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
            {/* Shine */}
            <path d="M22 18 C38 14 54 18 65 26" stroke="#535c6e" strokeWidth="4" strokeLinecap="round" />
            {/* Neon pink eye */}
            <ellipse cx="55" cy="34" rx="7" ry="10" transform="rotate(-14 55 34)" fill="#ff3eb5" stroke="#111" strokeWidth="3" />
            <ellipse cx="57" cy="32" rx="3" ry="5" fill="#fff" />
          </g>
        </svg>
      );

    // 2. 动能积蓄: Grinning black warhead flying left through 3 magenta-purple energy rings
    case 'kinetic_charge':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Back purple ring */}
          <ellipse cx="118" cy="60" rx="12" ry="24" stroke="#111" strokeWidth="11" />
          <ellipse cx="118" cy="60" rx="12" ry="24" stroke="#9b34ff" strokeWidth="5" />
          {/* Mid magenta-purple ring */}
          <ellipse cx="99" cy="60" rx="16" ry="34" stroke="#111" strokeWidth="12" />
          <ellipse cx="99" cy="60" rx="16" ry="34" stroke="#d82fff" strokeWidth="6" />
          {/* Front hot-pink ring back half */}
          <path d="M76 20 C90 20 98 38 98 60 C98 82 90 100 76 100" stroke="#111" strokeWidth="14" strokeLinecap="round" />
          <path d="M76 20 C90 20 98 38 98 60 C98 82 90 100 76 100" stroke="#ff2ea6" strokeWidth="7" strokeLinecap="round" />
          {/* Warhead flying left */}
          <path d="M90 36 C60 32 34 44 16 64 C34 82 60 90 90 82 Z" fill="#171920" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path d="M74 44 C56 42 40 48 30 56" stroke="#485163" strokeWidth="3.5" strokeLinecap="round" />
          {/* Pink glowing eye */}
          <circle cx="48" cy="61" r="9.5" fill="#ff2ea6" stroke="#111" strokeWidth="3.5" />
          <circle cx="46" cy="60" r="4" fill="#111" />
          <circle cx="44" cy="58" r="2" fill="#fff" />
          {/* Toothy grin */}
          <path d="M52 76 L72 68 L69 81 Z" fill="#fff" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
          <path d="M59 74 L60 79 M65 71 L66 79" stroke="#111" strokeWidth="2.2" />
          {/* Front hot-pink ring front half */}
          <path d="M76 20 C62 20 55 38 55 60 C55 82 62 100 76 100" stroke="#111" strokeWidth="13" strokeLinecap="round" />
          <path d="M76 20 C62 20 55 38 55 60 C55 82 62 100 76 100" stroke="#ff40b5" strokeWidth="6.5" strokeLinecap="round" />
          {/* Energy dots */}
          <circle cx="137" cy="56" r="5" fill="#d435ff" stroke="#111" strokeWidth="3" />
          <circle cx="114" cy="24" r="4" fill="#ff40b5" stroke="#111" strokeWidth="2.5" />
          <circle cx="122" cy="95" r="4" fill="#9b34ff" stroke="#111" strokeWidth="2.5" />
        </svg>
      );

    // 3. 汇能指令: Bold yellow arrow wrapped in neon mint-green jagged pulse waves
    case 'energy_directive':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Bold yellow arrow */}
          <path
            d="M22 68 L84 42 L78 24 L138 46 L94 94 L89 75 L28 96 Z"
            fill="#ffe226"
            stroke="#111"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Inner highlight */}
          <path d="M35 72 L88 50 L121 49" stroke="#fff7a8" strokeWidth="4" strokeLinecap="round" />
          {/* Jagged neon green pulse waves */}
          <path
            d="M46 28 L58 72 L70 30 L80 88 L93 26 L104 82 L114 40 L120 66"
            stroke="#111"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M46 28 L58 72 L70 30 L80 88 L93 26 L104 82 L114 40 L120 66"
            stroke="#32ff7e"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M52 46 L58 68 L69 36 L80 80 L93 34 L103 74"
            stroke="#b8ffd0"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // 4. 额外收获: Cartoon warhead chomping a chunky gold coin with pink/orange impact burst
    case 'extra_harvest':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Impact burst behind */}
          <path
            d="M84 14 L94 34 L118 22 L106 46 L132 54 L108 68 L120 96 L94 82 L80 106 L72 80 L48 92 L62 66 Z"
            fill="#ff2ea6"
            stroke="#111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Chunky tilted gold coin on right */}
          <g transform="translate(106, 62) rotate(14)">
            <ellipse cx="6" cy="4" rx="26" ry="34" fill="#b36500" stroke="#111" strokeWidth="5" />
            <ellipse cx="0" cy="0" rx="26" ry="34" fill="#ffc926" stroke="#111" strokeWidth="5" />
            <ellipse cx="0" cy="0" rx="17" ry="23" fill="#ffe25c" stroke="#111" strokeWidth="3" />
            <path d="M-4 -10 L4 -10 L4 12 L-4 12 Z" fill="#d97b00" />
          </g>
          {/* Black grinning warhead chomping coin from left */}
          <g transform="translate(22, 24) rotate(8)">
            <path
              d="M10 18 C36 6 66 12 82 32 L64 44 L80 58 C62 72 32 72 10 56 C4 44 4 30 10 18 Z"
              fill="#171920"
              stroke="#111"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* Back spiky pink flame */}
            <path d="M8 24 L-12 14 L-2 34 L-14 48 L8 46 Z" fill="#ff7c1f" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
            {/* Eye */}
            <ellipse cx="46" cy="30" rx="8" ry="10" fill="#ff40b5" stroke="#111" strokeWidth="3.5" />
            <circle cx="49" cy="29" r="3.5" fill="#fff" />
            {/* Sharp white teeth */}
            <path d="M58 40 L67 44 L59 50 L68 56 L55 57 Z" fill="#fff" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        </svg>
      );

    // 5. 追击指令: Tilted 10000 wanted poster flanked by 3 orange gears
    case 'pursuit_directive':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Left gear */}
          <g transform="translate(36, 74)">
            <circle cx="0" cy="0" r="18" fill="#ff551a" stroke="#111" strokeWidth="4.5" strokeDasharray="7 5" />
            <circle cx="0" cy="0" r="14" fill="#ff551a" stroke="#111" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="5.5" fill="#1c222b" stroke="#111" strokeWidth="3" />
          </g>
          {/* Right top gear */}
          <g transform="translate(120, 44)">
            <circle cx="0" cy="0" r="17" fill="#ff551a" stroke="#111" strokeWidth="4.5" strokeDasharray="7 5" />
            <circle cx="0" cy="0" r="13" fill="#ff551a" stroke="#111" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="5" fill="#1c222b" stroke="#111" strokeWidth="3" />
          </g>
          {/* Right bottom gear */}
          <g transform="translate(118, 82)">
            <circle cx="0" cy="0" r="15" fill="#ff7b1a" stroke="#111" strokeWidth="4.5" strokeDasharray="6 5" />
            <circle cx="0" cy="0" r="11" fill="#ff7b1a" stroke="#111" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="4.5" fill="#1c222b" stroke="#111" strokeWidth="3" />
          </g>
          {/* Tilted wanted poster */}
          <g transform="translate(46, 18) rotate(-7)">
            <rect x="0" y="0" width="68" height="84" rx="4" fill="#e8e2d5" stroke="#111" strokeWidth="5" />
            <rect x="10" y="10" width="48" height="44" fill="#5e6573" stroke="#111" strokeWidth="3.5" />
            {/* Silhouette head */}
            <path d="M22 54 L24 38 C24 27 44 27 44 38 L46 54 Z" fill="#181a20" />
            <rect x="26" y="21" width="16" height="16" rx="3" fill="#181a20" />
            <rect x="29" y="27" width="4" height="3" fill="#ff3030" />
            <rect x="35" y="27" width="4" height="3" fill="#ff3030" />
            {/* 10000 bounty text */}
            <text
              x="34"
              y="73"
              textAnchor="middle"
              fill="#111"
              fontSize="15"
              fontWeight="900"
              fontFamily="Chakra Petch, sans-serif"
            >
              10000
            </text>
          </g>
        </svg>
      );

    // 6. 伤能转换: Two grinning missiles bursting through yellow/magenta smoke cloud
    case 'damage_convert':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Magenta-yellow comic smoke/blast cloud */}
          <path
            d="M28 76 C14 66 18 42 36 40 C40 20 72 14 88 26 C110 18 134 32 130 54 C144 68 132 94 110 92 C98 106 66 106 54 94 C36 98 22 88 28 76 Z"
            fill="#ff2ea6"
            stroke="#111"
            strokeWidth="5"
          />
          <path
            d="M42 74 C32 64 36 46 50 44 C56 30 82 26 94 38 C110 34 122 48 116 64 C122 76 110 88 94 84 C82 94 58 92 42 74 Z"
            fill="#ffe226"
            stroke="#111"
            strokeWidth="3.5"
          />
          {/* Gray smoke puffs */}
          <circle cx="38" cy="78" r="14" fill="#9ea6b3" stroke="#111" strokeWidth="4" />
          <circle cx="118" cy="82" r="12" fill="#9ea6b3" stroke="#111" strokeWidth="4" />
          {/* Big top warhead charging right */}
          <g transform="translate(42, 26) rotate(-6)">
            <path d="M6 16 C32 6 62 12 78 30 C62 48 32 52 6 42 Z" fill="#171920" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
            {/* Crescent white eye */}
            <path d="M44 20 C52 18 56 26 52 32 C47 28 45 24 44 20 Z" fill="#fff" />
            {/* Sawtooth grin */}
            <path d="M36 37 L64 35 L58 46 L38 44 Z" fill="#fff" stroke="#111" strokeWidth="2.5" />
            <path d="M44 37 L44 44 M51 36 L51 45 M58 36 L57 45" stroke="#111" strokeWidth="2" />
          </g>
          {/* Smaller bottom warhead */}
          <g transform="translate(58, 68) rotate(8)">
            <path d="M4 10 C22 4 42 8 52 20 C42 30 22 32 4 26 Z" fill="#232730" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
            <circle cx="36" cy="18" r="3.5" fill="#ffe226" />
          </g>
        </svg>
      );

    // 7. 精准积蓄: Green sniper scope/radar with red center dot and 4 red corner lock triangles
    case 'precision_charge':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Outer red lock chevrons */}
          <path d="M34 18 L52 22 L40 36 Z" fill="#ff2e3b" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M126 18 L108 22 L120 36 Z" fill="#ff2e3b" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M34 102 L52 98 L40 84 Z" fill="#ff2e3b" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M126 102 L108 98 L120 84 Z" fill="#ff2e3b" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Scope body */}
          <circle cx="80" cy="60" r="39" fill="#32d957" stroke="#111" strokeWidth="5.5" />
          {/* Dark green target silhouette inside */}
          <path d="M56 84 L56 54 L66 54 L66 42 L76 42 L76 50 L88 46 L88 60 L102 60 L102 84 Z" fill="#187a32" />
          {/* Crosshairs */}
          <line x1="80" y1="22" x2="80" y2="98" stroke="#c8ffd4" strokeWidth="3" strokeDasharray="6 4" />
          <line x1="42" y1="60" x2="118" y2="60" stroke="#c8ffd4" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="80" cy="60" r="19" stroke="#111" strokeWidth="3" strokeDasharray="8 5" />
          {/* Red target bullseye dot */}
          <circle cx="80" cy="60" r="6" fill="#ff2e3b" stroke="#111" strokeWidth="3" />
        </svg>
      );

    // 8. 无尽火力: Rising orange-yellow cartoon mushroom cloud with magenta eyes
    case 'endless_firepower':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Dark smoke base */}
          <path
            d="M20 98 C24 78 44 74 56 82 C66 72 94 72 104 82 C118 74 136 80 140 98 Z"
            fill="#171920"
            stroke="#111"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Rising fireball mushroom cloud */}
          <path
            d="M44 86 C26 78 24 52 44 46 C44 24 72 14 86 24 C104 14 126 30 118 48 C136 56 132 82 112 86 Z"
            fill="#ff6a14"
            stroke="#111"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Bright yellow core */}
          <path
            d="M56 82 C44 74 48 54 62 52 C66 36 94 36 98 52 C112 56 114 76 100 82 Z"
            fill="#ffe026"
            stroke="#111"
            strokeWidth="3.5"
          />
          {/* Pair of vertical magenta eyes */}
          <ellipse cx="71" cy="62" rx="5.5" ry="10" fill="#ff1e90" stroke="#111" strokeWidth="3" />
          <ellipse cx="89" cy="62" rx="5.5" ry="10" fill="#ff1e90" stroke="#111" strokeWidth="3" />
          <circle cx="71" cy="59" r="2" fill="#fff" />
          <circle cx="89" cy="59" r="2" fill="#fff" />
          {/* Flying sparks */}
          <circle cx="30" cy="34" r="5" fill="#ff9f1a" stroke="#111" strokeWidth="3" />
          <circle cx="132" cy="30" r="4.5" fill="#ffe026" stroke="#111" strokeWidth="3" />
        </svg>
      );

    // 9. 蓄势技巧: Tilted red-white bullseye hit by 3 converging cyan-green arrows
    case 'momentum_technique':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Left impact accents */}
          <path d="M26 36 L44 48 L30 56 Z" fill="#32ff7e" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M24 78 L44 72 L34 90 Z" fill="#ff3b2f" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Concentric red-white target */}
          <g transform="translate(66, 60) rotate(-12)">
            <ellipse cx="0" cy="0" rx="34" ry="38" fill="#ff3b2f" stroke="#111" strokeWidth="5.5" />
            <ellipse cx="0" cy="0" rx="22" ry="25" fill="#fff6eb" stroke="#111" strokeWidth="4" />
            <ellipse cx="0" cy="0" rx="10" ry="12" fill="#ff3b2f" stroke="#111" strokeWidth="3.5" />
          </g>
          {/* 3 converging mint-cyan arrows from right */}
          <g stroke="#111" strokeWidth="4.5" strokeLinejoin="round">
            {/* Top arrow */}
            <path d="M136 22 L106 38 L112 45 L84 48 L100 24 L104 31 L130 14 Z" fill="#42f59b" />
            {/* Mid arrow */}
            <path d="M142 56 L108 58 L109 67 L78 60 L108 48 L108 55 L142 50 Z" fill="#38e8ff" />
            {/* Bottom arrow */}
            <path d="M134 96 L104 82 L100 90 L84 68 L113 70 L108 77 L138 88 Z" fill="#42f59b" />
          </g>
        </svg>
      );

    // 10. 强力打击: Graffiti magenta-red clenched fist punching up-right with cyan/orange flame sweep
    case 'power_strike':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Jagged white comic burst */}
          <path
            d="M28 84 L42 64 L22 50 L50 48 L48 22 L72 38 L94 18 L96 42 L124 38 L106 60 L122 86 L90 78 L72 100 L60 76 Z"
            fill="#fff"
            stroke="#111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Clenched graffiti fist */}
          <path
            d="M48 34 L62 28 L74 32 L86 28 L102 36 L106 66 L86 78 L52 74 L44 56 Z"
            fill="#ef2954"
            stroke="#111"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Knuckle lines */}
          <path d="M62 32 L60 52 M74 34 L73 54 M86 32 L86 52 M50 56 L92 56" stroke="#111" strokeWidth="4" strokeLinecap="round" />
          {/* Curved cyan-orange energy sweep */}
          <path
            d="M68 92 C92 92 114 78 128 52 C126 78 110 102 74 104 Z"
            fill="#ff6a1a"
            stroke="#111"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="88" cy="86" r="6" fill="#2ee8d6" stroke="#111" strokeWidth="3" />
          <circle cx="101" cy="79" r="5.5" fill="#2ee8d6" stroke="#111" strokeWidth="3" />
          <circle cx="112" cy="69" r="5" fill="#2ee8d6" stroke="#111" strokeWidth="3" />
        </svg>
      );

    // 11. 抢占先机: Forward-punching red-orange fist with yellow starburst & tiny peeking eyes
    case 'first_strike':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Sharp yellow/orange/pink explosion starburst */}
          <path
            d="M80 10 L92 32 L124 18 L112 44 L144 54 L116 68 L134 96 L100 84 L82 108 L68 84 L32 96 L48 68 L18 54 L48 44 L36 18 L66 32 Z"
            fill="#ffe226"
            stroke="#111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M80 22 L90 38 L114 30 L106 48 L128 56 L106 66 L116 86 L92 78 L80 94 L68 78 L44 86 L54 66 L34 56 L56 48 L48 30 L70 38 Z"
            fill="#ff5c1a"
            stroke="#111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Fist punching straight forward */}
          <path
            d="M46 46 C48 30 68 26 84 30 C102 32 114 44 114 62 C114 78 98 86 78 86 L52 84 C44 76 44 60 46 46 Z"
            fill="#ff3b24"
            stroke="#111"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Hollow under knuckles with tiny cute eyes */}
          <path d="M68 58 C68 48 92 48 94 60 L92 74 L68 74 Z" fill="#181b22" stroke="#111" strokeWidth="3.5" />
          <circle cx="76" cy="62" r="3" fill="#ffe226" />
          <circle cx="86" cy="62" r="3" fill="#ffe226" />
          <circle cx="74" cy="68" r="2" fill="#38e8ff" />
          <circle cx="88" cy="68" r="2" fill="#38e8ff" />
        </svg>
      );

    // 12. 金币打击: Glossy tilted gold coin with bold "1" erupting from spiky comic flash
    case 'coin_strike':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Spiky flash */}
          <path
            d="M68 14 L78 36 L104 20 L92 46 L124 52 L96 70 L114 96 L82 82 L64 106 L58 78 L24 84 L46 60 L22 36 L54 42 Z"
            fill="#ff6b2b"
            stroke="#111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path d="M62 24 L70 42 L88 32 L78 52 L44 54 L52 38 Z" fill="#fff" />
          {/* Tilted gold coin */}
          <g transform="translate(86, 62) rotate(18)">
            <ellipse cx="6" cy="5" rx="30" ry="34" fill="#b86b00" stroke="#111" strokeWidth="5" />
            <ellipse cx="0" cy="0" rx="30" ry="34" fill="#ffd226" stroke="#111" strokeWidth="5" />
            <ellipse cx="0" cy="0" rx="21" ry="24" fill="#ffe866" stroke="#111" strokeWidth="3" />
            <text
              x="0"
              y="11"
              textAnchor="middle"
              fill="#c96d00"
              stroke="#111"
              strokeWidth="2"
              fontSize="32"
              fontWeight="900"
              fontFamily="Bangers, sans-serif"
            >
              1
            </text>
          </g>
          {/* Pink shards */}
          <path d="M36 96 L48 88 L46 102 Z" fill="#ff2ea6" stroke="#111" strokeWidth="3" />
          <path d="M124 28 L138 24 L132 38 Z" fill="#ff2ea6" stroke="#111" strokeWidth="3" />
        </svg>
      );

    // 13. 升值打击: Lime-green oval badge with circular chasing cycle arrows & 4 red spikes
    case 'appreciate_strike':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* 4 diagonal red spikes */}
          <path d="M26 22 L54 34 L38 50 Z" fill="#ff2e3b" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
          <path d="M134 22 L106 34 L122 50 Z" fill="#ff2e3b" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
          <path d="M26 98 L54 86 L38 70 Z" fill="#ff2e3b" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
          <path d="M134 98 L106 86 L122 70 Z" fill="#ff2e3b" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
          {/* Yellow-lime oval badge */}
          <ellipse cx="80" cy="60" rx="44" ry="36" fill="#d9ff26" stroke="#111" strokeWidth="5.5" />
          <ellipse cx="80" cy="60" rx="24" ry="19" fill="#ff2ea6" stroke="#111" strokeWidth="4" />
          {/* Two chasing green cycle arrows */}
          <path
            d="M52 54 C54 36 86 30 100 44 L108 38 L106 58 L86 55 L92 50 C82 42 64 44 62 56 Z"
            fill="#2be866"
            stroke="#111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M108 66 C106 84 74 90 60 76 L52 82 L54 62 L74 65 L68 70 C78 78 96 76 98 64 Z"
            fill="#2be866"
            stroke="#111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    // 14. 升级补丁: Yellow sunglasses star flexing bicep over UP graffiti & pink burst
    case 'upgrade_patch':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Pink jagged comic burst */}
          <path
            d="M80 12 L94 34 L126 24 L112 50 L138 68 L108 78 L116 104 L86 90 L66 108 L58 82 L26 86 L46 60 L28 34 L60 40 Z"
            fill="#ff3eb5"
            stroke="#111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Background pale purple UP letters */}
          <text
            x="80"
            y="88"
            textAnchor="middle"
            fill="#c9a0ff"
            stroke="#111"
            strokeWidth="3"
            fontSize="44"
            fontWeight="900"
            fontFamily="Bangers, sans-serif"
            letterSpacing="4"
          >
            UP
          </text>
          {/* Yellow 5-point star mascot */}
          <path
            d="M80 20 L89 44 L115 44 L94 59 L102 84 L80 69 L58 84 L66 59 L45 44 L71 44 Z"
            fill="#ffe226"
            stroke="#111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Cool sunglasses */}
          <path d="M64 48 L78 50 L75 59 L63 57 Z" fill="#111" />
          <path d="M96 48 L82 50 L85 59 L97 57 Z" fill="#111" />
          <line x1="77" y1="51" x2="83" y2="51" stroke="#111" strokeWidth="3" />
          <path d="M74 63 Q80 67 86 63" stroke="#111" strokeWidth="2.8" strokeLinecap="round" />
          {/* Crisp white 4-point sparkles */}
          <path d="M36 26 L39 33 L46 36 L39 39 L36 46 L33 39 L26 36 L33 33 Z" fill="#fff" stroke="#111" strokeWidth="2" />
          <path d="M126 84 L128 89 L133 91 L128 93 L126 98 L124 93 L119 91 L124 89 Z" fill="#fff" stroke="#111" strokeWidth="2" />
        </svg>
      );

    // 15. 晋升激励: Neon-green diamond sticker with heavy 3D shadow and bold TOP graffiti
    case 'promotion_boost':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Flanking spikes */}
          <path d="M22 46 L46 54 L28 66 Z" fill="#ff3b7c" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M138 54 L114 48 L132 70 Z" fill="#ffe226" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Heavy black 3D drop block */}
          <polygon points="84,22 132,58 84,104 36,68" fill="#111" />
          {/* Neon green tilted prism */}
          <polygon points="78,16 126,52 78,96 30,60" fill="#32ff6a" stroke="#111" strokeWidth="5.5" strokeLinejoin="round" />
          <polygon points="78,24 116,52 78,86 40,58" fill="#7aff9b" opacity="0.4" />
          {/* Bold TOP graffiti */}
          <text
            x="78"
            y="66"
            textAnchor="middle"
            transform="rotate(-12 78 58)"
            fill="#111"
            stroke="#ffe226"
            strokeWidth="2.5"
            paintOrder="stroke"
            fontSize="34"
            fontWeight="900"
            fontFamily="Bangers, sans-serif"
            letterSpacing="2"
          >
            TOP
          </text>
        </svg>
      );

    // 16. 幻化复刻: Cute-spooky lavender bedsheet ghost facing left with magenta aura & spikes
    case 'phantom_copy':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Magenta shadow silhouette on right */}
          <path
            d="M84 22 C110 22 126 42 124 72 L128 96 L112 88 L98 98 L84 88 Z"
            fill="#ff2ea6"
            stroke="#111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Left pink spikes */}
          <path d="M24 44 L44 50 L30 62 Z" fill="#ff66c4" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M26 74 L44 68 L36 86 Z" fill="#ff2ea6" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Lavender bedsheet ghost */}
          <path
            d="M52 94 L46 72 C44 42 60 22 82 22 C104 22 114 40 112 68 L116 94 L100 84 L86 96 L70 84 Z"
            fill="#b8b5ff"
            stroke="#111"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Highlight */}
          <path d="M62 38 C68 30 78 28 88 30" stroke="#e5e4ff" strokeWidth="4" strokeLinecap="round" />
          {/* Quirky asymmetric eyes & wincing mouth */}
          <ellipse cx="66" cy="54" rx="5.5" ry="8" fill="#171920" />
          <ellipse cx="84" cy="52" rx="4.5" ry="6.5" fill="#171920" />
          <circle cx="64" cy="51" r="2" fill="#fff" />
          <circle cx="83" cy="50" r="1.7" fill="#fff" />
          <path d="M66 69 Q74 63 82 70" stroke="#171920" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
  }
};
