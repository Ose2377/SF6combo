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
    "[2]8LK":      { tenkey: "[2]8LK",               arrow: `${arr("[↓]↑")}弱K`,              icon: `${IMG.DC}${IMG.U}${IMG.LK}`,                                 move: "弱シャドウライズ" },
    "[2]8MK":      { tenkey: "[2]8MK",               arrow: `${arr("[↓]↑")}中K`,              icon: `${IMG.DC}${IMG.U}${IMG.MK}`,                                 move: "中シャドウライズ" },
    "[2]8HK":      { tenkey: "[2]8HK",               arrow: `${arr("[↓]↑")}強K`,              icon: `${IMG.DC}${IMG.U}${IMG.HK}`,                                 move: "強シャドウライズ" },
    "[2]8KK":      { tenkey: "[2]8KK",               arrow: `${arr("[↓]↑")}KK`,              icon: `${IMG.DC}${IMG.U}${IMG.K}${IMG.K}`,                          move: "ODシャドウライズ" },
    "SR-K":        { tenkey: "K(シャドウライズ中に)",              arrow: `K(シャドウライズ中に)`,              icon: `${IMG.K}(シャドウライズ中に)`,                                 move: "ヘッドプレス" },
    "SR-K-P":      { tenkey: "K(シャドウライズ中に)▶P(ヘッドプレス後に)", arrow: `K(シャドウライズ中に)▶P(ヘッドプレス後に)`, icon: `${IMG.K}(シャドウライズ中に)${IMG.ARROW_R}${IMG.P}(ヘッドプレス後に)`, move: "ヘッドプレス▶サマーソルトスカルダイバー" },
    "SR-KK":       { tenkey: "KK(シャドウライズ中に)",             arrow: `KK(シャドウライズ中に)`,             icon: `${IMG.K}${IMG.K}(シャドウライズ中に)`,                         move: "ODヘッドプレス" },
    "SR-P":        { tenkey: "P(シャドウライズ中に)",              arrow: `P(シャドウライズ中に)`,              icon: `${IMG.P}(シャドウライズ中に)`,                                 move: "デビルリバース" },
    "SR-PP":       { tenkey: "PP(シャドウライズ中に)",             arrow: `PP(シャドウライズ中に)`,             icon: `${IMG.P}${IMG.P}(シャドウライズ中に)`,                         move: "ODデビルリバース" },
    "SR-P_WM":     { tenkey: "P(シャドウライズ中に)(マイン付与時)",  arrow: `P(シャドウライズ中に)(マイン付与時)`,  icon: `${IMG.P}(シャドウライズ中に)(マイン付与時)`,                  move: "デビルリバース(マイン付与時)" },
    "OD_SR-K":     { tenkey: "K(ODシャドウライズ中に)",            arrow: `K(ODシャドウライズ中に)`,            icon: `${IMG.K}(ODシャドウライズ中に)`,                               move: "ODヘッドプレス" },
    "SR-PP_WM":    { tenkey: "PP(シャドウライズ中に)(マイン付与時)", arrow: `PP(シャドウライズ中に)(マイン付与時)`, icon: `${IMG.P}${IMG.P}(シャドウライズ中に)(マイン付与時)`,           move: "ODデビルリバース(マイン付与時)" },
    "OD_SR-P":     { tenkey: "P(ODシャドウライズ中に)",            arrow: `P(ODシャドウライズ中に)`,            icon: `${IMG.P}(ODシャドウライズ中に)`,                               move: "ODデビルリバース" },
    "OD_SR-P_WM":  { tenkey: "P(ODシャドウライズ中に)(マイン付与時)", arrow: `P(ODシャドウライズ中に)(マイン付与時)`, icon: `${IMG.P}(ODシャドウライズ中に)(マイン付与時)`,                move: "ODデビルリバース(マイン付与時)" },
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
      starter: "中P",
      situation: "中央・画面端・基本・マイン締め",
      base: "MP > 2MP > 236KK",
      routes: [
        ["中央",   "-", 2, "214HP",         "超基本コンボ。強マイン後はラッシュで中段/小足/投げが重なる。端では前ステ>持続膝。"],
        ["画面端", "-", 2, "6HP > 214LP",   "超基本コンボ。悪夢をみせてやろう"]
      ]
    },
    {
      starter: "ラッシュ攻撃",
      situation: "基本・低コスト・ゲージ回収・マイン付与時",
      base: "DR > 4HK/LK > MP > 2MP > 236KK > 236HK > (マイン起爆) > [2]8HK > SR-K-P > 214LP",
      routes: [
        ["", "-", 3, "", "マイン再付与&1ゲージ回収のできる激つよ神コンボ。ちょいむず。"]
      ]
    },
    {
      starter: "確定反撃",
      situation: "中央・画面端・基本・低コスト",
      base: "HK(PC) > LK_FK > 4HK",
      routes: [
        ["中央",   "SA1", 0, "[4]6HP_WM > 236236K",                                "中央強サイコはSA1のみ入る。"],
        ["画面端", "-",   0, "[4]6HP_WM > 214LP",                                  "端ノーゲージ高火力でマイン再付与。"],
        ["画面端", "SA3", 4, "[4]6PP_WM > [2]8HK > SR-KK > 6HP > [4]6LP > 236236P", "端リーサル・火力重視。"]
      ]
    },
    {
      starter: "最大確反",
      situation: "密着・リーサル・ガチ最大・確反・マイン付与時",
      base: "HK(PC) > [2]8KK > OD_SR-K > [4]6PP > [2]8HK > SR-KK",
      routes: [
        ["", "-",   6, "6HP > [4]6LP",                  "SAなし弱サイコ締め。"],
        ["", "SA1", 6, "HP > 236236K",                  "強P>SA1が最大"],
        ["", "SA2", 8, "6HP > 214PP > 214214K",         "DゲージMAX時のみ可能。足りなければSA1と同じく強P>SA2にする。"],
        ["", "SA3", 6, "6HP > [4]6LP > SA3",            "7000超えのガチ最大。敵は死ぬ。"]
      ]
    },
    {
      starter: "弱攻撃",
      situation: "基本・低コスト・中央・画面端",
      base: "2LK > 2LP > LP",
      routes: [
        ["中央",   "-",   0, "[4]6LP",                                            "中央は弱サイコ締め。"],
        ["中央",   "SA3", 6, "CR > LP > MP > CR > HK > 4HK > [4]6HP > 236236P",   "基本小技伸ばしコンボ。"],
        ["画面端", "-",   2, "214PP",                                             "端はODマインで攻め継続。"],
        ["画面端", "SA3", 0, "[4]6LP > SA3",                                      "テンプレート。"]
      ]
    },
    {
      starter: "ラッシュ攻撃",
      situation: "基本・低コスト",
      base: "DR > 4MP > 2HP",
      routes: [
        ["中央",   "SA1", 3, "[2]8HK-K > SA1",                                    "中央はSA1締め。"],
        ["画面端", "-",   3, "[2]8HK-K-P",                                        "端ノーゲージで起き攻め。"],
        ["画面端", "SA3", 3, "[2]8HK-K > 236236P",                                "端リーサル・火力重視。"]
      ]
    }
  ]
});
