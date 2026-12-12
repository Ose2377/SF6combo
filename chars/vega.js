"use strict";

registerChar("ベガ", {
  moves: {
    "214LP":       { tenkey: "214LP",                arrow: `${arr("↓↙←")}弱P`,              icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.LP}`,                         move: "弱バックフィストコンボ" },
    "214MP":       { tenkey: "214MP",                arrow: `${arr("↓↙←")}中P`,              icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.MP}`,                         move: "中バックフィストコンボ" },
    "214HP":       { tenkey: "214HP",                arrow: `${arr("↓↙←")}強P`,              icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.HP}`,                         move: "強バックフィストコンボ" },
    "214PP":       { tenkey: "214PP",                arrow: `${arr("↓↙←")}PP`,               icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.P, IMG.P)}`,              move: "ODバックフィストコンボ" },
    "214LP_WM":    { tenkey: "214LP(マイン付与時)",  arrow: `${arr("↓↙←")}弱P(マイン付与時)`,  icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.LP}(マイン付与時)`,             move: "弱バックフィストコンボ(マイン付与時)" },
    "214MP_WM":    { tenkey: "214MP(マイン付与時)",  arrow: `${arr("↓↙←")}中P(マイン付与時)`,  icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.MP}(マイン付与時)`,             move: "中バックフィストコンボ(マイン付与時)" },
    "214HP_WM":    { tenkey: "214HP(マイン付与時)",  arrow: `${arr("↓↙←")}強P(マイン付与時)`,  icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.HP}(マイン付与時)`,             move: "強バックフィストコンボ(マイン付与時)" },
    "214PP_WM":    { tenkey: "214PP(マイン付与時)",  arrow: `${arr("↓↙←")}PP(マイン付与時)`,   icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.P}${IMG.P}(マイン付与時)`,      move: "ODバックフィストコンボ(マイン付与時)" },
    "236LK":       { tenkey: "236LK",                arrow: `${arr("↓↘→")}弱K`,              icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.LK}`,                         move: "弱ダブルニープレス" },
    "236MK":       { tenkey: "236MK",                arrow: `${arr("↓↘→")}中K`,              icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.MK}`,                         move: "中ダブルニープレス" },
    "236HK":       { tenkey: "236HK",                arrow: `${arr("↓↘→")}強K`,              icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.HK}`,                         move: "強ダブルニープレス" },
    "236KK":       { tenkey: "236KK",                arrow: `${arr("↓↘→")}KK`,               icon: `${IMG.D}${IMG.DR}${IMG.R}${pair(IMG.K, IMG.K)}`,              move: "ODダブルニープレス" },
    "[4]6LP":      { tenkey: "[4]6LP",               arrow: `${arr("[←]→")}弱P`,              icon: `${IMG.LC}${IMG.R}${IMG.LP}`,                                 move: "弱サイコクラッシャーアタック" },
    "[4]6MP":      { tenkey: "[4]6MP",               arrow: `${arr("[←]→")}中P`,              icon: `${IMG.LC}${IMG.R}${IMG.MP}`,                                 move: "中サイコクラッシャーアタック" },
    "[4]6HP":      { tenkey: "[4]6HP",               arrow: `${arr("[←]→")}強P`,              icon: `${IMG.LC}${IMG.R}${IMG.HP}`,                                 move: "強サイコクラッシャーアタック" },
    "[4]6PP":      { tenkey: "[4]6PP",               arrow: `${arr("[←]→")}PP`,               icon: `${IMG.LC}${IMG.R}${IMG.P}${IMG.P}`,                          move: "ODサイコクラッシャーアタック" },
    "[4]6LP_WM":   { tenkey: "[4]6LP(マイン付与時)", arrow: `${arr("[←]→")}弱P(マイン付与時)`, icon: `${IMG.LC}${IMG.R}${IMG.LP}(マイン付与時)`,                   move: "弱サイコクラッシャーアタック(マイン付与時)" },
    "[4]6MP_WM":   { tenkey: "[4]6MP(マイン付与時)", arrow: `${arr("[←]→")}中P(マイン付与時)`, icon: `${IMG.LC}${IMG.R}${IMG.MP}(マイン付与時)`,                   move: "中サイコクラッシャーアタック(マイン付与時)" },
    "[4]6HP_WM":   { tenkey: "[4]6HP(マイン付与時)", arrow: `${arr("[←]→")}強P(マイン付与時)`, icon: `${IMG.LC}${IMG.R}${IMG.HP}(マイン付与時)`,                   move: "強サイコクラッシャーアタック(マイン付与時)" },
    "[4]6PP_WM":   { tenkey: "[4]6PP(マイン付与時)", arrow: `${arr("[←]→")}PP(マイン付与時)`,  icon: `${IMG.LC}${IMG.R}${IMG.P}${IMG.P}(マイン付与時)`,            move: "ODサイコクラッシャーアタック(マイン付与時)" },
    "[2]8LK":      { tenkey: "[2]8LK",              arrow: `${arr("[↓]↑")}弱K`,             ikon: `${IMG.DC}${IMG.U}${IMG.LK}`,                                 move: "弱シャドウライズ"},
    "[2]8MK":      { tenkey: "[2]8MK",              arrow: `${arr("[↓]↑")}中K`,             ikon: `${IMG.DC}${IMG.U}${IMG.MK}`,                                 move: "中シャドウライズ"},
    "[2]8HK":      { tenkey: "[2]8HK",              arrow: `${arr("[↓]↑")}強K`,             ikon: `${IMG.DC}${IMG.U}${IMG.HK}`,                                 move: "強シャドウライズ"},
    "[2]8KK":      { tenkey: "[2]8KK",              arrow: `${arr("[↓]↑")}KK`,             ikon: `${IMG.DC}${IMG.U}${IMG.K}${IMG.K}`,                                 move: "ODシャドウライズ"},
    "SR-K":        { tenkey: "K(シャドウライズ中に)",              arrow: `K(シャドウライズ中に)`,             ikon: `${IMG.K}(シャドウライズ中に)`,                                 move: "ヘッドプレス"},
    "SR-K-P":        { tenkey: "K(シャドウライズ中に)▶P(ヘッドプレス後に)",              arrow: `K(シャドウライズ中に)▶P(ヘッドプレス後に)`,             ikon: `${IMG.K}(シャドウライズ中に)${IMG.ARROW_R}${IMG.P}(ヘッドプレス後に)`,                                 move: "ヘッドプレス▶サマーソルトスカルダイバー"},
    "236236K":     { tenkey: "236236K",              arrow: `${arr("↓↘→↓↘→")}K`,            icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.D}${IMG.DR}${IMG.R}${IMG.K}`, move: "ニープレスナイトメア" },
    "214214K":     { tenkey: "214214K",              arrow: `${arr("↓↙←↓↙←")}K`,            icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.D}${IMG.DL}${IMG.L}${IMG.K}`, move: "サイコパニッシャー" },
    "236236P":     { tenkey: "236236P",              arrow: `${arr("↓↘→↓↘→")}P`,            icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.D}${IMG.DR}${IMG.R}${IMG.P}`, move: "アンリミテッドサイコクラッシャー" },
    "6HP":         { tenkey: "6HP",                  arrow: `${arr("→")}強P`,                icon: `${IMG.R}${IMG.HP}`,                                          move: "サイコハンマー" },
    "4HK":         { tenkey: "4HK",                  arrow: `${arr("←")}強K`,                icon: `${IMG.L}${IMG.HK}`,                                          move: "イビルニー" },
    "3HK":         { tenkey: "3HK",                  arrow: `${arr("↘")}強K`,                icon: `${IMG.DR}${IMG.HK}`,                                         move: "ホバーキック" },
    "JMP-MP":      { tenkey: "JMP▶MP",              arrow: `${arr("←")}中P${arr("▶")}中P`,    icon: `${IMG.L}${IMG.MP}${IMG.ARROW_R}${IMG.MP}`,                move: "グロームストレルカ(2)" },
    "MP-6HP":      { tenkey: "MP▶6HP",              arrow: `中P${arr("▶")}→強P`,            icon: `${IMG.MP}${IMG.ARROW_R}${IMG.R}${IMG.HP}`,                 move: "シャドウハンマー" },
    "MP-2HK":      { tenkey: "MP▶2HK",              arrow: `中P${arr("▶")}↓強K`,            icon: `${IMG.MP}${IMG.ARROW_R}${IMG.D}${IMG.HK}`,                 move: "シャドウスピア" }
  },
tagGroups: [
    { label: "始動・状況", tags: ["マイン付与時"] },
    { label: "リターン", tags: ["マイン締め"] }
  ],
  combos: [
    {
      situation: "中央・画面端・基本・マイン締め",
      starter: "中P",
      drive: 2,
      sa: "",
      recipe: "MP > 2MP > 236KK",
      lineBranch: [
        "214HP",
        "6HP > 214LP"
      ],
      branch: [
        "",
        ""
      ],
      lineMemo: [
        "超基本コンボ。強マイン後はラッシュで中段/小足/投げが重なる。端では前ステ>持続膝。",
        "超基本コンボ。悪夢をみせてやろう"
      ]
    },
    {
      situation: "基本・低コスト・ゲージ回収・マイン付与時",
      starter: "ラッシュ攻撃",
      drive: 3,
      sa: "",
      recipe: "DR > 4HK > MP > 2MP > 236KK > 236HK > (マイン起爆) > [2]8HK > SR-K-P > 214LP",
      lineBranch: [
        ""
      ],
      branch: [
        ""
      ],
      lineMemo: [
        "１ゲージ回収コンボ。",

      ]
    },
    {
      situation: "中央・画面端・基本・低コスト・マイン付与時・マイン締め",
      starter: "強P(PC)",
      drive: 0,
      sa: "",
      recipe: "HK(PC) > LK_FK > 4HK > [4]6HP",
      memo: "テンプレート"
    },
    {
      situation: "",
      starter: "",
      drive: 0,
      sa: "",
      recipe: "2LK > 2LP > LP > [4]6LP > 236236P",
      memo: "テンプレート"
    },
    {
      situation: "中央・画面端・基本・運び重視・火力重視・マイン締め",
      starter: "屈中P始動",
      drive: 3,
      sa: ["-", "SA3"],
      recipe: "2MP > CR > 2HP > 236HK",
      lineBranch: [
        "",
        "214MP"
      ],
      rewardBranch: [
        "236MK",
        "46HP",
        "214LP"
      ],
      branch: [
        "",
        "236236P"
      ],
      memo: "状況に合わせてリワード（運び・火力・マイン締め）を選択。"
    }
  ]
});