(() => {
  "use strict";

  const STORAGE_KEY = "tonight_menu_ingredients_v1";
  const SEEDED_KEY = "tonight_menu_seeded_v1";
  const SOON_THRESHOLD_DAYS = 3;
  const MS_PER_DAY = 86_400_000;

  const CATEGORIES = [
    { id: "肉類", label: "肉類", emoji: "🥩" },
    { id: "蔬菜", label: "蔬菜", emoji: "🥬" },
    { id: "澱粉", label: "澱粉", emoji: "🍚" },
    { id: "調味", label: "調味", emoji: "🧂" },
    { id: "海鮮", label: "海鮮", emoji: "🐟" },
    { id: "蛋奶豆", label: "蛋奶豆", emoji: "🥚" },
    { id: "其他", label: "其他", emoji: "🧺" },
  ];

  const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));

  const GROUP_META = {
    expired: { title: "已過期", className: "group-header-expired" },
    soon: { title: "3 日內到期", className: "group-header-soon" },
    fresh: { title: "仲有時間", className: "group-header-fresh" },
    none: { title: "未設到期日", className: "" },
  };

  const GROUP_ORDER = ["expired", "soon", "fresh", "none"];

  const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];

  // Application state
  let items = [];
  let activeStatusFilter = "all"; // all | soon | expired
  let activeCategoryFilter = "all"; // all | category.id
  let searchQuery = "";
  let selectedFormCategory = CATEGORIES[0].id;
  let lastDeletedItem = null;
  let toastTimer = null;
  let confirmCallback = null;
  let hasRenderedOnce = false;

  // Cached DOM references
  const els = {
    todayLabel: document.getElementById("today-label"),
    btnMenu: document.getElementById("btn-menu"),
    headerMenu: document.getElementById("header-menu"),
    menuLoadSamples: document.getElementById("menu-load-samples"),
    menuClearExpired: document.getElementById("menu-clear-expired"),
    menuClearAll: document.getElementById("menu-clear-all"),

    statusTiles: Array.from(document.querySelectorAll("[data-status-filter]")),
    countAll: document.getElementById("count-all"),
    countSoon: document.getElementById("count-soon"),
    countExpired: document.getElementById("count-expired"),
    tileSoon: document.getElementById("filter-status-soon"),
    tileExpired: document.getElementById("filter-status-expired"),

    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    categoryFilters: document.getElementById("category-filters"),

    listSummaryText: document.getElementById("list-summary-text"),
    btnResetFilters: document.getElementById("btn-reset-filters"),
    ingredientList: document.getElementById("ingredient-list"),

    emptyState: document.getElementById("empty-state"),
    emptyIcon: document.getElementById("empty-icon"),
    emptyTitle: document.getElementById("empty-title"),
    emptyDesc: document.getElementById("empty-desc"),
    emptyActions: document.getElementById("empty-actions"),
    btnEmptyAdd: document.getElementById("btn-empty-add"),
    btnEmptySample: document.getElementById("btn-empty-sample"),

    btnAddFab: document.getElementById("btn-add-fab"),

    modal: document.getElementById("ingredient-modal"),
    modalTitle: document.getElementById("modal-title"),
    btnModalClose: document.getElementById("btn-modal-close"),
    btnModalCancel: document.getElementById("btn-modal-cancel"),
    btnModalDelete: document.getElementById("btn-modal-delete"),
    form: document.getElementById("ingredient-form"),
    inputId: document.getElementById("input-id"),
    inputName: document.getElementById("input-name"),
    inputQuantity: document.getElementById("input-quantity"),
    inputExpiry: document.getElementById("input-expiry"),
    inputNotes: document.getElementById("input-notes"),
    errorName: document.getElementById("error-name"),
    errorQuantity: document.getElementById("error-quantity"),
    categoryPicker: document.getElementById("category-picker"),

    confirmModal: document.getElementById("confirm-modal"),
    confirmTitle: document.getElementById("confirm-title"),
    confirmDesc: document.getElementById("confirm-desc"),
    btnConfirmCancel: document.getElementById("btn-confirm-cancel"),
    btnConfirmOk: document.getElementById("btn-confirm-ok"),

    toast: document.getElementById("toast"),
    toastMessage: document.getElementById("toast-message"),
    toastAction: document.getElementById("toast-action"),
  };

  /* ------------------------------------------------------------------------
     Date Helpers (strictly local calendar dates to avoid UTC timezone drift)
     ------------------------------------------------------------------------ */

  function getTodayLocal() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function formatDateISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function addDaysISO(offsetDays) {
    const d = getTodayLocal();
    d.setDate(d.getDate() + offsetDays);
    return formatDateISO(d);
  }

  function parseLocalDate(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
    const [y, m, d] = dateStr.split("-").map(Number);
    const parsed = new Date(y, m - 1, d);
    if (
      parsed.getFullYear() !== y ||
      parsed.getMonth() !== m - 1 ||
      parsed.getDate() !== d
    ) {
      return null;
    }
    return parsed;
  }

  function formatShortDate(dateStr) {
    const parsed = parseLocalDate(dateStr);
    if (!parsed) return "";
    const today = getTodayLocal();
    const month = parsed.getMonth() + 1;
    const day = parsed.getDate();
    if (parsed.getFullYear() !== today.getFullYear()) {
      return `${parsed.getFullYear()}/${month}/${day}`;
    }
    return `${month}月${day}日`;
  }

  function getExpiryInfo(expiryDateStr) {
    const parsed = parseLocalDate(expiryDateStr);
    if (!parsed) {
      return {
        status: "none",
        diffDays: Infinity,
        badgeText: "未設到期日",
        dateText: "",
      };
    }

    const today = getTodayLocal();
    const diffDays = Math.round((parsed.getTime() - today.getTime()) / MS_PER_DAY);
    const dateText = formatShortDate(expiryDateStr);

    if (diffDays < 0) {
      return {
        status: "expired",
        diffDays,
        badgeText: `已過期 ${Math.abs(diffDays)} 日`,
        dateText,
      };
    }

    if (diffDays === 0) {
      return {
        status: "soon",
        diffDays,
        badgeText: "今日到期",
        dateText,
      };
    }

    if (diffDays === 1) {
      return {
        status: "soon",
        diffDays,
        badgeText: "聽日到期",
        dateText,
      };
    }

    if (diffDays <= SOON_THRESHOLD_DAYS) {
      return {
        status: "soon",
        diffDays,
        badgeText: `剩 ${diffDays} 日`,
        dateText,
      };
    }

    return {
      status: "fresh",
      diffDays,
      badgeText: `剩 ${diffDays} 日`,
      dateText,
    };
  }

  /* ------------------------------------------------------------------------
     Storage & Seed Data
     ------------------------------------------------------------------------ */

  function generateId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `ing_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function buildSampleItems() {
    const now = Date.now();
    return [
      {
        id: generateId(),
        name: "鮮奶",
        category: "蛋奶豆",
        quantity: "1 盒",
        expiryDate: addDaysISO(-1),
        notes: "記得檢查有無變味",
        createdAt: now - 4000,
      },
      {
        id: generateId(),
        name: "菜心",
        category: "蔬菜",
        quantity: "1 斤",
        expiryDate: addDaysISO(0),
        notes: "今晚蒜蓉炒菜心",
        createdAt: now - 3000,
      },
      {
        id: generateId(),
        name: "鮮雞翼",
        category: "肉類",
        quantity: "8 隻",
        expiryDate: addDaysISO(2),
        notes: "可樂雞翼／豉油王",
        createdAt: now - 2000,
      },
      {
        id: generateId(),
        name: "絲苗米",
        category: "澱粉",
        quantity: "2 kg",
        expiryDate: addDaysISO(30),
        notes: "",
        createdAt: now - 1000,
      },
      {
        id: generateId(),
        name: "生抽",
        category: "調味",
        quantity: "1 支",
        expiryDate: "",
        notes: "已開封，放陰涼處",
        createdAt: now,
      },
    ];
  }

  function loadItems() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) {
        if (!localStorage.getItem(SEEDED_KEY)) {
          const samples = buildSampleItems();
          items = samples;
          saveItems();
          localStorage.setItem(SEEDED_KEY, "1");
        } else {
          items = [];
        }
        return;
      }

      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        items = [];
        return;
      }

      items = parsed
        .filter((item) => item && typeof item === "object" && typeof item.name === "string")
        .map((item) => ({
          id: typeof item.id === "string" && item.id ? item.id : generateId(),
          name: item.name.trim(),
          category: CATEGORY_MAP.has(item.category) ? item.category : "其他",
          quantity: typeof item.quantity === "string" ? item.quantity.trim() : "",
          expiryDate: typeof item.expiryDate === "string" && parseLocalDate(item.expiryDate)
            ? item.expiryDate
            : "",
          notes: typeof item.notes === "string" ? item.notes.trim() : "",
          createdAt: typeof item.createdAt === "number" ? item.createdAt : Date.now(),
        }));
    } catch (err) {
      console.warn("無法讀取 localStorage：", err);
      items = [];
    }
  }

  function saveItems() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.warn("無法儲存至 localStorage：", err);
      showToast("瀏覽器儲存空間已滿或被封鎖，資料未能自動儲存。");
    }
  }

  /* ------------------------------------------------------------------------
     Sorting & Filtering
     ------------------------------------------------------------------------ */

  function compareByExpiry(a, b) {
    const expA = getExpiryInfo(a.expiryDate).diffDays;
    const expB = getExpiryInfo(b.expiryDate).diffDays;

    if (expA !== expB) {
      return expA - expB;
    }

    const nameCompare = a.name.localeCompare(b.name, "zh-Hant");
    if (nameCompare !== 0) {
      return nameCompare;
    }

    return (a.createdAt || 0) - (b.createdAt || 0);
  }

  function getFilteredSortedItems() {
    const q = searchQuery.trim().toLowerCase();

    return [...items]
      .filter((item) => {
        if (activeCategoryFilter !== "all" && item.category !== activeCategoryFilter) {
          return false;
        }

        if (activeStatusFilter !== "all") {
          const { status } = getExpiryInfo(item.expiryDate);
          if (status !== activeStatusFilter) {
            return false;
          }
        }

        if (q) {
          const haystack = `${item.name} ${item.category} ${item.quantity} ${item.notes}`.toLowerCase();
          if (!haystack.includes(q)) {
            return false;
          }
        }

        return true;
      })
      .sort(compareByExpiry);
  }

  /* ------------------------------------------------------------------------
     Rendering
     ------------------------------------------------------------------------ */

  function renderTodayLabel() {
    const today = getTodayLocal();
    const m = today.getMonth() + 1;
    const d = today.getDate();
    const w = WEEKDAYS[today.getDay()];
    els.todayLabel.textContent = `${m}月${d}日 星期${w}・食材庫存`;
  }

  function renderCategoryFilters() {
    const fragment = document.createDocumentFragment();
    const allOptions = [{ id: "all", label: "全部", emoji: "" }, ...CATEGORIES];

    allOptions.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-pill" + (activeCategoryFilter === cat.id ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(activeCategoryFilter === cat.id));
      btn.dataset.category = cat.id;

      if (cat.emoji) {
        const iconSpan = document.createElement("span");
        iconSpan.textContent = cat.emoji;
        iconSpan.setAttribute("aria-hidden", "true");
        btn.appendChild(iconSpan);
      }

      const labelSpan = document.createElement("span");
      labelSpan.textContent = cat.label;
      btn.appendChild(labelSpan);

      btn.addEventListener("click", () => {
        activeCategoryFilter = cat.id;
        renderCategoryFilters();
        renderList();
      });

      fragment.appendChild(btn);
    });

    els.categoryFilters.replaceChildren(fragment);
  }

  function renderCategoryPicker() {
    const fragment = document.createDocumentFragment();

    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = selectedFormCategory === cat.id;
      btn.className = "cat-option" + (isSelected ? " is-selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(isSelected));
      btn.dataset.category = cat.id;

      const emoji = document.createElement("span");
      emoji.className = "cat-option-emoji";
      emoji.setAttribute("aria-hidden", "true");
      emoji.textContent = cat.emoji;

      const label = document.createElement("span");
      label.textContent = cat.label;

      btn.append(emoji, label);
      btn.addEventListener("click", () => {
        selectedFormCategory = cat.id;
        updateCategoryPickerSelection();
      });

      fragment.appendChild(btn);
    });

    els.categoryPicker.replaceChildren(fragment);
  }

  function updateCategoryPickerSelection() {
    const buttons = els.categoryPicker.querySelectorAll(".cat-option");
    buttons.forEach((btn) => {
      const selected = btn.dataset.category === selectedFormCategory;
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-checked", String(selected));
    });
  }

  function renderStatusCounts() {
    let soonCount = 0;
    let expiredCount = 0;

    items.forEach((item) => {
      const { status } = getExpiryInfo(item.expiryDate);
      if (status === "soon") soonCount += 1;
      if (status === "expired") expiredCount += 1;
    });

    els.countAll.textContent = String(items.length);
    els.countSoon.textContent = String(soonCount);
    els.countExpired.textContent = String(expiredCount);

    els.tileSoon.classList.toggle("has-alert", soonCount > 0);
    els.tileExpired.classList.toggle("has-alert", expiredCount > 0);

    els.statusTiles.forEach((tile) => {
      const isActive = tile.dataset.statusFilter === activeStatusFilter;
      tile.classList.toggle("is-active", isActive);
      tile.setAttribute("aria-pressed", String(isActive));
    });

    // Enable/disable menu cleanup actions
    els.menuClearExpired.disabled = expiredCount === 0;
    els.menuClearExpired.style.opacity = expiredCount === 0 ? "0.45" : "1";
    els.menuClearAll.disabled = items.length === 0;
    els.menuClearAll.style.opacity = items.length === 0 ? "0.45" : "1";
  }

  function createIconSvg(paths) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    paths.forEach((d) => {
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });

    return svg;
  }

  function createItemCard(item, index) {
    const expiry = getExpiryInfo(item.expiryDate);
    const cat = CATEGORY_MAP.get(item.category) || CATEGORY_MAP.get("其他");

    const li = document.createElement("li");
    li.className = hasRenderedOnce ? "item-card" : "item-card is-entering";
    li.dataset.id = item.id;
    li.dataset.status = expiry.status;
    if (!hasRenderedOnce) {
      li.style.animationDelay = `${Math.min(index * 28, 180)}ms`;
    }
    li.setAttribute("role", "listitem");

    // Category Avatar
    const avatar = document.createElement("div");
    avatar.className = "item-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = cat.emoji;

    // Main Body
    const body = document.createElement("div");
    body.className = "item-body";

    const titleRow = document.createElement("div");
    titleRow.className = "item-title-row";

    const nameEl = document.createElement("span");
    nameEl.className = "item-name";
    nameEl.textContent = item.name;
    titleRow.appendChild(nameEl);

    if (item.quantity) {
      const qtyEl = document.createElement("span");
      qtyEl.className = "item-qty";
      qtyEl.textContent = item.quantity;
      titleRow.appendChild(qtyEl);
    }

    const subRow = document.createElement("div");
    subRow.className = "item-sub-row";

    const catLabel = document.createElement("span");
    catLabel.textContent = cat.label;
    subRow.appendChild(catLabel);

    body.append(titleRow, subRow);

    if (item.notes) {
      const noteEl = document.createElement("p");
      noteEl.className = "item-note";
      noteEl.textContent = item.notes;
      noteEl.title = item.notes;
      body.appendChild(noteEl);
    }

    // Right Expiry Info
    const right = document.createElement("div");
    right.className = "item-right";

    const badge = document.createElement("span");
    badge.className = `expiry-badge expiry-badge-${expiry.status}`;
    badge.textContent = expiry.badgeText;
    right.appendChild(badge);

    if (expiry.dateText) {
      const dateEl = document.createElement("span");
      dateEl.className = "item-date";
      dateEl.textContent = expiry.dateText;
      right.appendChild(dateEl);
    }

    // Quick Action Buttons (Delete visible on card for effortless mobile use; tap card to edit)
    const actions = document.createElement("div");
    actions.className = "card-actions";

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "card-action-btn card-action-delete";
    delBtn.setAttribute("aria-label", `刪除${item.name}`);
    delBtn.title = "刪除";
    delBtn.appendChild(
      createIconSvg([
        "M3 6h18",
        "M8 6V4h8v2",
        "M19 6l-1 14H6L5 6",
      ])
    );

    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      confirmDeleteItem(item);
    });

    actions.appendChild(delBtn);

    // Tapping anywhere on the card opens Edit sheet
    li.addEventListener("click", () => {
      openEditModal(item);
    });

    li.tabIndex = 0;
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target === li) {
          e.preventDefault();
          openEditModal(item);
        }
      }
    });

    li.append(avatar, body, right, actions);
    return li;
  }

  function renderList() {
    const filtered = getFilteredSortedItems();
    const hasFilter =
      activeStatusFilter !== "all" ||
      activeCategoryFilter !== "all" ||
      searchQuery.trim() !== "";

    els.btnResetFilters.hidden = !hasFilter;
    els.searchClear.hidden = searchQuery.length === 0;

    if (filtered.length === 0) {
      els.ingredientList.replaceChildren();
      els.emptyState.hidden = false;

      if (items.length === 0) {
        els.emptyIcon.textContent = "🧺";
        els.emptyTitle.textContent = "雪櫃暫時空空如也";
        els.emptyDesc.textContent = "撳右下角「新增食材」開始記錄，系統會自動幫你按到期日排序同提醒。";
        els.emptyActions.hidden = false;
        els.listSummaryText.textContent = "共 0 項食材";
      } else {
        els.emptyIcon.textContent = "🔍";
        els.emptyTitle.textContent = "搵唔到符合條件嘅食材";
        els.emptyDesc.textContent = "試下清除搜尋字眼，或者切換返「全部庫存」同「全部」類別。";
        els.emptyActions.hidden = true;
        els.listSummaryText.textContent = "顯示 0 項結果";
      }
      return;
    }

    els.emptyState.hidden = true;
    els.listSummaryText.textContent = hasFilter
      ? `顯示 ${filtered.length} / ${items.length} 項・按到期日排序`
      : `共 ${filtered.length} 項・自動按到期日排序`;

    // Bucket sorted items into urgency groups for instant visual scanning
    const groups = {
      expired: [],
      soon: [],
      fresh: [],
      none: [],
    };

    filtered.forEach((item) => {
      const { status } = getExpiryInfo(item.expiryDate);
      groups[status].push(item);
    });

    const fragment = document.createDocumentFragment();
    let cardIndex = 0;

    GROUP_ORDER.forEach((groupKey) => {
      const groupItems = groups[groupKey];
      if (groupItems.length === 0) return;

      const meta = GROUP_META[groupKey];
      const section = document.createElement("div");
      section.className = "urgency-group";

      const header = document.createElement("h2");
      header.className = `group-header ${meta.className}`;

      if (groupKey !== "none") {
        const dot = document.createElement("span");
        dot.className = "group-dot";
        dot.setAttribute("aria-hidden", "true");
        header.appendChild(dot);
      }

      const titleText = document.createElement("span");
      titleText.textContent = meta.title;

      const countSpan = document.createElement("span");
      countSpan.className = "group-count";
      countSpan.textContent = `(${groupItems.length})`;

      header.append(titleText, countSpan);

      const ul = document.createElement("ul");
      ul.className = "group-cards";
      ul.setAttribute("role", "list");

      groupItems.forEach((item) => {
        ul.appendChild(createItemCard(item, cardIndex));
        cardIndex += 1;
      });

      section.append(header, ul);
      fragment.appendChild(section);
    });

    els.ingredientList.replaceChildren(fragment);
    hasRenderedOnce = true;
  }

  function renderAll() {
    renderStatusCounts();
    renderList();
  }

  /* ------------------------------------------------------------------------
     Add / Edit Modal
     ------------------------------------------------------------------------ */

  function clearFormErrors() {
    els.inputName.classList.remove("is-invalid");
    els.errorName.hidden = true;
    els.errorName.textContent = "";

    els.inputQuantity.classList.remove("is-invalid");
    els.errorQuantity.hidden = true;
    els.errorQuantity.textContent = "";
  }

  function openAddModal() {
    closeHeaderMenu();
    clearFormErrors();
    els.modalTitle.textContent = "新增食材";
    els.inputId.value = "";
    els.inputName.value = "";
    els.inputQuantity.value = "";
    els.inputExpiry.value = "";
    els.inputNotes.value = "";
    selectedFormCategory = activeCategoryFilter !== "all" ? activeCategoryFilter : CATEGORIES[0].id;
    updateCategoryPickerSelection();
    els.btnModalDelete.hidden = true;

    els.modal.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => {
      if (window.matchMedia("(min-width: 600px)").matches) {
        els.inputName.focus();
      }
    }, 60);
  }

  function openEditModal(item) {
    closeHeaderMenu();
    clearFormErrors();
    els.modalTitle.textContent = "編輯食材";
    els.inputId.value = item.id;
    els.inputName.value = item.name;
    els.inputQuantity.value = item.quantity;
    els.inputExpiry.value = item.expiryDate || "";
    els.inputNotes.value = item.notes || "";
    selectedFormCategory = CATEGORY_MAP.has(item.category) ? item.category : "其他";
    updateCategoryPickerSelection();
    els.btnModalDelete.hidden = false;

    els.modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    els.modal.hidden = true;
    if (els.confirmModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    clearFormErrors();

    const id = els.inputId.value.trim();
    const name = els.inputName.value.trim();
    const quantity = els.inputQuantity.value.trim();
    const expiryDate = els.inputExpiry.value.trim();
    const notes = els.inputNotes.value.trim();

    let hasError = false;
    if (!name) {
      els.inputName.classList.add("is-invalid");
      els.errorName.textContent = "請輸入食材名稱";
      els.errorName.hidden = false;
      hasError = true;
    }

    if (!quantity) {
      els.inputQuantity.classList.add("is-invalid");
      els.errorQuantity.textContent = "請輸入數量（例如：1 斤、200g）";
      els.errorQuantity.hidden = false;
      hasError = true;
    }

    if (hasError) {
      if (!name) els.inputName.focus();
      else els.inputQuantity.focus();
      return;
    }

    if (id) {
      const idx = items.findIndex((item) => item.id === id);
      if (idx !== -1) {
        items[idx] = {
          ...items[idx],
          name,
          category: selectedFormCategory,
          quantity,
          expiryDate: parseLocalDate(expiryDate) ? expiryDate : "",
          notes,
        };
        saveItems();
        renderAll();
        closeModal();
        showToast(`已更新「${name}」`);
        return;
      }
    }

    const newItem = {
      id: generateId(),
      name,
      category: selectedFormCategory,
      quantity,
      expiryDate: parseLocalDate(expiryDate) ? expiryDate : "",
      notes,
      createdAt: Date.now(),
    };

    items.push(newItem);
    saveItems();
    renderAll();
    closeModal();
    showToast(`已新增「${name}」`);
  }

  /* ------------------------------------------------------------------------
     Confirmation Dialog & Deletion (with Undo)
     ------------------------------------------------------------------------ */

  function openConfirmDialog({ title, desc, confirmLabel = "確定刪除", onConfirm }) {
    els.confirmTitle.textContent = title;
    els.confirmDesc.textContent = desc;
    els.btnConfirmOk.textContent = confirmLabel;
    confirmCallback = onConfirm;
    els.confirmModal.hidden = false;
    document.body.style.overflow = "hidden";
    els.btnConfirmCancel.focus();
  }

  function closeConfirmDialog() {
    els.confirmModal.hidden = true;
    confirmCallback = null;
    if (els.modal.hidden) {
      document.body.style.overflow = "";
    }
  }

  function confirmDeleteItem(item) {
    openConfirmDialog({
      title: `刪除「${item.name}」？`,
      desc: "刪除後可以喺提示訊息撳「還原」復原。",
      confirmLabel: "刪除",
      onConfirm: () => {
        deleteItemById(item.id);
        if (!els.modal.hidden) {
          closeModal();
        }
      },
    });
  }

  function deleteItemById(id) {
    const idx = items.findIndex((item) => item.id === id);
    if (idx === -1) return;

    const [removed] = items.splice(idx, 1);
    lastDeletedItem = removed;
    saveItems();
    renderAll();

    showToast(`已刪除「${removed.name}」`, {
      actionLabel: "還原",
      onAction: () => {
        if (!lastDeletedItem) return;
        items.push(lastDeletedItem);
        const restoredName = lastDeletedItem.name;
        lastDeletedItem = null;
        saveItems();
        renderAll();
        showToast(`已還原「${restoredName}」`);
      },
    });
  }

  /* ------------------------------------------------------------------------
     Header Overflow Menu
     ------------------------------------------------------------------------ */

  function closeHeaderMenu() {
    els.headerMenu.hidden = true;
    els.btnMenu.setAttribute("aria-expanded", "false");
  }

  function toggleHeaderMenu() {
    const isOpen = !els.headerMenu.hidden;
    els.headerMenu.hidden = isOpen;
    els.btnMenu.setAttribute("aria-expanded", String(!isOpen));
  }

  function loadSampleItemsWithToast() {
    closeHeaderMenu();
    const samples = buildSampleItems();
    items = [...items, ...samples];
    saveItems();
    renderAll();
    showToast(`已載入 ${samples.length} 項範例食材`);
  }

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */

  let toastActionCallback = null;

  function showToast(message, options = {}) {
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }

    els.toastMessage.textContent = message;

    if (options.actionLabel && typeof options.onAction === "function") {
      els.toastAction.textContent = options.actionLabel;
      els.toastAction.hidden = false;
      toastActionCallback = options.onAction;
    } else {
      els.toastAction.hidden = true;
      toastActionCallback = null;
    }

    els.toast.hidden = false;

    const duration = options.actionLabel ? 4600 : 2800;
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
      toastActionCallback = null;
      toastTimer = null;
    }, duration);
  }

  /* ------------------------------------------------------------------------
     Event Binding
     ------------------------------------------------------------------------ */

  function bindEvents() {
    // Header menu
    els.btnMenu.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleHeaderMenu();
    });

    document.addEventListener("click", (e) => {
      if (!els.headerMenu.hidden && !els.headerMenu.contains(e.target) && e.target !== els.btnMenu) {
        closeHeaderMenu();
      }
    });

    els.menuLoadSamples.addEventListener("click", loadSampleItemsWithToast);

    els.menuClearExpired.addEventListener("click", () => {
      closeHeaderMenu();
      const expiredCount = items.filter((item) => getExpiryInfo(item.expiryDate).status === "expired").length;
      if (expiredCount === 0) return;

      openConfirmDialog({
        title: `清除 ${expiredCount} 項已過期食材？`,
        desc: "呢個動作會一次過移除所有已過期項目，並唔會影響未過期嘅食材。",
        confirmLabel: "清除已過期",
        onConfirm: () => {
          items = items.filter((item) => getExpiryInfo(item.expiryDate).status !== "expired");
          saveItems();
          renderAll();
          showToast(`已清除 ${expiredCount} 項過期食材`);
        },
      });
    });

    els.menuClearAll.addEventListener("click", () => {
      closeHeaderMenu();
      if (items.length === 0) return;

      openConfirmDialog({
        title: "清空全部食材資料？",
        desc: `會移除現有 ${items.length} 項食材，呢個動作無法復原。`,
        confirmLabel: "全部清空",
        onConfirm: () => {
          items = [];
          activeStatusFilter = "all";
          activeCategoryFilter = "all";
          searchQuery = "";
          els.searchInput.value = "";
          saveItems();
          renderCategoryFilters();
          renderAll();
          showToast("已清空全部食材");
        },
      });
    });

    // Status summary tiles
    els.statusTiles.forEach((tile) => {
      tile.addEventListener("click", () => {
        const selected = tile.dataset.statusFilter;
        activeStatusFilter = activeStatusFilter === selected && selected !== "all" ? "all" : selected;
        renderAll();
      });
    });

    // Search
    els.searchInput.addEventListener("input", () => {
      searchQuery = els.searchInput.value;
      renderList();
    });

    els.searchClear.addEventListener("click", () => {
      searchQuery = "";
      els.searchInput.value = "";
      els.searchInput.focus();
      renderList();
    });

    els.btnResetFilters.addEventListener("click", () => {
      activeStatusFilter = "all";
      activeCategoryFilter = "all";
      searchQuery = "";
      els.searchInput.value = "";
      renderCategoryFilters();
      renderAll();
    });

    // Empty state actions & FAB
    els.btnAddFab.addEventListener("click", openAddModal);
    els.btnEmptyAdd.addEventListener("click", openAddModal);
    els.btnEmptySample.addEventListener("click", loadSampleItemsWithToast);

    // Modal controls
    els.btnModalClose.addEventListener("click", closeModal);
    els.btnModalCancel.addEventListener("click", closeModal);
    els.modal.addEventListener("click", (e) => {
      if (e.target === els.modal) closeModal();
    });

    els.btnModalDelete.addEventListener("click", () => {
      const id = els.inputId.value.trim();
      const target = items.find((item) => item.id === id);
      if (target) {
        confirmDeleteItem(target);
      }
    });

    els.form.addEventListener("submit", handleFormSubmit);

    // Live clear validation error on input
    els.inputName.addEventListener("input", () => {
      if (els.inputName.value.trim()) {
        els.inputName.classList.remove("is-invalid");
        els.errorName.hidden = true;
      }
    });

    els.inputQuantity.addEventListener("input", () => {
      if (els.inputQuantity.value.trim()) {
        els.inputQuantity.classList.remove("is-invalid");
        els.errorQuantity.hidden = true;
      }
    });

    // Quick unit chips inside modal
    document.querySelectorAll("[data-unit]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const unit = chip.dataset.unit;
        const current = els.inputQuantity.value.trim();
        if (!current) {
          els.inputQuantity.value = `1${unit}`;
        } else if (/^\d+(?:\.\d+)?\s*\D*$/.test(current)) {
          // Replace trailing unit when input starts with a number
          els.inputQuantity.value = `${current.replace(/\s*\D+$/, "")}${unit}`;
        } else {
          els.inputQuantity.value = `${current}${unit}`;
        }
        els.inputQuantity.classList.remove("is-invalid");
        els.errorQuantity.hidden = true;
        els.inputQuantity.focus();
      });
    });

    // Quick expiry date chips inside modal
    document.querySelectorAll("[data-offset-days]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const raw = chip.dataset.offsetDays;
        if (raw === "clear") {
          els.inputExpiry.value = "";
        } else {
          els.inputExpiry.value = addDaysISO(Number(raw));
        }
      });
    });

    // Confirm dialog controls
    els.btnConfirmCancel.addEventListener("click", closeConfirmDialog);
    els.btnConfirmOk.addEventListener("click", () => {
      const cb = confirmCallback;
      closeConfirmDialog();
      if (typeof cb === "function") cb();
    });
    els.confirmModal.addEventListener("click", (e) => {
      if (e.target === els.confirmModal) closeConfirmDialog();
    });

    // Toast action (Undo)
    els.toastAction.addEventListener("click", () => {
      const cb = toastActionCallback;
      if (toastTimer) {
        clearTimeout(toastTimer);
        toastTimer = null;
      }
      els.toast.hidden = true;
      toastActionCallback = null;
      if (typeof cb === "function") cb();
    });

    // Global Escape key handling
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!els.confirmModal.hidden) {
        closeConfirmDialog();
      } else if (!els.modal.hidden) {
        closeModal();
      } else if (!els.headerMenu.hidden) {
        closeHeaderMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  function init() {
    renderTodayLabel();
    loadItems();
    renderCategoryFilters();
    renderCategoryPicker();
    renderAll();
    bindEvents();
  }

  init();
})();
