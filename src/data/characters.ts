import type { ArchetypeFaction, CardId, CharacterId } from '../types/game';

export interface ArchetypeGuideDef {
  faction: ArchetypeFaction;
  title: string;
  owner: CharacterId;
  starterBoxId: string;
  summary: string;
  tips: string[];
  lineup6: [CardId, CardId, CardId, CardId, CardId, CardId];
  earlyLineup3: [CardId, CardId, CardId];
}

export interface CharacterDef {
  id: CharacterId;
  slotCode: '01' | '02' | '03';
  name: string;
  fullName: string;
  codeName: string;
  polaroidFooter: string;
  themeColor: string;
  cardBg: string;
  description: string;
  factions: [ArchetypeFaction, ArchetypeFaction];
  vanPlate: string;
  vanDecal: string;
}

export const CHARACTERS: Record<CharacterId, CharacterDef> = {
  yuzuha: {
    id: 'yuzuha',
    slotCode: '01',
    name: '柚叶',
    fullName: '浮波柚叶',
    codeName: 'YUZUHA',
    polaroidFooter: 'YUZUHA',
    themeColor: '#ff70a6',
    cardBg: '#ffeaf2',
    description: '只要带上糖果，背上阿釜，浮波柚叶的「诡屋」冒险便不再畏惧任何困难！',
    factions: ['candy', 'tanuki'],
    vanPlate: 'FP·FR',
    vanDecal: 'YUZUHA',
  },
  belle: {
    id: 'belle',
    slotCode: '02',
    name: '铃',
    fullName: '铃 · 法厄同',
    codeName: 'BELLE',
    polaroidFooter: 'BELLE&WISE',
    themeColor: '#ff8a2b',
    cardBg: '#eceef4',
    description: '当惊吓缺乏灵感时，店主们的欢呼和代理人们的支援都将来到「法厄同」的身边。',
    factions: ['cheer', 'chain'],
    vanPlate: 'FP·SS',
    vanDecal: 'BELLE & WISE',
  },
  phoenix: {
    id: 'phoenix',
    slotCode: '03',
    name: '菲欧妮',
    fullName: '菲欧妮',
    codeName: 'PHOENIX',
    polaroidFooter: 'PHOENIX',
    themeColor: '#ffe226',
    cardBg: '#f8f4ea',
    description: '电量既可以分配给无限的飞弹，也可以积攒永恒炽热的火焰…唯一确定的是，菲欧妮的火力非常充沛。',
    factions: ['missile', 'fireball'],
    vanPlate: 'FP·OR',
    vanDecal: 'PHOENIX',
  },
};

export const CHARACTER_ORDER: CharacterId[] = ['yuzuha', 'belle', 'phoenix'];

export const ARCHETYPE_GUIDES: Record<ArchetypeFaction, ArchetypeGuideDef> = {
  candy: {
    faction: 'candy',
    title: '糖果流',
    owner: 'yuzuha',
    starterBoxId: 'candy_box',
    summary:
      '前置的「糖果派对」能够为后续所有「糖果」攻击卡牌提供大量伤害加成，再通过「过载糖弹」和「蓄能糖弹」将伤害传递至「糖果连弹」，在末位卡牌处打出爆发伤害！',
    tips: [
      '「糖果盛宴」置于 1 号开幕位可提供最高 +266% 全队糖果乘区，搭配「糖果派对」叠高基础面板。',
      '「过载糖弹」紧邻「蓄能糖弹」放置，可先将蓄能糖弹面板翻至 4 倍，再全额复制传递给末位「糖果连弹」（蓄能糖弹自身仍会打出全额伤害！）。',
      '4★「糖果连弹」触发「额外释放一次！」时，第 2 击会在第 1 击放大后的面板上二次叠乘，轻松突破十万惊吓值！',
    ],
    earlyLineup3: ['candy_party', 'gem_candy', 'lava_candy'],
    lineup6: ['candy_feast', 'candy_party', 'scream_candy', 'overload_candy', 'charge_candy', 'candy_barrage'],
  },
  tanuki: {
    faction: 'tanuki',
    title: '狸猫流',
    owner: 'yuzuha',
    starterBoxId: 'tanuki_box',
    summary:
      '通过「狸猫巨人」跨回合永久积累力量，配合开幕位的「魔法之『狸』」与「倍化之『狸』」成倍放大当回合力量，最后由「狸猫戏法」或「声援之『狸』」打出超高连击终结！',
    tips: [
      '「魔法之『狸』」放在 1 号开幕位可令后续所有力量获取最高翻倍，连「狸猫巨人」增加的跨回合永久力量与「倍化之『狸』」的百分比增量也会一并被放大！',
      '中期用多张「狸猫利爪」或「狸猫秘术」在前排垫高力量基数，5 号位放「倍化之『狸』」瞬间膨胀力量池。',
      '每 15 点力量即可为末位「狸猫戏法」提供 +1 连击数，800+ 力量时单卡可打出 50+ 段毁天灭地连击！',
    ],
    earlyLineup3: ['tanuki_drink', 'tanuki_claw', 'tanuki_hat'],
    lineup6: ['tanuki_magic', 'tanuki_giant', 'tanuki_claw', 'tanuki_secret', 'tanuki_double', 'tanuki_trick'],
  },
  cheer: {
    faction: 'cheer',
    title: '助威流',
    owner: 'belle',
    starterBoxId: 'cheer_box',
    summary:
      '前置多张辅助卡牌并通过「好运安可」和「锦鲤拉面」组合获取大量欢呼，最后通过「火锅的力量」和「汀曼特调」打出爆发伤害！',
    tips: [
      '每层「欢呼」提供 +10% 总伤害（拥有「最好的店长！」时最高 +18%/层），但会在下一张攻击卡出手后全部消耗。',
      '将「好运安可」放在「锦鲤拉面」左侧，可让锦鲤拉面连续多次结算前置辅助卡数量，瞬间叠出上百层欢呼！',
      '5 号位放置「火锅的力量」可在打出巨额伤害后全额返还消耗的欢呼，让 6 号位「汀曼特调」再吃满一整轮欢呼爆发！',
    ],
    earlyLineup3: ['mod_power', 'movie_cheer', 'barrel_treasure'],
    lineup6: ['mod_power', 'idol_support', 'lucky_encore', 'koi_ramen', 'hotpot_power', 'tinman_special'],
  },
  chain: {
    faction: 'chain',
    title: '连携流',
    owner: 'belle',
    starterBoxId: 'chain_box',
    summary:
      '由前置的「支援·安比」打开连携窗口，在连携窗口中使用「连携」卡牌触发连携强化末位卡牌，最后通过末位的「支援·菲欧妮」打出爆发伤害！',
    tips: [
      '「支援·安比」放在 1 号开幕位，不仅能作为首张连携卡开启右侧连携链，还能先手将末位攻击卡基础伤害翻倍！',
      '注意保持「连携」阵营卡连续相邻摆放（不要在中间混入通用卡断连）；用「支援号召」强化「支援·比利」或「支援·猫又」可一次性狂刷多次连携计数。',
      '末位「支援·菲欧妮」触发谢幕时会根据全场累计触发过的连携次数增加连击段数，配合猫又与比利的末位增幅一击清场！',
    ],
    earlyLineup3: ['assist_anby', 'assist_liuyin', 'assist_alice'],
    lineup6: ['assist_anby', 'assist_yuzuha', 'assist_call', 'assist_billy', 'assist_nekomata', 'assist_phoenix'],
  },
  missile: {
    faction: 'missile',
    title: '飞弹流',
    owner: 'phoenix',
    starterBoxId: 'missile_box',
    summary:
      '手牌中最左侧的「汇能指令」和最右侧的「额外收获」都能够获取「动能积蓄」，通过出售「动能积蓄」可获取蓄能，提高所有卡牌的连击数！',
    tips: [
      '把「汇能指令」放 1 号开幕位、「额外收获」放最末谢幕位，每回合稳定白嫖高星「动能积蓄」。',
      '「动能积蓄」两张同星合并再卖收益翻倍，最高可合至 4★（出售蓄能 +24）；先卖固定蓄能卡，再用「精准积蓄」按百分比进一取整放大！',
      '「追击指令」尽量靠左放置（如 2 号位），让右侧所有高频飞弹攻击卡吃满单段伤害加成。',
    ],
    earlyLineup3: ['energy_directive', 'missile_salvo', 'extra_harvest'],
    lineup6: [
      'energy_directive',
      'pursuit_directive',
      'damage_convert',
      'endless_firepower',
      'momentum_technique',
      'extra_harvest',
    ],
  },
  fireball: {
    faction: 'fireball',
    title: '火球流',
    owner: 'phoenix',
    starterBoxId: 'fireball_box',
    summary:
      '通过升级「火焰瓶」源源不断产出「小火苗」，两度合星进化为高倍率核心卡「燎原之火」，配合开幕位「熔合」与「焕生火苗」打出指数级烈焰连爆！',
    tips: [
      '「火焰瓶」每次升星都会按升星前星级赠送 1/2/4 张「小火苗」（两张 3★ 合 4★ 时直接白送 4 张小火苗！）。',
      '两张 1★「小火苗」合并进化为 1★「新生之焰」，两张 1★「新生之焰」合并进化为 1★「燎原之火」（也可使用「升级补丁」直接点升进化！）。',
      '场上每多放一张「燎原之火」，后续「燎原之火」与「狂暴火焰」都会获得巨额叠乘；将「焕生火苗」放在最强「燎原之火」左侧即可实现多段核爆！',
    ],
    earlyLineup3: ['flame_fusion', 'fire_bottle', 'scorch_lava'],
    lineup6: ['flame_fusion', 'fire_bottle', 'prairie_fire', 'prairie_fire', 'revive_spark', 'raging_fire'],
  },
};
