"use strict";

registerChar("JP", {
  moves: {
    "22P":        { tenkey: "22P",        arrow: `${arr("↓↓")}P`,          icon: `${IMG.D}${IMG.D}${IMG.P}`,                               move: "トリグラフ" },
    "22LP":       { tenkey: "22LP",       arrow: `${arr("↓↓")}弱P`,        icon: `${IMG.D}${IMG.D}${IMG.LP}`,                              move: "弱トリグラフ" },
    "22MP":       { tenkey: "22MP",       arrow: `${arr("↓↓")}中P`,        icon: `${IMG.D}${IMG.D}${IMG.MP}`,                              move: "中トリグラフ" },
    "22HP":       { tenkey: "22HP",       arrow: `${arr("↓↓")}強P`,        icon: `${IMG.D}${IMG.D}${IMG.HP}`,                              move: "強トリグラフ" },
    "22LP+MP":    { tenkey: "22LP+MP",    arrow: `${arr("↓↓")}弱P+中P`,    icon: `${IMG.D}${IMG.D}${pair(IMG.LP, IMG.MP)}`,                move: "OD弱トリグラフ" },
    "22LP+HP":    { tenkey: "22LP+HP",    arrow: `${arr("↓↓")}弱P+強P`,    icon: `${IMG.D}${IMG.D}${pair(IMG.LP, IMG.HP)}`,                move: "OD中トリグラフ" },
    "22MP+HP":    { tenkey: "22MP+HP",    arrow: `${arr("↓↓")}中P+強P`,    icon: `${IMG.D}${IMG.D}${pair(IMG.MP, IMG.HP)}`,                move: "OD強トリグラフ" },
    "22PP":       { tenkey: "22PP",       arrow: `${arr("↓↓")}PP`,         icon: `${IMG.D}${IMG.D}${pair(IMG.P, IMG.P)}`,                  move: "ODトリグラフ" },
    "236LP":      { tenkey: "236LP",      arrow: `${arr("↓↘→")}弱P`,       icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.LP}`,                     move: "弱ストリボーグ" },
    "236MP":      { tenkey: "236MP",      arrow: `${arr("↓↘→")}中P`,       icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.MP}`,                     move: "中ストリボーグ" },
    "236HP":      { tenkey: "236HP",      arrow: `${arr("↓↘→")}強P`,       icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.HP}`,                     move: "強ストリボーグ" },
    "236PP":      { tenkey: "236PP",      arrow: `${arr("↓↘→")}PP`,        icon: `${IMG.D}${IMG.DR}${IMG.R}${pair(IMG.P, IMG.P)}`,          move: "ODストリボーグ" },
    "214P":       { tenkey: "214P",       arrow: `${arr("↓↙←")}P`,         icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.P}`,                      move: "ヴィーハト" },
    "214LP":      { tenkey: "214LP",      arrow: `${arr("↓↙←")}弱P`,       icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.LP}`,                     move: "弱ヴィーハト" },
    "214MP":      { tenkey: "214MP",      arrow: `${arr("↓↙←")}中P`,       icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.MP}`,                     move: "中ヴィーハト" },
    "214HP":      { tenkey: "214HP",      arrow: `${arr("↓↙←")}強P`,       icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.HP}`,                     move: "強ヴィーハト" },
    "214LP_VA":   { tenkey: "214LP(設置中に)",     arrow: `${arr("↓↙←")}弱P`,     icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.LP}(設置中に)`,             move: "弱ワープ" },
    "214MP_VA":   { tenkey: "214MP(設置中に)",     arrow: `${arr("↓↙←")}中P`,     icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.MP}(設置中に)`,             move: "中ワープ" },
    "214LP/MP_VA":{ tenkey: "214LPorMP(設置中に)", arrow: `${arr("↓↙←")}弱or中P`, icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.LP}${IMG.OR}${IMG.MP}(設置中に)`, move: "ヴィーハト・アクノ" },
    "214HP_VA":   { tenkey: "214HP(設置中に)",     arrow: `${arr("↓↙←")}強P`,     icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.HP}(設置中に)`,             move: "ヴィーハト・チェーニ" },
    "214LP+MP":   { tenkey: "214LP+MP",   arrow: `${arr("↓↙←")}弱P+中P`,   icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.LP, IMG.MP)}`,        move: "OD弱ヴィーハト" },
    "214LP+HP":   { tenkey: "214LP+HP",   arrow: `${arr("↓↙←")}弱P+強P`,   icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.LP, IMG.HP)}`,        move: "OD中ヴィーハト" },
    "214MP+HP":   { tenkey: "214MP+HP",   arrow: `${arr("↓↙←")}中P+強P`,   icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.MP, IMG.HP)}`,        move: "ODヴィーハト" },
    "214PP":      { tenkey: "214PP",      arrow: `${arr("↓↙←")}PP`,        icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.P, IMG.P)}`,          move: "ODヴィーハト" },
    "22K":        { tenkey: "22K",        arrow: `${arr("↓↓")}K`,          icon: `${IMG.D}${IMG.D}${IMG.K}`,                               move: "アムネジア" },
    "22KK":       { tenkey: "22KK",       arrow: `${arr("↓↓")}KK`,         icon: `${IMG.D}${IMG.D}${pair(IMG.K, IMG.K)}`,                  move: "ODアムネジア" },
    "236LK":      { tenkey: "236LK",      arrow: `${arr("↓↘→")}弱K`,       icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.LK}`,                     move: "弱トルバラン" },
    "236MK":      { tenkey: "236MK",      arrow: `${arr("↓↘→")}中K`,       icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.MK}`,                     move: "中トルバラン" },
    "236HK":      { tenkey: "236HK",      arrow: `${arr("↓↘→")}強K`,       icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.HK}`,                     move: "強トルバラン" },
    "236KK":      { tenkey: "236KK",      arrow: `${arr("↓↘→")}KK`,        icon: `${IMG.D}${IMG.DR}${IMG.R}${pair(IMG.K, IMG.K)}`,          move: "ODトルバラン" },
    "214K":       { tenkey: "214K",       arrow: `${arr("↓↙←")}K`,         icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.K}`,                      move: "アブニマーチ" },
    "214KK":      { tenkey: "214KK",      arrow: `${arr("↓↙←")}KK`,        icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.K, IMG.K)}`,          move: "ODアブニマーチ" },
    "236236P":    { tenkey: "236236P",    arrow: `${arr("↓↘→↓↘→")}P`,     icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.D}${IMG.DR}${IMG.R}${IMG.P}`, move: "チェルノボーグ" },
    "214214P":    { tenkey: "214214P",    arrow: `${arr("↓↙←↓↙←")}P`,     icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.D}${IMG.DL}${IMG.L}${IMG.P}`, move: "ラヴーシュカ" },
    "236236K":    { tenkey: "236236K",    arrow: `${arr("↓↘→↓↘→")}K`,     icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.D}${IMG.DR}${IMG.R}${IMG.K}`, move: "ザプリェット" },
    "6MK":        { tenkey: "6MK",        arrow: `${arr("→")}中K`,         icon: `${IMG.R}${IMG.MK}`,                                      move: "ギリオチーナ" },
    "3HP":        { tenkey: "3HP",        arrow: `${arr("↘")}強P`,         icon: `${IMG.DR}${IMG.HP}`,                                     move: "シャーロスチ" },
    "6HK":        { tenkey: "6HK",        arrow: `${arr("→")}強K`,         icon: `${IMG.R}${IMG.HK}`,                                      move: "ヴィリーナ" },
    "4MP":        { tenkey: "4MP",        arrow: `${arr("←")}中P`,         icon: `${IMG.L}${IMG.MP}`,                                      move: "グロームストレルカ(1)" },
    "4MP-MP":     { tenkey: "4MP▶MP",     arrow: `${arr("←")}中P${arr("▶")}中P`, icon: `${IMG.L}${IMG.MP}${IMG.ARROW_R}${IMG.MP}`,        move: "グロームストレルカ(2)" },
    "HK-HP":      { tenkey: "HK▶HP",      arrow: `強K${arr("▶")}強P`,     icon: `${IMG.HK}${IMG.ARROW_R}${IMG.HP}`,                       move: "ジラント" },
    "HK-HP-HP":   { tenkey: "HK▶HP▶HP",   arrow: `強K${arr("▶")}強P${arr("▶")}強P`, icon: `${IMG.HK}${IMG.ARROW_R}${IMG.HP}${IMG.ARROW_R}${IMG.HP}`, move: "ジラントルカー" },
    "HK-HP-HK":   { tenkey: "HK▶HP▶HK",   arrow: `強K${arr("▶")}強P${arr("▶")}強K`, icon: `${IMG.HK}${IMG.ARROW_R}${IMG.HP}${IMG.ARROW_R}${IMG.HK}`, move: "ジラントナガー" }
  },
  tagGroups: [
    { label: "始動・状況", tags: ["設置後"] },
    { label: "JP専用", tags: ["設置締め", "SA2連携"] }
  ],
  combos: [
    {
      situation: "中央・基本・設置締め",
      starter: "屈中P始動",
      drive: [3, 5, 5],
      sa: "-,SA2,SA3",
      recipe: "2MP > CR > 2HP > 236HP > 236MK",
      branch: [
        "22HP > 214HP",
        "22MP+HP > 214214P > 214HP > 66 > 9 > 236MP",
        "22MP+HP > 22HP > 236236K"
      ],
      memo: "超基本コンボ。設置後は弾でDゲージ削り&回復を狙う。歩きでDゲージ回復&ライン上げもgood。ラッシュと飛びに注意。"
    },
    {
      situation: "基本・ノーゲージ・設置後",
      starter: "中or強トルバランhit",
      drive: 0,
      recipe: "(設置締め) > 236MK > 22HP > (設置自動起爆) > 236MK > 22HP > 214HP",
      memo: "端設置後に中下弾ヒット後の基本コンボ。ノーゲージで高火力なのに再設置も可能な神コンボ。中級者以上には基本当たらない。"
    },
    {
      situation: "画面端・基本・リーサル",
      starter: "強K始動",
      drive: 5,
      sa: "SA1,SA3",
      recipe: "HK > 2MP > CR > (6HK > 236MP)×2 > HP > 236KK > 22P",
      branch: [
        "236236P",
        "236LP > 236236K"
      ],
      memo: "画面端基本リーサルコンボ。通称Wヴィリーナコンボ。"
    },
    {
      situation: "基本・中央・SA2連携",
      starter: "ジラント始動",
      drive: 1,
      sa: "SA2",
      recipe: "HK-HP > 214214P > 2MK > HK > 2HP > 214HP > HP > DI > 22HP > 214HP",
      memo: "超基本SA2コンボ。相手のDゲージを2本削れる。"
    },
    {
      situation: "基本・リーサル・最大・スタン",
      starter: "OD設置",
      drive: 6,
      sa: "SA3",
      recipe: "214PP > 236MP > 2HK_fk > 214LP+MP > HP > 236HK > 214HP_VA > 236KK > 22P > 236LP > 236236K",
      memo: "3ゲージ基本最大コンボ。"
    },
    {
      situation: "端背負い・入れ替え・低コスト・状況重視・DI(PC)",
      starter: "インパクトPC始動",
      drive: 3,
      recipe: "214LP+MP > LP > 6HK > 214MP_VA > JMK > JMK > HP > 214HP",
      memo: "入れ替えて設置できるオシャレなガチコン。"
    },
    {
      situation: "端強P(PC)設置コンボ",
      starter: "強P(PC)",
      drive: 6,
      sa: "SA3",
      recipe: "HP_PC > 214PP > MK > 236LP > 2HK_fk > 214PP > HP > 236HK > JHP_fk > 236KK > 22P > 236LP > 236236K",
      memo: "OD設置×2のJPらしいコンボ。f消費のジャンプ攻撃は投げでも何でも可。"
    },
    {
      situation: "",
      starter: "",
      drive: 0,
      sa: "",
      recipe: "2LK > 2LP > LP > 236LP",
      memo: "テンプレート"
    }
  ]
});