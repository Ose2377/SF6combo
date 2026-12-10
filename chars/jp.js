"use strict";

registerChar("JP", {
  moves: {
    "236LP":   { tenkey: "236LP",   arrow: `${arr("↓↘→")}弱P`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.LP}`,               move: "弱ストリボーグ" },
    "236MP":   { tenkey: "236MP",   arrow: `${arr("↓↘→")}中P`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.MP}`,               move: "中ストリボーグ" },
    "236HP":   { tenkey: "236HP",   arrow: `${arr("↓↘→")}強P`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.HP}`,               move: "強ストリボーグ" },
    "236PP":   { tenkey: "236PP",   arrow: `${arr("↓↘→")}PP`,     icon: `${IMG.D}${IMG.DR}${IMG.R}${pair(IMG.P, IMG.P)}`,   move: "ODストリボーグ" },
    "214LP":   { tenkey: "214LP",   arrow: `${arr("↓↙←")}弱P`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.LP}`,               move: "弱ヴィーハト" },
    "214MP":   { tenkey: "214MP",   arrow: `${arr("↓↙←")}中P`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.MP}`,               move: "中ヴィーハト" },
    "214HP":   { tenkey: "214HP",   arrow: `${arr("↓↙←")}強P`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.HP}`,               move: "強ヴィーハト" },
    "214OD_L": { tenkey: "214LP+MP",arrow: `${arr("↓↙←")}弱P+中P`, icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.LP, IMG.MP)}`, move: "OD弱設置" },
    "214OD_M": { tenkey: "214LP+HP",arrow: `${arr("↓↙←")}弱P+強P`, icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.LP, IMG.HP)}`, move: "OD中設置" },
    "214OD_H": { tenkey: "214MP+HP",arrow: `${arr("↓↙←")}中P+強P`, icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.MP, IMG.HP)}`, move: "OD強設置" },
    "214PP":   { tenkey: "214PP",   arrow: `${arr("↓↙←")}PP`,     icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.P, IMG.P)}`, move: "OD設置" },
    "236LK":   { tenkey: "236LK",   arrow: `${arr("↓↘→")}弱K`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.LK}`,               move: "弱トルバラン" },
    "236MK":   { tenkey: "236MK",   arrow: `${arr("↓↘→")}中K`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.MK}`,               move: "中トルバラン" },
    "236HK":   { tenkey: "236HK",   arrow: `${arr("↓↘→")}強K`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.HK}`,               move: "強トルバラン" },
    "236KK":   { tenkey: "236KK",   arrow: `${arr("↓↘→")}KK`,     icon: `${IMG.D}${IMG.DR}${IMG.R}${pair(IMG.K, IMG.K)}`,   move: "ODトルバラン" },
    "214K":    { tenkey: "214K",    arrow: `${arr("↓↙←")}K`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.K}`,               move: "アブニマーチ" },
    "214KK":   { tenkey: "214KK",   arrow: `${arr("↓↙←")}KK`, icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.K, IMG.K)}`, move: "ODアブニマーチ" },
    "22P":   { tenkey: "22P",   arrow: `${arr("↓↓")}P`,    icon: `${IMG.D}${IMG.D}${IMG.P}`,               move: "トリグラフ" },
    "22LP":   { tenkey: "22LP",   arrow: `${arr("↓↓")}弱P`,    icon: `${IMG.D}${IMG.D}${IMG.LP}`,               move: "弱トリグラフ" },
    "22MP":   { tenkey: "22MP",   arrow: `${arr("↓↓")}中P`,    icon: `${IMG.D}${IMG.D}${IMG.MP}`,               move: "中トリグラフ" },
    "22HP":   { tenkey: "22HP",   arrow: `${arr("↓↓")}強P`,    icon: `${IMG.D}${IMG.D}${IMG.HP}`,               move: "強トリグラフ" },
    "22PP":   { tenkey: "22PP",   arrow: `${arr("↓↓")}PP`,    icon: `${IMG.D}${IMG.D}${pair(IMG.P, IMG.P)}`,               move: "ODトリグラフ" },
    "236236P":   { tenkey: "236236P",   arrow: `${arr("↓↘→↓↘→")}P`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.D}${IMG.DR}${IMG.R}${IMG.P}`,               move: "チェルノボーグ" },
    "236236K":   { tenkey: "236236K",   arrow: `${arr("↓↘→↓↘→")}K`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.D}${IMG.DR}${IMG.R}${IMG.K}`,               move: "ザプリェット" },
    "6MK":     { tenkey: "6MK",     arrow: `${arr("→")}中K`,      icon: `${IMG.R}${IMG.MK}`,                                 move: "ギリオチーナ" },
    "3HP":     { tenkey: "3HP",     arrow: `${arr("↘")}強P`,      icon: `${IMG.DR}${IMG.HP}`,                                 move: "シャーロスチ" },
    "6HK":     { tenkey: "6HK",     arrow: `${arr("→")}強K`,      icon: `${IMG.R}${IMG.HK}`,                                 move: "ヴィリーナ" },
    "6HK":     { tenkey: "6HK",     arrow: `${arr("→")}強K`,      icon: `${IMG.R}${IMG.HK}`,                                 move: "ヴィリーナ" }
  },

  combos: [
    {
      situation: "中央・基本・運び",
      starter: "屈中P始動",
      drive: 4,
      recipe: "2MP > CR > 2HP > 236HP > 66 > DR > 6HK > 236HP",
      memo: "運びと設置で攻めを継続するルート。"
    },
    {
      situation: "中央・設置連携",
      starter: "屈中P始動",
      drive: 5,
      recipe: "2MP > CR > 2HP > 214OD_H > 66 > MP",
      memo: "中＋強押しで奥に設置し、前ステから中Pを重ねる。"
    },
    {
      situation: "確反・リーサル",
      starter: "強Pパニカン",
      drive: 2,
      sa: "SA1", //赤枠をここに表示
      recipe: "HP > 236PP > 236236P",
      memo: "SA1ゲージがあるときの最大締め。"
    },
    {
      situation: "中央・設置連携",
      starter: "屈中P始動",
      drive: 5,
      sa: "SA3",
      recipe: "214PP > 214K > 3HP > 6HK > 6MK > HP > 236PP > 22P > 236LP > 236236K ",
      memo: "test。"
    },
  ]
});