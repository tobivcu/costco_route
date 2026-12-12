/* =========================================================
   Costco Route App — Tong & Xinxin
   Parser, Interactive SVG Map, Checklist, Learning & Sharing
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "costco_route_tong_xinxin_v1";
  const SVG_NS = "http://www.w3.org/2000/svg";
  const CONFIG = window.COSTCO_CONFIG;

  // Build lookup map of zones by ID
  const ZONES_BY_ID = {};
  CONFIG.zones.forEach((z) => {
    ZONES_BY_ID[z.id] = z;
  });

  // =========================================================
  // App State
  // =========================================================
  const state = {
    view: "all", // 'all' | 'tong' | 'xinxin'
    items: [], // { id, name, qty, zoneId, owner, checked }
    customWords: {}, // { keywordLower: zoneId }
    zoneOwners: {}, // { zoneId: 'tong' | 'xinxin' }
    hideDone: false,
    mapCollapsed: false,
    importOpen: false
  };

  let toastTimer = null;

  // =========================================================
  // DOM References
  // =========================================================
  const el = {
    importPanel: document.getElementById("import-panel"),
    keepInput: document.getElementById("keep-input"),
    btnToggleImport: document.getElementById("btn-toggle-import"),
    btnCloseImport: document.getElementById("btn-close-import"),
    btnParseReplace: document.getElementById("btn-parse-replace"),
    btnParseAppend: document.getElementById("btn-parse-append"),
    btnLoadSample: document.getElementById("btn-load-sample"),
    btnClearInput: document.getElementById("btn-clear-input"),

    btnOpenShare: document.getElementById("btn-open-share"),
    btnOpenSettings: document.getElementById("btn-open-settings"),

    tabBtns: document.querySelectorAll(".tab-btn"),
    badgeAll: document.getElementById("badge-all"),
    badgeTong: document.getElementById("badge-tong"),
    badgeXinxin: document.getElementById("badge-xinxin"),
    progressLabel: document.getElementById("progress-label"),
    progressCount: document.getElementById("progress-count"),
    progressFill: document.getElementById("progress-fill"),

    mapSubtitle: document.getElementById("map-subtitle"),
    btnToggleMap: document.getElementById("btn-toggle-map"),
    mapBody: document.getElementById("map-body"),
    mapSvg: document.getElementById("store-map-svg"),
    routeRibbon: document.getElementById("route-ribbon"),

    quickAddForm: document.getElementById("quick-add-form"),
    quickAddInput: document.getElementById("quick-add-input"),
    unknownSection: document.getElementById("unknown-section"),
    unknownCount: document.getElementById("unknown-count"),
    unknownList: document.getElementById("unknown-list"),
    checklistContainer: document.getElementById("checklist-container"),
    listFooter: document.getElementById("list-footer"),
    chkHideDone: document.getElementById("chk-hide-done"),
    btnUncheckAll: document.getElementById("btn-uncheck-all"),
    btnClearAll: document.getElementById("btn-clear-all"),

    // Share modal
    modalShare: document.getElementById("modal-share"),
    btnShareXinxin: document.getElementById("btn-share-xinxin"),
    btnShareTong: document.getElementById("btn-share-tong"),
    btnShareAll: document.getElementById("btn-share-all"),
    textExportPreview: document.getElementById("text-export-preview"),
    btnCopyTextAll: document.getElementById("btn-copy-text-all"),
    btnCopyTextTong: document.getElementById("btn-copy-text-tong"),
    btnCopyTextXinxin: document.getElementById("btn-copy-text-xinxin"),

    // Edit modal
    modalEdit: document.getElementById("modal-edit"),
    editForm: document.getElementById("edit-item-form"),
    editItemId: document.getElementById("edit-item-id"),
    editItemName: document.getElementById("edit-item-name"),
    editItemQty: document.getElementById("edit-item-qty"),
    editZoneGrid: document.getElementById("edit-zone-grid"),
    editRememberRule: document.getElementById("edit-remember-rule"),

    // Settings modal
    modalSettings: document.getElementById("modal-settings"),
    settingsZonesList: document.getElementById("settings-zones-list"),
    addCustomWordForm: document.getElementById("add-custom-word-form"),
    customWordInput: document.getElementById("custom-word-input"),
    customWordZone: document.getElementById("custom-word-zone"),
    customWordsList: document.getElementById("custom-words-list"),
    btnResetDefaults: document.getElementById("btn-reset-defaults"),

    toast: document.getElementById("toast")
  };

  // =========================================================
  // Persistence & Helpers
  // =========================================================
  function getDefaultZoneOwners() {
    const owners = {};
    CONFIG.zones.forEach((z) => {
      owners[z.id] = z.owner;
    });
    return owners;
  }

  function getZoneOwner(zoneId) {
    return state.zoneOwners[zoneId] || (ZONES_BY_ID[zoneId] && ZONES_BY_ID[zoneId].owner) || "tong";
  }

  function generateId() {
    return "i_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
  }

  function saveState() {
    try {
      const payload = {
        view: state.view,
        items: state.items,
        customWords: state.customWords,
        zoneOwners: state.zoneOwners,
        hideDone: state.hideDone
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.warn("Failed to save state:", err);
    }
  }

  function loadState() {
    state.zoneOwners = getDefaultZoneOwners();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.items)) state.items = parsed.items;
        if (parsed.customWords && typeof parsed.customWords === "object") {
          state.customWords = parsed.customWords;
        }
        if (parsed.zoneOwners && typeof parsed.zoneOwners === "object") {
          state.zoneOwners = { ...state.zoneOwners, ...parsed.zoneOwners };
        }
        if (typeof parsed.hideDone === "boolean") state.hideDone = parsed.hideDone;
        if (["all", "tong", "xinxin"].includes(parsed.view)) state.view = parsed.view;
      }
    } catch (err) {
      console.warn("Failed to load local state:", err);
    }
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.add("hidden");
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================
  // Smart Google Keep Parser & Classifier
  // =========================================================
  const CN_UNITS =
    "瓶|盒|袋|包|箱|桶|罐|斤|磅|个|只|条|块|排|根|把|颗|粒|打|组|提|卷|张|套|双|件|份|支|管|听|片|束|棵|瓣|串|杯|碗|板";
  const EN_UNITS =
    "lbs?|oz|kg|g|ml|l|packs?|pks?|boxes?|bottles?|bags?|cases?|cans?|jars?|tubs?|gallons?|gal|cartons?|ct|pcs?";
  const NUM_CN_EN = "(?:\\d+(?:\\.\\d+)?|[一二两三四五六七八九十半]+)";

  const TRAILING_QTY_RE = new RegExp(
    `(?:\\s+|(?=[\\d一二两三四五六七八九十半xX×*]))((?:${NUM_CN_EN}\\s*(?:${CN_UNITS}|${EN_UNITS}))|(?:[xX×*]\\s*\\d+)|(?:\\d+\\s*[xX×]))$`,
    "i"
  );

  const LEADING_QTY_RE = new RegExp(
    `^((?:${NUM_CN_EN}\\s*(?:${CN_UNITS}|${EN_UNITS}))|(?:\\d+\\s*[xX×*]))\\s*(.+)$`,
    "i"
  );

  const PURE_QTY_RE = new RegExp(
    `^(?:(?:${NUM_CN_EN}\\s*(?:${CN_UNITS}|${EN_UNITS}))|(?:[xX×*]\\s*\\d+)|(?:\\d+\\s*[xX×*])|\\d+)$`,
    "i"
  );

  const PURE_UNIT_RE = new RegExp(`^(?:${CN_UNITS}|${EN_UNITS})$`, "i");

  const EN_MODIFIERS = new Set([
    "organic", "fresh", "frozen", "whole", "skim", "nonfat", "lowfat", "low-fat",
    "large", "small", "big", "mini", "extra", "virgin", "sliced", "ground",
    "boneless", "skinless", "wild", "smoked", "dried", "canned", "instant",
    "kirkland", "costco", "unsalted", "salted", "unsweetened", "diet", "zero",
    "raw", "roasted", "of", "and", "&"
  ]);

  const MULTIWORD_EN_KEYWORDS = [];
  Object.values(CONFIG.keywords).forEach((list) => {
    list.forEach((kw) => {
      if (/^[a-z0-9\s\-&']+$/i.test(kw) && kw.includes(" ")) {
        MULTIWORD_EN_KEYWORDS.push(kw.toLowerCase());
      }
    });
  });

  function isPartOfMultiwordEn(phraseLower) {
    return MULTIWORD_EN_KEYWORDS.some((kw) => kw.includes(phraseLower));
  }

  function splitSegmentBySpaces(segment) {
    const cleaned = segment
      .replace(/^\s*(?:[-*•·▪▫☐☑✓✔]+\s*|\[\s*[xX✓]?\s*\]\s*)+/, "")
      .replace(/^\d+[.)、]\s*/, "")
      .trim();
    if (!cleaned) return [];

    const parts = cleaned.split(/[\s\u3000]+/).filter(Boolean);
    if (parts.length <= 1) return parts;

    const merged = [];
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const prev = merged.length > 0 ? merged[merged.length - 1] : null;

      // 1. Pure quantity token (e.g., "2盒", "两瓶", "x2", "2"): attach to previous item if it doesn't already have a qty
      if (PURE_QTY_RE.test(part)) {
        if (prev && !PURE_QTY_RE.test(prev) && !TRAILING_QTY_RE.test(prev) && !LEADING_QTY_RE.test(prev)) {
          merged[merged.length - 1] = prev + " " + part;
        } else {
          merged.push(part);
        }
        continue;
      }

      // 2. Previous token is a dangling leading quantity (e.g. "2盒" before "蓝莓", or "2" before "boxes")
      if (prev && PURE_QTY_RE.test(prev)) {
        merged[merged.length - 1] = prev + " " + part;
        continue;
      }

      // 3. Standalone unit right after a trailing number (e.g. "蓝莓 2" + "盒")
      if (prev && PURE_UNIT_RE.test(part) && /\d$/.test(prev)) {
        merged[merged.length - 1] = prev + " " + part;
        continue;
      }

      // 4. Preserve multi-word English product phrases (e.g. "toilet paper", "olive oil", "organic milk")
      if (prev && isAsciiWord(prev) && isAsciiWord(part)) {
        const candidate = (prev + " " + part).toLowerCase();
        const prevWords = prev.toLowerCase().split(/\s+/);
        const lastPrevWord = prevWords[prevWords.length - 1];
        const pairCandidate = (lastPrevWord + " " + part).toLowerCase();
        if (
          isPartOfMultiwordEn(candidate) ||
          isPartOfMultiwordEn(pairCandidate) ||
          EN_MODIFIERS.has(lastPrevWord) ||
          part.toLowerCase() === "and" ||
          part === "&" ||
          part.toLowerCase() === "of"
        ) {
          merged[merged.length - 1] = prev + " " + part;
          continue;
        }
      }

      merged.push(part);
    }

    return merged;
  }

  function extractNameAndQty(rawToken) {
    let text = rawToken
      .replace(/^\s*(?:[-*•·▪▫☐☑✓✔]+\s*|\[\s*[xX✓]?\s*\]\s*)+/, "")
      .replace(/^\d+[.)、]\s*/, "")
      .trim();

    if (!text) return null;

    // 1. Check trailing quantity: "牛奶两瓶", "猪肉两盒", "蓝莓 2盒", "eggs x2"
    const trailMatch = text.match(TRAILING_QTY_RE);
    if (trailMatch) {
      const qty = trailMatch[1].trim();
      const name = text.slice(0, text.length - trailMatch[0].length).trim();
      if (name.length >= 1) {
        return { name, qty };
      }
    }

    // 2. Check leading quantity: "两瓶牛奶", "2盒猪肉", "2 boxes eggs"
    const leadMatch = text.match(LEADING_QTY_RE);
    if (leadMatch) {
      const qty = leadMatch[1].trim();
      const name = leadMatch[2].trim();
      if (name.length >= 1) {
        return { name, qty };
      }
    }

    // 3. Check trailing standalone number separated by space: "牛奶 2" (skip "Omega 3", "Vitamin B 12", etc.)
    const spaceNum = text.match(/^(.+?)\s+(\d+)$/);
    if (
      spaceNum &&
      spaceNum[1].trim().length >= 1 &&
      !/(?:omega|vitamin|vit|coq|no\.?|type|size|grade|step|stage)$/i.test(spaceNum[1].trim())
    ) {
      return { name: spaceNum[1].trim(), qty: "x" + spaceNum[2] };
    }

    return { name: text, qty: "" };
  }

  function isAsciiWord(str) {
    return /^[a-z0-9\s\-&']+$/i.test(str);
  }

  function matchesKeyword(itemLower, keywordLower) {
    if (!keywordLower) return false;
    if (isAsciiWord(keywordLower)) {
      // Use letter boundary so "oil" doesn't match "toilet" and "tea" doesn't match "steak"
      const escaped = keywordLower.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(?:^|[^a-z])${escaped}(?:$|[^a-z])`, "i");
      return re.test(itemLower);
    }
    return itemLower.includes(keywordLower);
  }

  function classifyItemName(name) {
    const lower = name.trim().toLowerCase();
    if (!lower) return null;

    // 1. User's learned custom words take top priority (exact match first, then longest)
    if (state.customWords[lower] && ZONES_BY_ID[state.customWords[lower]]) {
      return state.customWords[lower];
    }
    let bestCustom = { zoneId: null, len: 0 };
    Object.entries(state.customWords).forEach(([kw, zId]) => {
      if (ZONES_BY_ID[zId] && kw.length > bestCustom.len && matchesKeyword(lower, kw)) {
        bestCustom = { zoneId: zId, len: kw.length };
      }
    });
    if (bestCustom.zoneId) return bestCustom.zoneId;

    // 2. Built-in bilingual dictionary (longest match wins)
    let best = { zoneId: null, len: 0 };
    Object.entries(CONFIG.keywords).forEach(([zoneId, words]) => {
      for (let i = 0; i < words.length; i++) {
        const kw = words[i].toLowerCase();
        if (kw.length > best.len && matchesKeyword(lower, kw)) {
          best = { zoneId, len: kw.length };
        }
      }
    });

    return best.zoneId;
  }

  function parseKeepText(rawText) {
    if (!rawText || !rawText.trim()) return [];
    // Split on newlines, Chinese/English commas, enumeration commas, semicolons, then smart-split spaces
    const rawSegments = rawText
      .split(/[\r\n,，、;；]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const rawTokens = [];
    rawSegments.forEach((seg) => {
      splitSegmentBySpaces(seg).forEach((tok) => rawTokens.push(tok));
    });

    const parsed = [];
    rawTokens.forEach((token) => {
      const extracted = extractNameAndQty(token);
      if (!extracted) return;
      const zoneId = classifyItemName(extracted.name);
      const owner = zoneId ? getZoneOwner(zoneId) : "tong";
      parsed.push({
        id: generateId(),
        name: extracted.name,
        qty: extracted.qty,
        zoneId,
        owner,
        checked: false
      });
    });

    return parsed;
  }

  // =========================================================
  // Route & Grouping Computation
  // =========================================================
  function getFilteredItems(viewName) {
    const v = viewName || state.view;
    if (v === "all") return state.items;
    return state.items.filter((it) => it.owner === v);
  }

  // Returns ordered active stops for a specific view ('all' | 'tong' | 'xinxin')
  function getOrderedStops(viewName) {
    const items = getFilteredItems(viewName);
    const byZone = {};
    items.forEach((it) => {
      if (!it.zoneId || !ZONES_BY_ID[it.zoneId]) return;
      if (!byZone[it.zoneId]) byZone[it.zoneId] = [];
      byZone[it.zoneId].push(it);
    });

    const stops = [];
    CONFIG.zones.forEach((zone) => {
      const zoneItems = byZone[zone.id];
      if (zoneItems && zoneItems.length > 0) {
        const doneCount = zoneItems.filter((i) => i.checked).length;
        stops.push({
          zone,
          items: zoneItems,
          doneCount,
          totalCount: zoneItems.length,
          allDone: doneCount === zoneItems.length
        });
      }
    });
    return stops;
  }

  // Build SVG path string strictly along the inverted-U corridor (never diagonal through shelves)
  function buildCorridorPath(stops, offsetPx) {
    if (!stops || stops.length === 0) return "";
    const c = CONFIG.corridor;
    const off = offsetPx || 0;

    // Offset slightly inward/outward so Tong & Xinxin lines can run in parallel cleanly
    const rightX = c.entrance.x + off;
    const topY = c.topRightCorner.y - off;
    const leftX = c.checkout.x - off;

    const pts = [];
    pts.push({ x: rightX, y: c.entrance.y });

    // Check which segments have stops
    const hasRight = stops.some((s) => s.zone.segment === "right");
    const hasTop = stops.some((s) => s.zone.segment === "top");
    const hasLeft = stops.some((s) => s.zone.segment === "left");

    // Always follow the clean counter-clockwise U-corridor from Entrance -> Top-Right -> Top-Left -> Check Out
    // (Since user confirmed strict counter-clockwise loop with no backtracking)
    if (hasRight || hasTop || hasLeft) {
      pts.push({ x: rightX, y: topY });
      pts.push({ x: leftX, y: topY });
      pts.push({ x: leftX, y: c.checkout.y });
    }

    return pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  }

  // =========================================================
  // Interactive SVG Floorplan Renderer
  // =========================================================
  function svgEl(tag, attrs, textContent) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    }
    if (textContent !== undefined) {
      node.textContent = textContent;
    }
    return node;
  }

  function renderMap() {
    const svg = el.mapSvg;
    svg.innerHTML = "";

    const activeStops = getOrderedStops(state.view);
    const stopIndexByZone = {};
    activeStops.forEach((s, idx) => {
      stopIndexByZone[s.zone.id] = { step: idx + 1, stop: s };
    });

    const tongStops = getOrderedStops("tong");
    const xinxinStops = getOrderedStops("xinxin");

    // Defs: arrow markers & soft shadow
    const defs = svgEl("defs");
    const filter = svgEl("filter", { id: "cardShadow", x: "-8%", y: "-8%", width: "116%", height: "120%" });
    filter.appendChild(
      svgEl("feDropShadow", { dx: "0", dy: "2", stdDeviation: "3", "flood-color": "#0f172a", "flood-opacity": "0.07" })
    );
    defs.appendChild(filter);
    svg.appendChild(defs);

    // 1. Store outer floorplate
    svg.appendChild(
      svgEl("rect", {
        x: 12,
        y: 10,
        width: 796,
        height: 550,
        rx: 20,
        fill: "#ffffff",
        stroke: "#e2e8f0",
        "stroke-width": 2
      })
    );

    // 2. Inverted-U Main Aisle Background (road)
    const c = CONFIG.corridor;
    const roadPath = `M ${c.entrance.x} ${c.entrance.y} L ${c.topRightCorner.x} ${c.topRightCorner.y} L ${c.topLeftCorner.x} ${c.topLeftCorner.y} L ${c.checkout.x} ${c.checkout.y}`;
    svg.appendChild(
      svgEl("path", {
        d: roadPath,
        fill: "none",
        stroke: "#f1f5f9",
        "stroke-width": 38,
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      })
    );

    // Subtle directional chevrons along the corridor
    const chevrons = [
      // Up right aisle
      { x: 605, y: 460, rot: -90 },
      { x: 605, y: 345, rot: -90 },
      { x: 605, y: 260, rot: -90 },
      // Left top aisle
      { x: 475, y: 108, rot: 180 },
      { x: 300, y: 108, rot: 180 },
      // Down left aisle
      { x: 245, y: 188, rot: 90 },
      { x: 245, y: 295, rot: 90 },
      { x: 245, y: 468, rot: 90 }
    ];
    chevrons.forEach((ch) => {
      const g = svgEl("g", { transform: `translate(${ch.x}, ${ch.y}) rotate(${ch.rot})` });
      g.appendChild(
        svgEl("path", {
          d: "M -5 -6 L 4 0 L -5 6",
          fill: "none",
          stroke: "#cbd5e1",
          "stroke-width": 2.4,
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })
      );
      svg.appendChild(g);
    });

    // 3. Entrance & Check Out blocks
    // Entrance (bottom right)
    const entG = svgEl("g");
    entG.appendChild(
      svgEl("rect", {
        x: 525,
        y: 506,
        width: 175,
        height: 40,
        rx: 12,
        fill: "#ecfdf5",
        stroke: "#34d399",
        "stroke-width": 2
      })
    );
    entG.appendChild(
      svgEl(
        "text",
        {
          x: 612,
          y: 531,
          "text-anchor": "middle",
          "font-size": 14,
          "font-weight": 800,
          fill: "#047857"
        },
        "🚪 Entrance 入口 ↑"
      )
    );
    svg.appendChild(entG);

    // Check Out (bottom left)
    const chkG = svgEl("g");
    chkG.appendChild(
      svgEl("rect", {
        x: 32,
        y: 506,
        width: 396,
        height: 40,
        rx: 12,
        fill: "#f8fafc",
        stroke: "#94a3b8",
        "stroke-width": 2
      })
    );
    chkG.appendChild(
      svgEl(
        "text",
        {
          x: 230,
          y: 531,
          "text-anchor": "middle",
          "font-size": 14,
          "font-weight": 800,
          fill: "#334155"
        },
        "💳 Check Out 结账区"
      )
    );
    svg.appendChild(chkG);

    // 4. Animated Route Path(s)
    if (state.view === "all") {
      if (tongStops.length > 0) {
        svg.appendChild(
          svgEl("path", {
            d: buildCorridorPath(tongStops, -5),
            fill: "none",
            stroke: CONFIG.people.tong.color,
            "stroke-width": 4.2,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            opacity: "0.78",
            class: "route-path-animated"
          })
        );
      }
      if (xinxinStops.length > 0) {
        svg.appendChild(
          svgEl("path", {
            d: buildCorridorPath(xinxinStops, 5),
            fill: "none",
            stroke: CONFIG.people.xinxin.color,
            "stroke-width": 4.2,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            opacity: "0.78",
            class: "route-path-animated"
          })
        );
      }
    } else if (activeStops.length > 0) {
      const color = CONFIG.people[state.view].color;
      svg.appendChild(
        svgEl("path", {
          d: buildCorridorPath(activeStops, 0),
          fill: "none",
          stroke: color,
          "stroke-width": 5,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          opacity: "0.85",
          class: "route-path-animated"
        })
      );
    }

    // 5. Render all 13 Zone Cards
    CONFIG.zones.forEach((zone) => {
      const owner = getZoneOwner(zone.id);
      const stopMeta = stopIndexByZone[zone.id];
      const isActive = Boolean(stopMeta);
      const isDone = isActive && stopMeta.stop.allDone;

      // Determine owner color based on items in this zone (if overridden) or zone default
      let accentColor = CONFIG.people[owner].color;
      let fillBg = CONFIG.people[owner].lightBg;
      let strokeColor = CONFIG.people[owner].border;

      if (state.view === "tong") {
        accentColor = CONFIG.people.tong.color;
        fillBg = isActive ? CONFIG.people.tong.lightBg : "#f8fafc";
        strokeColor = isActive ? CONFIG.people.tong.color : "#e2e8f0";
      } else if (state.view === "xinxin") {
        accentColor = CONFIG.people.xinxin.color;
        fillBg = isActive ? CONFIG.people.xinxin.lightBg : "#f8fafc";
        strokeColor = isActive ? CONFIG.people.xinxin.color : "#e2e8f0";
      } else {
        fillBg = isActive ? CONFIG.people[owner].lightBg : "#f8fafc";
        strokeColor = isActive ? CONFIG.people[owner].color : "#e2e8f0";
      }

      if (isDone) {
        accentColor = "#10b981";
        fillBg = "#ecfdf5";
        strokeColor = "#10b981";
      }

      const g = svgEl("g", { class: "map-zone", "data-zone-id": zone.id });
      g.addEventListener("click", () => handleMapZoneClick(zone.id));

      const r = zone.rect;
      g.appendChild(
        svgEl("rect", {
          x: r.x,
          y: r.y,
          width: r.w,
          height: r.h,
          rx: 14,
          fill: fillBg,
          stroke: strokeColor,
          "stroke-width": isActive ? 2.6 : 1.4,
          filter: isActive ? "url(#cardShadow)" : "",
          class: "zone-rect"
        })
      );

      // Subtle owner color top/left accent strip for inactive zones in 'all' view so layout ownership stays legible
      if (!isActive) {
        g.appendChild(
          svgEl("rect", {
            x: r.x + 10,
            y: r.y + 6,
            width: 24,
            height: 4,
            rx: 2,
            fill: CONFIG.people[owner].color,
            opacity: "0.35"
          })
        );
      }

      // Labels centered inside the zone box
      const cx = r.x + r.w / 2;
      const cy = r.y + r.h / 2;
      const isCompact = r.h < 76;

      g.appendChild(
        svgEl(
          "text",
          {
            x: cx,
            y: isCompact ? cy - 3 : cy - 8,
            "text-anchor": "middle",
            "font-size": isCompact ? 13 : 14,
            "font-weight": isActive ? 800 : 600,
            fill: isActive ? "#0f172a" : "#64748b"
          },
          `${zone.icon} ${zone.shortName}`
        )
      );

      g.appendChild(
        svgEl(
          "text",
          {
            x: cx,
            y: isCompact ? cy + 15 : cy + 14,
            "text-anchor": "middle",
            "font-size": 11.5,
            "font-weight": 600,
            fill: isActive ? "#334155" : "#94a3b8"
          },
          zone.nameZh
        )
      );

      // Item count pill inside active zone
      if (isActive) {
        const badgeText = isDone
          ? "✓ 完成"
          : `${stopMeta.stop.doneCount}/${stopMeta.stop.totalCount}`;
        const pillW = isDone ? 50 : 38;
        g.appendChild(
          svgEl("rect", {
            x: r.x + r.w - pillW - 6,
            y: r.y + 6,
            width: pillW,
            height: 20,
            rx: 10,
            fill: accentColor
          })
        );
        g.appendChild(
          svgEl(
            "text",
            {
              x: r.x + r.w - pillW / 2 - 6,
              y: r.y + 20,
              "text-anchor": "middle",
              "font-size": 10.5,
              "font-weight": 800,
              fill: "#ffffff"
            },
            badgeText
          )
        );
      }

      svg.appendChild(g);

      // 6. Stop number marker on corridor for active stops
      if (isActive) {
        const sp = zone.stopPoint;
        // Small connector tick from stop circle toward the zone box
        let tx = sp.x;
        let ty = Math.max(r.y + 14, Math.min(r.y + r.h - 14, sp.y));
        if (zone.anchorSide === "left") tx = r.x + r.w;
        else if (zone.anchorSide === "right") tx = r.x;
        else if (zone.anchorSide === "top") {
          tx = Math.max(r.x + 14, Math.min(r.x + r.w - 14, sp.x));
          ty = r.y + r.h;
        }

        svg.appendChild(
          svgEl("line", {
            x1: sp.x,
            y1: sp.y,
            x2: tx,
            y2: ty,
            stroke: accentColor,
            "stroke-width": 2,
            "stroke-dasharray": "3 3",
            opacity: "0.7"
          })
        );

        const markerG = svgEl("g", { class: "map-zone" });
        markerG.addEventListener("click", () => handleMapZoneClick(zone.id));

        markerG.appendChild(
          svgEl("circle", {
            cx: sp.x,
            cy: sp.y,
            r: 13,
            fill: accentColor,
            stroke: "#ffffff",
            "stroke-width": 2.5
          })
        );
        markerG.appendChild(
          svgEl(
            "text",
            {
              x: sp.x,
              y: sp.y + 4.5,
              "text-anchor": "middle",
              "font-size": 12,
              "font-weight": 800,
              fill: "#ffffff"
            },
            isDone ? "✓" : String(stopMeta.step)
          )
        );
        svg.appendChild(markerG);
      }
    });

    // Render compact route ribbon under SVG
    renderRouteRibbon(activeStops);
  }

  function renderRouteRibbon(stops) {
    if (!stops.length) {
      el.routeRibbon.innerHTML = `<span style="color:#94a3b8">添加商品后，这里会按顺时针/逆时针动线列出停靠站点</span>`;
      return;
    }

    const parts = [];
    stops.forEach((s, idx) => {
      const owner = state.view === "all" ? getZoneOwner(s.zone.id) : state.view;
      const cls = s.allDone ? "chip-done" : owner === "xinxin" ? "chip-xinxin" : "chip-tong";
      parts.push(
        `<button class="ribbon-chip ${cls}" data-scroll-zone="${s.zone.id}">${idx + 1}. ${s.zone.icon} ${escapeHtml(
          s.zone.nameZh
        )}</button>`
      );
      if (idx < stops.length - 1) {
        parts.push(`<span class="ribbon-arrow">→</span>`);
      }
    });

    el.routeRibbon.innerHTML = parts.join("");
    el.routeRibbon.querySelectorAll("[data-scroll-zone]").forEach((btn) => {
      btn.addEventListener("click", () => handleMapZoneClick(btn.dataset.scrollZone));
    });
  }

  function handleMapZoneClick(zoneId) {
    const card = document.getElementById("stop-card-" + zoneId);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.remove("highlight-pulse");
      void card.offsetWidth;
      card.classList.add("highlight-pulse");
      setTimeout(() => card.classList.remove("highlight-pulse"), 1400);
    } else {
      const z = ZONES_BY_ID[zoneId];
      if (z) {
        showToast(`${z.icon} ${z.nameZh} 目前没有待买商品`);
      }
    }
  }

  // =========================================================
  // Checklist & Unknown Items Renderer
  // =========================================================
  function renderUnknownSection() {
    const unknowns = state.items.filter((i) => !i.zoneId || !ZONES_BY_ID[i.zoneId]);
    if (!unknowns.length) {
      el.unknownSection.classList.add("hidden");
      return;
    }

    el.unknownSection.classList.remove("hidden");
    el.unknownCount.textContent = String(unknowns.length);

    el.unknownList.innerHTML = unknowns
      .map((item) => {
        const chips = CONFIG.zones
          .map((z) => {
            const owner = getZoneOwner(z.id);
            const ownerCls = owner === "xinxin" ? "owner-xinxin" : "owner-tong";
            return `<button class="assign-chip ${ownerCls}" data-assign-item="${item.id}" data-assign-zone="${z.id}">${z.icon} ${escapeHtml(
              z.nameZh
            )}</button>`;
          })
          .join("");

        return `
          <div class="unknown-item">
            <div class="unknown-item-top">
              <div>
                <span class="unknown-item-name">${escapeHtml(item.name)}</span>
                ${item.qty ? `<span class="item-qty">${escapeHtml(item.qty)}</span>` : ""}
              </div>
              <button class="mini-icon-btn del" data-delete-item="${item.id}" title="删除">✕</button>
            </div>
            <div class="unknown-zone-chips">${chips}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderChecklist() {
    const stops = getOrderedStops(state.view);
    const hasAnyItems = state.items.length > 0;
    el.listFooter.classList.toggle("hidden", !hasAnyItems);

    if (stops.length === 0) {
      const unknowns = state.items.filter((i) => !i.zoneId);
      if (unknowns.length > 0) {
        el.checklistContainer.innerHTML = "";
        return;
      }

      const emptyMsg =
        state.items.length === 0
          ? {
              emoji: "🛒",
              title: "还没有商品清单",
              desc: "点击上方「导入清单」粘贴 Google Keep，或直接点下面体验示例清单！"
            }
          : {
              emoji: "🎉",
              title: `${state.view === "tong" ? "Tong" : "Xinxin"} 目前没有待买商品`,
              desc: "可以在上方输入框随时加东西，或者切换到「全部」查看另一半的清单。"
            };

      el.checklistContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-emoji">${emptyMsg.emoji}</div>
          <h3 class="empty-title">${emptyMsg.title}</h3>
          <p class="empty-desc">${emptyMsg.desc}</p>
          ${
            state.items.length === 0
              ? `<button class="btn btn-primary" id="btn-empty-sample">✨ 载入示例清单看看效果</button>`
              : ""
          }
        </div>
      `;

      const emptyBtn = document.getElementById("btn-empty-sample");
      if (emptyBtn) {
        emptyBtn.addEventListener("click", () => {
          loadSampleAndParse();
        });
      }
      return;
    }

    const html = stops
      .map((stop, idx) => {
        const visibleItems = state.hideDone ? stop.items.filter((i) => !i.checked) : stop.items;
        if (state.hideDone && visibleItems.length === 0) return "";

        const zoneOwner = state.view === "all" ? getZoneOwner(stop.zone.id) : state.view;
        const numCls = stop.allDone ? "num-done" : zoneOwner === "xinxin" ? "num-xinxin" : "num-tong";

        const itemsHtml = visibleItems
          .map((item) => {
            const ownerName = CONFIG.people[item.owner].name;
            const pillCls = item.owner === "xinxin" ? "pill-xinxin" : "pill-tong";
            const rowOwnerCls = item.owner === "xinxin" ? "owner-xinxin" : "owner-tong";
            return `
              <li class="item-row ${rowOwnerCls} ${item.checked ? "checked" : ""}" data-item-id="${item.id}">
                <button class="item-check-btn" data-toggle-check="${item.id}" aria-label="勾选 ${escapeHtml(
              item.name
            )}">✓</button>
                <div class="item-content" data-toggle-check="${item.id}">
                  <span class="item-name">${escapeHtml(item.name)}</span>
                  ${item.qty ? `<span class="item-qty">${escapeHtml(item.qty)}</span>` : ""}
                </div>
                <div class="item-actions">
                  <button class="owner-pill ${pillCls}" data-toggle-owner="${item.id}" title="点击切换负责人">${ownerName}</button>
                  <button class="mini-icon-btn" data-edit-item="${item.id}" title="修改区域或数量">✏️</button>
                  <button class="mini-icon-btn del" data-delete-item="${item.id}" title="删除">✕</button>
                </div>
              </li>
            `;
          })
          .join("");

        return `
          <article class="stop-card ${stop.allDone ? "stop-complete" : ""}" id="stop-card-${stop.zone.id}">
            <div class="stop-header">
              <div class="stop-header-left">
                <div class="stop-number ${numCls}">${stop.allDone ? "✓" : idx + 1}</div>
                <div class="stop-titles">
                  <div class="stop-title-zh">${stop.zone.icon} ${escapeHtml(stop.zone.nameZh)}</div>
                  <div class="stop-title-en">${escapeHtml(stop.zone.nameEn)}</div>
                </div>
              </div>
              <span class="stop-progress">${stop.doneCount} / ${stop.totalCount}</span>
            </div>
            <ul class="item-list">${itemsHtml}</ul>
          </article>
        `;
      })
      .join("");

    el.checklistContainer.innerHTML =
      html ||
      `<div class="empty-state"><div class="empty-emoji">✅</div><h3 class="empty-title">所有商品都已买齐！</h3><p class="empty-desc">可以推车去 Check Out 结账啦～</p></div>`;
  }

  function renderHeaderStats() {
    document.body.setAttribute("data-view", state.view);

    el.tabBtns.forEach((btn) => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const allItems = state.items;
    const tongItems = state.items.filter((i) => i.owner === "tong");
    const xinxinItems = state.items.filter((i) => i.owner === "xinxin");

    const rem = (arr) => arr.filter((i) => !i.checked).length;
    el.badgeAll.textContent = String(rem(allItems));
    el.badgeTong.textContent = String(rem(tongItems));
    el.badgeXinxin.textContent = String(rem(xinxinItems));

    const currentItems = getFilteredItems(state.view);
    const total = currentItems.length;
    const done = currentItems.filter((i) => i.checked).length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);

    el.progressCount.textContent = `${done} / ${total}`;
    el.progressFill.style.width = `${pct}%`;

    const viewLabel =
      state.view === "all" ? "双人总进度" : state.view === "tong" ? "Tong 购物进度" : "Xinxin 购物进度";
    if (total === 0) {
      el.progressLabel.textContent = `${viewLabel} · 暂无商品`;
    } else if (done === total) {
      el.progressLabel.textContent = `${viewLabel} · 全部买齐 🎉`;
    } else {
      el.progressLabel.textContent = `${viewLabel} · 还剩 ${total - done} 项`;
    }

    el.mapSubtitle.textContent =
      state.view === "all"
        ? "蓝色为 Tong 路线，玫红为 Xinxin 路线（点击区域快速定位）"
        : `正在显示 ${CONFIG.people[state.view].name} 的逆时针专属路线（点击区域快速定位）`;

    el.chkHideDone.checked = state.hideDone;
  }

  function renderAll() {
    renderHeaderStats();
    renderUnknownSection();
    renderChecklist();
    renderMap();
  }

  // =========================================================
  // Actions & Mutations
  // =========================================================
  function toggleImportPanel(forceOpen) {
    state.importOpen = typeof forceOpen === "boolean" ? forceOpen : !state.importOpen;
    el.importPanel.classList.toggle("hidden", !state.importOpen);
    if (state.importOpen) {
      el.keepInput.focus();
    }
  }

  function importFromTextarea(mode) {
    const raw = el.keepInput.value.trim();
    if (!raw) {
      showToast("请先粘贴或输入购物清单");
      return;
    }
    const parsed = parseKeepText(raw);
    if (!parsed.length) {
      showToast("没有识别出商品，请检查输入内容");
      return;
    }

    if (mode === "replace") {
      state.items = parsed;
    } else {
      state.items = state.items.concat(parsed);
    }

    saveState();
    toggleImportPanel(false);
    renderAll();

    const unknownCount = parsed.filter((i) => !i.zoneId).length;
    if (unknownCount > 0) {
      showToast(`已导入 ${parsed.length} 项（其中 ${unknownCount} 项请点选一次区域）`);
    } else {
      showToast(`已生成最优路线，共 ${parsed.length} 项商品！`);
    }
  }

  function loadSampleAndParse() {
    el.keepInput.value = CONFIG.sampleKeepList;
    importFromTextarea("replace");
  }

  function quickAddItem(rawText) {
    const parsed = parseKeepText(rawText);
    if (!parsed.length) return;

    // If user is currently on Tong or Xinxin tab and item is unknown, default owner to current tab
    parsed.forEach((it) => {
      if (!it.zoneId && (state.view === "tong" || state.view === "xinxin")) {
        it.owner = state.view;
      }
    });

    state.items = state.items.concat(parsed);
    saveState();
    renderAll();

    if (parsed.length === 1) {
      const it = parsed[0];
      if (it.zoneId) {
        const z = ZONES_BY_ID[it.zoneId];
        showToast(`已加入：${it.name} → ${z.icon} ${z.nameZh} (${CONFIG.people[it.owner].name})`);
      } else {
        showToast(`已加入「${it.name}」，请在上方待归类中点选区域`);
      }
    } else {
      showToast(`已快速添加 ${parsed.length} 项商品`);
    }
  }

  function assignUnknownItem(itemId, zoneId) {
    const item = state.items.find((i) => i.id === itemId);
    const zone = ZONES_BY_ID[zoneId];
    if (!item || !zone) return;

    item.zoneId = zoneId;
    item.owner = getZoneOwner(zoneId);

    // Remember permanently in custom dictionary
    const key = item.name.trim().toLowerCase();
    state.customWords[key] = zoneId;

    saveState();
    renderAll();
    showToast(`已归入 ${zone.icon} ${zone.nameZh}（已记住「${item.name}」）`);
  }

  function toggleItemCheck(itemId) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item) return;
    item.checked = !item.checked;
    saveState();
    renderAll();
  }

  function toggleItemOwner(itemId) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item) return;
    item.owner = item.owner === "tong" ? "xinxin" : "tong";
    saveState();
    renderAll();
    showToast(`「${item.name}」已改由 ${CONFIG.people[item.owner].name} 负责`);
  }

  function deleteItem(itemId) {
    state.items = state.items.filter((i) => i.id !== itemId);
    saveState();
    renderAll();
  }

  // =========================================================
  // Modals: Edit Item
  // =========================================================
  let editSelectedZoneId = null;

  function openEditModal(itemId) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item) return;

    el.editItemId.value = item.id;
    el.editItemName.value = item.name;
    el.editItemQty.value = item.qty || "";
    el.editRememberRule.checked = true;
    editSelectedZoneId = item.zoneId || CONFIG.zones[0].id;

    const ownerInput = el.editForm.querySelector(`input[name="edit-owner"][value="${item.owner}"]`);
    if (ownerInput) ownerInput.checked = true;

    renderEditZoneGrid();
    el.modalEdit.classList.remove("hidden");
  }

  function renderEditZoneGrid() {
    el.editZoneGrid.innerHTML = CONFIG.zones
      .map((z) => {
        const selected = z.id === editSelectedZoneId ? "selected" : "";
        return `
          <button type="button" class="zone-pick-btn ${selected}" data-pick-zone="${z.id}">
            <span>${z.icon}</span>
            <span>${z.order}. ${escapeHtml(z.nameZh)}</span>
          </button>
        `;
      })
      .join("");

    el.editZoneGrid.querySelectorAll("[data-pick-zone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        editSelectedZoneId = btn.dataset.pickZone;
        // Also smoothly suggest default owner for the picked zone
        const defOwner = getZoneOwner(editSelectedZoneId);
        const r = el.editForm.querySelector(`input[name="edit-owner"][value="${defOwner}"]`);
        if (r) r.checked = true;
        renderEditZoneGrid();
      });
    });
  }

  // =========================================================
  // Modals: Share & Text Export
  // =========================================================
  function utf8ToBase64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    bytes.forEach((b) => (binary += String.fromCharCode(b)));
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function base64UrlToUtf8(b64) {
    const padded = b64.replace(/-/g, "+").replace(/_/g, "/") + "==".slice(0, (4 - (b64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function buildShareUrl(targetView) {
    const compactItems = state.items.map((i) => [
      i.name,
      i.qty || "",
      i.zoneId || "",
      i.owner === "xinxin" ? 1 : 0,
      i.checked ? 1 : 0
    ]);
    const payload = {
      v: 1,
      items: compactItems
    };
    const encoded = utf8ToBase64Url(JSON.stringify(payload));
    const base = window.location.href.split("#")[0];
    return `${base}#view=${targetView}&d=${encoded}`;
  }

  function tryLoadFromUrlHash() {
    const hash = window.location.hash;
    if (!hash || !hash.includes("d=")) return false;

    try {
      const params = new URLSearchParams(hash.slice(1));
      const d = params.get("d");
      const view = params.get("view");
      if (!d) return false;

      const parsed = JSON.parse(base64UrlToUtf8(d));
      if (!parsed || !Array.isArray(parsed.items)) return false;

      state.items = parsed.items.map((tuple) => ({
        id: generateId(),
        name: String(tuple[0] || ""),
        qty: String(tuple[1] || ""),
        zoneId: tuple[2] || null,
        owner: tuple[3] === 1 ? "xinxin" : "tong",
        checked: tuple[4] === 1
      }));

      if (["all", "tong", "xinxin"].includes(view)) {
        state.view = view;
      }

      saveState();
      // Keep clean URL so subsequent reloads use local progress
      try {
        history.replaceState(null, "", window.location.href.split("#")[0]);
      } catch (_) {}

      const who =
        state.view === "xinxin"
          ? "已切换到 Xinxin 的专属路线！"
          : state.view === "tong"
          ? "已切换到 Tong 的专属路线！"
          : "已导入共享清单！";
      setTimeout(() => showToast(`📥 ${who}`), 300);
      return true;
    } catch (err) {
      console.warn("Failed to parse shared URL:", err);
      return false;
    }
  }

  function formatRouteText(who) {
    const formatOne = (personId) => {
      const p = CONFIG.people[personId];
      const stops = getOrderedStops(personId);
      if (!stops.length) return `${p.emoji} 【${p.name} 路线】\n（暂无商品）`;
      const lines = [`${p.emoji} 【${p.name} 路线】（按逆时针动线）`];
      stops.forEach((s, idx) => {
        const itemStr = s.items
          .map((it) => `${it.checked ? "[✓]" : ""}${it.name}${it.qty ? `(${it.qty})` : ""}`)
          .join("、");
        lines.push(`${idx + 1}. [${s.zone.nameZh}] ${itemStr}`);
      });
      return lines.join("\n");
    };

    if (who === "tong") return formatOne("tong");
    if (who === "xinxin") return formatOne("xinxin");
    return `${formatOne("tong")}\n\n${formatOne("xinxin")}`;
  }

  async function copyToClipboard(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      // Fallback for older browsers / file:// context
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  }

  function openShareModal() {
    el.textExportPreview.textContent = formatRouteText("all");
    el.modalShare.classList.remove("hidden");
  }

  // =========================================================
  // Modals: Settings & Custom Dictionary
  // =========================================================
  function openSettingsModal() {
    renderSettingsModal();
    el.modalSettings.classList.remove("hidden");
  }

  function renderSettingsModal() {
    // 1. Zone ownership rows
    el.settingsZonesList.innerHTML = CONFIG.zones
      .map((z) => {
        const owner = getZoneOwner(z.id);
        const pillCls = owner === "xinxin" ? "pill-xinxin" : "pill-tong";
        return `
          <div class="settings-zone-row">
            <div class="settings-zone-info">
              <span class="settings-order">${z.order}</span>
              <span>${z.icon} <strong>${escapeHtml(z.nameZh)}</strong> <small style="color:#64748b">${escapeHtml(
          z.nameEn
        )}</small></span>
            </div>
            <button class="owner-pill ${pillCls}" data-toggle-zone-owner="${z.id}">${CONFIG.people[owner].name}</button>
          </div>
        `;
      })
      .join("");

    // 2. Zone select dropdown
    el.customWordZone.innerHTML = CONFIG.zones
      .map((z) => `<option value="${z.id}">${z.icon} ${escapeHtml(z.nameZh)} (${escapeHtml(z.shortName)})</option>`)
      .join("");

    // 3. Learned custom words list
    const entries = Object.entries(state.customWords);
    if (!entries.length) {
      el.customWordsList.innerHTML = `<span style="font-size:12.5px;color:#94a3b8">还没有自定义记忆词。当你把未知商品分配给某个区域时，会自动出现在这里。</span>`;
    } else {
      el.customWordsList.innerHTML = entries
        .map(([kw, zId]) => {
          const z = ZONES_BY_ID[zId];
          const label = z ? `${z.icon} ${z.nameZh}` : zId;
          return `
            <span class="custom-word-tag">
              <strong>${escapeHtml(kw)}</strong> → ${escapeHtml(label)}
              <button type="button" data-remove-word="${escapeHtml(kw)}" title="移除">✕</button>
            </span>
          `;
        })
        .join("");
    }
  }

  // =========================================================
  // Event Wiring
  // =========================================================
  function bindEvents() {
    // Header actions
    el.btnToggleImport.addEventListener("click", () => toggleImportPanel());
    el.btnCloseImport.addEventListener("click", () => toggleImportPanel(false));
    el.btnOpenShare.addEventListener("click", openShareModal);
    el.btnOpenSettings.addEventListener("click", openSettingsModal);

    // Import panel actions
    el.btnParseReplace.addEventListener("click", () => importFromTextarea("replace"));
    el.btnParseAppend.addEventListener("click", () => importFromTextarea("append"));
    el.btnLoadSample.addEventListener("click", () => {
      el.keepInput.value = CONFIG.sampleKeepList;
      el.keepInput.focus();
    });
    el.btnClearInput.addEventListener("click", () => {
      el.keepInput.value = "";
      el.keepInput.focus();
    });

    // View switcher tabs
    el.tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        saveState();
        renderAll();
      });
    });

    // Mobile map collapse toggle
    el.btnToggleMap.addEventListener("click", () => {
      state.mapCollapsed = !state.mapCollapsed;
      el.mapBody.classList.toggle("hidden", state.mapCollapsed);
      el.btnToggleMap.textContent = state.mapCollapsed ? "展开地图" : "收起地图";
    });

    // Quick add bar
    el.quickAddForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = el.quickAddInput.value.trim();
      if (!val) return;
      quickAddItem(val);
      el.quickAddInput.value = "";
    });

    // Delegate clicks inside unknown section
    el.unknownList.addEventListener("click", (e) => {
      const assignBtn = e.target.closest("[data-assign-item]");
      if (assignBtn) {
        assignUnknownItem(assignBtn.dataset.assignItem, assignBtn.dataset.assignZone);
        return;
      }
      const delBtn = e.target.closest("[data-delete-item]");
      if (delBtn) {
        deleteItem(delBtn.dataset.deleteItem);
      }
    });

    // Delegate clicks inside checklist
    el.checklistContainer.addEventListener("click", (e) => {
      const checkEl = e.target.closest("[data-toggle-check]");
      if (checkEl) {
        toggleItemCheck(checkEl.dataset.toggleCheck);
        return;
      }
      const ownerBtn = e.target.closest("[data-toggle-owner]");
      if (ownerBtn) {
        toggleItemOwner(ownerBtn.dataset.toggleOwner);
        return;
      }
      const editBtn = e.target.closest("[data-edit-item]");
      if (editBtn) {
        openEditModal(editBtn.dataset.editItem);
        return;
      }
      const delBtn = e.target.closest("[data-delete-item]");
      if (delBtn) {
        deleteItem(delBtn.dataset.deleteItem);
      }
    });

    // Footer controls
    el.chkHideDone.addEventListener("change", () => {
      state.hideDone = el.chkHideDone.checked;
      saveState();
      renderChecklist();
    });

    el.btnUncheckAll.addEventListener("click", () => {
      state.items.forEach((i) => (i.checked = false));
      saveState();
      renderAll();
      showToast("已重置全部商品为未买状态");
    });

    el.btnClearAll.addEventListener("click", () => {
      if (!state.items.length) return;
      if (window.confirm("确定清空当前全部购物清单吗？（你的自定义词库会保留）")) {
        state.items = [];
        saveState();
        toggleImportPanel(true);
        renderAll();
        showToast("已清空清单");
      }
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(btn.dataset.closeModal).classList.add("hidden");
      });
    });

    [el.modalShare, el.modalEdit, el.modalSettings].forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.add("hidden");
      });
    });

    // Share modal actions
    el.btnShareXinxin.addEventListener("click", () => {
      copyToClipboard(buildShareUrl("xinxin"), "已复制发给 Xinxin 的专属链接！快去微信粘贴吧");
    });
    el.btnShareTong.addEventListener("click", () => {
      copyToClipboard(buildShareUrl("tong"), "已复制发给 Tong 的专属链接！");
    });
    el.btnShareAll.addEventListener("click", () => {
      copyToClipboard(buildShareUrl("all"), "已复制双人完整视图链接！");
    });
    el.btnCopyTextAll.addEventListener("click", () => {
      copyToClipboard(formatRouteText("all"), "已复制全部文字路线！");
    });
    el.btnCopyTextTong.addEventListener("click", () => {
      copyToClipboard(formatRouteText("tong"), "已复制 Tong 的文字路线！");
    });
    el.btnCopyTextXinxin.addEventListener("click", () => {
      copyToClipboard(formatRouteText("xinxin"), "已复制 Xinxin 的文字路线！");
    });

    // Edit form submit
    el.editForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = el.editItemId.value;
      const item = state.items.find((i) => i.id === id);
      if (!item) return;

      const newName = el.editItemName.value.trim();
      if (!newName) return;

      item.name = newName;
      item.qty = el.editItemQty.value.trim();
      item.zoneId = editSelectedZoneId;

      const checkedRadio = el.editForm.querySelector('input[name="edit-owner"]:checked');
      if (checkedRadio) item.owner = checkedRadio.value;

      if (el.editRememberRule.checked && item.zoneId) {
        state.customWords[newName.toLowerCase()] = item.zoneId;
      }

      saveState();
      el.modalEdit.classList.add("hidden");
      renderAll();
      showToast("已保存修改");
    });

    // Settings modal interactions
    el.settingsZonesList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-toggle-zone-owner]");
      if (!btn) return;
      const zId = btn.dataset.toggleZoneOwner;
      const nextOwner = getZoneOwner(zId) === "tong" ? "xinxin" : "tong";
      state.zoneOwners[zId] = nextOwner;

      // Also update existing items in this zone so the change feels immediate
      state.items.forEach((it) => {
        if (it.zoneId === zId) it.owner = nextOwner;
      });

      saveState();
      renderSettingsModal();
      renderAll();
      showToast(`${ZONES_BY_ID[zId].nameZh} 默认负责人已改为 ${CONFIG.people[nextOwner].name}`);
    });

    el.addCustomWordForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const word = el.customWordInput.value.trim().toLowerCase();
      const zoneId = el.customWordZone.value;
      if (!word || !zoneId) return;

      state.customWords[word] = zoneId;
      el.customWordInput.value = "";
      saveState();
      renderSettingsModal();
      showToast(`已记住「${word}」→ ${ZONES_BY_ID[zoneId].nameZh}`);
    });

    el.customWordsList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-word]");
      if (!btn) return;
      const word = btn.dataset.removeWord;
      delete state.customWords[word];
      saveState();
      renderSettingsModal();
      showToast(`已移除「${word}」`);
    });

    el.btnResetDefaults.addEventListener("click", () => {
      state.zoneOwners = getDefaultZoneOwners();
      state.items.forEach((it) => {
        if (it.zoneId) it.owner = getZoneOwner(it.zoneId);
      });
      saveState();
      renderSettingsModal();
      renderAll();
      showToast("已恢复默认分工");
    });

    // Handle hash changes if someone pastes a shared link into an open tab
    window.addEventListener("hashchange", () => {
      if (tryLoadFromUrlHash()) {
        toggleImportPanel(false);
        renderAll();
      }
    });
  }

  // =========================================================
  // Init
  // =========================================================
  function init() {
    loadState();
    const loadedFromShare = tryLoadFromUrlHash();
    bindEvents();

    // Show import panel automatically only on fresh empty state
    toggleImportPanel(!loadedFromShare && state.items.length === 0);
    renderAll();
  }

  init();
})();
