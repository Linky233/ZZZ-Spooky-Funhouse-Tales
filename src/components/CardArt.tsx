import React from 'react';
import type { CardId } from '../types/game';

interface CardArtProps {
  cardId: CardId;
  className?: string;
}

/**
 * Polished ZZZ street-graffiti sticker SVG artwork for all 16 cards
 * (9 飞弹 + 7 通用) with cel-shaded specular highlights, comic bursts,
 * and subtle ambient SVG animations.
 */
export const CardArt: React.FC<CardArtProps> = ({ cardId, className }) => {
  switch (cardId) {
    // 1. 飞弹连射: 3 cartoon missiles diving down-right with neon pink/yellow spiky exhaust & speed lines
    case 'missile_salvo':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Comic speed lines */}
          <path d="M12 18 L34 28 M8 36 L26 44 M118 14 L142 26" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
          {/* Upper back missile */}
          <g transform="translate(56, 10) rotate(24)">
            <path d="M2 14 L-14 5 L-6 18 L-16 27 L2 24 Z" fill="#ff2da6" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
            <path d="M0 16 L-7 13 L-3 20 Z" fill="#ffe138" />
            <path d="M4 10 C22 6 42 10 54 20 C42 30 22 32 4 28 Z" fill="#525a6b" stroke="#111" strokeWidth="4.2" strokeLinejoin="round" />
            <path d="M14 14 C26 12 36 14 44 18" stroke="#8590a6" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="36" cy="20" rx="4" ry="6" fill="#111" />
            <circle cx="37" cy="18" r="2" fill="#ff5ac4" />
          </g>
          {/* Lower back missile */}
          <g transform="translate(16, 44) rotate(26)">
            <path d="M2 14 L-13 6 L-6 18 L-15 26 L2 24 Z" fill="#a84dff" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
            <path d="M4 10 C20 7 36 10 46 19 C36 28 20 30 4 26 Z" fill="#464d59" stroke="#111" strokeWidth="4.2" strokeLinejoin="round" />
            <ellipse cx="30" cy="18" rx="3.5" ry="5" fill="#ff3eb5" stroke="#111" strokeWidth="2" />
          </g>
          {/* Main foreground black warhead */}
          <g transform="translate(40, 25) rotate(26)">
            <path
              d="M6 20 L-26 0 L-10 22 L-30 32 L-8 36 L-20 54 L8 38 Z"
              fill="#ff2da6"
              stroke="#111"
              strokeWidth="4.8"
              strokeLinejoin="round"
            />
            <path d="M6 23 L-14 11 L-4 26 L-16 33 L4 35 Z" fill="#ffe63b" stroke="#111" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M8 14 C34 4 66 12 84 32 C64 50 32 52 8 42 Z" fill="#17191f" stroke="#111" strokeWidth="5.2" strokeLinejoin="round" />
            {/* Tail fins */}
            <path d="M8 14 L-2 6 L16 11 Z" fill="#3a4152" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M8 42 L-2 50 L16 45 Z" fill="#3a4152" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
            {/* Glossy shine */}
            <path d="M22 18 C38 14 54 18 66 26" stroke="#647087" strokeWidth="4" strokeLinecap="round" />
            {/* Neon pink eye */}
            <ellipse cx="56" cy="34" rx="7.5" ry="10.5" transform="rotate(-14 56 34)" fill="#ff3eb5" stroke="#111" strokeWidth="3.2" />
            <ellipse cx="58" cy="31.5" rx="3.2" ry="5.2" fill="#fff" />
          </g>
        </svg>
      );

    // 2. 动能积蓄: Grinning black warhead flying left through 3 pulsing magenta-purple energy rings
    case 'kinetic_charge':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <g className="art-pulse">
            {/* Back purple ring */}
            <ellipse cx="120" cy="60" rx="12" ry="24" stroke="#111" strokeWidth="11.5" />
            <ellipse cx="120" cy="60" rx="12" ry="24" stroke="#9b34ff" strokeWidth="5.5" />
            {/* Mid magenta-purple ring */}
            <ellipse cx="100" cy="60" rx="16" ry="35" stroke="#111" strokeWidth="12.5" />
            <ellipse cx="100" cy="60" rx="16" ry="35" stroke="#d82fff" strokeWidth="6.5" />
          </g>
          {/* Front hot-pink ring back half */}
          <path d="M76 19 C91 19 99 38 99 60 C99 82 91 101 76 101" stroke="#111" strokeWidth="14" strokeLinecap="round" />
          <path d="M76 19 C91 19 99 38 99 60 C99 82 91 101 76 101" stroke="#ff2ea6" strokeWidth="7" strokeLinecap="round" />
          {/* Warhead flying left */}
          <path d="M92 35 C60 31 33 43 15 64 C33 83 60 91 92 83 Z" fill="#171920" stroke="#111" strokeWidth="5.2" strokeLinejoin="round" />
          <path d="M74 43 C56 41 40 47 29 56" stroke="#5c677d" strokeWidth="3.8" strokeLinecap="round" />
          {/* Pink glowing eye */}
          <circle cx="47" cy="61" r="10" fill="#ff2ea6" stroke="#111" strokeWidth="3.5" />
          <circle cx="45" cy="60" r="4.2" fill="#111" />
          <circle cx="43" cy="58" r="2.2" fill="#fff" />
          {/* Toothy grin */}
          <path d="M52 76 L73 68 L70 81 Z" fill="#fff" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
          <path d="M59 74 L60 79 M65 71 L66 79" stroke="#111" strokeWidth="2.2" />
          {/* Front hot-pink ring front half */}
          <path d="M76 19 C61 19 54 38 54 60 C54 82 61 101 76 101" stroke="#111" strokeWidth="13.5" strokeLinecap="round" />
          <path d="M76 19 C61 19 54 38 54 60 C54 82 61 101 76 101" stroke="#ff47bc" strokeWidth="7" strokeLinecap="round" />
          <path d="M60 38 C57 46 57 54 58 62" stroke="#ffb3e3" strokeWidth="2.2" strokeLinecap="round" />
          {/* Energy orbs */}
          <circle cx="139" cy="56" r="5.5" fill="#d435ff" stroke="#111" strokeWidth="3" />
          <circle cx="115" cy="23" r="4.5" fill="#ff40b5" stroke="#111" strokeWidth="2.5" />
          <circle cx="123" cy="96" r="4.5" fill="#9b34ff" stroke="#111" strokeWidth="2.5" />
        </svg>
      );

    // 3. 汇能指令: Bold yellow arrow wrapped in neon mint-green jagged pulse waves
    case 'energy_directive':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Drop shadow */}
          <path d="M26 73 L88 47 L82 29 L142 51 L98 99 L93 80 L32 101 Z" fill="#111" opacity="0.35" />
          {/* Bold yellow arrow */}
          <path
            d="M22 68 L84 42 L78 22 L138 46 L94 95 L89 75 L28 96 Z"
            fill="#ffe226"
            stroke="#111"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          <path d="M35 72 L88 50 L122 48" stroke="#fff9bd" strokeWidth="4.5" strokeLinecap="round" />
          {/* Jagged neon green pulse waves */}
          <g className="art-pulse">
            <path
              d="M44 26 L58 74 L70 28 L80 90 L93 24 L104 84 L115 38 L122 66"
              stroke="#111"
              strokeWidth="12.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M44 26 L58 74 L70 28 L80 90 L93 24 L104 84 L115 38 L122 66"
              stroke="#32ff7e"
              strokeWidth="6.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M52 46 L58 68 L69 36 L80 80 L93 34 L103 74"
              stroke="#caffdc"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    // 4. 额外收获: Cartoon warhead chomping a chunky gold coin with pink/orange impact burst
    case 'extra_harvest':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path
            d="M84 12 L94 34 L120 20 L108 46 L136 54 L108 68 L122 98 L94 82 L80 108 L72 80 L46 92 L62 66 Z"
            fill="#ff2ea6"
            stroke="#111"
            strokeWidth="4.8"
            strokeLinejoin="round"
          />
          {/* Chunky tilted gold coin */}
          <g transform="translate(106, 62) rotate(14)">
            <ellipse cx="7" cy="4" rx="26" ry="35" fill="#b36500" stroke="#111" strokeWidth="5" />
            <ellipse cx="0" cy="0" rx="26" ry="35" fill="#ffc926" stroke="#111" strokeWidth="5" />
            <ellipse cx="0" cy="0" rx="17" ry="24" fill="#ffe66d" stroke="#111" strokeWidth="3" />
            <path d="M-4 -11 L4 -11 L4 12 L-4 12 Z" fill="#d97b00" />
            <path d="M-14 -18 L10 -6" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
          </g>
          {/* Black grinning warhead chomping coin */}
          <g transform="translate(20, 23) rotate(8)">
            <path d="M8 24 L-14 13 L-2 34 L-16 49 L8 46 Z" fill="#ff7c1f" stroke="#111" strokeWidth="4.2" strokeLinejoin="round" />
            <path
              d="M10 18 C36 6 68 12 84 32 L64 44 L82 58 C64 73 32 73 10 56 C4 44 4 30 10 18 Z"
              fill="#171920"
              stroke="#111"
              strokeWidth="5.2"
              strokeLinejoin="round"
            />
            <path d="M22 21 C38 16 54 18 66 26" stroke="#586278" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="47" cy="30" rx="8.5" ry="10.5" fill="#ff40b5" stroke="#111" strokeWidth="3.5" />
            <circle cx="50" cy="28.5" r="3.8" fill="#fff" />
            <path d="M58 40 L68 44 L59 50 L69 56 L55 57 Z" fill="#fff" stroke="#111" strokeWidth="2.6" strokeLinejoin="round" />
          </g>
        </svg>
      );

    // 5. 追击指令: Tilted 10000 wanted poster flanked by 3 rotating orange gears
    case 'pursuit_directive':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          {/* Left gear */}
          <g transform="translate(36, 74)">
            <g className="art-spin-slow">
              <circle cx="0" cy="0" r="19" fill="#ff551a" stroke="#111" strokeWidth="4.5" strokeDasharray="7 5" />
              <circle cx="0" cy="0" r="14" fill="#ff551a" stroke="#111" strokeWidth="3.5" />
              <circle cx="0" cy="0" r="5.5" fill="#1c222b" stroke="#111" strokeWidth="3" />
            </g>
          </g>
          {/* Right top gear */}
          <g transform="translate(120, 42)">
            <g className="art-spin-slow">
              <circle cx="0" cy="0" r="18" fill="#ff551a" stroke="#111" strokeWidth="4.5" strokeDasharray="7 5" />
              <circle cx="0" cy="0" r="13" fill="#ff551a" stroke="#111" strokeWidth="3.5" />
              <circle cx="0" cy="0" r="5" fill="#1c222b" stroke="#111" strokeWidth="3" />
            </g>
          </g>
          {/* Right bottom gear */}
          <g transform="translate(118, 82)">
            <g className="art-spin-rev">
              <circle cx="0" cy="0" r="15.5" fill="#ff7b1a" stroke="#111" strokeWidth="4.5" strokeDasharray="6 5" />
              <circle cx="0" cy="0" r="11" fill="#ff7b1a" stroke="#111" strokeWidth="3.5" />
              <circle cx="0" cy="0" r="4.5" fill="#1c222b" stroke="#111" strokeWidth="3" />
            </g>
          </g>
          {/* Tilted wanted poster */}
          <g transform="translate(46, 17) rotate(-7)">
            <rect x="3" y="4" width="68" height="84" rx="4" fill="#111" opacity="0.35" />
            <rect x="0" y="0" width="68" height="84" rx="4" fill="#ede7da" stroke="#111" strokeWidth="5" />
            <rect x="10" y="10" width="48" height="44" fill="#5e6573" stroke="#111" strokeWidth="3.5" />
            <path d="M21 54 L24 38 C24 27 44 27 44 38 L47 54 Z" fill="#181a20" />
            <rect x="26" y="20" width="16" height="17" rx="3" fill="#181a20" />
            <rect x="29" y="27" width="4.5" height="3.2" fill="#ff3030" />
            <rect x="35" y="27" width="4.5" height="3.2" fill="#ff3030" />
            <text
              x="34"
              y="73"
              textAnchor="middle"
              fill="#111"
              fontSize="15.5"
              fontWeight="900"
              fontFamily="var(--font-tech)"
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
          <path
            d="M28 76 C14 66 18 42 36 40 C40 18 72 12 88 25 C110 17 135 32 130 54 C145 68 132 95 110 92 C98 107 66 107 54 94 C36 98 22 88 28 76 Z"
            fill="#ff2ea6"
            stroke="#111"
            strokeWidth="5.2"
          />
          <path
            d="M42 74 C32 64 36 46 50 44 C56 30 82 26 94 38 C110 34 122 48 116 64 C122 76 110 88 94 84 C82 94 58 92 42 74 Z"
            fill="#ffe226"
            stroke="#111"
            strokeWidth="3.6"
          />
          <circle cx="38" cy="78" r="14" fill="#9ea6b3" stroke="#111" strokeWidth="4.2" />
          <circle cx="118" cy="82" r="12" fill="#9ea6b3" stroke="#111" strokeWidth="4.2" />
          <circle cx="122" cy="24" r="5" fill="#ff40b5" stroke="#111" strokeWidth="3" />
          <circle cx="48" cy="20" r="4.5" fill="#ff40b5" stroke="#111" strokeWidth="3" />
          {/* Big top warhead */}
          <g transform="translate(40, 25) rotate(-6)">
            <path d="M6 16 C32 6 64 12 80 30 C64 48 32 52 6 42 Z" fill="#171920" stroke="#111" strokeWidth="5.2" strokeLinejoin="round" />
            <path d="M20 20 C36 16 50 18 62 24" stroke="#586278" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M44 19 C53 17 57 26 52 32 C47 28 45 24 44 19 Z" fill="#fff" />
            <path d="M36 37 L64 35 L58 46 L38 44 Z" fill="#fff" stroke="#111" strokeWidth="2.6" />
            <path d="M44 37 L44 44 M51 36 L51 45 M58 36 L57 45" stroke="#111" strokeWidth="2" />
          </g>
          {/* Smaller bottom warhead */}
          <g transform="translate(58, 68) rotate(8)">
            <path d="M4 10 C22 4 42 8 54 20 C42 30 22 32 4 26 Z" fill="#232730" stroke="#111" strokeWidth="4.2" strokeLinejoin="round" />
            <circle cx="37" cy="18" r="4" fill="#ffe226" />
          </g>
        </svg>
      );

    // 7. 精准积蓄: Green sniper scope/radar with pulsing bullseye & 4 red lock chevrons
    case 'precision_charge':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <g className="art-pulse">
            <path d="M32 16 L52 21 L39 36 Z" fill="#ff2e3b" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
            <path d="M128 16 L108 21 L121 36 Z" fill="#ff2e3b" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
            <path d="M32 104 L52 99 L39 84 Z" fill="#ff2e3b" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
            <path d="M128 104 L108 99 L121 84 Z" fill="#ff2e3b" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          </g>
          <circle cx="80" cy="60" r="40" fill="#32d957" stroke="#111" strokeWidth="5.5" />
          <path d="M56 84 L56 54 L66 54 L66 42 L76 42 L76 50 L88 46 L88 60 L102 60 L102 84 Z" fill="#17732f" />
          <line x1="80" y1="22" x2="80" y2="98" stroke="#d4ffde" strokeWidth="3" strokeDasharray="6 4" />
          <line x1="42" y1="60" x2="118" y2="60" stroke="#d4ffde" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="80" cy="60" r="20" stroke="#111" strokeWidth="3.2" strokeDasharray="8 5" />
          <circle cx="80" cy="60" r="6.5" fill="#ff2e3b" stroke="#111" strokeWidth="3" />
          <path d="M54 34 C62 27 72 25 82 26" stroke="#9effb2" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        </svg>
      );

    // 8. 无尽火力: Rising orange-yellow cartoon mushroom cloud with glowing magenta eyes
    case 'endless_firepower':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path
            d="M18 98 C22 76 44 72 56 82 C66 70 94 70 104 82 C118 72 138 78 142 98 Z"
            fill="#171920"
            stroke="#111"
            strokeWidth="5.2"
            strokeLinejoin="round"
          />
          <g className="art-pulse">
            <path
              d="M44 86 C24 78 22 50 44 45 C44 22 72 12 86 23 C104 12 128 28 119 48 C138 56 134 82 112 86 Z"
              fill="#ff6a14"
              stroke="#111"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            <path
              d="M56 82 C44 74 48 54 62 52 C66 35 94 35 98 52 C112 56 114 76 100 82 Z"
              fill="#ffe026"
              stroke="#111"
              strokeWidth="3.6"
            />
            <ellipse cx="71" cy="62" rx="5.8" ry="10.5" fill="#ff1e90" stroke="#111" strokeWidth="3" />
            <ellipse cx="89" cy="62" rx="5.8" ry="10.5" fill="#ff1e90" stroke="#111" strokeWidth="3" />
            <circle cx="71" cy="58.5" r="2.2" fill="#fff" />
            <circle cx="89" cy="58.5" r="2.2" fill="#fff" />
          </g>
          <circle cx="29" cy="34" r="5.5" fill="#ff9f1a" stroke="#111" strokeWidth="3" />
          <circle cx="133" cy="29" r="5" fill="#ffe026" stroke="#111" strokeWidth="3" />
        </svg>
      );

    // 9. 蓄势技巧: Tilted red-white bullseye hit by 3 converging cyan-green arrows
    case 'momentum_technique':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M24 34 L45 48 L29 57 Z" fill="#32ff7e" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <path d="M22 79 L44 72 L34 91 Z" fill="#ff3b2f" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <g transform="translate(65, 60) rotate(-12)">
            <ellipse cx="4" cy="4" rx="34" ry="39" fill="#111" opacity="0.32" />
            <ellipse cx="0" cy="0" rx="34" ry="39" fill="#ff3b2f" stroke="#111" strokeWidth="5.5" />
            <ellipse cx="0" cy="0" rx="22" ry="25" fill="#fff6eb" stroke="#111" strokeWidth="4.2" />
            <ellipse cx="0" cy="0" rx="10" ry="12" fill="#ff3b2f" stroke="#111" strokeWidth="3.6" />
          </g>
          <g stroke="#111" strokeWidth="4.5" strokeLinejoin="round">
            <path d="M138 20 L106 38 L112 45 L82 48 L100 23 L104 31 L131 12 Z" fill="#42f59b" />
            <path d="M144 56 L108 58 L109 67 L76 60 L108 48 L108 55 L144 50 Z" fill="#38e8ff" />
            <path d="M136 97 L104 82 L100 90 L82 68 L113 70 L108 77 L140 89 Z" fill="#42f59b" />
          </g>
        </svg>
      );

    // 10. 强力打击: Graffiti magenta-red clenched fist punching up-right with cyan/orange flame sweep
    case 'power_strike':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path
            d="M26 84 L42 64 L20 50 L50 48 L48 20 L72 38 L94 16 L96 42 L126 38 L106 60 L124 86 L90 78 L72 102 L60 76 Z"
            fill="#fff"
            stroke="#111"
            strokeWidth="4.8"
            strokeLinejoin="round"
          />
          <path
            d="M48 34 L62 27 L74 31 L86 27 L103 36 L107 66 L86 79 L52 74 L44 56 Z"
            fill="#ef2954"
            stroke="#111"
            strokeWidth="5.2"
            strokeLinejoin="round"
          />
          <path d="M62 31 L60 52 M74 33 L73 54 M86 31 L86 52 M50 56 L93 56" stroke="#111" strokeWidth="4.2" strokeLinecap="round" />
          <path
            d="M68 92 C92 92 114 78 128 50 C128 78 110 104 74 105 Z"
            fill="#ff6a1a"
            stroke="#111"
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <circle cx="88" cy="86" r="6.2" fill="#2ee8d6" stroke="#111" strokeWidth="3" />
          <circle cx="101" cy="79" r="5.6" fill="#2ee8d6" stroke="#111" strokeWidth="3" />
          <circle cx="112" cy="69" r="5" fill="#2ee8d6" stroke="#111" strokeWidth="3" />
        </svg>
      );

    // 11. 抢占先机: Forward-punching red-orange fist with yellow starburst & tiny peeking eyes
    case 'first_strike':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path
            d="M80 9 L92 32 L125 17 L112 44 L145 54 L116 68 L135 96 L100 84 L82 109 L68 84 L31 96 L48 68 L17 54 L48 44 L35 17 L66 32 Z"
            fill="#ffe226"
            stroke="#111"
            strokeWidth="4.8"
            strokeLinejoin="round"
          />
          <path
            d="M80 22 L90 38 L114 30 L106 48 L128 56 L106 66 L116 86 L92 78 L80 94 L68 78 L44 86 L54 66 L34 56 L56 48 L48 30 L70 38 Z"
            fill="#ff5c1a"
            stroke="#111"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
          <path
            d="M46 46 C48 29 68 25 84 29 C102 31 115 44 115 62 C115 79 98 87 78 87 L52 84 C44 76 44 60 46 46 Z"
            fill="#ff3b24"
            stroke="#111"
            strokeWidth="5.2"
            strokeLinejoin="round"
          />
          <path d="M56 36 L58 50 M70 33 L71 48 M85 34 L85 48" stroke="#111" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M68 58 C68 48 92 48 94 60 L92 74 L68 74 Z" fill="#181b22" stroke="#111" strokeWidth="3.6" />
          <circle cx="76" cy="62" r="3.2" fill="#ffe226" />
          <circle cx="86" cy="62" r="3.2" fill="#ffe226" />
          <circle cx="74" cy="68" r="2.2" fill="#38e8ff" />
          <circle cx="88" cy="68" r="2.2" fill="#38e8ff" />
        </svg>
      );

    // 12. 金币打击: Glossy tilted gold coin with bold "1" erupting from spiky comic flash
    case 'coin_strike':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path
            d="M68 12 L78 35 L105 19 L92 46 L126 52 L96 70 L115 97 L82 82 L64 107 L58 78 L22 84 L46 60 L20 35 L54 42 Z"
            fill="#ff6b2b"
            stroke="#111"
            strokeWidth="4.8"
            strokeLinejoin="round"
          />
          <path d="M62 24 L70 42 L88 32 L78 52 L44 54 L52 38 Z" fill="#fff" />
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
              fontFamily="var(--font-display)"
            >
              1
            </text>
            <path d="M-16 -16 L10 -6" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          </g>
          <path d="M36 96 L48 88 L46 102 Z" fill="#ff2ea6" stroke="#111" strokeWidth="3" />
          <path d="M124 28 L138 24 L132 38 Z" fill="#ff2ea6" stroke="#111" strokeWidth="3" />
        </svg>
      );

    // 13. 升值打击: Lime-green oval badge with circular chasing cycle arrows & 4 red spikes
    case 'appreciate_strike':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M24 20 L54 34 L38 50 Z" fill="#ff2e3b" stroke="#111" strokeWidth="4.2" strokeLinejoin="round" />
          <path d="M136 20 L106 34 L122 50 Z" fill="#ff2e3b" stroke="#111" strokeWidth="4.2" strokeLinejoin="round" />
          <path d="M24 100 L54 86 L38 70 Z" fill="#ff2e3b" stroke="#111" strokeWidth="4.2" strokeLinejoin="round" />
          <path d="M136 100 L106 86 L122 70 Z" fill="#ff2e3b" stroke="#111" strokeWidth="4.2" strokeLinejoin="round" />
          <ellipse cx="80" cy="60" rx="45" ry="37" fill="#d9ff26" stroke="#111" strokeWidth="5.5" />
          <ellipse cx="80" cy="60" rx="24" ry="19" fill="#ff2ea6" stroke="#111" strokeWidth="4" />
          <g className="art-pulse">
            <path
              d="M52 54 C54 36 86 30 100 44 L108 38 L106 58 L86 55 L92 50 C82 42 64 44 62 56 Z"
              fill="#2be866"
              stroke="#111"
              strokeWidth="3.6"
              strokeLinejoin="round"
            />
            <path
              d="M108 66 C106 84 74 90 60 76 L52 82 L54 62 L74 65 L68 70 C78 78 96 76 98 64 Z"
              fill="#2be866"
              stroke="#111"
              strokeWidth="3.6"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    // 14. 升级补丁: Cool sunglasses star flexing over UP graffiti & pink burst
    case 'upgrade_patch':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path
            d="M80 10 L94 34 L128 23 L112 50 L140 68 L108 78 L117 105 L86 90 L66 109 L58 82 L24 86 L46 60 L26 33 L60 40 Z"
            fill="#ff3eb5"
            stroke="#111"
            strokeWidth="4.8"
            strokeLinejoin="round"
          />
          <text
            x="80"
            y="88"
            textAnchor="middle"
            fill="#c9a0ff"
            stroke="#111"
            strokeWidth="3.2"
            fontSize="42"
            fontWeight="900"
            fontFamily="var(--font-display)"
            letterSpacing="3"
          >
            UP
          </text>
          <g className="art-bob">
            <path
              d="M80 19 L89 44 L116 44 L94 59 L102 85 L80 69 L58 85 L66 59 L44 44 L71 44 Z"
              fill="#ffe226"
              stroke="#111"
              strokeWidth="4.8"
              strokeLinejoin="round"
            />
            <path d="M64 48 L78 50 L75 59 L63 57 Z" fill="#111" />
            <path d="M96 48 L82 50 L85 59 L97 57 Z" fill="#111" />
            <path d="M66 50 L73 51 M85 51 L93 50" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="77" y1="51" x2="83" y2="51" stroke="#111" strokeWidth="3" />
            <path d="M74 63 Q80 67 86 63" stroke="#111" strokeWidth="2.8" strokeLinecap="round" />
          </g>
          <path d="M36 26 L39 33 L46 36 L39 39 L36 46 L33 39 L26 36 L33 33 Z" fill="#fff" stroke="#111" strokeWidth="2.2" />
          <path d="M126 84 L128 89 L133 91 L128 93 L126 98 L124 93 L119 91 L124 89 Z" fill="#fff" stroke="#111" strokeWidth="2.2" />
        </svg>
      );

    // 15. 晋升激励: Neon-green diamond sticker with heavy 3D shadow and bold TOP graffiti
    case 'promotion_boost':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M20 46 L46 54 L27 67 Z" fill="#ff3b7c" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <path d="M140 54 L114 48 L133 71 Z" fill="#ffe226" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <g className="art-bob">
            <polygon points="85,22 134,58 85,105 36,69" fill="#111" />
            <polygon points="78,15 127,52 78,97 29,60" fill="#32ff6a" stroke="#111" strokeWidth="5.5" strokeLinejoin="round" />
            <polygon points="78,24 116,52 78,86 40,58" fill="#8effa8" opacity="0.45" />
            <text
              x="78"
              y="66"
              textAnchor="middle"
              transform="rotate(-12 78 58)"
              fill="#111"
              stroke="#ffe226"
              strokeWidth="2.8"
              paintOrder="stroke"
              fontSize="31"
              fontWeight="900"
              fontFamily="var(--font-display)"
              letterSpacing="1.5"
            >
              TOP
            </text>
          </g>
        </svg>
      );

    // 16. 幻化复刻: Cute-spooky lavender bedsheet ghost facing left with magenta shadow & spikes
    case 'phantom_copy':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path
            d="M85 21 C111 21 127 42 125 72 L129 97 L112 88 L98 99 L84 88 Z"
            fill="#ff2ea6"
            stroke="#111"
            strokeWidth="4.8"
            strokeLinejoin="round"
          />
          <path d="M22 44 L44 50 L29 63 Z" fill="#ff66c4" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <path d="M25 74 L44 68 L36 87 Z" fill="#ff2ea6" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <g className="art-bob">
            <path
              d="M52 95 L46 72 C44 41 60 21 82 21 C104 21 114 40 112 68 L116 95 L100 84 L86 97 L70 84 Z"
              fill="#b8b5ff"
              stroke="#111"
              strokeWidth="5.2"
              strokeLinejoin="round"
            />
            <path d="M62 37 C68 29 78 27 89 30" stroke="#e9e8ff" strokeWidth="4.2" strokeLinecap="round" />
            <ellipse cx="66" cy="54" rx="5.5" ry="8.2" fill="#171920" />
            <ellipse cx="84" cy="52" rx="4.5" ry="6.8" fill="#171920" />
            <circle cx="64" cy="51" r="2.2" fill="#fff" />
            <circle cx="83" cy="50" r="1.8" fill="#fff" />
            <path d="M66 69 Q74 63 82 70" stroke="#171920" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      );
  }
};
