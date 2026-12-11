"use strict";

registerChar("JP", {
  moves: {
    "22P":   { tenkey: "22P",   arrow: `${arr("↓↓")}P`,    icon: `${IMG.D}${IMG.D}${IMG.P}`,               move: "トリグラフ" },
    "22LP":   { tenkey: "22LP",   arrow: `${arr("↓↓")}弱P`,    icon: `${IMG.D}${IMG.D}${IMG.LP}`,               move: "弱トリグラフ" },
    "22MP":   { tenkey: "22MP",   arrow: `${arr("↓↓")}中P`,    icon: `${IMG.D}${IMG.D}${IMG.MP}`,               move: "中トリグラフ" },
    "22HP":   { tenkey: "22HP",   arrow: `${arr("↓↓")}強P`,    icon: `${IMG.D}${IMG.D}${IMG.HP}`,               move: "強トリグラフ" },
    "22LP+MP": { tenkey: "22LP+MP",arrow: `${arr("↓↓")}弱P+中P`, icon: `${IMG.D}${IMG.D}${pair(IMG.LP, IMG.MP)}`, move: "OD弱トリグラフ" },
    "22LP+HP": { tenkey: "22LP+HP",arrow: `${arr("↓↓")}弱P+強P`, icon: `${IMG.D}${IMG.D}${pair(IMG.LP, IMG.HP)}`, move: "OD中トリグラフ" },
    "22MP+HP": { tenkey: "22MP+HP",arrow: `${arr("↓↓")}中P+強P`, icon: `${IMG.D}${IMG.D}${pair(IMG.MP, IMG.HP)}`, move: "OD強トリグラフ" },
    "22PP":   { tenkey: "22PP",   arrow: `${arr("↓↓")}PP`,    icon: `${IMG.D}${IMG.D}${pair(IMG.P, IMG.P)}`,               move: "ODトリグラフ" },
    "236LP":   { tenkey: "236LP",   arrow: `${arr("↓↘→")}弱P`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.LP}`,               move: "弱ストリボーグ" },
    "236MP":   { tenkey: "236MP",   arrow: `${arr("↓↘→")}中P`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.MP}`,               move: "中ストリボーグ" },
    "236HP":   { tenkey: "236HP",   arrow: `${arr("↓↘→")}強P`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.HP}`,               move: "強ストリボーグ" },
    "236PP":   { tenkey: "236PP",   arrow: `${arr("↓↘→")}PP`,     icon: `${IMG.D}${IMG.DR}${IMG.R}${pair(IMG.P, IMG.P)}`,   move: "ODストリボーグ" },
    "214LP":   { tenkey: "214LP",   arrow: `${arr("↓↙←")}弱P`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.LP}`,               move: "弱ヴィーハト" },
    "214MP":   { tenkey: "214MP",   arrow: `${arr("↓↙←")}中P`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.MP}`,               move: "中ヴィーハト" },
    "214HP":   { tenkey: "214HP",   arrow: `${arr("↓↙←")}強P`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.HP}`,               move: "強ヴィーハト" },
    "214LP_VA":   { tenkey: "214LP(設置中に)",   arrow: `${arr("↓↙←")}弱P`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.LP}(設置中に)`,               move: "弱ワープ" },
    "214MP_VA":   { tenkey: "214MP(設置中に)",   arrow: `${arr("↓↙←")}中P`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.MP}(設置中に)`,               move: "中ワープ" },
    "214LP/MP_VA":   { tenkey: "214LPorMP(設置中に)",   arrow: `${arr("↓↙←")}弱or中P`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.LP}${IMG.OR}${IMG.MP}(設置中に)`,               move: "ヴィーハト・アクノ" },
    "214HP_VA":   { tenkey: "214HP(設置中に)",   arrow: `${arr("↓↙←")}強P`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.HP}(設置中に)`,               move: "ヴィーハト・チェーニ" },
    "214LP+MP": { tenkey: "214LP+MP",arrow: `${arr("↓↙←")}弱P+中P`, icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.LP, IMG.MP)}`, move: "OD弱ヴィーハト" },
    "214LP+HP": { tenkey: "214LP+HP",arrow: `${arr("↓↙←")}弱P+強P`, icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.LP, IMG.HP)}`, move: "OD中ヴィーハト" },
    "214MP+LP": { tenkey: "214MP+HP",arrow: `${arr("↓↙←")}中P+強P`, icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.MP, IMG.HP)}`, move: "ODヴィーハト" },
    "214PP":   { tenkey: "214PP",   arrow: `${arr("↓↙←")}PP`,     icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.P, IMG.P)}`, move: "ODヴィーハト" },
    "22K":   { tenkey: "22K",   arrow: `${arr("↓↓")}K`,    icon: `${IMG.D}${IMG.D}${IMG.K}`,               move: "アムネジア" },
    "22KK":   { tenkey: "22KK",   arrow: `${arr("↓↓")}KK`,    icon: `${IMG.D}${IMG.D}${pair(IMG.K, IMG.K)}`,               move: "ODアムネジア" },
    "236LK":   { tenkey: "236LK",   arrow: `${arr("↓↘→")}弱K`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.LK}`,               move: "弱トルバラン" },
    "236MK":   { tenkey: "236MK",   arrow: `${arr("↓↘→")}中K`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.MK}`,               move: "中トルバラン" },
    "236HK":   { tenkey: "236HK",   arrow: `${arr("↓↘→")}強K`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.HK}`,               move: "強トルバラン" },
    "236KK":   { tenkey: "236KK",   arrow: `${arr("↓↘→")}KK`,     icon: `${IMG.D}${IMG.DR}${IMG.R}${pair(IMG.K, IMG.K)}`,   move: "ODトルバラン" },
    "214K":    { tenkey: "214K",    arrow: `${arr("↓↙←")}K`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.K}`,               move: "アブニマーチ" },
    "214KK":   { tenkey: "214KK",   arrow: `${arr("↓↙←")}KK`, icon: `${IMG.D}${IMG.DL}${IMG.L}${pair(IMG.K, IMG.K)}`, move: "ODアブニマーチ" },
    "236236P":   { tenkey: "236236P",   arrow: `${arr("↓↘→↓↘→")}P`,    icon: `${IMG.D}${IMG.DR}${IMG.R}${IMG.D}${IMG.DR}${IMG.R}${IMG.P}`,               move: "チェルノボーグ" },
    "214214P":   { tenkey: "214214P",   arrow: `${arr("↓↙←↓↙←")}P`,    icon: `${IMG.D}${IMG.DL}${IMG.L}${IMG.D}${IMG.DL}${IMG.L}${IMG.P}`,               move: "ラヴーシュカ" },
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
      sa: "SA2",
      recipe: "214PP > 214K > 3HP > 6HK > 6MK > HP > 236PP > 22PP > 214214P > 236236K",
      memo: "test。"
    },
        {
      situation: "設置スタンコン",
      starter: "OD設置",
      drive: 6,
      sa: "SA3", //赤枠をここに表示
      recipe: "214PP > 246MP > 2HK_fk > 214LP+MP > HP > 246HK > 214HP_VA > 236KK > 22P > 236LP > 236236K",
      memo: "3ゲージ基本最大コンボ。"
    },
    {
      situation: "インパクトPC入れ替えコン",
      starter: "インパクトPC始動",
      drive: 3,
      recipe: "214LP+MP > LP > 6HK > 214MP_VA > JMK > JMK > HP > 214P",
      memo: "入れ替えて設置できるオシャレなガチコン。"
    },
  ]
});
