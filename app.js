const DECOR_DATA = [
  { id: "2026-01-new", month: 1, type: "new", count: 8, has_ice: true, emoji: "🍱", image: "2026_01_osechi.png", name_zh: "日式年菜飾品皮克敏", name_en: "Osechi Decor Pikmin" },
  { id: "2026-01-rerun-1", month: 1, type: "rerun", count: 7, has_ice: false, emoji: "🎉", image: "2026_01_party_popper_2025.png", name_zh: "2025派對拉炮飾品皮克敏", name_en: "Party Popper 2025 Decor Pikmin" },
  { id: "2026-01-rerun-2", month: 1, type: "rerun", count: 7, has_ice: false, emoji: "👓", image: "2026_01_2024_glasses.png", name_zh: "2024眼鏡飾品皮克敏", name_en: "2024 Glasses Decor Pikmin" },
  { id: "2026-02-new", month: 2, type: "new", count: 8, has_ice: true, emoji: "💝", image: "2026_02_2026_chocolate.png", name_zh: "2026巧克力飾品皮克敏", name_en: "2026 Chocolate Decor Pikmin" },
  { id: "2026-02-rerun-1", month: 2, type: "rerun", count: 7, has_ice: false, emoji: "🍫", image: "2026_02_chocolate.png", name_zh: "巧克力飾品皮克敏", name_en: "Chocolate Decor Pikmin" },
  { id: "2026-02-rerun-2", month: 2, type: "rerun", count: 7, has_ice: false, emoji: "🧧", image: "2026_02_lunar_new_year_gold.png", name_zh: "農曆新年金色飾品皮克敏", name_en: "Lunar New Year Ornament: Gold Decor Pikmin" },
  { id: "2026-03-new", month: 3, type: "new", count: 8, has_ice: true, emoji: "🎨", image: "2026_03_color_powder.png", name_zh: "彩色粉末飾品皮克敏", name_en: "Color Powder Decor Pikmin" },
  { id: "2026-03-rerun-1", month: 3, type: "rerun", count: 7, has_ice: false, emoji: "🫖", image: "2026_03_afternoon_tea.png", name_zh: "下午茶飾品皮克敏", name_en: "Afternoon Tea Decor Pikmin" },
  { id: "2026-03-rerun-2", month: 3, type: "rerun", count: 7, has_ice: false, emoji: "💌", image: "2026_03_reverse_valentines_sticker.png", name_zh: "反向情人節貼紙飾品皮克敏", name_en: "Reverse Valentine's Day Sticker Decor Pikmin" },
  { id: "2026-04-new", month: 4, type: "new", count: 8, has_ice: true, emoji: "🌷", image: "2026_04_klompen_keychain.png", name_zh: "荷蘭木鞋鑰匙圈飾品皮克敏", name_en: "Klompen Keychain Decor Pikmin" },
  { id: "2026-04-rerun-1", month: 4, type: "rerun", count: 7, has_ice: false, emoji: "🐰", image: "2026_04_bunny_egg.png", name_zh: "兔寶寶彩蛋飾品皮克敏", name_en: "Bunny Egg Decor Pikmin" },
  { id: "2026-04-rerun-2", month: 4, type: "rerun", count: 7, has_ice: false, emoji: "🥚", image: "2026_04_easter_egg.png", name_zh: "復活節彩蛋飾品皮克敏", name_en: "Easter Egg Decor Pikmin" },
  { id: "2026-05-new", month: 5, type: "new", count: 8, has_ice: true, emoji: "💾", image: "2026_05_game_pak.png", name_zh: "遊戲卡帶飾品皮克敏", name_en: "Game Pak Decor Pikmin" },
  { id: "2026-05-rerun-1", month: 5, type: "rerun", count: 7, has_ice: false, emoji: "🕹️", image: "2026_05_nintendo_consoles_80_95.png", name_zh: "1980-95年代Nintendo遊戲機飾品皮克敏", name_en: "Nintendo Consoles '80-'95 Decor Pikmin" },
  { id: "2026-05-rerun-2", month: 5, type: "rerun", count: 14, has_ice: false, emoji: "♣️", image: "2026_05_playing_card_clubs_joker.png", name_zh: "遊戲卡牌（梅花和鬼牌）飾品皮克敏", name_en: "Playing Card (Clubs and Joker) Decor Pikmin", note: "此系列有27張卡牌, 2026年5月復刻其中14款" },
  { id: "2026-06-new", month: 6, type: "new", count: 8, has_ice: true, emoji: "💐", image: "2026_06_flower_crown.png", name_zh: "花冠飾品皮克敏", name_en: "Flower Crown Decor Pikmin" },
  { id: "2026-06-rerun-1", month: 6, type: "rerun", count: 7, has_ice: false, emoji: "🏄", image: "2026_06_surfboard_keychain.png", name_zh: "衝浪板鑰匙圈飾品皮克敏", name_en: "Surfboard Keychain Decor Pikmin" },
  { id: "2026-06-rerun-2", month: 6, type: "rerun", count: 7, has_ice: false, emoji: "🧩", image: "2026_06_puzzle_2023_summer.png", name_zh: "拼圖：2023夏日回憶飾品皮克敏", name_en: "Puzzle: 2023 Summer Memories Decor Pikmin" },
  { id: "2026-07-new", month: 7, type: "new", count: 8, has_ice: true, emoji: "🎻", image: "2026_07_tiny_instrument_orchestra.png", name_zh: "迷你樂器：管弦樂團飾品皮克敏", name_en: "Tiny Instrument: Orchestra Decor Pikmin" },
  { id: "2026-07-rerun-1", month: 7, type: "rerun", count: 7, has_ice: false, emoji: "🎺", image: "2026_07_tiny_instrument_brass_band.png", name_zh: "迷你樂器：銅管樂隊飾品皮克敏", name_en: "Tiny Instrument: Brass Band Decor Pikmin" },
  { id: "2026-07-rerun-2", month: 7, type: "rerun", count: 7, has_ice: false, emoji: "🍦", image: "2026_07_ice_cream_classic.png", name_zh: "冰淇淋：經典飾品皮克敏", name_en: "Ice Cream: Classic Decor Pikmin" },
  { id: "2026-08-new", month: 8, type: "new", count: 8, has_ice: true, emoji: "🗿", image: "2026_08_balinese_carving.png", name_zh: "峇里島雕刻飾品皮克敏", name_en: "Balinese Carving Decor Pikmin" },
  { id: "2026-08-rerun-1", month: 8, type: "rerun", count: 8, has_ice: true, emoji: "🍧", image: "2026_08_shaved_ice.png", name_zh: "刨冰飾品皮克敏", name_en: "Shaved Ice Decor Pikmin" },
  { id: "2026-08-rerun-2", month: 8, type: "rerun", count: 7, has_ice: false, emoji: "🍨", image: "2026_08_ice_cream_2024_flavor.png", name_zh: "冰淇淋：2024口味飾品皮克敏", name_en: "Ice Cream: 2024 Flavor Decor Pikmin" },
  { id: "2026-09-new", month: 9, type: "new", count: 8, has_ice: true, emoji: "🌭", image: "2026_09_wurst.png", name_zh: "香腸飾品皮克敏", name_en: "Wurst Decor Pikmin" },
  { id: "2026-09-rerun-1", month: 9, type: "rerun", count: 8, has_ice: true, emoji: "🥮", image: "2026_09_mooncake.png", name_zh: "月餅飾品皮克敏", name_en: "Mooncake Decor Pikmin" },
  { id: "2026-09-rerun-2", month: 9, type: "rerun", count: 7, has_ice: false, emoji: "🍂", image: "2026_09_fall_sticker.png", name_zh: "秋季貼紙飾品皮克敏", name_en: "Fall Sticker Decor Pikmin" },
  { id: "2026-10-new", month: 10, type: "new", count: 8, has_ice: true, emoji: "🪟", image: "2026_10_halloween_stained_glass.png", name_zh: "萬聖節：彩繪玻璃飾品皮克敏", name_en: "Halloween: Stained Glass Decor Pikmin" },
  { id: "2026-10-rerun-1", month: 10, type: "rerun", count: 7, has_ice: false, emoji: "🎃", image: "2026_10_halloween_light.png", name_zh: "萬聖節燈飾品皮克敏", name_en: "Halloween Light Decor Pikmin" },
  { id: "2026-10-rerun-2", month: 10, type: "rerun", count: 7, has_ice: false, emoji: "🍬", image: "2026_10_halloween_treat.png", name_zh: "萬聖節糖果飾品皮克敏", name_en: "Halloween Treat Decor Pikmin" },
  { id: "2026-11-new", month: 11, type: "new", count: 8, has_ice: true, emoji: "💎", image: "2026_11_5th_anniversary_toy_jewelry.png", name_zh: "五週年紀念玩具珠寶飾品皮克敏", name_en: "5th Anniversary Toy Jewelry Decor Pikmin" },
  { id: "2026-11-rerun-1", month: 11, type: "rerun", count: 8, has_ice: true, emoji: "🎁", image: "2026_11_4th_anniversary_flower_box.png", name_zh: "四週年紀念繁花禮盒飾品皮克敏", name_en: "4th Anniversary Flower Box Decor Pikmin" },
  { id: "2026-11-rerun-2", month: 11, type: "rerun", count: 7, has_ice: false, emoji: "🧁", image: "2026_11_3rd_anniversary_cupcake.png", name_zh: "三週年紀念杯子蛋糕飾品皮克敏", name_en: "3rd Anniversary Cupcake Decor Pikmin" },
  { id: "2026-12-new", month: 12, type: "new", count: 8, has_ice: true, emoji: "🔔", image: "2026_12_handbell.png", name_zh: "手搖鈴飾品皮克敏", name_en: "Handbell Decor Pikmin" },
  { id: "2026-12-rerun-1", month: 12, type: "rerun", count: 8, has_ice: true, emoji: "🎄", image: "2026_12_2025_ornament.png", name_zh: "2025裝飾飾品皮克敏", name_en: "2025 Ornament Decor Pikmin" },
  { id: "2026-12-rerun-2", month: 12, type: "rerun", count: 7, has_ice: false, emoji: "🔮", image: "2026_12_ball_ornament.png", name_zh: "裝飾球飾品皮克敏", name_en: "Ball Ornament Decor Pikmin" },
  { id: "2026-anniv-5th-snack", month: "anniv", type: "new", count: 7, has_ice: false, emoji: "🥨", image: "2026_anniv_5th_snack.png", name_zh: "五週年紀念零食飾品皮克敏", name_en: "5th Anniversary Snack Decor Pikmin", note: "2026/11/10–12/07 五週年特別活動" }
];

const BASE_COLORS = [
  { key: "red", label: "紅色", dot: "bg-red-500", ring: "ring-red-400", icon: "pik.icon/Red.png" },
  { key: "yellow", label: "黃色", dot: "bg-yellow-400", ring: "ring-yellow-400", icon: "pik.icon/Yellow.pik.png" },
  { key: "blue", label: "藍色", dot: "bg-blue-500", ring: "ring-blue-400", icon: "pik.icon/Blue.pik.png" },
  { key: "purple", label: "紫色", dot: "bg-purple-600", ring: "ring-purple-400", icon: "pik.icon/Purple.pik.png" },
  { key: "white", label: "白色", dot: "bg-slate-100 border border-slate-300", ring: "ring-slate-300", icon: "pik.icon/White.pik.png" },
  { key: "winged", label: "羽翅", dot: "bg-pink-400", ring: "ring-pink-400", icon: "pik.icon/Winged.pik.png" },
  { key: "rock", label: "岩石", dot: "bg-stone-600", ring: "ring-stone-400", icon: "pik.icon/Rock.pik.png" }
];
const ICE_COLOR = { key: "ice", label: "冰凍", dot: "bg-cyan-400", ring: "ring-cyan-400", icon: "pik.icon/Ice.pik.png" };

const CLUB_CARD_RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

function getVariants(item) {
  if (item.id === "2026-05-rerun-2") {
    return [
      ...CLUB_CARD_RANKS.map(rank => ({
        key: `card_${rank}`,
        label: `卡牌 ${rank}`,
        badge: rank
      })),
      { key: "card_joker", label: "鬼牌", badge: "🃏" }
    ];
  }
  if (item.count === 14) {
    const list = [];
    BASE_COLORS.forEach(c => {
      list.push({ ...c, key: `${c.key}_1`, label: `${c.label} (A)` });
      list.push({ ...c, key: `${c.key}_2`, label: `${c.label} (B)` });
    });
    return list;
  }
  return item.has_ice ? [...BASE_COLORS, ICE_COLOR] : [...BASE_COLORS];
}

const STORAGE_KEY = "pikmin_2026_decor_colors_v2";
function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (e) {
    return {};
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function attachImageFallbacks(container) {
  container.querySelectorAll("img[data-fallback-emoji]").forEach(img => {
    img.addEventListener("error", () => {
      const span = document.createElement("span");
      if (img.dataset.fallbackStyle) span.setAttribute("style", img.dataset.fallbackStyle);
      span.textContent = img.dataset.fallbackEmoji || "";
      img.replaceWith(span);
    }, { once: true });
  });
}

let progress = loadProgress();
let currentType = "all";
let currentStatus = "all";
let activeModalItem = null;

const totalPikminTarget = DECOR_DATA.reduce((sum, item) => sum + item.count, 0);

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  updateStats();
}

function getCheckedList(id) {
  const raw = Array.isArray(progress[id]) ? progress[id] : [];
  const item = DECOR_DATA.find(d => d.id === id);
  if (!item) return raw;
  const validKeys = new Set(getVariants(item).map(v => v.key));
  return raw.filter(k => validKeys.has(k));
}

function isSeriesComplete(item) {
  return getCheckedList(item.id).length >= item.count;
}

function updateStats() {
  let completedSeries = 0;
  let totalCollected = 0;
  DECOR_DATA.forEach(item => {
    const checked = getCheckedList(item.id).length;
    totalCollected += Math.min(checked, item.count);
    if (checked >= item.count) completedSeries++;
  });

  const seriesPct = Math.round((completedSeries / DECOR_DATA.length) * 100);
  const pikminPct = Math.round((totalCollected / totalPikminTarget) * 100);

  document.getElementById("seriesProgressText").textContent = `${completedSeries} / ${DECOR_DATA.length} (${seriesPct}%)`;
  document.getElementById("seriesProgressBar").style.width = `${seriesPct}%`;
  document.getElementById("pikminProgressText").textContent = `${totalCollected} / ${totalPikminTarget} (${pikminPct}%)`;
  document.getElementById("pikminProgressBar").style.width = `${pikminPct}%`;
}

function renderCards() {
  const month = document.getElementById("monthFilter").value;
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const grid = document.getElementById("cardsGrid");
  const empty = document.getElementById("emptyState");

  const filtered = DECOR_DATA.filter(item => {
    if (month !== "all" && String(item.month) !== month) return false;
    if (currentType !== "all" && item.type !== currentType) return false;
    const done = isSeriesComplete(item);
    if (currentStatus === "done" && !done) return false;
    if (currentStatus === "incomplete" && done) return false;
    if (query && !item.name_zh.toLowerCase().includes(query) && !item.name_en.toLowerCase().includes(query)) return false;
    return true;
  });

  grid.innerHTML = "";
  empty.classList.toggle("hidden", filtered.length > 0);

  filtered.forEach(item => {
    const variants = getVariants(item);
    const checkedList = getCheckedList(item.id);
    const count = checkedList.length;
    const done = count >= item.count;

    const card = document.createElement("div");
    card.onclick = () => openDetailModal(item);
    card.className = `card-pop cursor-pointer rounded-2xl p-4 border-2 shadow-sm flex flex-col justify-between ${
      done
        ? "bg-emerald-50/70 border-emerald-400"
        : "bg-white border-slate-200/80 hover:border-emerald-300"
    }`;

    const dotsHtml = variants.slice(0, 8).map(v => {
      const isOn = checkedList.includes(v.key);
      if (v.icon) {
        return `<img src="${v.icon}" alt="${v.label}" title="${v.label}" class="w-5 h-5 object-contain inline-block transition-all ${isOn ? "opacity-100 scale-110 drop-shadow-sm" : "opacity-25 grayscale"}" />`;
      }
      return `<span title="${v.label}" class="min-w-[20px] h-5 px-1 rounded border text-[10px] font-black inline-flex items-center justify-center transition-all ${isOn ? "bg-emerald-500 text-white border-emerald-600 scale-105" : "bg-slate-100 text-slate-400 border-slate-200"}">${v.badge}</span>`;
    }).join("");

    const extraBadge = item.count === 14
      ? `<span class="text-[10px] font-bold text-slate-500 ml-1">+6</span>`
      : "";

    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-2 mb-3">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-2xl shrink-0 overflow-hidden">
              ${renderSeriesThumb(item, { tryFolderFallback: true, imgClass: "w-full h-full object-contain" })}
            </div>
            <div>
              <div class="flex flex-wrap items-center gap-1 mb-1">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-white">${item.month === "anniv" ? "🎉 週年活動" : `${item.month}月`}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${item.type === "new" ? "bg-amber-100 text-amber-800" : "bg-indigo-100 text-indigo-800"}">
                  ${item.type === "new" ? "✨ 全新" : "🔁 復刻"}
                </span>
                ${item.has_ice ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-cyan-100 text-cyan-800">🧊</span>` : ""}
              </div>
              <h3 class="font-bold text-sm text-slate-800 leading-snug">${escapeHtml(item.name_zh)}</h3>
              <p class="text-[11px] text-slate-400 leading-tight mt-0.5">${escapeHtml(item.name_en)}</p>
              ${item.note ? `<p class="text-[11px] text-amber-800 bg-amber-50 border border-amber-200/80 rounded-lg px-2 py-1 mt-1.5 leading-snug">📌 ${escapeHtml(item.note)}</p>` : ""}
            </div>
          </div>
          <span class="text-xs font-black px-2 py-1 rounded-xl shrink-0 ${done ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-600"}">
            ${count}/${item.count}
          </span>
        </div>
      </div>

      <div class="flex items-center justify-between pt-3 border-t border-slate-100">
        <div class="flex items-center gap-1 flex-wrap">${dotsHtml}${extraBadge}</div>
        <span class="text-[11px] font-bold ${done ? "text-emerald-600" : "text-slate-400"}">${done ? "已畢業 ✓" : "點擊✔ ›"}</span>
      </div>
    `;
    grid.appendChild(card);
    attachImageFallbacks(card);
  });
}

function trackEvent(eventName, params = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

function openDetailModal(item) {
  trackEvent("open_series_modal", { series_id: item.id, year: 2026 });
  activeModalItem = item;
  document.getElementById("modalMonthBadge").textContent = item.month === "anniv" ? "🎉 週年活動" : `${item.month}月`;
  const typeBadge = document.getElementById("modalTypeBadge");
  typeBadge.textContent = item.type === "new" ? "✨ 全新" : "🔁 復刻";
  typeBadge.className = `text-[11px] font-bold px-2 py-0.5 rounded-full ${item.type === "new" ? "bg-amber-100 text-amber-800" : "bg-indigo-100 text-indigo-800"}`;
  document.getElementById("modalIceBadge").classList.toggle("hidden", !item.has_ice);
  document.getElementById("modalTitleZh").textContent = item.name_zh;
  document.getElementById("modalTitleEn").textContent = item.name_en;
  const modalNote = document.getElementById("modalNote");
  if (item.note) {
    modalNote.textContent = `📌 ${item.note}`;
    modalNote.classList.remove("hidden");
  } else {
    modalNote.textContent = "";
    modalNote.classList.add("hidden");
  }
  const modalThumb = document.getElementById("modalThumb");
  modalThumb.innerHTML = renderSeriesThumb(item, { tryFolderFallback: true, imgClass: "w-full h-full object-contain" });
  attachImageFallbacks(modalThumb);

  const uploadBtn = document.getElementById("uploadScreenshotBtn");
  if (uploadBtn) uploadBtn.classList.toggle("hidden", item.count === 14);
  resetScreenshotScan();

  renderModalColors();
  const modal = document.getElementById("detailModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

let uploadedScreenshotImg = null;
let detectedColorKeys = [];

function resetScreenshotScan() {
  uploadedScreenshotImg = null;
  detectedColorKeys = [];
  const panel = document.getElementById("screenshotScanPanel");
  const input = document.getElementById("screenshotFileInput");
  if (panel) panel.classList.add("hidden");
  if (input) input.value = "";
}

function detectInitialGridRange(img) {
  const aspect = img.height / img.width;
  if (aspect < 1.05) return { topPct: 28, heightPct: 64 };
  const tmp = document.createElement("canvas");
  const w = 200;
  const h = Math.max(1, Math.round(img.height * (w / img.width)));
  tmp.width = w;
  tmp.height = h;
  const ctx = tmp.getContext("2d");
  ctx.drawImage(img, 0, 0, w, h);
  const data = ctx.getImageData(0, 0, w, h).data;

  const yStart = Math.floor(h * 0.16);
  const yEnd = Math.floor(h * 0.84);
  const rowActive = [];
  for (let y = yStart; y < yEnd; y++) {
    let darkOrColor = 0;
    for (let x = Math.floor(w * 0.08); x < Math.floor(w * 0.92); x += 2) {
      const idx = (y * w + x) * 4;
      const r = data[idx], g = data[idx + 1], b = data[idx + 2];
      if (r < 212 || g < 212 || b < 212) darkOrColor++;
    }
    rowActive.push({ y, active: darkOrColor > 6 });
  }

  let bestStart = -1, bestEnd = -1, curStart = -1;
  for (let i = 0; i < rowActive.length; i++) {
    if (rowActive[i].active) {
      if (curStart === -1) curStart = rowActive[i].y;
    } else if (curStart !== -1) {
      const prevEnd = rowActive[i - 1].y;
      if (prevEnd - curStart > bestEnd - bestStart) {
        bestStart = curStart;
        bestEnd = prevEnd;
      }
      curStart = -1;
    }
  }
  if (curStart !== -1 && rowActive[rowActive.length - 1].y - curStart > bestEnd - bestStart) {
    bestStart = curStart;
    bestEnd = rowActive[rowActive.length - 1].y;
  }

  if (bestEnd - bestStart > h * 0.15 && bestEnd - bestStart < h * 0.65) {
    return {
      topPct: Math.max(0, Math.min(75, Math.round((bestStart / h) * 100))),
      heightPct: Math.max(18, Math.min(90, Math.round(((bestEnd - bestStart) / h) * 100)))
    };
  }
  return { topPct: 28, heightPct: 36 };
}

function analyzeScreenshot() {
  if (!uploadedScreenshotImg || !activeModalItem) return;
  const variants = getVariants(activeModalItem);
  if (variants.length > 8) return;

  const topPct = Number(document.getElementById("scanTopRange").value);
  const heightPct = Number(document.getElementById("scanHeightRange").value);
  document.getElementById("scanTopVal").textContent = topPct;
  document.getElementById("scanHeightVal").textContent = heightPct;

  const canvas = document.getElementById("screenshotPreviewCanvas");
  const targetW = 420;
  const targetH = Math.max(1, Math.round(uploadedScreenshotImg.height * (targetW / uploadedScreenshotImg.width)));
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(uploadedScreenshotImg, 0, 0, targetW, targetH);

  const gridX = Math.round(targetW * 0.05);
  const gridW = Math.round(targetW * 0.90);
  const gridY = Math.round(targetH * (topPct / 100));
  const gridH = Math.round(targetH * (heightPct / 100));
  const cellW = gridW / 4;
  const cellH = gridH / 2;

  const fullData = ctx.getImageData(0, 0, targetW, targetH).data;
  detectedColorKeys = [];

  variants.forEach((v, idx) => {
    let row, cx;
    if (variants.length === 7) {
      if (idx < 3) {
        row = 0;
        cx = gridX + (0.5 + idx) * cellW;
      } else {
        row = 1;
        cx = gridX + (idx - 3) * cellW;
      }
    } else {
      row = Math.floor(idx / 4);
      cx = gridX + (idx % 4) * cellW;
    }
    const cy = gridY + row * cellH;

    const sx0 = Math.max(0, Math.floor(cx + cellW * 0.20));
    const sx1 = Math.min(targetW, Math.ceil(cx + cellW * 0.80));
    const sy0 = Math.max(0, Math.floor(cy + cellH * 0.12));
    const sy1 = Math.min(targetH, Math.ceil(cy + cellH * 0.78));

    let vivid = 0;
    let total = 0;
    for (let y = sy0; y < sy1; y++) {
      for (let x = sx0; x < sx1; x++) {
        const p = (y * targetW + x) * 4;
        const r = fullData[p], g = fullData[p + 1], b = fullData[p + 2];
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const sat = max - min;
        total++;
        if (sat >= 28 && max >= 55 && (sat / max) >= 0.19) vivid++;
      }
    }

    const ratio = total > 0 ? vivid / total : 0;
    const threshold = (v.key === "white" || v.key === "rock") ? 0.025 : 0.055;
    const isCollected = ratio >= threshold;
    if (isCollected) detectedColorKeys.push(v.key);

    ctx.save();
    ctx.lineWidth = isCollected ? 3 : 1.5;
    ctx.strokeStyle = isCollected ? "#16a34a" : "#94a3b8";
    if (!isCollected) ctx.setLineDash([4, 3]);
    ctx.strokeRect(cx + 2, cy + 2, cellW - 4, cellH - 4);
    if (isCollected) {
      ctx.fillStyle = "#16a34a";
      ctx.fillRect(cx + cellW - 20, cy + 2, 18, 16);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 11px sans-serif";
      ctx.fillText("✓", cx + cellW - 15, cy + 14);
    }
    ctx.restore();
  });
}

function renderModalColors() {
  if (!activeModalItem) return;
  const variants = getVariants(activeModalItem);
  const checkedList = getCheckedList(activeModalItem.id);
  document.getElementById("modalCountText").textContent = `${checkedList.length} / ${activeModalItem.count}`;

  const grid = document.getElementById("modalColorsGrid");
  grid.innerHTML = "";
  variants.forEach(v => {
    const isChecked = checkedList.includes(v.key);
    const btn = document.createElement("button");
    btn.onclick = () => toggleColor(activeModalItem.id, v.key);
    btn.className = `color-chip flex items-center justify-between px-3 py-2.5 rounded-2xl border-2 font-bold text-sm ${
      isChecked
        ? "bg-emerald-50 border-emerald-400 text-emerald-900 shadow-sm"
        : "bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300"
    }`;
    const iconHtml = v.icon
      ? `<img src="${v.icon}" alt="${v.label}" class="w-6 h-6 object-contain shrink-0 transition-all ${isChecked ? "opacity-100 scale-110" : "opacity-60"}" />`
      : `<span class="w-6 h-6 rounded-lg border text-xs font-black flex items-center justify-center shrink-0 transition-all ${isChecked ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-600 border-slate-300"}">${v.badge}</span>`;
    btn.innerHTML = `
      <span class="flex items-center gap-2.5">
        ${iconHtml}
        <span>${v.label}</span>
      </span>
      <span class="text-base">${isChecked ? "✅" : "⬜"}</span>
    `;
    grid.appendChild(btn);
  });
}

function toggleColor(id, colorKey) {
  const list = new Set(getCheckedList(id));
  if (list.has(colorKey)) {
    list.delete(colorKey);
  } else {
    list.add(colorKey);
  }
  progress[id] = Array.from(list);
  saveProgress();
  renderModalColors();
  renderCards();
}

function toggleAllInModal(selectAll) {
  if (!activeModalItem) return;
  if (selectAll) {
    progress[activeModalItem.id] = getVariants(activeModalItem).map(v => v.key);
  } else {
    progress[activeModalItem.id] = [];
  }
  saveProgress();
  renderModalColors();
  renderCards();
}

function closeDetailModal() {
  resetScreenshotScan();
  const modal = document.getElementById("detailModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  activeModalItem = null;
}

function openResetModal() {
  const modal = document.getElementById("resetModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeResetModal() {
  const modal = document.getElementById("resetModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function confirmReset() {
  progress = {};
  saveProgress();
  renderCards();
  closeResetModal();
  showToast("已重置所有收集進度 🍃");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("opacity-0");
  setTimeout(() => toast.classList.add("opacity-0"), 2200);
}

function copySummary() {
  trackEvent("copy_summary", { year: 2026 });
  let completedSeries = 0;
  let totalCollected = 0;
  DECOR_DATA.forEach(item => {
    const c = getCheckedList(item.id).length;
    totalCollected += Math.min(c, item.count);
    if (c >= item.count) completedSeries++;
  });
  const text = `🌱 我的 2026活動皮克敏圖鑑\n🏆 畢業系列：${completedSeries} / ${DECOR_DATA.length} (${Math.round(completedSeries / DECOR_DATA.length * 100)}%)\n✨ 總收集隻數：${totalCollected} / ${totalPikminTarget} (${Math.round(totalCollected / totalPikminTarget * 100)}%)`;
  navigator.clipboard.writeText(text).then(() => showToast("已複製進度摘要！"));
}

function getPikIcon(filename) {
  return (window.PIK_ICON_DATA && window.PIK_ICON_DATA[filename]) || `pik.icon/${filename}`;
}

function renderSeriesThumb(item, { tryFolderFallback = false, imgClass = "", imgStyle = "", emojiStyle = "" } = {}) {
  const dataUrl = window.PIK_ICON_DATA && window.PIK_ICON_DATA[item.image];
  const classAttr = imgClass ? ` class="${imgClass}"` : "";
  const styleAttr = imgStyle ? ` style="${imgStyle}"` : "";
  if (dataUrl) {
    return `<img src="${dataUrl}" alt="${escapeHtml(item.name_zh)}"${classAttr}${styleAttr} />`;
  }
  if (tryFolderFallback) {
    return `<img src="pik.icon/${escapeHtml(item.image)}" alt="${escapeHtml(item.name_zh)}" data-fallback-emoji="${escapeHtml(item.emoji)}"${classAttr}${styleAttr} />`;
  }
  const spanStyleAttr = emojiStyle ? ` style="${emojiStyle}"` : "";
  return `<span${spanStyleAttr}>${escapeHtml(item.emoji)}</span>`;
}

function waitForImages(container) {
  const imgs = Array.from(container.querySelectorAll("img"));
  return Promise.all(imgs.map(img => {
    if (img.complete) return Promise.resolve();
    return new Promise(resolve => {
      const done = () => setTimeout(resolve, 0);
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
    });
  }));
}

function exportShareCard() {
  trackEvent("export_share_card", { year: 2026 });
  let completedSeries = 0;
  let totalCollected = 0;
  DECOR_DATA.forEach(item => {
    const c = getCheckedList(item.id).length;
    totalCollected += Math.min(c, item.count);
    if (c >= item.count) completedSeries++;
  });

  const seriesPct = Math.round(completedSeries / DECOR_DATA.length * 100);
  const pikminPct = Math.round(totalCollected / totalPikminTarget * 100);
  document.getElementById("shareSeriesCount").textContent = `${completedSeries} / ${DECOR_DATA.length}`;
  document.getElementById("shareSeriesPct").textContent = `${seriesPct}% 完成`;
  document.getElementById("shareSeriesBar").style.width = `${seriesPct}%`;
  document.getElementById("sharePikminCount").textContent = `${totalCollected} / ${totalPikminTarget}`;
  document.getElementById("sharePikminPct").textContent = `${pikminPct}% 完成`;
  document.getElementById("sharePikminBar").style.width = `${pikminPct}%`;

  const STICKER_STYLES = {
    1:  "top: -7px; right: -6px; transform: rotate(12deg);",
    3:  "bottom: 2px; left: -7px; transform: rotate(-14deg);",
    6:  "top: -7px; left: -6px; transform: rotate(-10deg);",
    8:  "top: 8px; right: -8px; transform: rotate(15deg);",
    9:  "top: 16px; right: -8px; transform: rotate(18deg);",
    11: "top: -8px; right: 12px; transform: rotate(-8deg);"
  };

  const monthsGrid = document.getElementById("shareMonthsGrid");
  monthsGrid.innerHTML = "";
  for (let m = 1; m <= 12; m++) {
    const items = DECOR_DATA.filter(i => i.month === m);
    const done = items.filter(i => isSeriesComplete(i)).length;
    const isDone = done === items.length;
    const collected = items.reduce((sum, i) => sum + Math.min(getCheckedList(i.id).length, i.count), 0);
    const total = items.reduce((sum, i) => sum + i.count, 0);

    const stickerPos = STICKER_STYLES[m];
    const stickerItem = items[0];
    const stickerHtml = stickerPos && stickerItem
      ? `<div style="position: absolute; ${stickerPos} z-index: 10; line-height: 1; pointer-events: none; filter: drop-shadow(0 2px 3px rgba(0,0,0,0.2));">
           ${renderSeriesThumb(stickerItem, {
             imgStyle: "width: 24px; height: 24px; object-fit: contain; display: block;",
             emojiStyle: "font-size: 22px; line-height: 1; display: block;"
           })}
         </div>`
      : "";

    const cardStyle = isDone
      ? "background: linear-gradient(135deg, #16a34a 0%, #059669 100%); border: 2px solid #047857; box-shadow: 0 4px 10px rgba(5, 150, 105, 0.28);"
      : "background: #ffffff; border: 2px solid #e2e8f0;";
    const monthColor = isDone ? "#dcfce7" : "#475569";
    const seriesColor = isDone ? "#ffffff" : "#334155";
    const countColor = isDone ? "#fde047" : (collected === total ? "#0284c7" : "#94a3b8");

    monthsGrid.innerHTML += `
      <div class="rounded-xl flex flex-col items-center justify-center" style="position: relative; padding: 4px 6px 10px 6px; gap: 4px; ${cardStyle}">
        ${stickerHtml}
        <div class="text-xs font-bold leading-none" style="color: ${monthColor};">${m}月${isDone ? " 🏆" : ""}</div>
        <div class="text-sm font-black leading-none" style="color: ${seriesColor};">${done}/${items.length} 系列</div>
        <div class="text-[11px] font-bold leading-none" style="color: ${countColor};">${collected}/${total} 隻</div>
      </div>
    `;
  }

  const annivItems = DECOR_DATA.filter(i => i.month === "anniv");
  const annivDone = annivItems.filter(i => isSeriesComplete(i)).length;
  const annivCollected = annivItems.reduce((sum, i) => sum + Math.min(getCheckedList(i.id).length, i.count), 0);
  const annivTotal = annivItems.reduce((sum, i) => sum + i.count, 0);
  const annivIsDone = annivDone === annivItems.length;
  const annivCardStyle = annivIsDone
    ? "background: linear-gradient(135deg, #16a34a 0%, #059669 100%); border: 2px solid #047857; box-shadow: 0 4px 10px rgba(5, 150, 105, 0.28);"
    : "background: #ffffff; border: 2px solid #fde68a;";
  document.getElementById("shareAnnivCard").innerHTML = `
    <div class="rounded-xl py-2.5 px-4 flex items-center justify-between" style="${annivCardStyle}">
      <div class="flex items-center gap-2">
        <span class="text-base leading-none">${annivIsDone ? "🏆" : "🎉"}</span>
        <span class="text-xs font-bold leading-none" style="color: ${annivIsDone ? "#ffffff" : "#334155"};">週年特別活動：五週年紀念零食</span>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-sm font-black leading-none" style="color: ${annivIsDone ? "#ffffff" : "#334155"};">${annivDone}/${annivItems.length} 系列</span>
        <span class="text-xs font-bold leading-none" style="color: ${annivIsDone ? "#fde047" : (annivCollected === annivTotal ? "#0284c7" : "#64748b")};">${annivCollected}/${annivTotal} 隻</span>
      </div>
    </div>
  `;

  document.getElementById("shareArcherIcon").src = getPikIcon("Archer.pik.png");
  const stripIcons = [
    { file: "Red.png", label: "紅色" },
    { file: "Yellow.pik.png", label: "黃色" },
    { file: "Blue.pik.png", label: "藍色" },
    { file: "Purple.pik.png", label: "紫色" },
    { file: "White.pik.png", label: "白色" },
    { file: "Winged.pik.png", label: "羽翅" },
    { file: "Rock.pik.png", label: "岩石" },
    { file: "Ice.pik.png", label: "冰凍" }
  ];
  const stripHtml = stripIcons
    .map(ic => `<img src="${getPikIcon(ic.file)}" alt="${ic.label}" style="width: 36px; height: 36px; object-fit: contain; flex-shrink: 0;" />`)
    .join("");
  document.getElementById("shareTopIconStrip").innerHTML = stripHtml;
  document.getElementById("shareIconStrip").innerHTML = stripHtml;

  showToast("正在生成分享圖...");
  const shareCardEl = document.getElementById("shareCard");
  attachImageFallbacks(shareCardEl);
  Promise.all([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    waitForImages(shareCardEl)
  ]).then(() => {
    return html2canvas(shareCardEl, { scale: 2, backgroundColor: null });
  }).then(canvas => {
    const link = document.createElement("a");
    link.download = "2026_pikmin_bloom_checklist.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("已匯出全年進度卡片 📸");
  }).catch(err => {
    console.error(err);
    showToast("匯出失敗，請重試 ❌");
  });
}

const MONTH_TITLES = {
  1: "1 月 — 新年活動",
  2: "2 月 — 情人節巧克力",
  3: "3 月 — 色彩節",
  4: "4 月 — 鬱金香慶典",
  5: "5 月 — 懷舊遊戲卡帶",
  6: "6 月 — 仲夏花環祭典",
  7: "7 月 — 古典樂活動",
  8: "8 月 — 夏日假期",
  9: "9 月 — 秋日慶典",
  10: "10 月 — 萬聖節",
  11: "11 月 — 五週年紀念",
  12: "12 月 — 佳節活動"
};

function renderFullListSeriesRow(item) {
  const variants = getVariants(item);
  const checkedList = getCheckedList(item.id);
  const checkedCount = checkedList.length;
  const isDone = checkedCount >= item.count;
  const badgeBg = isDone ? "#16a34a" : "#f1f5f9";
  const badgeColor = isDone ? "#ffffff" : "#475569";
  const monthLabel = item.month === "anniv" ? "週年活動" : `${item.month}月`;
  const monthBg = item.month === "anniv" ? "#d97706" : "#1e293b";
  const noteHtml = item.note
    ? `<div style="font-size: 10px; line-height: 1.3; color: #92400e; margin-top: 2px;">📌 ${escapeHtml(item.note)}</div>`
    : "";

  const iconsHtml = variants.map(v => {
    const isOn = checkedList.includes(v.key);
    const fileName = v.icon ? v.icon.replace("pik.icon/", "") : "";
    const iconSrc = fileName ? getPikIcon(fileName) : "";
    const boxStyle = isOn
      ? "width: 23px; height: 23px; border-radius: 6px; background: #dcfce7; border: 1.5px solid #22c55e; display: inline-flex; align-items: center; justify-content: center;"
      : "width: 23px; height: 23px; border-radius: 6px; background: #f1f5f9; border: 1px solid #cbd5e1; opacity: 0.22; display: inline-flex; align-items: center; justify-content: center;";
    return `<span style="${boxStyle}"><img src="${iconSrc}" alt="${escapeHtml(v.label)}" style="width: 17px; height: 17px; object-fit: contain; display: block;" /></span>`;
  }).join("");

  return `
    <div style="display: flex; flex-direction: column; gap: 4px; padding: 7px 10px; border-radius: 14px; background: ${isDone ? "#f0fdf4" : "#ffffff"}; border: 2px solid ${isDone ? "#22c55e" : "#e2e8f0"}; box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);">
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px;">
        <span style="display: inline-block; padding: 1px 8px 7px 8px; font-size: 10px; font-weight: 800; line-height: 1; border-radius: 9999px; background: ${monthBg}; color: #ffffff; white-space: nowrap; flex-shrink: 0;">${monthLabel}</span>
        <span style="display: inline-block; padding: 1px 8px 7px 8px; font-size: 10px; font-weight: 800; line-height: 1; border-radius: 9999px; background: ${badgeBg}; color: ${badgeColor}; white-space: nowrap; flex-shrink: 0;">${checkedCount}/${item.count}${isDone ? " ✓" : ""}</span>
      </div>
      <div style="display: flex; align-items: center; gap: 8px;">
        ${renderSeriesThumb(item, {
          imgStyle: "width: 22px; height: 22px; object-fit: contain; display: block; flex-shrink: 0;",
          emojiStyle: "font-size: 18px; line-height: 1; padding-bottom: 3px; flex-shrink: 0;"
        })}
        <div style="min-width: 0; flex: 1;">
          <div style="font-size: 12px; font-weight: 800; color: #1e293b; line-height: 1.25;">${escapeHtml(item.name_zh)}</div>
          <div style="font-size: 10px; color: #64748b; line-height: 1.2; margin-top: 1px;">${escapeHtml(item.name_en)}</div>
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 4px; flex-wrap: wrap; margin-top: 3px;">
        ${iconsHtml}
      </div>
      ${noteHtml}
    </div>
  `;
}

function exportFullList() {
  trackEvent("export_new_series", { year: 2026 });
  const newSeries = DECOR_DATA.filter(i => i.type === "new");
  const newTotalPikmin = newSeries.reduce((sum, i) => sum + i.count, 0);
  const newCollected = newSeries.reduce((sum, i) => sum + Math.min(getCheckedList(i.id).length, i.count), 0);
  const newDoneCount = newSeries.filter(i => isSeriesComplete(i)).length;
  document.getElementById("fullListSubtitle").textContent =
    `2026 全新系列收集進度：${newCollected} / ${newTotalPikmin} 隻 (${newDoneCount}/${newSeries.length} 系列畢業)`;
  document.getElementById("fullListArcherIcon").src = getPikIcon("Archer.pik.png");

  const grid = document.getElementById("fullListMonthsGrid");
  grid.innerHTML = "";
  for (let m = 1; m <= 12; m++) {
    const items = newSeries.filter(i => i.month === m);
    grid.innerHTML += items.map(renderFullListSeriesRow).join("");
  }

  const annivItems = newSeries.filter(i => i.month === "anniv");
  document.getElementById("fullListAnnivCard").innerHTML = annivItems.map(renderFullListSeriesRow).join("");

  const stripIcons = [
    { file: "Red.png", label: "紅色" },
    { file: "Yellow.pik.png", label: "黃色" },
    { file: "Blue.pik.png", label: "藍色" },
    { file: "Purple.pik.png", label: "紫色" },
    { file: "White.pik.png", label: "白色" },
    { file: "Winged.pik.png", label: "羽翅" },
    { file: "Rock.pik.png", label: "岩石" },
    { file: "Ice.pik.png", label: "冰凍" }
  ];
  document.getElementById("fullListIconStrip").innerHTML = stripIcons
    .map(ic => `<img src="${getPikIcon(ic.file)}" alt="${ic.label}" style="width: 32px; height: 32px; object-fit: contain; flex-shrink: 0;" />`)
    .join("");

  showToast("正在生成全新系列清單圖...");
  const fullListEl = document.getElementById("fullListCard");
  Promise.all([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    waitForImages(fullListEl)
  ]).then(() => {
    return html2canvas(fullListEl, { scale: 2, backgroundColor: null });
  }).then(canvas => {
    const link = document.createElement("a");
    link.download = "2026_pikmin_bloom_new_series_list.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("已匯出全新系列清單圖 📜");
  }).catch(err => {
    console.error(err);
    showToast("匯出失敗，請重試 ❌");
  });
}

// Event Listeners
document.getElementById("monthFilter").addEventListener("change", renderCards);
document.getElementById("searchInput").addEventListener("input", renderCards);
document.querySelectorAll(".type-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".type-btn").forEach(b => b.className = "type-btn px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900");
    btn.className = "type-btn px-3 py-1.5 rounded-lg bg-white text-emerald-700 shadow-sm";
    currentType = btn.dataset.type;
    renderCards();
  });
});
document.querySelectorAll(".status-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".status-btn").forEach(b => b.className = "status-btn px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900");
    btn.className = "status-btn px-3 py-1.5 rounded-lg bg-white text-emerald-700 shadow-sm";
    currentStatus = btn.dataset.status;
    renderCards();
  });
});
document.getElementById("detailModal").addEventListener("click", (e) => {
  if (e.target.id === "detailModal") closeDetailModal();
});
document.getElementById("copySummaryBtn").addEventListener("click", copySummary);
document.getElementById("exportShareCardBtn").addEventListener("click", exportShareCard);
document.getElementById("exportFullListBtn").addEventListener("click", exportFullList);
document.getElementById("openResetModalBtn").addEventListener("click", openResetModal);
document.getElementById("closeDetailModalBtn").addEventListener("click", closeDetailModal);
document.getElementById("selectAllModalBtn").addEventListener("click", () => toggleAllInModal(true));
document.getElementById("clearModalBtn").addEventListener("click", () => toggleAllInModal(false));
document.getElementById("closeResetModalBtn").addEventListener("click", closeResetModal);
document.getElementById("confirmResetBtn").addEventListener("click", confirmReset);

document.getElementById("uploadScreenshotBtn").addEventListener("click", () => {
  trackEvent("upload_screenshot", { series_id: activeModalItem ? activeModalItem.id : "", year: 2026 });
  document.getElementById("screenshotFileInput").click();
});
document.getElementById("closeScreenshotScanBtn").addEventListener("click", resetScreenshotScan);
document.getElementById("scanTopRange").addEventListener("input", analyzeScreenshot);
document.getElementById("scanHeightRange").addEventListener("input", analyzeScreenshot);
document.getElementById("screenshotFileInput").addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file || !activeModalItem) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      uploadedScreenshotImg = img;
      const range = detectInitialGridRange(img);
      document.getElementById("scanTopRange").value = range.topPct;
      document.getElementById("scanHeightRange").value = range.heightPct;
      document.getElementById("screenshotScanPanel").classList.remove("hidden");
      analyzeScreenshot();
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});
document.getElementById("applyScreenshotScanBtn").addEventListener("click", () => {
  if (!activeModalItem) return;
  const appliedCount = detectedColorKeys.length;
  trackEvent("apply_screenshot_scan", { series_id: activeModalItem.id, detected_count: appliedCount, year: 2026 });
  progress[activeModalItem.id] = [...detectedColorKeys];
  saveProgress();
  renderModalColors();
  renderCards();
  resetScreenshotScan();
  showToast(`已自動勾選 ${appliedCount} / ${activeModalItem.count} 隻 📷`);
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
const backToTopBtn = document.getElementById("backToTopBtn");
const footerEl = document.querySelector("footer");
let isFooterVisible = false;

function updateBackToTopVisibility() {
  const shouldHide = window.scrollY <= 250 || isFooterVisible;
  backToTopBtn.classList.toggle("hidden", shouldHide);
}

backToTopBtn.addEventListener("click", scrollToTop);
document.getElementById("backToTopFooterBtn").addEventListener("click", scrollToTop);
if ("IntersectionObserver" in window && footerEl) {
  new IntersectionObserver(entries => {
    isFooterVisible = entries[0].isIntersecting;
    updateBackToTopVisibility();
  }, { threshold: 0.05 }).observe(footerEl);
}
window.addEventListener("scroll", updateBackToTopVisibility);

// Init
document.querySelectorAll('a[href*="threads.com"]').forEach(link => {
  link.addEventListener("click", () => trackEvent("click_threads", { page: "2026" }));
});
document.querySelectorAll('a[href*="2027.html"]').forEach(link => {
  link.addEventListener("click", () => trackEvent("switch_year", { target: "2027" }));
});
const pageBgSrc = getPikIcon("BackgroundOnce8.png");
document.querySelectorAll(".page-bg-tile").forEach(img => {
  img.src = pageBgSrc;
});
updateStats();
renderCards();
