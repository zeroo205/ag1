const STORAGE_KEY = "tonight_meal_inventory_v1";

let inventory = loadInventory();
let pendingCookRecipe = null;

// DOM
const tabs = document.querySelectorAll(".tab-btn");
const panels = {
  inventory: document.getElementById("tab-inventory"),
  recommend: document.getElementById("tab-recommend")
};

const itemForm = document.getElementById("item-form");
const itemIdInput = document.getElementById("item-id");
const itemNameInput = document.getElementById("item-name");
const itemCategoryInput = document.getElementById("item-category");
const itemQtyInput = document.getElementById("item-qty");
const itemUnitInput = document.getElementById("item-unit");
const itemExpiryInput = document.getElementById("item-expiry");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const inventoryList = document.getElementById("inventory-list");
const inventoryCount = document.getElementById("inventory-count");

const recipeList = document.getElementById("recipe-list");
const nutProtein = document.getElementById("nut-protein");
const nutVeg = document.getElementById("nut-veg");
const nutCarb = document.getElementById("nut-carb");
const nutritionAdvice = document.getElementById("nutrition-advice");

const cookModal = document.getElementById("cook-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalTitle = document.getElementById("modal-title");
const modalDeductList = document.getElementById("modal-deduct-list");
const modalCancel = document.getElementById("modal-cancel");
const modalConfirm = document.getElementById("modal-confirm");
const toastEl = document.getElementById("toast");

// 初始化預設到期日為 3 日後
setDefaultExpiry();

tabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabs.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.tab;
    Object.values(panels).forEach((p) => p.classList.remove("active"));
    panels[target].classList.add("active");
    if (target === "recommend") renderRecommendations();
  });
});

itemForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = itemIdInput.value;
  const name = itemNameInput.value.trim();
  const category = itemCategoryInput.value;
  const qty = parseFloat(itemQtyInput.value);
  const unit = itemUnitInput.value.trim() || "份";
  const expiry = itemExpiryInput.value;

  if (!name || isNaN(qty) || qty <= 0 || !expiry) return;

  if (id) {
    const idx = inventory.findIndex((x) => x.id === id);
    if (idx > -1) {
      inventory[idx] = { ...inventory[idx], name, category, qty, unit, expiry };
    }
    showToast("已更新食材");
  } else {
    inventory.push({
      id: Date.now().toString(),
      name,
      category,
      qty,
      unit,
      expiry
    });
    showToast("已加入庫存");
  }

  saveInventory();
  resetForm();
  renderInventory();
});

cancelEditBtn.addEventListener("click", resetForm);
modalBackdrop.addEventListener("click", closeModal);
modalCancel.addEventListener("click", closeModal);
modalConfirm.addEventListener("click", confirmCook);

function loadInventory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveInventory() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(inventory));
}

function setDefaultExpiry() {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  itemExpiryInput.value = d.toISOString().split("T")[0];
}

function resetForm() {
  itemIdInput.value = "";
  itemNameInput.value = "";
  itemCategoryInput.value = "肉類/蛋白質";
  itemQtyInput.value = "1";
  itemUnitInput.value = "份";
  setDefaultExpiry();
  formTitle.textContent = "新增買咗嘅餸";
  submitBtn.textContent = "加入庫存";
  cancelEditBtn.classList.add("hidden");
}

function daysUntil(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + "T00:00:00");
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
}

function renderInventory() {
  const sorted = [...inventory].sort((a, b) => new Date(a.expiry) - new Date(b.expiry));
  inventoryCount.textContent = `${sorted.length} 項`;

  if (sorted.length === 0) {
    inventoryList.innerHTML = `<div class="empty-state">仲未有食材紀錄，先新增買咗嘅餸啦！</div>`;
    return;
  }

  inventoryList.innerHTML = "";
  sorted.forEach((item) => {
    const days = daysUntil(item.expiry);
    let statusClass = "";
    let tagClass = "tag-ok";
    let tagText = `仲有 ${days} 日`;

    if (days < 0) {
      statusClass = "expired";
      tagClass = "tag-danger";
      tagText = `已過期 ${Math.abs(days)} 日`;
    } else if (days === 0) {
      statusClass = "expired";
      tagClass = "tag-danger";
      tagText = "今日到期";
    } else if (days <= 3) {
      statusClass = "expiring-soon";
      tagClass = "tag-warn";
      tagText = `快到期（${days} 日內）`;
    }

    const row = document.createElement("div");
    row.className = `inv-item ${statusClass}`;
    row.innerHTML = `
      <div class="inv-info">
        <h3>${escapeHtml(item.name)}</h3>
        <div class="inv-meta">${escapeHtml(item.category)}・${item.qty} ${escapeHtml(item.unit)}・到期：${item.expiry}</div>
        <span class="expiry-tag ${tagClass}">${tagText}</span>
      </div>
      <div class="inv-actions">
        <button class="btn btn-secondary btn-sm" data-edit="${item.id}">編輯</button>
        <button class="btn btn-danger btn-sm" data-del="${item.id}">刪除</button>
      </div>
    `;
    inventoryList.appendChild(row);
  });

  inventoryList.querySelectorAll("[data-edit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = inventory.find((x) => x.id === btn.dataset.edit);
      if (!target) return;
      itemIdInput.value = target.id;
      itemNameInput.value = target.name;
      itemCategoryInput.value = target.category;
      itemQtyInput.value = target.qty;
      itemUnitInput.value = target.unit || "份";
      itemExpiryInput.value = target.expiry;
      formTitle.textContent = "編輯食材";
      submitBtn.textContent = "儲存修改";
      cancelEditBtn.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  inventoryList.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      inventory = inventory.filter((x) => x.id !== btn.dataset.del);
      saveInventory();
      renderInventory();
      showToast("已刪除食材");
    });
  });
}

function matchInventoryItem(keyword) {
  return inventory
    .filter((i) => i.name.includes(keyword) || keyword.includes(i.name))
    .sort((a, b) => new Date(a.expiry) - new Date(b.expiry))[0];
}

function evaluateRecipe(recipe) {
  const have = [];
  const missing = [];
  let expiringHits = 0;

  recipe.ingredients.forEach((ing) => {
    const matched = matchInventoryItem(ing.name);
    if (matched) {
      const days = daysUntil(matched.expiry);
      if (days <= 3) expiringHits++;
      have.push({ ...ing, matched, days });
    } else {
      missing.push(ing);
    }
  });

  const score = have.length * 10 + expiringHits * 15 - missing.length * 2;
  return { recipe, have, missing, expiringHits, score };
}

function renderRecommendations() {
  const recipes = window.RECIPES || [];
  const evaluated = recipes.map(evaluateRecipe).sort((a, b) => b.score - a.score);

  // 營養均衡檢查（以頭 2 道有現有食材嘅菜式／現有庫存分析）
  const topWithItems = evaluated.filter((x) => x.have.length > 0).slice(0, 2);
  const covered = new Set();
  topWithItems.forEach((x) => x.recipe.nutrition.forEach((n) => covered.add(n)));

  updateNutBox(nutProtein, covered.has("蛋白質"));
  updateNutBox(nutVeg, covered.has("蔬菜"));
  updateNutBox(nutCarb, covered.has("澱粉"));

  const lacking = [];
  if (!covered.has("蛋白質")) lacking.push("蛋白質（肉/蛋/豆腐）");
  if (!covered.has("蔬菜")) lacking.push("蔬菜（例如蒜蓉清炒菜心）");
  if (!covered.has("澱粉")) lacking.push("澱粉（白飯/麵/薯仔）");

  if (topWithItems.length === 0) {
    nutritionAdvice.textContent = "先喺「食材庫存」加入買咗嘅餸，我就會幫你配搭營養均衡晚餐。";
  } else if (lacking.length === 0) {
    nutritionAdvice.textContent = "好均衡！優先推介嘅菜式已經齊晒蛋白質、蔬菜同澱粉。";
  } else {
    nutritionAdvice.textContent = `建議配埋：${lacking.join("、")}，咁今晚就更加均衡！`;
  }

  recipeList.innerHTML = "";
  evaluated.forEach((item) => {
    const { recipe, have, missing, expiringHits } = item;
    const card = document.createElement("div");
    card.className = `recipe-card ${expiringHits > 0 ? "urgent" : ""}`;

    const haveText = have.length
      ? have.map((h) => `${h.name}${h.days <= 3 ? "（快到期）" : ""}`).join("、")
      : "未有相符庫存";
    const missText = missing.length
      ? missing.map((m) => m.name).join("、")
      : "齊料！可以直接煮";

    card.innerHTML = `
      <div class="recipe-top">
        <h3>${escapeHtml(recipe.name)}</h3>
        ${expiringHits > 0 ? `<span class="badge badge-accent">清快到期 x${expiringHits}</span>` : ""}
      </div>
      <div class="recipe-tags">
        ${recipe.nutrition.map((n) => `<span class="rtag">${escapeHtml(n)}</span>`).join("")}
      </div>
      <div class="ing-group ing-have"><strong>現有：</strong>${escapeHtml(haveText)}</div>
      <div class="ing-group ing-miss"><strong>仲欠：</strong>${escapeHtml(missText)}</div>
      <p class="recipe-desc">${escapeHtml(recipe.tip)}</p>
      <button class="btn btn-primary btn-sm" style="width:100%;" ${have.length === 0 ? "disabled" : ""} data-cook="${recipe.id}">
        ${have.length > 0 ? "今晚就煮呢味（自動扣庫存）" : "暫時冇對應食材可扣"}
      </button>
    `;
    recipeList.appendChild(card);
  });

  recipeList.querySelectorAll("[data-cook]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = evaluated.find((x) => x.recipe.id === btn.dataset.cook);
      if (target && target.have.length > 0) openCookModal(target);
    });
  });
}

function updateNutBox(el, isOk) {
  el.classList.remove("ok", "missing");
  el.classList.add(isOk ? "ok" : "missing");
  el.querySelector(".nut-status").textContent = isOk ? "已包含" : "欠缺";
}

function openCookModal(evaluatedItem) {
  pendingCookRecipe = evaluatedItem;
  modalTitle.textContent = `確認煮「${evaluatedItem.recipe.name}」？`;
  modalDeductList.innerHTML = "";
  evaluatedItem.have.forEach((h) => {
    const after = Math.max(0, h.matched.qty - h.qty);
    const li = document.createElement("li");
    li.innerHTML = `<span>${escapeHtml(h.matched.name)}</span><span>${h.matched.qty} → ${after} ${escapeHtml(h.matched.unit || "份")}</span>`;
    modalDeductList.appendChild(li);
  });
  cookModal.classList.remove("hidden");
}

function closeModal() {
  pendingCookRecipe = null;
  cookModal.classList.add("hidden");
}

function confirmCook() {
  if (!pendingCookRecipe) return;
  pendingCookRecipe.have.forEach((h) => {
    const idx = inventory.findIndex((i) => i.id === h.matched.id);
    if (idx > -1) {
      const nextQty = inventory[idx].qty - h.qty;
      if (nextQty <= 0) {
        inventory.splice(idx, 1);
      } else {
        inventory[idx].qty = nextQty;
      }
    }
  });
  saveInventory();
  const cookedName = pendingCookRecipe.recipe.name;
  closeModal();
  renderInventory();
  renderRecommendations();
  showToast(`已確認煮「${cookedName}」，庫存已自動扣除！`);
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.add("hidden"), 2500);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 首次載入
renderInventory();
