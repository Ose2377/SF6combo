"use strict";

registerChar("アレックス", {
  moves: {
    "236LP":        { tenkey: "236LP",             arrow: `${arr("↓↘→")}弱P`,       icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.LP}`,                     move: "弱フラッシュアックス" },
    "236MP":        { tenkey: "236MP",             arrow: `${arr("↓↘→")}中P`,       icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.MP}`,                     move: "中フラッシュアックス" },
    "236HP":        { tenkey: "236HP",             arrow: `${arr("↓↘→")}強P`,       icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.HP}`,                     move: "フラッシュチョップ" },
    "236PP":        { tenkey: "236PP",             arrow: `${arr("↓↘→")}PP`,        icon: `${IMG.D}${IMG.DR}${IMG.R}${pair(IMG.P, IMG.P)}`,          move: "ODフラッシュチョップ" },
    "236PP-1":        { tenkey: "236PP(1)",             arrow: `${arr("↓↘→")}PP(1)`,        icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.P}${IMG.P}(1)`,          move: "ODフラッシュチョップ(1)" },
    "236PP-2":        { tenkey: "236PP(2)",             arrow: `${arr("↓↘→")}PP(2)`,        icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.P}${IMG.P}(2)`,          move: "ODフラッシュチョップ(2)" },
    "623LK":        { tenkey: "623LK",             arrow: `${arr("→↓↘")}LK`,         icon: `${IMG.R}${IMG.D}${IMG.DL}${IMG.LK}`,                      move: "弱エアニースマッシュ" },
    "623MK":        { tenkey: "623MK",             arrow: `${arr("→↓↘")}MK`,         icon: `${IMG.R}${IMG.D}${IMG.DL}${IMG.MK}`,                      move: "中エアニースマッシュ" },
    "623HK":        { tenkey: "623HK",             arrow: `${arr("→↓↘")}HK`,         icon: `${IMG.R}${IMG.D}${IMG.DL}${IMG.HK}`,                      move: "強エアニースマッシュ" },
    "623KK":        { tenkey: "623KK",             arrow: `${arr("→↓↘")}KK`,         icon: `${IMG.R}${IMG.D}${IMG.DL}${IMG.K}${IMG.K}`,                      move: "ODエアニースマッシュ" },
    "63214LP":      { tenkey: "63214LP",           arrow: `${arr("→↘↓↙←")}弱P`,     icon: `${IMG.R}${IMG.DR}${IMG.D}${IMG.DL}${IMG.L}${IMG.LP}`,             move: "弱パワーボム" },
    "63214MP":      { tenkey: "63214MP",           arrow: `${arr("→↘↓↙←")}中P`,     icon: `${IMG.R}${IMG.DR}${IMG.D}${IMG.DL}${IMG.L}${IMG.MP}`,             move: "中パワーボム" },
    "63214HP":      { tenkey: "63214HP",           arrow: `${arr("→↘↓↙←")}強P`,     icon: `${IMG.R}${IMG.DR}${IMG.D}${IMG.DL}${IMG.L}${IMG.HP}`,             move: "強パワーボム" },
    "63214PP":      { tenkey: "63214PP",           arrow: `${arr("→↘↓↙←")}PP`,     icon: `${IMG.R}${IMG.DR}${IMG.D}${IMG.DL}${IMG.L}${IMG.P}${IMG.P}`,             move: "ODパワーボム" },
    "63214P-BT":    { tenkey: "(背面から)63214P",   arrow: `(背面から)${arr("→↘↓↙←")}P`,     icon: `(背面から)${IMG.R}${IMG.DR}${IMG.D}${IMG.DL}${IMG.L}${IMG.P}`,             move: "パワードロップ" },
    "63214PP-BT":   { tenkey: "(背面から)63214PP",  arrow: `(背面から)${arr("→↘↓↙←")}PP`,     icon: `(背面から)${IMG.R}${IMG.DR}${IMG.D}${IMG.DL}${IMG.L}${IMG.P}${IMG.P}`,             move: "ODパワードロップ" },
    "PB":           { tenkey: "(ODドロップ中に)6",   arrow: `(ODドロップ中に)${arr("→")}`,     icon: `(ODドロップ中に)${IMG.R}`,             move: "ハイパーボム" },
    "236236K":      { tenkey: "236236K",            arrow: `${arr("↓↘→↓↘→")}K`,     icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.D}${IMG.DR}${IMG.R}${IMG.K}`, move: "レイジングスピアー" },
    "214214P":      { tenkey: "214214P",            arrow: `${arr("↓↙←↓↙←")}P`,     icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.D}${IMG.DL}${IMG.L}${IMG.P}`, move: "スレッジクロスハンマー" },
    "OWB":          { tenkey: "(ODドロップ中に)PP",  arrow: `(ODドロップ中に)PP`,     icon: `(ODドロップ中に)${IMG.P}${IMG.P}`, move: "オメガウィングバスター" },
    "236236P":      { tenkey: "236236P",            arrow: `${arr("↓↘→↓↘→")}P`,     icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.D}${IMG.DR}${IMG.R}${IMG.P}`, move: "ファイナルキャプチュード" },
    "2PP":          { tenkey: "2PP",                arrow: `${arr("↓")}PP`,         icon: `${IMG.D}${IMG.P}${IMG.P}`,                                      move: "ブレイカー・スタンス" },
    "ST-6":         { tenkey: "(構え中に)6",         arrow: `(構え中に)${arr("→")}`,         icon: `(構え中に)${IMG.R}`,                                      move: "ステップイン" },
    "ST-4":         { tenkey: "(構え中に)4",         arrow: `(構え中に)${arr("←")}`,         icon: `(構え中に)${IMG.L}`,                                      move: "ステップアウト" },
    "ST-6LP":       { tenkey: "(構え中に)6LP",       arrow: `(構え中に)${arr("→")}弱P`,         icon: `(構え中に)${IMG.R}${IMG.LP}`,                                      move: "弱スラッシュエルボー" },
    "ST-6MP":       { tenkey: "(構え中に)6MP",       arrow: `(構え中に)${arr("→")}中P`,         icon: `(構え中に)${IMG.R}${IMG.MP}`,                                      move: "中スラッシュエルボー" },
    "ST-6HP":       { tenkey: "(構え中に)6HP",       arrow: `(構え中に)${arr("→")}強P`,         icon: `(構え中に)${IMG.R}${IMG.HP}`,                                      move: "強スラッシュエルボー" },
    "ST-LP":        { tenkey: "(構え中に)LP",        arrow: `(構え中に)弱P`,         icon: `(構え中に)${IMG.LP}`,                                      move: "パームコンタクト" },
    "ST-MP":        { tenkey: "(構え中に)MP",        arrow: `(構え中に)中P`,         icon: `(構え中に)${IMG.MP}`,                                      move: "ショルダーランチャー" },
    "ST-HP":        { tenkey: "(構え中に)HP",        arrow: `(構え中に)強P`,         icon: `(構え中に)${IMG.HP}`,                                      move: "ヘビーラリアット" },
    "ST-HP-HOLD":   { tenkey: "(構え中に)溜めHP",    arrow: `(構え中に)溜め強P`,         icon: `(構え中に)${IMG.HP}${IMG.HOLD}`,                                      move: "ヘビーラリアット(ホールド)" },
    "ST-LK":        { tenkey: "(構え中に)LK",        arrow: `(構え中に)弱K`,         icon: `(構え中に)${IMG.LK}`,                                      move: "タクティカルリープ" },
    "ST-MK":        { tenkey: "(構え中に)MK",        arrow: `(構え中に)中K`,         icon: `(構え中に)${IMG.MK}`,                                      move: "エアスタンピート" },
    "ST-HK":        { tenkey: "(構え中に)HK",        arrow: `(構え中に)強K`,         icon: `(構え中に)${IMG.HK}`,                                      move: "スイープコンビネーション(1)" },
    "ST-HK-HK":     { tenkey: "(構え中に)HK▶HK",     arrow: `(構え中に)強K▶強K`,         icon: `(構え中に)${IMG.HK}${IMG.ARROW_R}${IMG.HK}`,            move: "スイープコンビネーション(2)" },
    "6MP":          { tenkey: "6MP",                arrow: `${arr("→")}中P`,         icon: `${IMG.R}${IMG.MP}`,                                      move: "チョップ" },
    "4MK":          { tenkey: "4MK",                arrow: `${arr("←")}中K`,         icon: `${IMG.L}${IMG.MK}`,                                     move: "オブリークスタンプ" },
    "FJ-2HP":       { tenkey: "(前ジャンプ中に)2HP", arrow: `(前ジャンプ中に)${arr("↓")}強P`,         icon: `(前ジャンプ中に)${IMG.D}${IMG.HP}`,                                      move: "フライングクロスチョップ" },
    "MP-HP":        { tenkey: "MP▶HP",              arrow: `中P${arr("▶")}強P`, icon: `${IMG.MP}${IMG.ARROW_R}${IMG.HP}`,        move: "パームストライク" },
    "2LK-2HK":     { tenkey: "2LK▶2HK",              arrow: `${arr("↓")}LK${arr("▶")}${arr("↓")}強K`,     icon: `${IMG.D}${IMG.LK}${IMG.ARROW_R}${IMG.D}${IMG.HK}`,                       move: "ツイストドロップ" },
    "HP-HOLD":   { tenkey: "溜めHP",    arrow: `溜め強P`,         icon: `${IMG.HP}${IMG.HOLD}`,                                      move: "強P(ホールド)" }
  },
  tagGroups: [
    { label: "始動・状況", tags: ["構え始動"] },
    { label: "専用", tags: ["構え","構え締め"] }
  ],
  combos: [
    {
      starter: "簡単確反",
      situation: "基本",
      base: "236HP(PC) > 2HP > CR > 2HP > 236HP > 63214PP-BT",
      routes: [
        ["", "-", 5, "PB", "詐欺飛び保険付き"],
        ["", "SA2", 5, "OWB", "倒し切り用。カッコイイ！"]
      ]
    },
    {
      starter:"スタン持続",
      situation: "基本・リーサル・最大・ゲージ回収・スタン・構え",
      base: "JHP > 2HP > 2PP > ST-LP > ST-HP > MP > CR > 4MK > 2HP > 2PP > ST-LP > ST-HP > LK > CR > 2LP > 2HP > 2PP > 2LP > ST-LP > ST-HP > MP",
      routes: [
        ["", "-", 6, "623HK", ""],
        ["", "SA1", 6,"236236K", "" ],
        ["", "SA2", 6,"214214P", "" ],
        ["", "SA3", 6,"236MP > 236236P", "" ]
      ]
    },
    {
      starter: "最大コンボ",
      situation: "距離限・高難度・リーサル・ガチ最大・確反",
      base: "236HP(PC) > 2HP > 236PP-2 > 214214P > HP-HOLD",
      routes: [
        ["", "SA2", 2, "236MP > 2PP > ST-MP > 623HK", "距離限。エアニー締めで起き攻め"],
        ["", "SA3", 8, "CR > 2HP > CR > HP-HOLD > 236MP > 2PP > ST-MP > 236236K", "距離限。"]
      ]
    },
    {
      starter: "12",
      situation: "",
      base: "2LK ",
      routes: [
        ["", "-", 0, "", "テンプレート"],
        ["", "SA1", 2, "236PP", "tmpl"]
      ]
    }
  ]
});