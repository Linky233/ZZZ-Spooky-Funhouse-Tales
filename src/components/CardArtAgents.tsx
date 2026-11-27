import React from 'react';
import type { CardId } from '../types/game';

interface CardArtAgentsProps {
  cardId: CardId;
  className?: string;
}

/**
 * Custom cel-shaded ZZZ street-graffiti SVG artwork for all 36 cards belonging to:
 * - 浮波柚叶 (Yuzuha): 糖果 (9) + 狸猫 (9)
 * - 铃 (Belle): 助威 (9) + 连携 (9)
 */
export const CardArtAgents: React.FC<CardArtAgentsProps> = ({ cardId, className }) => {
  switch (cardId) {
    // ================= 柚叶 · 糖果流 (9) =================
    // 1. 硬糖弹: Glossy pink/mint striped hard-candy bomb with confetti sprinkles & sparking fuse
    case 'hard_candy':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M26 24 L42 36 L22 48 L44 52 L32 72 L54 62 Z" fill="#ffe226" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <path d="M58 34 Q46 18 34 26" stroke="#111" strokeWidth="5" strokeLinecap="round" />
          <g className="art-bob">
            <circle cx="88" cy="66" r="36" fill="#ff3eb5" stroke="#111" strokeWidth="5.2" />
            <path d="M62 42 L114 90 M54 64 L96 100 M80 32 L122 70" stroke="#32e8a0" strokeWidth="10" strokeLinecap="round" />
            <circle cx="88" cy="66" r="36" stroke="#111" strokeWidth="5.2" />
            <rect x="74" y="42" width="10" height="5" rx="2" transform="rotate(-18 74 42)" fill="#ffe226" stroke="#111" strokeWidth="2" />
            <rect x="96" y="48" width="10" height="5" rx="2" transform="rotate(24 96 48)" fill="#5ab2ff" stroke="#111" strokeWidth="2" />
            <rect x="76" y="76" width="10" height="5" rx="2" transform="rotate(14 76 76)" fill="#fff" stroke="#111" strokeWidth="2" />
            <path d="M66 48 C74 38 88 36 98 40" stroke="#fff" strokeWidth="3.8" strokeLinecap="round" opacity="0.8" />
          </g>
        </svg>
      );

    // 2. 宝石糖弹: Cyan faceted Ring-Pop jewel candy on golden ring pedestal with sparkles
    case 'gem_candy':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <g className="art-bob">
            <ellipse cx="80" cy="92" rx="34" ry="11" fill="#ffb81c" stroke="#111" strokeWidth="4.8" />
            <rect x="62" y="78" width="36" height="14" rx="4" fill="#ffd23f" stroke="#111" strokeWidth="4.5" />
            <polygon points="80,16 120,44 104,82 56,82 40,44" fill="#32e8ff" stroke="#111" strokeWidth="5.2" strokeLinejoin="round" />
            <polygon points="80,16 102,44 80,82 58,44" fill="#8ff6ff" stroke="#111" strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="80,24 94,44 80,66 66,44" fill="#ffffff" opacity="0.72" />
          </g>
          <path d="M28 34 L33 44 L43 49 L33 54 L28 64 L23 54 L13 49 L23 44 Z" fill="#ffe226" stroke="#111" strokeWidth="2.8" />
          <path d="M132 24 L136 32 L144 36 L136 40 L132 48 L128 40 L120 36 L128 32 Z" fill="#fff" stroke="#111" strokeWidth="2.6" />
        </svg>
      );

    // 3. 流心糖弹: Glossy pink heart candy bomb with striped fuse & comic blast
    case 'lava_candy':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path
            d="M80 12 L94 34 L124 22 L110 48 L138 60 L110 74 L122 102 L90 88 L72 108 L64 84 L32 94 L48 68 L22 52 L52 44 L40 20 L68 34 Z"
            fill="#ff6a1f"
            stroke="#111"
            strokeWidth="4.6"
            strokeLinejoin="round"
          />
          <g className="art-pulse">
            <path d="M80 42 L86 20" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
            <path d="M80 42 L86 20" stroke="#ff2e54" strokeWidth="6" strokeDasharray="5 5" strokeLinecap="round" />
            <path
              d="M80 96 C46 76 38 52 50 38 C60 28 74 34 80 45 C86 34 100 28 110 38 C122 52 114 76 80 96 Z"
              fill="#ff4da6"
              stroke="#111"
              strokeWidth="5.2"
              strokeLinejoin="round"
            />
            <path d="M56 45 C60 38 68 38 72 44" stroke="#fff" strokeWidth="3.8" strokeLinecap="round" />
          </g>
        </svg>
      );

    // 4. 糖果派对: Spooky bat silhouette behind woven trick-or-treat basket overflowing with candies
    case 'candy_party':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path
            d="M18 44 L44 26 L62 42 L80 20 L98 42 L116 26 L142 44 L126 68 L34 68 Z"
            fill="#241c38"
            stroke="#111"
            strokeWidth="4.6"
            strokeLinejoin="round"
          />
          <circle cx="71" cy="40" r="4" fill="#ffe226" />
          <circle cx="89" cy="40" r="4" fill="#ffe226" />
          <circle cx="58" cy="60" r="13" fill="#ff47b8" stroke="#111" strokeWidth="4" />
          <circle cx="80" cy="56" r="14" fill="#ffe226" stroke="#111" strokeWidth="4" />
          <circle cx="102" cy="60" r="13" fill="#38e8ff" stroke="#111" strokeWidth="4" />
          <path d="M40 64 L120 64 L108 102 L52 102 Z" fill="#b86b2b" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path d="M46 76 L114 76 M50 89 L110 89 M68 64 L64 102 M92 64 L96 102" stroke="#6e3c14" strokeWidth="3.2" />
        </svg>
      );

    // 5. 惊叫糖弹: Spooky ghost marshmallow dollop on golden cookie ring with candy orbs
    case 'scream_candy':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="30" cy="48" r="8" fill="#ffa41b" stroke="#111" strokeWidth="3.5" />
          <circle cx="132" cy="42" r="9" fill="#ff66b5" stroke="#111" strokeWidth="3.5" />
          <circle cx="126" cy="84" r="7" fill="#ffe226" stroke="#111" strokeWidth="3.5" />
          <ellipse cx="80" cy="92" rx="40" ry="13" fill="#e89a25" stroke="#111" strokeWidth="4.8" />
          <g className="art-bob">
            <path
              d="M48 86 C46 52 58 22 82 18 C92 16 98 26 92 34 C104 38 112 58 112 86 C102 92 92 84 84 90 C74 94 62 84 48 86 Z"
              fill="#fff7eb"
              stroke="#111"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <ellipse cx="70" cy="54" rx="6.5" ry="9.5" fill="#171920" />
            <ellipse cx="90" cy="54" rx="6.5" ry="9.5" fill="#171920" />
            <ellipse cx="80" cy="71" rx="5.5" ry="8" fill="#ff3b6b" stroke="#111" strokeWidth="2.8" />
          </g>
        </svg>
      );

    // 6. 糖果连弹: Volley of glossy pink & yellow gummy ring candies flying forward
    case 'candy_barrage':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M16 42 L48 36 M12 68 L42 62 M24 92 L56 86" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
          <g transform="translate(54, 38) rotate(-16)">
            <circle cx="0" cy="0" r="20" fill="#ffe252" stroke="#111" strokeWidth="4.6" />
            <circle cx="0" cy="0" r="8" fill="#2b67c9" stroke="#111" strokeWidth="3.6" />
          </g>
          <g transform="translate(110, 40) rotate(14)">
            <circle cx="0" cy="0" r="21" fill="#ff6bc9" stroke="#111" strokeWidth="4.6" />
            <circle cx="0" cy="0" r="8.5" fill="#2b67c9" stroke="#111" strokeWidth="3.6" />
          </g>
          <g className="art-bob" transform="translate(84, 72) rotate(-8)">
            <circle cx="0" cy="0" r="25" fill="#ff3ea5" stroke="#111" strokeWidth="5.2" />
            <circle cx="0" cy="0" r="10" fill="#ffe252" stroke="#111" strokeWidth="4" />
            <path d="M-15 -10 C-10 -18 2 -20 10 -15" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      );

    // 7. 蓄能糖弹: Neon lime hexagonal candy cannon packed with colorful candies & lightning bolts
    case 'charge_candy':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M22 68 L44 58 L36 74 L56 68" stroke="#ffe226" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M114 26 L136 18 L126 36 L146 30" stroke="#ffe226" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="42" cy="36" r="10" fill="#ff47b8" stroke="#111" strokeWidth="3.8" />
          <circle cx="56" cy="28" r="9" fill="#38e8ff" stroke="#111" strokeWidth="3.8" />
          <g transform="translate(36, 22) rotate(22)">
            <polygon points="16,8 84,8 96,30 84,52 16,52 4,30" fill="#d8ff00" stroke="#111" strokeWidth="5.2" strokeLinejoin="round" />
            <ellipse cx="88" cy="30" rx="8" ry="18" fill="#181b24" stroke="#111" strokeWidth="4" />
            <path d="M44 18 L34 31 L46 31 L38 44 L58 28 L46 28 Z" fill="#111" />
          </g>
        </svg>
      );

    // 8. 过载糖弹: Cracked crimson-orange candy sphere erupting with Z-lightning & overload spikes
    case 'overload_candy':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path
            d="M80 8 L96 32 L128 18 L114 48 L146 60 L114 72 L128 102 L96 88 L80 112 L64 88 L32 102 L46 72 L14 60 L46 48 L32 18 L64 32 Z"
            fill="#ff8524"
            stroke="#111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <g className="art-pulse">
            <circle cx="80" cy="60" r="33" fill="#ff2942" stroke="#111" strokeWidth="5.2" />
            <polygon points="82,36 106,48 92,62 110,76 78,84 88,64 72,54" fill="#1a1321" stroke="#111" strokeWidth="3" />
            <path d="M84 44 L100 52 L86 64 L104 72" stroke="#ffe94d" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    // 9. 糖果盛宴: Striped cyan party popper cone blasting neon ribbons & confetti
    case 'candy_feast':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M74 46 C92 18 122 16 138 32" stroke="#ff2ea6" strokeWidth="7" strokeLinecap="round" />
          <path d="M84 56 C110 38 134 48 144 70" stroke="#32ff7e" strokeWidth="7" strokeLinecap="round" />
          <path d="M66 38 C72 14 96 10 108 22" stroke="#ffe226" strokeWidth="6" strokeLinecap="round" />
          <circle cx="116" cy="36" r="6" fill="#ffe226" stroke="#111" strokeWidth="3" />
          <circle cx="134" cy="52" r="6.5" fill="#ff47b8" stroke="#111" strokeWidth="3" />
          <circle cx="96" cy="24" r="5.5" fill="#38e8ff" stroke="#111" strokeWidth="3" />
          <g transform="translate(24, 54) rotate(-34)">
            <polygon points="0,44 58,0 74,48" fill="#32d4ff" stroke="#111" strokeWidth="5.2" strokeLinejoin="round" />
            <path d="M22 28 L32 46 M40 14 L54 47" stroke="#ffe226" strokeWidth="6" />
            <ellipse cx="66" cy="24" rx="7" ry="24" transform="rotate(-18 66 24)" fill="#241c30" stroke="#111" strokeWidth="4.2" />
          </g>
        </svg>
      );

    // ================= 柚叶 · 狸猫流 (9) =================
    // 10. 狸猫利爪: Brown tanuki paw swiping with neon pink-yellow crescent slash arcs
    case 'tanuki_claw':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M22 86 C36 36 86 16 138 28 C96 36 56 58 38 98 Z" fill="#ff2ea6" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M36 96 C52 54 94 36 140 44 C104 52 70 70 52 104 Z" fill="#ffe226" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
          <g transform="translate(76, 36) rotate(18)">
            <ellipse cx="26" cy="28" rx="22" ry="20" fill="#8f5834" stroke="#111" strokeWidth="5" />
            <circle cx="24" cy="30" r="8" fill="#f2cba5" />
            <path d="M8 16 L-8 4 L12 6 Z" fill="#fff" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M18 8 L8 -10 L26 2 Z" fill="#fff" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M32 10 L30 -8 L42 6 Z" fill="#fff" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
          </g>
        </svg>
      );

    // 11. 狸猫飞帽: Flattened brown tanuki darting horizontally like a flying saucer/hat with pink burst
    case 'tanuki_hat':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M18 60 L48 34 L42 52 L144 46 L126 60 L146 74 L42 68 L48 86 Z" fill="#ff3eb5" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
          <g className="art-bob">
            <ellipse cx="114" cy="60" rx="24" ry="12" fill="#6b3e23" stroke="#111" strokeWidth="4.5" />
            <path d="M110 50 L110 70 M122 50 L122 70" stroke="#261710" strokeWidth="5" />
            <ellipse cx="70" cy="60" rx="38" ry="20" fill="#9c6239" stroke="#111" strokeWidth="5.2" />
            <ellipse cx="56" cy="60" rx="18" ry="11" fill="#362115" />
            <circle cx="50" cy="59" r="4" fill="#ffe226" />
            <circle cx="64" cy="59" r="4" fill="#ffe226" />
            <path d="M34 60 L108 60" stroke="#ffe226" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
          </g>
        </svg>
      );

    // 12. 狸猫特调: Stemmed cocktail martini glass with amber tanuki brew & pastel cloud ribbons
    case 'tanuki_drink':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M18 46 Q80 32 142 46" stroke="#ff94c8" strokeWidth="10" strokeLinecap="round" />
          <path d="M24 68 Q80 82 136 68" stroke="#ffe97d" strokeWidth="9" strokeLinecap="round" />
          <polygon points="46,28 114,28 80,68" fill="#eef6ff" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <polygon points="54,36 106,36 80,65" fill="#d97b24" />
          <line x1="80" y1="68" x2="80" y2="98" stroke="#111" strokeWidth="5.5" />
          <ellipse cx="80" cy="99" rx="22" ry="6" fill="#eef6ff" stroke="#111" strokeWidth="4.5" />
          <circle cx="96" cy="28" r="9" fill="#32d96b" stroke="#111" strokeWidth="3.5" />
          <path d="M72 44 L75 50 L81 53 L75 56 L72 62 L69 56 L63 53 L69 50 Z" fill="#fff" />
        </svg>
      );

    // 13. 狸猫巨人: Kaiju-sized brown tanuki with glowing red eyes stomping behind city skyscrapers
    case 'tanuki_giant':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <g className="art-pulse">
            <path d="M34 102 C36 48 52 18 80 18 C108 18 124 48 126 102 Z" fill="#8c5430" stroke="#111" strokeWidth="5.2" />
            <circle cx="56" cy="24" r="10" fill="#6b3e23" stroke="#111" strokeWidth="4.2" />
            <circle cx="104" cy="24" r="10" fill="#6b3e23" stroke="#111" strokeWidth="4.2" />
            <ellipse cx="66" cy="46" rx="11" ry="8" fill="#2b1810" />
            <ellipse cx="94" cy="46" rx="11" ry="8" fill="#2b1810" />
            <circle cx="66" cy="46" r="4.8" fill="#ff2942" />
            <circle cx="94" cy="46" r="4.8" fill="#ff2942" />
            <ellipse cx="80" cy="78" rx="24" ry="18" fill="#f2d6b3" />
          </g>
          <rect x="22" y="72" width="24" height="36" fill="#4f586b" stroke="#111" strokeWidth="4" />
          <rect x="114" y="66" width="26" height="42" fill="#4f586b" stroke="#111" strokeWidth="4" />
          <rect x="54" y="84" width="20" height="24" fill="#647087" stroke="#111" strokeWidth="3.8" />
        </svg>
      );

    // 14. 狸猫戏法: Stylized tanuki head with hypnotic spiral eye & shadow-clone afterimages
    case 'tanuki_trick':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="44" cy="62" r="26" fill="#232836" opacity="0.55" stroke="#111" strokeWidth="3.5" />
          <circle cx="64" cy="60" r="28" fill="#3a4254" opacity="0.75" stroke="#111" strokeWidth="4" />
          <g className="art-bob">
            <polygon points="66,28 76,14 88,26 106,26 118,14 128,28 134,66 116,92 78,92 60,66" fill="#995e36" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
            <circle cx="84" cy="56" r="11" fill="#fff" stroke="#111" strokeWidth="3.2" />
            <circle cx="84" cy="56" r="6" stroke="#ff2942" strokeWidth="3" />
            <circle cx="84" cy="56" r="2" fill="#111" />
            <circle cx="110" cy="56" r="9" fill="#2b1810" />
            <circle cx="110" cy="56" r="4.5" fill="#ff3eb5" />
          </g>
        </svg>
      );

    // 15. 倍化之「狸」: Chubby brown tanuki flexing arm with blazing orange power-up crescent aura
    case 'tanuki_double':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M56 16 C18 26 14 94 58 104 C36 86 36 36 56 16 Z" fill="#ff841f" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
          <g className="art-pulse">
            <ellipse cx="94" cy="68" rx="30" ry="32" fill="#9c6239" stroke="#111" strokeWidth="5" />
            <ellipse cx="94" cy="74" rx="18" ry="20" fill="#f5dec2" />
            <circle cx="76" cy="36" r="9" fill="#6b3e23" stroke="#111" strokeWidth="4" />
            <circle cx="112" cy="36" r="9" fill="#6b3e23" stroke="#111" strokeWidth="4" />
            <path d="M68 58 L54 34 L68 32 L78 50" fill="#9c6239" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="85" cy="50" r="4" fill="#111" />
            <circle cx="103" cy="50" r="4" fill="#111" />
          </g>
        </svg>
      );

    // 16. 狸猫秘术: Mystical tanuki floating before golden full moon with green transformation leaves
    case 'tanuki_secret':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="80" cy="58" r="40" fill="#ffb826" stroke="#111" strokeWidth="5" />
          <path d="M44 52 Q80 36 116 52" stroke="#2ee8b8" strokeWidth="5" strokeLinecap="round" />
          <g className="art-bob">
            <ellipse cx="80" cy="64" rx="22" ry="26" fill="#8f5834" stroke="#111" strokeWidth="4.8" />
            <ellipse cx="80" cy="70" rx="13" ry="15" fill="#f5dec2" />
            <path d="M72 28 C78 18 88 18 90 28 Z" fill="#32ff7e" stroke="#111" strokeWidth="3.2" />
            <circle cx="73" cy="52" r="3.5" fill="#111" />
            <circle cx="87" cy="52" r="3.5" fill="#111" />
          </g>
          <ellipse cx="32" cy="38" rx="8" ry="4.5" transform="rotate(-28 32 38)" fill="#32ff7e" stroke="#111" strokeWidth="3" />
          <ellipse cx="128" cy="78" rx="8" ry="4.5" transform="rotate(24 128 78)" fill="#32ff7e" stroke="#111" strokeWidth="3" />
        </svg>
      );

    // 17. 魔法之「狸」: Cute tanuki with forehead star popping out of upturned magician's top hat
    case 'tanuki_magic':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <ellipse cx="80" cy="74" rx="44" ry="12" fill="#321d4f" stroke="#111" strokeWidth="4.8" />
          <path d="M52 74 L58 104 L102 104 L108 74 Z" fill="#6b2be0" stroke="#111" strokeWidth="4.8" strokeLinejoin="round" />
          <rect x="54" y="76" width="52" height="9" fill="#ff3eb5" stroke="#111" strokeWidth="3.2" />
          <g className="art-bob">
            <circle cx="62" cy="34" r="9" fill="#704225" stroke="#111" strokeWidth="4" />
            <circle cx="98" cy="34" r="9" fill="#704225" stroke="#111" strokeWidth="4" />
            <ellipse cx="80" cy="52" rx="25" ry="22" fill="#ad6c3e" stroke="#111" strokeWidth="4.8" />
            <path d="M80 34 L82 40 L88 40 L83 44 L85 50 L80 46 L75 50 L77 44 L72 40 L78 40 Z" fill="#ffe226" />
            <circle cx="71" cy="54" r="4" fill="#111" />
            <circle cx="89" cy="54" r="4" fill="#111" />
          </g>
        </svg>
      );

    // 18. 声援之「狸」: Two tanukis cheering in stage spotlight waving neon green & pink glowsticks
    case 'tanuki_cheer':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="80" cy="62" r="44" fill="#2c1947" stroke="#111" strokeWidth="5" />
          <g className="art-pulse">
            <rect x="26" y="26" width="9" height="34" rx="4.5" transform="rotate(-28 26 26)" fill="#32ff7e" stroke="#111" strokeWidth="3.5" />
            <rect x="124" y="22" width="9" height="34" rx="4.5" transform="rotate(28 124 22)" fill="#ff3eb5" stroke="#111" strokeWidth="3.5" />
          </g>
          <circle cx="62" cy="72" r="20" fill="#a36439" stroke="#111" strokeWidth="4.5" />
          <circle cx="98" cy="72" r="20" fill="#b87343" stroke="#111" strokeWidth="4.5" />
          <circle cx="57" cy="70" r="3.2" fill="#111" />
          <circle cx="67" cy="70" r="3.2" fill="#111" />
          <circle cx="93" cy="70" r="3.2" fill="#111" />
          <circle cx="103" cy="70" r="3.2" fill="#111" />
        </svg>
      );

    // ================= 铃 · 助威流 (9) =================
    // 19. 观影喝彩: Tilted film-reel tambourine with colorful film stripes & orange burst
    case 'movie_cheer':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M24 28 L48 20 L42 40 L20 46 Z" fill="#ff7b1a" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <g transform="translate(82, 62) rotate(-14)">
            <ellipse cx="0" cy="10" rx="44" ry="26" fill="#32e8c8" stroke="#111" strokeWidth="5" />
            <path d="M-24 12 L-24 32 M0 16 L0 36 M24 12 L24 32" stroke="#ff3eb5" strokeWidth="8" />
            <ellipse cx="0" cy="-2" rx="44" ry="26" fill="#f7f3e6" stroke="#111" strokeWidth="5" />
            <ellipse cx="0" cy="-2" rx="14" ry="8" fill="#233259" stroke="#111" strokeWidth="3.2" />
            <circle cx="-24" cy="-2" r="5" fill="#3b5bdb" />
            <circle cx="24" cy="-2" r="5" fill="#3b5bdb" />
          </g>
        </svg>
      );

    // 20. 改装之力: Rusty red-orange gear tightened by white wrench with neon green sparks
    case 'mod_power':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <polygon points="30,30 56,22 48,48" fill="#32ff7e" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <polygon points="36,92 60,98 48,76" fill="#32ff7e" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <g transform="translate(72, 60)">
            <circle cx="0" cy="0" r="33" fill="#e65325" stroke="#111" strokeWidth="5.2" strokeDasharray="12 6" />
            <circle cx="0" cy="0" r="24" fill="#d9481e" stroke="#111" strokeWidth="4.2" />
            <circle cx="0" cy="0" r="10" fill="#1b1e26" stroke="#111" strokeWidth="3.8" />
          </g>
          <g transform="translate(76, 48) rotate(18)">
            <rect x="16" y="4" width="46" height="14" rx="5" fill="#593a27" stroke="#111" strokeWidth="4.2" />
            <circle cx="12" cy="11" r="14" fill="#eef2f8" stroke="#111" strokeWidth="4.5" />
            <rect x="-2" y="6" width="14" height="10" fill="#1b1e26" />
          </g>
        </svg>
      );

    // 21. 桶之秘藏: Golden-yellow "Sage in a Barrel" bin with cream label & cyan aura puffs
    case 'barrel_treasure':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="124" cy="52" r="14" fill="#38e8ff" stroke="#111" strokeWidth="4" />
          <circle cx="118" cy="76" r="11" fill="#ff922b" stroke="#111" strokeWidth="4" />
          <g className="art-bob">
            <rect x="44" y="22" width="66" height="14" rx="5" fill="#ffd226" stroke="#111" strokeWidth="4.8" />
            <path d="M48 36 L106 36 L100 100 L54 100 Z" fill="#f5b418" stroke="#111" strokeWidth="5.2" strokeLinejoin="round" />
            <rect x="60" y="50" width="34" height="32" rx="4" fill="#f4f1e6" stroke="#111" strokeWidth="3.6" />
            <path d="M68 58 L68 74 M77 58 L77 74 M86 58 L86 74" stroke="#1c202b" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      );

    // 22. 偶像声援: Golden star with slanted hot-pink IDOL bubble graffiti & hearts
    case 'idol_support':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path
            d="M80 12 L94 42 L128 44 L102 65 L110 98 L80 80 L50 98 L58 65 L32 44 L66 42 Z"
            fill="#ffd626"
            stroke="#111"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <text
            x="80"
            y="72"
            textAnchor="middle"
            transform="rotate(-8 80 62)"
            fill="#ff3eb5"
            stroke="#111"
            strokeWidth="4.2"
            paintOrder="stroke"
            fontSize="34"
            fontWeight="900"
            fontFamily="var(--font-display)"
            letterSpacing="2"
          >
            IDOL
          </text>
          <circle cx="28" cy="68" r="8" fill="#ff70c8" stroke="#111" strokeWidth="3.2" />
          <circle cx="134" cy="34" r="8" fill="#ff70c8" stroke="#111" strokeWidth="3.2" />
        </svg>
      );

    // 23. 锦鲤拉面: Cute chibi red-and-cream Waterfall Soup koi mascot with golden fins
    case 'koi_ramen':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <g className="art-bob">
            <path d="M114 60 L142 38 L136 62 L144 84 Z" fill="#ffd226" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M68 32 L92 14 L96 34 Z" fill="#ffd226" stroke="#111" strokeWidth="4.2" strokeLinejoin="round" />
            <ellipse cx="78" cy="62" rx="44" ry="28" fill="#ee3535" stroke="#111" strokeWidth="5.2" />
            <path d="M40 54 C56 46 82 54 92 78 C70 90 44 82 40 54 Z" fill="#fff5e4" stroke="#111" strokeWidth="3.6" />
            <circle cx="56" cy="54" r="6.5" fill="#fff" stroke="#111" strokeWidth="3" />
            <circle cx="55" cy="54" r="3" fill="#111" />
          </g>
        </svg>
      );

    // 24. 汀曼特调: Brown-gold Coff Cafe mug with orange star emblem & tall fluffy steam foam
    case 'tinman_special':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M104 54 C126 54 126 84 104 84" stroke="#d98b2b" strokeWidth="10" strokeLinecap="round" />
          <path d="M104 54 C126 54 126 84 104 84" stroke="#111" strokeWidth="4" fill="none" />
          <path d="M46 44 L106 44 L98 98 L54 98 Z" fill="#b86b28" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path
            d="M44 44 C40 28 58 20 70 26 C80 14 104 22 106 44 Z"
            fill="#fff9eb"
            stroke="#111"
            strokeWidth="4.6"
            strokeLinejoin="round"
          />
          <path d="M76 56 L80 66 L90 66 L82 72 L85 82 L76 76 L67 82 L70 72 L62 66 L72 66 Z" fill="#ff9f1a" stroke="#111" strokeWidth="2.6" />
        </svg>
      );

    // 25. 火锅的力量: Golden-brass chimney hotpot brimming with ingredients & fiery clouds
    case 'hotpot_power':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="36" cy="56" r="18" fill="#ff6a1a" stroke="#111" strokeWidth="4" />
          <circle cx="124" cy="56" r="18" fill="#ff6a1a" stroke="#111" strokeWidth="4" />
          <g className="art-pulse">
            <ellipse cx="80" cy="64" rx="46" ry="18" fill="#e63525" stroke="#111" strokeWidth="4.8" />
            <rect x="56" y="56" width="12" height="10" rx="2" fill="#fff7e6" stroke="#111" strokeWidth="2.5" />
            <rect x="92" y="56" width="12" height="10" rx="2" fill="#32e875" stroke="#111" strokeWidth="2.5" />
            <path d="M72 22 L88 22 L92 64 L68 64 Z" fill="#ffd23f" stroke="#111" strokeWidth="4.8" strokeLinejoin="round" />
            <path d="M36 66 L124 66 L108 98 L52 98 Z" fill="#f2a91d" stroke="#111" strokeWidth="5.2" strokeLinejoin="round" />
          </g>
        </svg>
      );

    // 26. 好运安可: Tilted lucky prize wheel with chunky 3D yellow '?' & confetti
    case 'lucky_encore':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <g transform="translate(80, 62) rotate(-10)">
            <circle cx="0" cy="0" r="40" fill="#ff75a0" stroke="#111" strokeWidth="5.2" />
            <path d="M0 0 L0 -40 A40 40 0 0 1 36 -17 Z" fill="#fff3c4" stroke="#111" strokeWidth="3.2" />
            <path d="M0 0 L36 17 A40 40 0 0 1 -18 35 Z" fill="#ffe066" stroke="#111" strokeWidth="3.2" />
            <path d="M0 0 L-38 -12 A40 40 0 0 1 0 -40 Z" fill="#ffb3c6" stroke="#111" strokeWidth="3.2" />
            <text
              x="0"
              y="16"
              textAnchor="middle"
              fill="#ffe226"
              stroke="#111"
              strokeWidth="4.5"
              paintOrder="stroke"
              fontSize="48"
              fontWeight="900"
              fontFamily="var(--font-display)"
            >
              ?
            </text>
          </g>
          <polygon points="132,58 114,50 114,66" fill="#32ff9a" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
        </svg>
      );

    // 27. 最好的店长！: Chibi Bangboo Eous with bunny ears, glowing cyan visor & pink fairy heart wings
    case 'best_manager':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M48 64 C18 42 18 84 48 84 Z" fill="#ff85c8" stroke="#111" strokeWidth="4.2" strokeLinejoin="round" />
          <path d="M112 64 C142 42 142 84 112 84 Z" fill="#ff85c8" stroke="#111" strokeWidth="4.2" strokeLinejoin="round" />
          <g className="art-bob">
            <path d="M62 42 L54 12 L72 36 Z" fill="#f5eedc" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M98 42 L106 16 L88 36 Z" fill="#f5eedc" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" />
            <ellipse cx="80" cy="68" rx="30" ry="28" fill="#f5eedc" stroke="#111" strokeWidth="5.2" />
            <rect x="58" y="54" width="44" height="22" rx="10" fill="#1a1e29" stroke="#111" strokeWidth="3.8" />
            <circle cx="71" cy="65" r="4.8" fill="#38f2ff" />
            <circle cx="89" cy="65" r="4.8" fill="#38f2ff" />
            <path d="M58 86 L102 86 L96 98 L64 98 Z" fill="#ff6a1f" stroke="#111" strokeWidth="3.6" />
          </g>
        </svg>
      );

    // ================= 铃 · 连携流 (9) =================
    // 28. 支援·爱丽丝: Chibi Alice badge portrait (blonde hair, bunny/animal ears, amber/pink heterochromia)
    case 'assist_alice':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="80" cy="60" r="42" fill="#fff3b0" stroke="#111" strokeWidth="5.2" />
          <path d="M58 32 L50 10 L68 26 Z" fill="#fff0c2" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
          <path d="M102 32 L110 10 L92 26 Z" fill="#fff0c2" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="80" cy="64" r="24" fill="#fff0e4" stroke="#111" strokeWidth="4.2" />
          <path d="M52 58 C54 34 106 34 108 58 L100 48 L88 56 L78 46 L66 56 Z" fill="#f7df9c" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <circle cx="71" cy="66" r="4.5" fill="#f59f00" stroke="#111" strokeWidth="2" />
          <circle cx="89" cy="66" r="4.5" fill="#ff4d8d" stroke="#111" strokeWidth="2" />
          <path d="M76 76 Q80 81 84 76" stroke="#111" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    // 29. 支援·琉音: Chibi Liuyin/Dialyn badge portrait (split black/white bob hair, red hair clip, amber eyes)
    case 'assist_liuyin':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="80" cy="60" r="42" fill="#e9ecf2" stroke="#111" strokeWidth="5.2" />
          <circle cx="80" cy="64" r="24" fill="#fff0e4" stroke="#111" strokeWidth="4.2" />
          <path d="M52 64 C52 34 80 30 80 30 L80 54 L64 50 Z" fill="#1e222d" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <path d="M108 64 C108 34 80 30 80 30 L80 54 L96 50 Z" fill="#f7f9fc" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <rect x="92" y="40" width="12" height="5" rx="2" transform="rotate(18 92 40)" fill="#e62e3d" stroke="#111" strokeWidth="2" />
          <circle cx="71" cy="66" r="4.5" fill="#f59f00" stroke="#111" strokeWidth="2" />
          <circle cx="89" cy="66" r="4.5" fill="#f59f00" stroke="#111" strokeWidth="2" />
          <path d="M75 76 Q80 80 86 75" stroke="#111" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    // 30. 支援·安比: Chibi Anby badge portrait (silver bob, orange/black headphones, lime backdrop)
    case 'assist_anby':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="80" cy="60" r="42" fill="#b8f229" stroke="#111" strokeWidth="5.2" />
          <rect x="46" y="52" width="10" height="20" rx="4" fill="#232733" stroke="#111" strokeWidth="3.5" />
          <rect x="104" y="52" width="10" height="20" rx="4" fill="#ff731a" stroke="#111" strokeWidth="3.5" />
          <circle cx="80" cy="64" r="24" fill="#fff1e6" stroke="#111" strokeWidth="4.2" />
          <path d="M52 60 C54 32 106 32 108 60 L98 50 L84 56 L74 48 L62 56 Z" fill="#e8edf7" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <circle cx="71" cy="66" r="4.5" fill="#f08c00" stroke="#111" strokeWidth="2" />
          <circle cx="89" cy="66" r="4.5" fill="#f08c00" stroke="#111" strokeWidth="2" />
          <line x1="76" y1="77" x2="84" y2="77" stroke="#111" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    // 31. 支援·柚叶: Chibi Yuzuha badge portrait (crimson twin braids, green eyes, pastel pink backdrop)
    case 'assist_yuzuha':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="80" cy="60" r="42" fill="#ffc2d9" stroke="#111" strokeWidth="5.2" />
          <circle cx="80" cy="64" r="24" fill="#fff0e6" stroke="#111" strokeWidth="4.2" />
          <path d="M50 66 C50 32 110 32 110 66 L100 50 L86 58 L74 48 L60 58 Z" fill="#e62e4d" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <circle cx="54" cy="54" r="5" fill="#232733" stroke="#111" strokeWidth="2.2" />
          <circle cx="106" cy="54" r="5" fill="#232733" stroke="#111" strokeWidth="2.2" />
          <circle cx="71" cy="66" r="4.5" fill="#2bd968" stroke="#111" strokeWidth="2" />
          <circle cx="89" cy="66" r="4.5" fill="#2bd968" stroke="#111" strokeWidth="2" />
          <path d="M76 76 Q80 80 85 76" stroke="#111" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    // 32. 支援·菲欧妮: Chibi Phoenix badge portrait (blonde hair, ahoge, golden eyes, crimson backdrop)
    case 'assist_phoenix':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="80" cy="60" r="42" fill="#e02844" stroke="#111" strokeWidth="5.2" />
          <circle cx="80" cy="64" r="24" fill="#fff2e6" stroke="#111" strokeWidth="4.2" />
          <path d="M52 64 C52 32 108 32 108 64 L98 50 L84 58 L74 48 L60 58 Z" fill="#f7e3b5" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <path d="M80 30 Q86 18 94 26" stroke="#111" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <circle cx="71" cy="66" r="4.5" fill="#f5a623" stroke="#111" strokeWidth="2" />
          <circle cx="89" cy="66" r="4.5" fill="#f5a623" stroke="#111" strokeWidth="2" />
          <path d="M76 76 Q80 79 84 76" stroke="#111" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    // 33. 支援·猫又: Chibi Nekomata badge portrait (cat-ear headband, tan skin, mischievous cat grin)
    case 'assist_nekomata':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="80" cy="60" r="42" fill="#d92638" stroke="#111" strokeWidth="5.2" />
          <polygon points="54,40 60,18 72,34" fill="#2b211e" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <polygon points="106,40 100,18 88,34" fill="#2b211e" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <circle cx="80" cy="66" r="23" fill="#ebcbb0" stroke="#111" strokeWidth="4.2" />
          <path d="M54 60 C56 34 104 34 106 60 L96 48 L80 56 L64 48 Z" fill="#473029" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <circle cx="71" cy="67" r="4.8" fill="#ff3b30" stroke="#111" strokeWidth="2" />
          <circle cx="89" cy="67" r="4.8" fill="#ff3b30" stroke="#111" strokeWidth="2" />
          <path d="M73 77 Q76.5 81 80 77 Q83.5 81 87 77" stroke="#111" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    // 34. 支援·比利: Chibi Billy badge portrait (spiky white hair, cyborg faceplate, happy curved yellow eyes)
    case 'assist_billy':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <circle cx="80" cy="60" r="42" fill="#f4f6fb" stroke="#111" strokeWidth="5.2" />
          <polygon points="56,46 50,24 68,34 80,14 92,34 110,24 104,46" fill="#eef2fa" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
          <rect x="58" y="44" width="44" height="40" rx="14" fill="#252936" stroke="#111" strokeWidth="4.2" />
          <path d="M66 64 Q71 58 76 64" stroke="#ffe226" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M84 64 Q89 58 94 64" stroke="#ffe226" strokeWidth="3.8" strokeLinecap="round" />
          <rect x="50" y="56" width="8" height="16" rx="3" fill="#e02838" stroke="#111" strokeWidth="3" />
          <rect x="102" y="56" width="8" height="16" rx="3" fill="#e02838" stroke="#111" strokeWidth="3" />
        </svg>
      );

    // 35. 支援号召: Golden horn/bell emblem wrapped by swooping cyan-blue arrow & wing ribs
    case 'assist_call':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <path d="M26 54 L48 44 L44 68 Z" fill="#ffe226" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <path d="M134 54 L112 44 L116 68 Z" fill="#ffe226" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
          <g className="art-pulse">
            <polygon points="66,28 94,28 108,82 52,82" fill="#f5a623" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
            <circle cx="80" cy="86" r="9" fill="#ffd23f" stroke="#111" strokeWidth="4" />
            <path
              d="M42 74 C38 38 112 28 118 62 L128 56 L116 80 L98 64 L106 61 C100 40 52 46 54 72 Z"
              fill="#38b6ff"
              stroke="#111"
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    // 36. 最佳拍档!: Symmetrical Phaethon HDD/Bangboo visor mask with cyan & orange split lenses
    case 'best_partner':
      return (
        <svg viewBox="0 0 160 120" className={className} fill="none">
          <g className="art-bob">
            <polygon points="68,30 76,12 84,26 94,14 96,32" fill="#ffe226" stroke="#111" strokeWidth="3.8" strokeLinejoin="round" />
            <rect x="34" y="34" width="92" height="54" rx="24" fill="#2c3240" stroke="#111" strokeWidth="5.2" />
            <polygon points="48,50 74,54 70,72 46,66" fill="#2cf2d5" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
            <polygon points="112,50 86,54 90,72 114,66" fill="#ff841f" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
          </g>
        </svg>
      );

    default:
      return null;
  }
};
