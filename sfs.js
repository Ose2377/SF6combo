"use strict";

const ICON_DIR = "./img";

// ヘルパー関数群
const arr = (text) => `<span class="cmd-arrow">${text}</span>`;
const cmdImg = (fileName, altText, extraClass = "") => {
  const cls = extraClass ? `cmd-icon ${extraClass}` : "cmd-icon";
  return `<img src="${ICON_DIR}/${fileName}" alt="${altText}" class="${cls}">`;
};
const dirImg = (code, altText) =>
  cmdImg(`key-${code}.png`, altText);
const pair = (a, b, sep = "") => `${a}${sep}${b}`;
const saBadge = (label) => `<span class="badge-sa">${label}</span>`;

// 公式アイコン画像（ボタン・特殊キー ＋ 方向キー ＋ 区切りアイコン）
const IMG = {
  LP:      cmdImg("icon_punch_l.png", "弱P"),
  MP:      cmdImg("icon_punch_m.png", "中P"),
  HP:      cmdImg("icon_punch_h.png", "強P"),
  P:       cmdImg("icon_punch.png",   "P"),
  LK:      cmdImg("icon_kick_l.png",  "弱K"),
  MK:      cmdImg("icon_kick_m.png",  "中K"),
  HK:      cmdImg("icon_kick_h.png",  "強K"),
  K:       cmdImg("icon_kick.png",    "K"),
  N:       cmdImg("key-nutral.png",   "N"),
  CIRCLE:  cmdImg("key-circle.png",   "一回転"),
  ARROW_R: cmdImg("arrow_r.png",      "▶",  "tc-icon"),
  OR:      cmdImg("key_or.png",       "or", "or-icon"),

  // 方向アイコン（u / d / l / r ＋ lc / dc）
  U:       dirImg("u",  "↑"),
  D:       dirImg("d",  "↓"),
  L:       dirImg("l",  "←"),
  R:       dirImg("r",  "→"),
  UL:      dirImg("ul", "↖"),
  UR:      dirImg("ur", "↗"),
  DL:      dirImg("dl", "↙"),
  DR:      dirImg("dr", "↘"),
  LC:      dirImg("lc", "後ろため"),
  DC:      dirImg("dc", "下ため")
};

// 全キャラ共通の表記変換辞書
const TOKEN_MAP = {
  "LP":   { tenkey: "5LP",  arrow: "弱P",              icon: IMG.LP,                  move: "弱P" },
  "MP":   { tenkey: "5MP",  arrow: "中P",              icon: IMG.MP,                  move: "中P" },
  "HP":   { tenkey: "5HP",  arrow: "強P",              icon: IMG.HP,                  move: "強P" },
  "LK":   { tenkey: "5LK",  arrow: "弱K",              icon: IMG.LK,                  move: "弱K" },
  "MK":   { tenkey: "5MK",  arrow: "中K",              icon: IMG.MK,                  move: "中K" },
  "HK":   { tenkey: "5HK",  arrow: "強K",              icon: IMG.HK,                  move: "強K" },
  "2LP":  { tenkey: "2LP",  arrow: "屈弱P",            icon: `${IMG.D}${IMG.LP}`,     move: "屈弱P" },
  "2MP":  { tenkey: "2MP",  arrow: "屈中P",            icon: `${IMG.D}${IMG.MP}`,     move: "屈中P" },
  "2HP":  { tenkey: "2HP",  arrow: "屈強P",            icon: `${IMG.D}${IMG.HP}`,     move: "屈強P" },
  "2LK":  { tenkey: "2LK",  arrow: "屈弱K",            icon: `${IMG.D}${IMG.LK}`,     move: "屈弱K" },
  "2MK":  { tenkey: "2MK",  arrow: "屈中K",            icon: `${IMG.D}${IMG.MK}`,     move: "屈中K" },
  "2HK":  { tenkey: "2HK",  arrow: "屈強K",            icon: `${IMG.D}${IMG.HK}`,     move: "屈強K" },
  "JLP":  { tenkey: "JLP",  arrow: "ジャンプ弱P",      icon: `${IMG.LP}(ジャンプ中に)`, move: "ジャンプ弱P" },
  "JMP":  { tenkey: "JMP",  arrow: "ジャンプ中P",      icon: `${IMG.MP}(ジャンプ中に)`, move: "ジャンプ中P" },
  "JHP":  { tenkey: "JHP",  arrow: "ジャンプ強P",      icon: `${IMG.HP}(ジャンプ中に)`, move: "ジャンプ強P" },
  "JLK":  { tenkey: "JLK",  arrow: "ジャンプ弱K",      icon: `${IMG.LK}(ジャンプ中に)`, move: "ジャンプ弱K" },
  "JMK":  { tenkey: "JMK",  arrow: "ジャンプ中K",      icon: `${IMG.MK}(ジャンプ中に)`, move: "ジャンプ中K" },
  "JHK":  { tenkey: "JHK",  arrow: "ジャンプ強K",      icon: `${IMG.HK}(ジャンプ中に)`, move: "ジャンプ強K" },
  // 前ジャンプ・後ジャンプ（共通）
  "FJ":   { tenkey: "9",    arrow: `${arr("↗")}`,      icon: IMG.UR,                 move: "前ジャンプ" },
  "BJ":   { tenkey: "7",    arrow: `${arr("↖")}`,      icon: IMG.UL,                 move: "後ジャンプ" },
  "9":    { tenkey: "9",    arrow: `${arr("↗")}`,      icon: IMG.UR,                 move: "前ジャンプ" },
  "7":    { tenkey: "7",    arrow: `${arr("↖")}`,      icon: IMG.UL,                 move: "後ジャンプ" },

  // 前ジャンプ攻撃（FJ + J攻撃）
  "FJLP": { tenkey: "9LP",  arrow: `${arr("↗")}弱P`,   icon: `${IMG.UR}${IMG.LP}`, move: "前ジャンプ弱P" },
  "FJMP": { tenkey: "9MP",  arrow: `${arr("↗")}中P`,   icon: `${IMG.UR}${IMG.MP}`, move: "前ジャンプ中P" },
  "FJHP": { tenkey: "9HP",  arrow: `${arr("↗")}強P`,   icon: `${IMG.UR}${IMG.HP}`, move: "前ジャンプ強P" },
  "FJLK": { tenkey: "9LK",  arrow: `${arr("↗")}弱K`,   icon: `${IMG.UR}${IMG.LK}`, move: "前ジャンプ弱K" },
  "FJMK": { tenkey: "9MK",  arrow: `${arr("↗")}中K`,   icon: `${IMG.UR}${IMG.MK}`, move: "前ジャンプ中K" },
  "FJHK": { tenkey: "9HK",  arrow: `${arr("↗")}強K`,   icon: `${IMG.UR}${IMG.HK}`, move: "前ジャンプ強K" },

  // 後ジャンプ攻撃（BJ + J攻撃）
  "BJLP": { tenkey: "7LP",  arrow: `${arr("↖")}弱P`,   icon: `${IMG.UL}${IMG.LP}`, move: "後ジャンプ弱P" },
  "BJMP": { tenkey: "7MP",  arrow: `${arr("↖")}中P`,   icon: `${IMG.UL}${IMG.MP}`, move: "後ジャンプ中P" },
  "BJHP": { tenkey: "7HP",  arrow: `${arr("↖")}強P`,   icon: `${IMG.UL}${IMG.HP}`, move: "後ジャンプ強P" },
  "BJLK": { tenkey: "7LK",  arrow: `${arr("↖")}弱K`,   icon: `${IMG.UL}${IMG.LK}`, move: "後ジャンプ弱K" },
  "BJMK": { tenkey: "7MK",  arrow: `${arr("↖")}中K`,   icon: `${IMG.UL}${IMG.MK}`, move: "後ジャンプ中K" },
  "BJHK": { tenkey: "7HK",  arrow: `${arr("↖")}強K`,   icon: `${IMG.UL}${IMG.HK}`, move: "後ジャンプ強K" },

  "N":    { tenkey: "5",    arrow: "N",                icon: IMG.N,                   move: "N" },
  "360P": { tenkey: "360P", arrow: "1回転P",           icon: `${IMG.CIRCLE}${IMG.P}`, move: "1回転P" },
  "360K": { tenkey: "360K", arrow: "1回転K",           icon: `${IMG.CIRCLE}${IMG.K}`, move: "1回転K" },
  "66":   { tenkey: "66",   arrow: `${arr("→→")}`,     icon: `${IMG.R}${IMG.R}`,      move: "前ステ" },
  "44":   { tenkey: "44",   arrow: `${arr("←←")}`,     icon: `${IMG.L}${IMG.L}`,      move: "バクステ" },
  "DR":   { tenkey: "DR",   arrow: "生ラッシュ",        icon: "DR",                    move: "生ラッシュ" },
  "CR":   { tenkey: "CR",   arrow: "キャンセルラッシュ", icon: "CR",                    move: "キャンセルラッシュ" },
  "DI":   { tenkey: "DI",   arrow: "インパクト",       icon: `${IMG.HP}${IMG.HK}`,    move: "インパクト" },
  "SA1":  { tenkey: saBadge("SA1"), arrow: saBadge("SA1"), icon: saBadge("SA1"), move: saBadge("SA1") },
  "SA2":  { tenkey: saBadge("SA2"), arrow: saBadge("SA2"), icon: saBadge("SA2"), move: saBadge("SA2") },
  "SA3":  { tenkey: saBadge("SA3"), arrow: saBadge("SA3"), icon: saBadge("SA3"), move: saBadge("SA3") }
};

// 共通の系統別タグ定義（後からタグや系統を追加しやすい構造）
const TAG_GROUPS = [
  { label: "位置", tags: ["中央", "画面端", "端背負い", "距離限"] },
  { label: "難易度", tags: ["基本", "高難度"] },
  { label: "コスト・運び", tags: ["ノーゲージ", "低コスト", "リーサル", "微歩き"] },
  { label: "リターン", tags: ["最大", "ガチ最大", "運び重視", "状況重視", "ゲージ回収"] },
  { label: "始動・状況", tags: ["DI壁ドン", "DI(PC)", "スタン"] }
];

// キャラ別データの格納先
const CHAR_MOVES = {};
const CHAR_TAG_GROUPS = {};
const COMBO_DATA = {};

// キャラファイル側から呼び出す登録用ヘルパー
const registerChar = (charName, data) => {
  CHAR_MOVES[charName] = data.moves || {};
  CHAR_TAG_GROUPS[charName] = data.tagGroups || data.tags || [];
  COMBO_DATA[charName] = data.combos || [];
};

// ">" 区切り文字列でも配列でも受け取れるようにする（"(A > B)x2" のカッコ内は分割しない）
const parseRecipeInput = (input) => {
  if (Array.isArray(input)) return input;
  if (typeof input === "string") {
    const result = [];
    let current = "";
    let depth = 0;

    for (let i = 0; i < input.length; i++) {
      const ch = input[i];
      if (ch === "(") {
        depth++;
        current += ch;
      } else if (ch === ")") {
        depth = Math.max(0, depth - 1);
        current += ch;
      } else if (depth === 0 && ch === ">") {
        if (current.trim()) result.push(current.trim());
        current = "";
      } else {
        current += ch;
      }
    }
    if (current.trim()) result.push(current.trim());
    return result;
  }
  return [];
};

// 描画処理
window.addEventListener("DOMContentLoaded", () => {
  let currentChar = Object.keys(COMBO_DATA)[0];
  let notationMode = "tenkey";
  const selectedTags = new Set();
  let isFilterOpen = false;

  const charTabsEl = document.getElementById("char-tabs");
  const notationButtonsEl = document.getElementById("notation-buttons");
  const tagFiltersEl = document.getElementById("tag-filters");
  const comboGridEl = document.getElementById("combo-grid");

  // 共通タグとキャラ別タグを統合して返す
  const getActiveTagGroups = (charName) => {
    const merged = TAG_GROUPS.map(g => ({
      label: g.label,
      tags: [...g.tags]
    }));

    const extraGroups = CHAR_TAG_GROUPS[charName] || [];
    extraGroups.forEach(entry => {
      if (entry && typeof entry === "object" && Array.isArray(entry.tags)) {
        const target = merged.find(g => g.label === entry.label);
        if (target) {
          entry.tags.forEach(tag => {
            if (tag && !target.tags.includes(tag)) target.tags.push(tag);
          });
        } else {
          merged.push({
            label: entry.label || "キャラ専用",
            tags: [...entry.tags]
          });
        }
      } else if (typeof entry === "string" && entry.trim()) {
        let charGroup = merged.find(g => g.label === "キャラ専用");
        if (!charGroup) {
          charGroup = { label: "キャラ専用", tags: [] };
          merged.push(charGroup);
        }
        if (!charGroup.tags.includes(entry.trim())) {
          charGroup.tags.push(entry.trim());
        }
      }
    });

    return merged;
  };

  const getKnownTagsForChar = (charName) => {
    return getActiveTagGroups(charName).flatMap(g => g.tags);
  };

  const GLOBAL_TAG_SET = new Set(TAG_GROUPS.flatMap(g => g.tags));

  const isCharSpecificTag = (tag) => !GLOBAL_TAG_SET.has(tag);

  // item.tags と item.situation から対象タグ一覧を取得
  const getComboTags = (item, charName = currentChar) => {
    const rawList = Array.isArray(item.tags)
      ? item.tags
      : (typeof item.tags === "string" ? item.tags.split(/[,、]/) : []);

    const normalized = rawList.map(t => String(t).trim()).filter(Boolean);
    const situationText = String(item.situation || "");

    getKnownTagsForChar(charName).forEach(knownTag => {
      if (situationText.includes(knownTag) && !normalized.includes(knownTag)) {
        normalized.push(knownTag);
      }
    });

    return normalized;
  };

  // 選択中タグをすべて含むか（AND条件）
  const matchesSelectedTags = (item, charName = currentChar) => {
    if (selectedTags.size === 0) return true;
    const itemTags = getComboTags(item, charName);
    return Array.from(selectedTags).every(tag => itemTags.includes(tag));
  };

  const getFilteredCombos = (charName = currentChar) => {
    return (COMBO_DATA[charName] || []).filter(item => matchesSelectedTags(item, charName));
  };

  const renderTagFilters = () => {
    if (!tagFiltersEl) return;

    const hitCount = getFilteredCombos(currentChar).length;
    const activeGroups = getActiveTagGroups(currentChar);

    const groupsHtml = activeGroups.map(group => {
      const chipsHtml = group.tags.map(tag => {
        const isActive = selectedTags.has(tag);
        const charClass = isCharSpecificTag(tag) ? " is-char-tag" : "";
        return `<button type="button" class="tag-chip${charClass}${isActive ? " active" : ""}" data-tag="${tag}">${tag}</button>`;
      }).join("");

      return `
        <div class="tag-group">
          <span class="tag-group-label">${group.label}</span>
          <div class="tag-chip-list">${chipsHtml}</div>
        </div>
      `;
    }).join("");

    const countBadge = selectedTags.size > 0 ? ` <span class="filter-count">${selectedTags.size}</span>` : "";
    const clearHtml = selectedTags.size > 0
      ? `<button type="button" class="tag-clear-btn">クリア</button>`
      : "";

    const activeChipsHtml = selectedTags.size > 0
      ? `<div class="active-tags-bar">${Array.from(selectedTags).map(tag => {
          const charClass = isCharSpecificTag(tag) ? " is-char-tag" : "";
          return `<button type="button" class="active-tag-pill${charClass}" data-tag="${tag}">${tag} ×</button>`;
        }).join("")}</div>`
      : "";

    tagFiltersEl.innerHTML = `
      <div class="filter-trigger-row">
        <button type="button" class="filter-toggle-btn${(isFilterOpen || selectedTags.size > 0) ? " has-active" : ""}" aria-expanded="${isFilterOpen}">
          <span>絞り込み</span>${countBadge}
        </button>
        <span class="filter-hit-count${hitCount === 0 ? " is-zero" : ""}">${hitCount}件</span>
        ${clearHtml}
        ${activeChipsHtml}
      </div>
      <div class="filter-popover${isFilterOpen ? " is-open" : ""}" role="dialog" aria-label="タグ選択">
        <div class="tag-groups-wrap">${groupsHtml}</div>
        <div class="tag-filter-actions">
          <span class="tag-mode-hint">AND一致 ・ ${hitCount}件ヒット</span>
          <button type="button" class="filter-done-btn">閉じる</button>
        </div>
      </div>
    `;
  };

  const formatSingleToken = (rawToken, mode, charName) => {
    // 末尾が "_fk" / "_FK" の場合はフレーム消費として括弧で囲む（例：2HK_fk → (2HK)）
    if (/_fk$/i.test(rawToken)) {
      const baseToken = rawToken.slice(0, -3);
      const formattedBase = formatSingleToken(baseToken, mode, charName);
      return `<span class="frame-kill">(${formattedBase})</span>`;
    }

    // 末尾が "_CH" / "_ch" の場合はカウンター表記を付与（例：2MP_CH → 2MP(CH)）
    if (/_ch$/i.test(rawToken)) {
      const baseToken = rawToken.slice(0, -3);
      const formattedBase = formatSingleToken(baseToken, mode, charName);
      return `${formattedBase}<span class="hit-state state-ch">(CH)</span>`;
    }

    // 末尾が "_PC" / "_pc" の場合はパニカン表記を付与（例：5HP_PC → 5HP(PC)）
    if (/_pc$/i.test(rawToken)) {
      const baseToken = rawToken.slice(0, -3);
      const formattedBase = formatSingleToken(baseToken, mode, charName);
      return `${formattedBase}<span class="hit-state state-pc">(PC)</span>`;
    }

    // "214LP/214MP" のように "/" で併記された技を変換
    if (rawToken.includes("/")) {
      const orSep = (mode === "icon") ? ` ${IMG.OR} ` : " / ";
      return rawToken
        .split("/")
        .map(part => part.trim())
        .filter(Boolean)
        .map(part => formatSingleToken(part, mode, charName))
        .join(orSep);
    }

    const charDict = CHAR_MOVES[charName] || {};
    const entry = charDict[rawToken] || TOKEN_MAP[rawToken];
    return (entry && entry[mode]) ? entry[mode] : rawToken;
  };

  const formatTokens = (tokens, mode, charName) => {
    const tcSep = (mode === "icon")
      ? IMG.ARROW_R
      : `<span class="tc-arrow">▶</span>`;

    return tokens
      .map(token => {
        // "(2LP > 2LP)x2" または "(2LP > 2LP)×2" の繰り返し表記を処理
        const loopMatch = token.match(/^\((.+)\)\s*[x×](\d+)$/i);
        if (loopMatch) {
          const innerTokens = parseRecipeInput(loopMatch[1]);
          const count = loopMatch[2];
          const formattedInner = formatTokens(innerTokens, mode, charName);
          return `<span class="combo-loop">(${formattedInner})<span class="loop-count">×${count}</span></span>`;
        }

        // "4MP▶MP" のように "▶" を含む場合はターゲットコンボとして結合
        if (token.includes("▶")) {
          return token
            .split("▶")
            .map(part => part.trim())
            .filter(Boolean)
            .map(part => formatSingleToken(part, mode, charName))
            .join(tcSep);
        }
        return formatSingleToken(token, mode, charName);
      })
      .join(" > ");
  };

  const renderDriveCost = (drive) => {
    if (drive === undefined || drive === null || drive === "") return "";
    return `<span class="drive-cost">D${drive}</span>`;
  };

  const renderCharTabs = () => {
    charTabsEl.querySelectorAll("button").forEach(btn => btn.remove());
    Object.keys(COMBO_DATA).forEach(charName => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = charName;
      btn.classList.toggle("active", charName === currentChar);
      btn.addEventListener("click", () => {
        currentChar = charName;
        const availableTags = new Set(getKnownTagsForChar(currentChar));
        Array.from(selectedTags).forEach(tag => {
          if (!availableTags.has(tag)) selectedTags.delete(tag);
        });
        renderCharTabs();
        renderTagFilters();
        renderCombos();
      });
      charTabsEl.appendChild(btn);
    });
  };

  // SAごとの表示内容（完全レシピ・Dゲージ・メモ）を組み立てる
  const resolveComboDisplay = (item) => {
    const baseRecipe = item.recipe ?? item.tokens ?? "";
    const baseStr = Array.isArray(baseRecipe) ? baseRecipe.join(" > ") : String(baseRecipe).trim();

    let saList = [];
    if (Array.isArray(item.sa)) {
      saList = item.sa.map(s => String(s).trim()).filter(Boolean);
    } else if (typeof item.sa === "string" && item.sa.trim()) {
      saList = item.sa.split(/[,、]/).map(s => s.trim()).filter(Boolean);
    }

    const isMultiSa = saList.length > 1;

    const resolveDriveAt = (idx) => {
      if (Array.isArray(item.drive)) {
        if (item.drive.length === 0) return 0;
        return item.drive[idx] ?? item.drive[item.drive.length - 1] ?? 0;
      }
      return item.drive ?? 0;
    };

    if (!isMultiSa) {
      return {
        isMultiSa: false,
        saList: [],
        activeIndex: 0,
        activeSa: saList[0] || "",
        fullRecipeInput: baseStr,
        drive: resolveDriveAt(0),
        memo: Array.isArray(item.memo) ? (item.memo[0] || "") : (item.memo || "")
      };
    }

    const activeIndex = (typeof item._selectedSaIndex === "number" && item._selectedSaIndex < saList.length)
      ? item._selectedSaIndex
      : 0;

    const branches = Array.isArray(item.branch) ? item.branch : [];
    const ending = (branches[activeIndex] || "").trim();
    const fullRecipeInput = (baseStr && ending) ? `${baseStr} > ${ending}` : (baseStr || ending);

    const memo = Array.isArray(item.memo)
      ? (item.memo[activeIndex] ?? item.memo[0] ?? "")
      : (item.memo || "");

    return {
      isMultiSa: true,
      saList,
      activeIndex,
      activeSa: saList[activeIndex],
      fullRecipeInput,
      drive: resolveDriveAt(activeIndex),
      memo
    };
  };

  // SAエリア（単発ならバッジ、複数SAならプルダウンを同じ位置に配置）
  const renderSaArea = (display) => {
    if (!display.isMultiSa) {
      if (!display.activeSa) return "";
      const isNone = /^(SA0|なし|SAなし|通常|温存|-|none)$/i.test(display.activeSa);
      return `<span class="badge-sa${isNone ? " sa-none" : ""}">${display.activeSa}</span>`;
    }

    const optionsHtml = display.saList.map((saLabel, idx) => {
      const selectedAttr = (idx === display.activeIndex) ? " selected" : "";
      const displayText = saLabel === "-" ? "－" : saLabel;
      return `<option value="${idx}"${selectedAttr}>${displayText}</option>`;
    }).join("");

    return `
      <select class="sa-select" aria-label="SAルート切り替え">
        ${optionsHtml}
      </select>
    `;
  };

  const renderCombos = () => {
    const list = getFilteredCombos(currentChar);
    comboGridEl.innerHTML = "";

    if (list.length === 0) {
      comboGridEl.innerHTML = `<p class="empty-msg">条件に一致するコンボはありません。</p>`;
      return;
    }

    list.forEach((item, index) => {
      const display = resolveComboDisplay(item);
      const tokens = parseRecipeInput(display.fullRecipeInput);

      const card = document.createElement("article");
      card.className = "combo-card";
      card.dataset.comboIndex = String(index);

      card.innerHTML = `
        <div class="meta">
          <span class="starter">${item.starter || ""}</span>
          <span class="situation">${item.situation || ""}</span>
          <span class="drive-cost-slot">${renderDriveCost(display.drive)}</span>
          ${renderSaArea(display)}
        </div>
        <div class="recipe">${formatTokens(tokens, notationMode, currentChar)}</div>
        <p class="memo">${display.memo}</p>
      `;

      // SAプルダウンの変更処理
      if (display.isMultiSa) {
        const selectEl = card.querySelector("select.sa-select");
        if (selectEl) {
          selectEl.addEventListener("change", () => {
            const nextIdx = Number(selectEl.value);
            item._selectedSaIndex = nextIdx;

            const updated = resolveComboDisplay(item);
            const updatedTokens = parseRecipeInput(updated.fullRecipeInput);

            const driveSlotEl = card.querySelector(".drive-cost-slot");
            if (driveSlotEl) {
              driveSlotEl.innerHTML = renderDriveCost(updated.drive);
            }
            const recipeEl = card.querySelector(".recipe");
            if (recipeEl) {
              recipeEl.innerHTML = formatTokens(updatedTokens, notationMode, currentChar);
            }
            const memoEl = card.querySelector(".memo");
            if (memoEl) {
              memoEl.textContent = updated.memo;
            }
          });
        }
      }

      comboGridEl.appendChild(card);
    });
  };

  if (tagFiltersEl) {
    tagFiltersEl.addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("button.filter-toggle-btn");
      if (toggleBtn) {
        isFilterOpen = !isFilterOpen;
        renderTagFilters();
        return;
      }

      const doneBtn = e.target.closest("button.filter-done-btn");
      if (doneBtn) {
        isFilterOpen = false;
        renderTagFilters();
        return;
      }

      const clearBtn = e.target.closest("button.tag-clear-btn");
      if (clearBtn) {
        selectedTags.clear();
        renderTagFilters();
        renderCombos();
        return;
      }

      const activePill = e.target.closest("button.active-tag-pill[data-tag]");
      if (activePill) {
        selectedTags.delete(activePill.dataset.tag);
        renderTagFilters();
        renderCombos();
        return;
      }

      const chip = e.target.closest("button.tag-chip[data-tag]");
      if (!chip) return;
      const tag = chip.dataset.tag;
      if (selectedTags.has(tag)) {
        selectedTags.delete(tag);
      } else {
        selectedTags.add(tag);
      }
      renderTagFilters();
      renderCombos();
    });

    document.addEventListener("click", (e) => {
      if (!isFilterOpen) return;
      const path = e.composedPath ? e.composedPath() : [];
      if (!path.includes(tagFiltersEl) && !tagFiltersEl.contains(e.target)) {
        isFilterOpen = false;
        renderTagFilters();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isFilterOpen) {
        isFilterOpen = false;
        renderTagFilters();
      }
    });
  }

  if (notationButtonsEl) {
    notationButtonsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-mode]");
      if (!btn) return;
      notationMode = btn.dataset.mode;
      notationButtonsEl.querySelectorAll("button").forEach(b => {
        b.classList.toggle("active", b === btn);
      });
      renderCombos();
    });
  }

  renderCharTabs();
  renderTagFilters();
  renderCombos();
});