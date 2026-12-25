const STORAGE_KEY = "tonight_meal_inventory_v1";
const CUSTOM_ICONS_KEY = "tonight_meal_custom_icons_v1";
const PRESETS_KEY = "tonight_meal_presets_v1";
const AI_CONFIG_KEY = "tonight_meal_ai_config_v1";
const SAVED_RECIPES_KEY = "tonight_meal_saved_recipes_v1";
const CLOUD_SYNCED_KEY = "tonight_meal_cloud_synced_v1";
const LAST_AI_RECIPES_KEY = "tonight_meal_last_ai_recipes_v1";
const FIXED_WORKER_URL = "https://tonight-meal-ai.hateman0205.workers.dev";

const LONG_PRESS_MS = 450;
const LONG_PRESS_MOVE_PX = 10;

const CAT_ORDER = [
  { key: "室溫乾糧", label: "室溫：麵包／意粉／乾糧" },
  { key: "調味/飲料", label: "調味／飲料" },
  { key: "蛋奶/豆腐/生鮮食品", label: "蛋奶／豆腐／生鮮食品" },
  { key: "冷凍區", label: "冷凍：肉類／米飯／雪糕" },
  { key: "蔬果/菌藥", label: "蔬果/菌藥" }
];

const DEFAULT_PRESETS = [
  { name: "豉油", cat: "調味/飲料", unit: "支", emoji: "" },
  { name: "蠔油", cat: "調味/飲料", unit: "支", emoji: "" },
  { name: "綠茶", cat: "調味/飲料", unit: "支", emoji: "" },
  { name: "檸檬茶", cat: "調味/飲料", unit: "包", emoji: "" },
  { name: "咖啡", cat: "調味/飲料", unit: "罐", emoji: "" },
  { name: "果汁", cat: "調味/飲料", unit: "盒", emoji: "" },
  { name: "汽水", cat: "調味/飲料", unit: "罐", emoji: "" },
  { name: "奶茶", cat: "調味/飲料", unit: "杯", emoji: "" },
  { name: "白飯", cat: "調味/飲料", unit: "碗", emoji: "" },
  { name: "雞蛋", cat: "蛋奶/豆腐/生鮮食品", unit: "盒", emoji: "" },
  { name: "牛奶", cat: "蛋奶/豆腐/生鮮食品", unit: "盒", emoji: "" },
  { name: "豆腐", cat: "蛋奶/豆腐/生鮮食品", unit: "盒", emoji: "" },
  { name: "芝士", cat: "蛋奶/豆腐/生鮮食品", unit: "包", emoji: "" },
  { name: "乳酪", cat: "蛋奶/豆腐/生鮮食品", unit: "杯", emoji: "" },
  { name: "豬肉", cat: "冷凍區", unit: "份", emoji: "" },
  { name: "雞肉", cat: "冷凍區", unit: "份", emoji: "" },
  { name: "牛肉", cat: "冷凍區", unit: "份", emoji: "" },
  { name: "魚", cat: "冷凍區", unit: "份", emoji: "" },
  { name: "冷凍米飯", cat: "冷凍區", unit: "盒", emoji: "" },
  { name: "雪糕", cat: "冷凍區", unit: "杯", emoji: "" },
  { name: "菜心", cat: "蔬果/菌藥", unit: "份", emoji: "" },
  { name: "番茄", cat: "蔬果/菌藥", unit: "個", emoji: "" },
  { name: "西蘭花", cat: "蔬果/菌藥", unit: "個", emoji: "" },
  { name: "冬菇", cat: "蔬果/菌藥", unit: "份", emoji: "" },
  { name: "紅棗", cat: "蔬果/菌藥", unit: "包", emoji: "" },
  { name: "辣椒", cat: "蔬果/菌藥", unit: "份", emoji: "" },
  { name: "蘋果", cat: "蔬果/菌藥", unit: "個", emoji: "" },
  { name: "麵包", cat: "室溫乾糧", unit: "袋", emoji: "" },
  { name: "意粉", cat: "室溫乾糧", unit: "包", emoji: "" },
  { name: "即食麵", cat: "室溫乾糧", unit: "包", emoji: "" },
  { name: "麥片", cat: "室溫乾糧", unit: "盒", emoji: "" },
  { name: "罐頭", cat: "室溫乾糧", unit: "罐", emoji: "" }
];

const UNIT_PRESETS = [
  "份", "盒", "包", "袋", "支", "樽", "罐", "瓶",
  "個", "隻", "條", "塊", "片", "粒", "顆", "棵", "束", "紮",
  "斤", "兩", "克", "公斤", "毫升", "升",
  "碗", "杯", "排", "抽", "打", "湯匙", "茶匙"
];

const SAFE_SINGLE_CHAR_FOODS = new Set([
  "蛋", "飯", "魚", "蝦", "肉", "菜", "雞", "豬", "牛", "鴨",
  "薑", "蒜", "蔥", "菇", "椒", "麵", "米", "奶", "豆", "瓜",
  "果", "梨", "橙", "蕉", "茶", "糖", "鹽", "醋", "酒"
]);

const DISCRETE_UNITS = new Set([
  "個", "隻", "片", "條", "塊", "顆", "粒", "碗", "杯", "件", "枚", "串", "對", "根", "瓣", "株", "棵"
]);

const NON_FRIDGE_SEASONINGS = new Set([
  "油", "食油", "煮食油", "菜油", "花生油", "粟米油", "玉米油", "芥花籽油", "橄欖油", "麻油", "香油", "植物油", "大豆油", "葵花籽油", "沙拉油", "沙律油",
  "鹽", "海鹽", "粗鹽", "幼鹽", "岩鹽", "精鹽",
  "糖", "白糖", "砂糖", "白砂糖", "細砂糖", "冰糖", "黃糖", "黑糖", "紅糖", "片糖",
  "胡椒", "胡椒粉", "白胡椒", "白胡椒粉", "黑胡椒", "黑胡椒粉", "黑胡椒碎", "黑胡椒粒", "黑椒", "黑椒粉", "黑椒碎", "黑椒粒",
  "五香粉", "咖喱粉", "咖哩粉", "辣椒粉", "七味粉", "孜然粉", "花椒粉", "蒜粉", "蒜鹽", "洋蔥粉", "薑粉", "肉桂粉", "紅椒粉",
  "乾香草", "香草碎", "百里香", "迷迭香", "羅勒葉", "乾羅勒", "牛至", "月桂葉",
  "雞粉", "味精", "鰹魚粉", "昆布粉", "高湯粉",
  "生粉", "粟粉", "太白粉", "薯粉", "馬鈴薯粉", "麵粉", "高筋麵粉", "中筋麵粉", "低筋麵粉", "木薯粉", "小蘇打", "梳打粉", "泡打粉",
  "醋", "白醋", "米醋", "黑醋", "陳醋", "香醋", "蘋果醋", "糯米醋", "意大利黑醋", "義大利黑醋",
  "料酒", "米酒", "紹興酒", "花雕酒", "清酒", "味醂", "烹飪酒", "廚酒",
  "豉油", "生抽", "老抽", "醬油", "薄鹽醬油", "蒸魚豉油", "頭抽", "魚露"
]);

const FOOD_SYNONYMS = [
  { canonical: "忌廉芝士", aliases: ["奶油奶酪", "奶油芝士", "奶酪芝士", "乳酪芝士", "忌廉起司", "奶油起司", "creamcheese"] },
  { canonical: "芝士", aliases: ["奶酪", "乾酪", "起司", "起士", "cheese"] },
  { canonical: "番茄", aliases: ["蕃茄", "西紅柿", "tomato"] },
  { canonical: "薯仔", aliases: ["馬鈴薯", "土豆", "potato"] },
  { canonical: "青瓜", aliases: ["黃瓜", "胡瓜", "cucumber"] },
  { canonical: "西蘭花", aliases: ["青花菜", "花椰菜", "broccoli"] },
  { canonical: "沙律醬", aliases: ["沙拉醬", "美乃滋", "蛋黃醬", "mayo"] },
  { canonical: "貝果", aliases: ["百吉餅", "比高包", "bagel"] },
  { canonical: "意粉", aliases: ["意大利粉", "義大利麵", "意大利麵", "通粉", "pasta"] },
  { canonical: "吞拿魚", aliases: ["鮪魚", "金槍魚", "tuna"] },
  { canonical: "三文魚", aliases: ["鮭魚", "salmon"] },
  { canonical: "粟米", aliases: ["玉米"] },
  { canonical: "冬菇", aliases: ["香菇", "花菇"] },
  { canonical: "牛油", aliases: ["黃油", "butter"] },
  { canonical: "忌廉", aliases: ["鮮奶油", "淡奶油"] },
  { canonical: "煙肉", aliases: ["培根", "bacon"] },
  { canonical: "多士", aliases: ["吐司", "土司", "toast"] },
  { canonical: "麵包", aliases: ["面包", "bread"] },
  { canonical: "白飯", aliases: ["米飯", "熟飯"] },
  { canonical: "豉油", aliases: ["醬油", "生抽", "老抽"] }
];

const SYNONYM_REPLACE_PAIRS = [];
FOOD_SYNONYMS.forEach((group) => {
  group.aliases.forEach((alias) => {
    SYNONYM_REPLACE_PAIRS.push({ from: alias.toLowerCase(), to: group.canonical });
  });
});
SYNONYM_REPLACE_PAIRS.sort((a, b) => b.from.length - a.from.length);

const PALETTE_EMOJIS = [...new Set([
  // 蛋奶／肉類／海鮮／冷凍
  "🥚", "🥛", "🧀", "🧈", "🥩", "🍖", "🍗", "🥓", "🌭", "🍔",
  "🐟", "🐠", "🦐", "🦑", "🐙", "🦀", "🦞", "🦪", "🥟", "🥠",
  "🍢", "🍦", "🍧", "🍨", "🍮", "🧊",
  // 主食／麵包／乾糧／零食
  "🍱", "🍚", "🍙", "🍘", "🍜", "🍝", "🍲", "🍛", "🍣", "🍞",
  "🥐", "🥖", "🥯", "🥞", "🧇", "🥪", "🌮", "🌯", "🍕", "🍟",
  "🥫", "🍪", "🍩", "🍰", "🧁", "🍫", "🍿", "🥣", "🥜", "🌰",
  // 蔬果／菌類／香辛料／藥材
  "🍅", "🥬", "🥦", "🥒", "🥕", "🧅", "🧄", "🌽", "🥔", "🍠",
  "🍆", "🫑", "🌶️", "🍄", "🫘", "🫛", "🫚", "🥗", "🥑", "🎃",
  "🍎", "🍏", "🍐", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🫐",
  "🍈", "🍒", "🍑", "🥭", "🍍", "🥝", "🥥",
  // 飲品／調味
  "🧋", "🍵", "☕", "🧃", "🥤", "🍺", "🍻", "🍷", "🍾", "🫗",
  "💧", "🫙", "🧂", "🍯"
])];

const EMOJI_MAP = [
  { keys: ["橙汁", "蘋果汁", "葡萄汁", "果汁"], emoji: "🧃" },
  { keys: ["奶茶", "珍珠奶茶"], emoji: "🧋" },
  { keys: ["檸檬茶", "綠茶", "紅茶", "烏龍茶", "烏龍", "茶"], emoji: "🍵" },
  { keys: ["咖啡"], emoji: "☕" },
  { keys: ["啤酒"], emoji: "🍺" },
  { keys: ["可樂", "汽水", "梳打", "氣泡水", "飲料", "飲品", "礦泉水", "蒸餾水", "飲用水", "枝裝水"], emoji: "🥤" },
  { keys: ["雪糕", "冰淇淋", "雪條", "冰棒"], emoji: "🍦" },
  { keys: ["冷凍米飯", "冷凍飯", "飯糰", "炒飯"], emoji: "🍱" },
  { keys: ["意粉", "意大利粉", "通粉", "螺絲粉"], emoji: "🍝" },
  { keys: ["貝果", "bagel"], emoji: "🥯" },
  { keys: ["麵包", "方包", "多士", "牛角包", "餐包"], emoji: "🍞" },
  { keys: ["罐頭"], emoji: "🥫" },
  { keys: ["餅乾", "曲奇"], emoji: "🍪" },
  { keys: ["麥片", "燕麥"], emoji: "🥣" },
  { keys: ["粟米"], emoji: "🌽" },
  { keys: ["蛋", "雞蛋"], emoji: "🥚" },
  { keys: ["芝士", "忌廉芝士"], emoji: "🧀" },
  { keys: ["奶", "牛奶", "乳酪"], emoji: "🥛" },
  { keys: ["牛油", "豆腐", "豆漿"], emoji: "🧈" },
  { keys: ["火腿", "煙肉", "培根"], emoji: "🥓" },
  { keys: ["雞", "雞肉", "雞翼"], emoji: "🍗" },
  { keys: ["豬", "豬肉", "肉碎", "排骨", "牛", "牛肉"], emoji: "🥩" },
  { keys: ["魚", "三文魚", "蝦", "海鮮"], emoji: "🐟" },
  { keys: ["辣椒", "指天椒", "紅椒", "青椒"], emoji: "🌶️" },
  { keys: ["冬菇", "金針菇", "木耳", "菇", "菌"], emoji: "🍄" },
  { keys: ["紅棗", "枸杞", "藥材", "黨參", "北芪", "蓮子", "百合"], emoji: "🫘" },
  { keys: ["薑"], emoji: "🫚" },
  { keys: ["番茄", "蕃茄"], emoji: "🍅" },
  { keys: ["菜心", "生菜", "菠菜", "椰菜", "菜"], emoji: "🥬" },
  { keys: ["西蘭花"], emoji: "🥦" },
  { keys: ["紅蘿蔔", "蘿蔔"], emoji: "🥕" },
  { keys: ["洋蔥"], emoji: "🧅" },
  { keys: ["蒜"], emoji: "🧄" },
  { keys: ["蘋果"], emoji: "🍎" },
  { keys: ["橙"], emoji: "🍊" },
  { keys: ["檸檬"], emoji: "🍋" },
  { keys: ["蕉"], emoji: "🍌" },
  { keys: ["薯仔", "馬鈴薯"], emoji: "🥔" },
  { keys: ["麵", "烏冬", "即食麵", "公仔麵"], emoji: "🍜" },
  { keys: ["飯", "白米", "米"], emoji: "🍚" },
  { keys: ["豉油", "蠔油", "油", "醬", "鹽", "糖", "醋", "胡椒"], emoji: "🫙" }
];

const FREEZER_KEYS = ["雪糕", "冰淇淋", "雪條", "冰棒", "冷凍", "急凍"];
const DRINK_KEYS = ["果汁", "橙汁", "蘋果汁", "葡萄汁", "檸檬茶", "奶茶", "綠茶", "紅茶", "烏龍", "茶", "可樂", "汽水", "梳打", "氣泡水", "咖啡", "飲料", "飲品", "啤酒", "礦泉水", "蒸餾水", "飲用水", "枝裝水"];
const DAIRY_KEYS = ["蛋", "牛奶", "鮮奶", "乳酪", "芝士", "豆腐", "豆漿", "牛油", "火腿", "煙肉", "培根", "冷肉", "冷藏肉", "凍熟肉", "火雞片", "沙樂美", "莎樂美", "生鮮"];
const FRESH_KEYS = ["菜", "番茄", "蕃茄", "西蘭花", "蘿蔔", "洋蔥", "蒜", "蔥", "粟米", "菇", "菌", "木耳", "藥材", "紅棗", "枸杞", "黨參", "北芪", "蓮子", "百合", "薑", "辣椒", "椒", "蘋果", "橙", "檸檬", "蕉", "果", "梨", "提子", "士多啤梨"];
const PANTRY_KEYS = ["麵包", "方包", "多士", "牛角包", "餐包", "貝果", "意粉", "意大利粉", "通粉", "螺絲粉", "即食麵", "公仔麵", "烏冬", "麵", "米粉", "粉絲", "白米", "糙米", "麥片", "燕麥", "餅乾", "曲奇", "乾糧", "罐頭"];
const MEAT_KEYS = ["豬", "牛", "雞", "鴨", "魚", "蝦", "蟹", "肉", "排骨", "丸", "腸"];
const SEASON_KEYS = ["飯", "粉", "薯仔", "馬鈴薯", "豉油", "蠔油", "油", "鹽", "糖", "醋", "醬", "胡椒"];

let inventory = loadJson(STORAGE_KEY, []);
let customIcons = loadJson(CUSTOM_ICONS_KEY, {});
let presets = loadPresets();
let aiConfig = loadAiConfig();
let savedRecipes = loadSavedRecipes();
let lastAiResponse = loadJson(LAST_AI_RECIPES_KEY, null);
let pendingCookRecipe = null;
let cookSelections = [];
let pendingNewItem = null;
let quickQtyState = null;
let categoryTouched = false;
let syncInFlight = null;
let lastSyncTimestamp = 0;
let activeRecipeDetailContext = null;

let currentCustomEmoji = "";
let currentCustomImg = "";
let iconManuallyChanged = false;
let resetRequested = false;

// DOM 參照
const syncStatusLine = document.getElementById("sync-status-line");
const syncNowBtn = document.getElementById("sync-now-btn");
const importLocalBtn = document.getElementById("import-local-btn");

const openAddBtn = document.getElementById("open-add-btn");
const openRecommendBtn = document.getElementById("open-recommend-btn");
const magnetDot = document.getElementById("magnet-dot");
const memoSummary = document.getElementById("memo-summary");

const shelfPantry = document.getElementById("shelf-pantry");
const shelfSeason = document.getElementById("shelf-season");
const shelfDairy = document.getElementById("shelf-dairy");
const shelfFreezer = document.getElementById("shelf-freezer");
const shelfFresh = document.getElementById("shelf-fresh");

const quickQtyModal = document.getElementById("quick-qty-modal");
const quickQtyBackdrop = document.getElementById("quick-qty-backdrop");
const quickQtyClose = document.getElementById("quick-qty-close");
const quickQtyIcon = document.getElementById("quick-qty-icon");
const quickQtyTitle = document.getElementById("quick-qty-title");
const quickQtyMeta = document.getElementById("quick-qty-meta");
const quickQtyMinusBtn = document.getElementById("quick-qty-minus");
const quickQtyInput = document.getElementById("quick-qty-input");
const quickQtyPlusBtn = document.getElementById("quick-qty-plus");
const quickQtyUnit = document.getElementById("quick-qty-unit");
const quickQtyPreview = document.getElementById("quick-qty-preview");
const quickQtyChips = document.getElementById("quick-qty-chips");
const quickQtyEditBtn = document.getElementById("quick-qty-edit-btn");
const quickQtyCancelBtn = document.getElementById("quick-qty-cancel");
const quickQtySaveBtn = document.getElementById("quick-qty-save");

const recommendModal = document.getElementById("recommend-modal");
const recommendModalBackdrop = document.getElementById("recommend-modal-backdrop");
const recommendModalClose = document.getElementById("recommend-modal-close");

const recipeDetailModal = document.getElementById("recipe-detail-modal");
const recipeDetailBackdrop = document.getElementById("recipe-detail-backdrop");
const recipeDetailClose = document.getElementById("recipe-detail-close");
const recipeDetailTitle = document.getElementById("recipe-detail-title");
const recipeDetailBadges = document.getElementById("recipe-detail-badges");
const recipeDetailBody = document.getElementById("recipe-detail-body");
const recipeDetailCookBtn = document.getElementById("recipe-detail-cook-btn");
const recipeDetailSaveBtn = document.getElementById("recipe-detail-save-btn");
const recipeDetailRemoveBtn = document.getElementById("recipe-detail-remove-btn");

const aiSettingsBtn = document.getElementById("ai-settings-btn");
const aiConfigStatus = document.getElementById("ai-config-status");
const aiPrefChips = document.getElementById("ai-pref-chips");
const aiNoteInput = document.getElementById("ai-note-input");
const aiAskBtn = document.getElementById("ai-ask-btn");
const aiResultArea = document.getElementById("ai-result-area");

const aiSettingsModal = document.getElementById("ai-settings-modal");
const aiSettingsBackdrop = document.getElementById("ai-settings-backdrop");
const aiSettingsClose = document.getElementById("ai-settings-close");
const aiSettingsCancel = document.getElementById("ai-settings-cancel");
const aiSettingsForm = document.getElementById("ai-settings-form");
const aiWorkerUrlInput = document.getElementById("ai-worker-url");
const aiPasscodeInput = document.getElementById("ai-passcode");
const aiClearBtn = document.getElementById("ai-clear-btn");

const itemModal = document.getElementById("item-modal");
const itemModalBackdrop = document.getElementById("item-modal-backdrop");
const itemModalTitle = document.getElementById("item-modal-title");
const itemForm = document.getElementById("item-form");
const itemIdInput = document.getElementById("item-id");
const presetSelect = document.getElementById("preset-select");
const managePresetsBtn = document.getElementById("manage-presets-btn");
const itemNameInput = document.getElementById("item-name");
const itemCategoryInput = document.getElementById("item-category");
const itemQtyInput = document.getElementById("item-qty");
const itemQtyMinusBtn = document.getElementById("item-qty-minus");
const itemQtyPlusBtn = document.getElementById("item-qty-plus");
const itemUnitInput = document.getElementById("item-unit");
const itemUnitPreset = document.getElementById("item-unit-preset");
const itemExpiryInput = document.getElementById("item-expiry");
const expiryCombo = document.getElementById("expiry-combo");
const expiryTriggerBtn = document.getElementById("expiry-trigger-btn");
const expiryTriggerText = document.getElementById("expiry-trigger-text");
const expiryTriggerBadge = document.getElementById("expiry-trigger-badge");
const expiryPickerPanel = document.getElementById("expiry-picker-panel");
const expiryPresets = document.getElementById("expiry-presets");
const deleteItemBtn = document.getElementById("delete-item-btn");
const itemModalCancel = document.getElementById("item-modal-cancel");
const itemSubmitBtn = document.getElementById("item-submit-btn");

const iconPreview = document.getElementById("icon-preview");
const iconPreviewContent = document.getElementById("icon-preview-content");
const iconPreviewBadge = document.getElementById("icon-preview-badge");
const itemEmojiInput = document.getElementById("item-emoji-input");
const itemImgInput = document.getElementById("item-img-input");
const resetIconBtn = document.getElementById("reset-icon-btn");
const emojiPickerPanel = document.getElementById("emoji-picker-panel");
const emojiPalette = document.getElementById("emoji-palette");
const rememberIconChk = document.getElementById("remember-icon-chk");

const dupModal = document.getElementById("dup-modal");
const dupModalBackdrop = document.getElementById("dup-modal-backdrop");
const dupModalTitle = document.getElementById("dup-modal-title");
const dupModalDesc = document.getElementById("dup-modal-desc");
const dupExistingList = document.getElementById("dup-existing-list");
const dupSeparateBtn = document.getElementById("dup-separate-btn");
const dupCancelBtn = document.getElementById("dup-cancel-btn");

const presetModal = document.getElementById("preset-modal");
const presetModalBox = document.getElementById("preset-modal-box");
const presetModalBackdrop = document.getElementById("preset-modal-backdrop");
const presetModalClose = document.getElementById("preset-modal-close");
const presetForm = document.getElementById("preset-form");
const presetEditIndexInput = document.getElementById("preset-edit-index");
const presetNameInput = document.getElementById("preset-name");
const presetEmojiInput = document.getElementById("preset-emoji");
const presetCatInput = document.getElementById("preset-cat");
const presetUnitInput = document.getElementById("preset-unit");
const presetUnitPreset = document.getElementById("preset-unit-preset");
const presetSaveBtn = document.getElementById("preset-save-btn");
const presetCancelEditBtn = document.getElementById("preset-cancel-edit-btn");
const presetManagerList = document.getElementById("preset-manager-list");
const presetResetDefaultsBtn = document.getElementById("preset-reset-defaults-btn");

const cookModal = document.getElementById("cook-modal");
const cookModalBackdrop = document.getElementById("cook-modal-backdrop");
const cookModalTitle = document.getElementById("cook-modal-title");
const cookModalDesc = document.getElementById("cook-modal-desc");
const cookDeductList = document.getElementById("cook-deduct-list");
const cookModalCancel = document.getElementById("cook-modal-cancel");
const cookModalConfirm = document.getElementById("cook-modal-confirm");

const recipeList = document.getElementById("recipe-list");
const toastEl = document.getElementById("toast");

// 共用工具函式
function roundQty(num) {
  return Math.round(Number(num) * 100) / 100;
}

function getDeductStep(unit) {
  const clean = String(unit || "").trim();
  return DISCRETE_UNITS.has(clean) ? 1 : 0.25;
}

function normalizeFoodText(str) {
  let s = String(str || "")
    .trim()
    .toLowerCase()
    .replace(/蕃/g, "番")
    .replace(/\s+/g, "");
  for (const pair of SYNONYM_REPLACE_PAIRS) {
    if (s.includes(pair.from)) {
      s = s.split(pair.from).join(pair.to);
    }
  }
  return s;
}

function extractIngName(entry) {
  if (typeof entry === "string") return entry.trim();
  if (entry && typeof entry === "object") {
    return String(entry.name || entry.ingredient || entry.item || "").trim();
  }
  return "";
}

function stripIngredientMeta(rawStr) {
  return String(rawStr || "")
    .replace(/（[^）]*）/g, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/\s*(?:半|少許|適量|少量|若干|\d+(?:\.\d+)?(?:\s*[-~至到]\s*\d+(?:\.\d+)?)?)\s*(?:份|盒|包|袋|支|罐|樽|瓶|個|隻|條|塊|片|粒|顆|棵|束|紮|斤|兩|克|公斤|毫升|升|碗|杯|排|抽|打|湯匙|茶匙|匙|kg|g|ml|l|pcs?)?$/i, "")
    .trim();
}

function normalizeRecipeKey(name) {
  return String(name || "").trim().toLowerCase().replace(/\s+/g, "");
}

function isRecipeSaved(name) {
  const key = normalizeRecipeKey(name);
  if (!key) return false;
  return savedRecipes.some((r) => normalizeRecipeKey(r.name) === key);
}

function isNonFridgeSeasoning(rawName) {
  const clean = String(rawName || "")
    .trim()
    .replace(/（[^）]*）/g, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/\s+/g, "");
  if (!clean) return false;
  const parts = clean.split(/[、/與和及,，]+/).filter(Boolean);
  if (parts.length === 0) return false;
  return parts.every((part) => {
    const s = part
      .replace(/^(少許|適量|少量|少少|些少|一點點|一點|若干)/, "")
      .replace(/(少許|適量|少量|少少|些少|一點點|一點|若干)$/, "");
    return Boolean(s) && (NON_FRIDGE_SEASONINGS.has(s) || NON_FRIDGE_SEASONINGS.has(normalizeFoodText(s)));
  });
}

// 若雪櫃入面明確有記錄該調味料（例如：豉油），就唔排除，確保提醒與扣庫存一致
function isUntrackedSeasoning(rawName) {
  const baseName = stripIngredientMeta(rawName) || String(rawName || "").trim();
  if (!isNonFridgeSeasoning(baseName)) return false;
  return !findExactInventoryMatch(baseName);
}

function parseExpiryTimestamp(dateStr) {
  if (typeof dateStr !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return Infinity;
  const ts = new Date(`${dateStr}T00:00:00`).getTime();
  return Number.isFinite(ts) ? ts : Infinity;
}

function compareExpiry(a, b) {
  return parseExpiryTimestamp(a && a.expiry) - parseExpiryTimestamp(b && b.expiry);
}

function formatExpiryTag(days) {
  if (!Number.isFinite(days)) return "";
  if (days < 0) return `（已過期 ${Math.abs(days)} 日）`;
  if (days === 0) return "（今日到期）";
  if (days <= 3) return "（快到期）";
  return "";
}

function sortMatchCandidates(arr) {
  return arr.sort((a, b) => {
    const da = daysUntil(a.expiry);
    const db = daysUntil(b.expiry);
    const aExp = Number.isFinite(da) && da < 0 ? 1 : 0;
    const bExp = Number.isFinite(db) && db < 0 ? 1 : 0;
    if (aExp !== bExp) return aExp - bExp;
    return compareExpiry(a, b);
  });
}

// 兼容舊版分類名稱（例如雲端已有「調味/澱粉/飲料」、「蛋奶/豆腐」或「蛋奶/豆腐/冷藏肉」紀錄）
function normalizeCategoryKey(cat) {
  if (cat === "調味/飲料" || cat === "調味/澱粉/飲料" || cat === "調味/澱粉") return "調味/飲料";
  if (
    cat === "蛋奶/豆腐/生鮮食品" ||
    cat === "蛋奶/豆腐/冷藏肉" ||
    cat === "蛋奶/豆腐" ||
    cat === "蛋奶/豆腐/冷肉" ||
    cat === "蛋奶/豆腐/熟肉"
  ) {
    return "蛋奶/豆腐/生鮮食品";
  }
  if (cat === "冷凍區" || cat === "冷凍肉類") return "冷凍區";
  if (cat === "蔬果/菌藥" || cat === "蔬果菇藥辣") return "蔬果/菌藥";
  if (cat === "室溫乾糧") return "室溫乾糧";
  return cat;
}

function detectCategoryByName(name) {
  if (FREEZER_KEYS.some((k) => name.includes(k))) return "冷凍區";
  if (DRINK_KEYS.some((k) => name.includes(k))) return "調味/飲料";
  if (DAIRY_KEYS.some((k) => name.includes(k))) return "蛋奶/豆腐/生鮮食品";
  if (FRESH_KEYS.some((k) => name.includes(k))) return "蔬果/菌藥";
  if (PANTRY_KEYS.some((k) => name.includes(k)) || name === "米") return "室溫乾糧";
  if (MEAT_KEYS.some((k) => name.includes(k))) return "冷凍區";
  if (SEASON_KEYS.some((k) => name.includes(k))) return "調味/飲料";
  return null;
}

function getShelfKey(item) {
  const cat = normalizeCategoryKey(item.category);
  if (cat === "調味/飲料") return "season";
  if (cat === "蛋奶/豆腐/生鮮食品") return "dairy";
  if (cat === "冷凍區") return "freezer";
  if (cat === "蔬果/菌藥") return "fresh";
  if (cat === "室溫乾糧") return "pantry";

  const detected = detectCategoryByName(item.name || "");
  if (detected === "冷凍區") return "freezer";
  if (detected === "蛋奶/豆腐/生鮮食品") return "dairy";
  if (detected === "蔬果/菌藥") return "fresh";
  if (detected === "室溫乾糧") return "pantry";
  if (detected === "調味/飲料") return "season";

  if (cat === "蔬菜") return "fresh";
  if (cat === "肉類/蛋白質") return "freezer";
  return "season";
}

function shelfKeyToCategory(shelfKey) {
  if (shelfKey === "dairy") return "蛋奶/豆腐/生鮮食品";
  if (shelfKey === "freezer") return "冷凍區";
  if (shelfKey === "fresh") return "蔬果/菌藥";
  if (shelfKey === "pantry") return "室溫乾糧";
  return "調味/飲料";
}

function shelfKeyToLabel(shelfKey) {
  const catKey = shelfKeyToCategory(shelfKey);
  const found = CAT_ORDER.find((c) => c.key === catKey);
  return found ? found.label : catKey;
}

function getBuiltInEmoji(name, shelfKey) {
  for (const row of EMOJI_MAP) {
    if (row.keys.some((k) => name.includes(k))) return row.emoji;
  }
  if (shelfKey === "dairy") return "🥚";
  if (shelfKey === "freezer") return "🥩";
  if (shelfKey === "fresh") return "🥬";
  if (shelfKey === "pantry") return "🍞";
  return "🫙";
}

function isSafeDataImage(src) {
  return typeof src === "string" && /^data:image\/(?:jpeg|jpg|png|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(src);
}

function resolveIcon(item) {
  if (isSafeDataImage(item.customImg)) {
    return { type: "img", value: item.customImg };
  }
  if (item.customEmoji) {
    return { type: "emoji", value: item.customEmoji };
  }
  if (!item.useBuiltInIcon && item.name && customIcons[item.name]) {
    const saved = customIcons[item.name];
    if (typeof saved === "string") return { type: "emoji", value: saved };
    if (saved && saved.type === "img" && isSafeDataImage(saved.value)) return saved;
    if (saved && saved.type === "emoji" && saved.value) return saved;
  }
  return { type: "emoji", value: getBuiltInEmoji(item.name || "", getShelfKey(item)) };
}

function resolvePresetOptionEmoji(preset) {
  if (preset.emoji) return preset.emoji;
  const saved = customIcons[preset.name];
  if (typeof saved === "string") return saved;
  if (saved && saved.type === "emoji" && saved.value) return saved.value;
  return getBuiltInEmoji(preset.name || "", getShelfKey({ name: preset.name, category: preset.cat }));
}

function createIconNode(iconObj, imgClassName, emojiClassName) {
  if (iconObj.type === "img") {
    const img = document.createElement("img");
    img.src = iconObj.value;
    img.alt = "";
    img.draggable = false;
    img.className = imgClassName;
    return img;
  }
  const span = document.createElement("span");
  span.className = emojiClassName;
  span.textContent = iconObj.value;
  return span;
}

function updateBodyModalLock() {
  const hasOpen = Boolean(document.querySelector(".modal:not(.hidden)"));
  document.body.classList.toggle("modal-open", hasOpen);
}

// 詳細食譜格式正規化（兼容多種 Worker 回傳欄位）
function cleanStepPrefix(line) {
  return String(line || "")
    .trim()
    .replace(/^(?:步驟\s*\d+\s*[:：.、)\s]+|\d+\s*[:：.、)]\s*)/, "")
    .trim();
}

function normalizeStringList(val, { stripSteps = false } = {}) {
  const list = [];
  if (Array.isArray(val)) {
    val.forEach((entry) => {
      let text = "";
      if (typeof entry === "string") text = entry;
      else if (entry && typeof entry === "object") {
        text = entry.text || entry.instruction || entry.detail || entry.step || entry.description || entry.content || entry.title || "";
      }
      const clean = stripSteps ? cleanStepPrefix(text) : String(text).trim();
      if (clean) list.push(clean);
    });
  } else if (typeof val === "string" && val.trim()) {
    val.split(/\r?\n+/).forEach((line) => {
      const clean = stripSteps ? cleanStepPrefix(line) : line.trim();
      if (clean) list.push(clean);
    });
  }
  return list;
}

function normalizeDetailedIngredients(val) {
  const result = [];
  if (Array.isArray(val)) {
    val.forEach((entry) => {
      if (typeof entry === "string") {
        const clean = entry.trim();
        if (clean) result.push(clean);
      } else if (entry && typeof entry === "object") {
        const name = extractIngName(entry);
        const amount = String(entry.amount || entry.quantity || entry.qtyText || "").trim();
        const qtyUnit = !amount && entry.qty !== undefined && entry.qty !== null && String(entry.qty).trim() !== "" && !(Number(entry.qty) === 1 && !entry.unit)
          ? `${entry.qty}${entry.unit || ""}`
          : "";
        const label = [name, amount || qtyUnit].filter(Boolean).join(" ").trim();
        if (label) result.push(label);
      }
    });
  } else if (typeof val === "string" && val.trim()) {
    val.split(/\r?\n|、/).forEach((part) => {
      const clean = part.trim();
      if (clean) result.push(clean);
    });
  }
  return result;
}

function formatDurationLabel(raw) {
  if (raw === undefined || raw === null) return "";
  if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) return `${raw} 分鐘`;
  const s = String(raw).trim();
  if (!s) return "";
  return /^\d+$/.test(s) ? `${s} 分鐘` : s;
}

function formatServingsLabel(raw) {
  if (raw === undefined || raw === null) return "";
  if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) return `${raw} 人份`;
  const s = String(raw).trim();
  if (!s) return "";
  return /^\d+$/.test(s) ? `${s} 人份` : s;
}

function normalizeRecipeDetails(raw) {
  const r = raw && typeof raw === "object" ? raw : {};
  const steps = normalizeStringList(
    r.steps || r.instructions || r.method || r.directions || r.recipeSteps || r.howToCook,
    { stripSteps: true }
  );
  const tips = normalizeStringList(r.tips || r.tip || r.notes || r.chefTip);
  const seasonings = normalizeStringList(r.seasonings || r.sauces || r.condiments);

  const rawDetailed = r.detailedIngredients || r.ingredientDetails || r.fullIngredients || (Array.isArray(r.ingredients) ? r.ingredients : []);
  const detailedIngredients = normalizeDetailedIngredients(rawDetailed).filter((line) => line.length > 0);

  const useIngredients = Array.isArray(r.useIngredients)
    ? r.useIngredients.map(extractIngName).filter(Boolean)
    : [];
  const missing = Array.isArray(r.missing)
    ? r.missing.map(extractIngName).filter(Boolean)
    : [];

  return {
    summary: String(r.summary || r.description || r.desc || r.intro || "").trim(),
    cookTime: formatDurationLabel(r.cookTime ?? r.time ?? r.duration ?? r.prepTime),
    servings: formatServingsLabel(r.servings ?? r.portion ?? r.yield),
    difficulty: String(r.difficulty || r.level || "").trim(),
    detailedIngredients,
    seasonings,
    steps,
    tips,
    useIngredients,
    missing
  };
}

function saveLastAiResponse(data) {
  try {
    if (data === null || data === undefined) {
      localStorage.removeItem(LAST_AI_RECIPES_KEY);
    } else {
      localStorage.setItem(LAST_AI_RECIPES_KEY, JSON.stringify(data));
    }
  } catch (err) {}
}

// 雲端同步 Helpers
function isCloudEnabled() {
  return Boolean(aiConfig.workerUrl);
}

function formatHHMM(date) {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

function setSyncStatus(text, tone, tooltip = "") {
  if (!syncStatusLine) return;
  syncStatusLine.textContent = text;
  syncStatusLine.classList.remove("ok", "err");
  if (tone === "ok") syncStatusLine.classList.add("ok");
  if (tone === "err") syncStatusLine.classList.add("err");
  if (syncNowBtn) {
    syncNowBtn.classList.remove("is-ok", "is-err");
    if (tone === "ok") syncNowBtn.classList.add("is-ok");
    if (tone === "err") syncNowBtn.classList.add("is-err");
    syncNowBtn.title = tooltip || `${text}（點擊重新同步）`;
  }
}

function cacheAllToLocal() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inventory));
    localStorage.setItem(CUSTOM_ICONS_KEY, JSON.stringify(customIcons));
    localStorage.setItem(PRESETS_KEY, JSON.stringify(presets));
    localStorage.setItem(SAVED_RECIPES_KEY, JSON.stringify(savedRecipes));
  } catch (err) {}
}

function applyCloudState(state) {
  if (!state || typeof state !== "object") return;
  inventory = Array.isArray(state.inventory) ? state.inventory : [];
  customIcons = state.customIcons && typeof state.customIcons === "object" ? state.customIcons : {};
  presets = Array.isArray(state.presets)
    ? state.presets
    : DEFAULT_PRESETS.map((p) => ({ ...p }));
  savedRecipes = Array.isArray(state.savedRecipes) ? state.savedRecipes : [];

  cacheAllToLocal();
  try {
    localStorage.setItem(CLOUD_SYNCED_KEY, "1");
  } catch (err) {}

  lastSyncTimestamp = Date.now();
  const syncTime = formatHHMM(new Date());
  setSyncStatus(`已同步 ${syncTime}`, "ok", `上次同步：${syncTime}（點擊重新同步）`);

  renderPresetOptions();
  renderFridge();
  renderRecommendations();
  if (lastAiResponse) renderAiResponse(lastAiResponse);
  if (presetModal && !presetModal.classList.contains("hidden")) {
    renderPresetManagerList();
  }
  refreshOpenRecipeDetailModal();
  refreshOpenQuickQtyModal();
  updateHouseholdBadge(state);
}

async function apiRequest(path, { method = "GET", body = undefined, timeoutMs = 20000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const headers = {};
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (aiConfig.passcode) headers["X-App-Passcode"] = aiConfig.passcode;

    const res = await fetch(`${aiConfig.workerUrl}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal
    });

    let data = null;
    try {
      data = await res.json();
    } catch (err) {
      data = null;
    }

    if (!res.ok) {
      if (data && data.state) applyCloudState(data.state);
      if (res.status === 401) clearHouseholdBadge();
      const errMsg = (data && data.error) || `請求失敗（HTTP ${res.status}）`;
      throw new Error(errMsg);
    }
    return data;
  } catch (err) {
    if (err && err.name === "AbortError") {
      throw new Error("連線超時，請檢查網絡後再試");
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function syncFromCloud({ silent = false, offerImportIfEmpty = false } = {}) {
  if (!isCloudEnabled()) {
    setSyncStatus("未連接", "", "本機模式（未連接家庭雲端）");
    return false;
  }
  if (syncInFlight) return syncInFlight;

  if (syncNowBtn) syncNowBtn.disabled = true;
  if (!silent) setSyncStatus("同步中…", "", "同步緊最新家庭雪櫃…");

  syncInFlight = (async () => {
    try {
      const data = await apiRequest("/api/state");
      const state = data && data.state;
      if (!state) throw new Error("雲端回傳格式錯誤");

      const cloudIsEmpty =
        (!state.inventory || state.inventory.length === 0) &&
        (!state.savedRecipes || state.savedRecipes.length === 0) &&
        (!state.customIcons || Object.keys(state.customIcons).length === 0) &&
        state.presets === null;

      const localHasData =
        inventory.length > 0 ||
        savedRecipes.length > 0 ||
        Object.keys(customIcons || {}).length > 0;

      const syncedBefore = localStorage.getItem(CLOUD_SYNCED_KEY) === "1";

      if (offerImportIfEmpty && !syncedBefore && cloudIsEmpty && localHasData) {
        const ok = confirm(
          `偵測到雲端家庭雪櫃暫時係空嘅，而呢部機已有 ${inventory.length} 樣食材／${savedRecipes.length} 個食譜。\n\n要唔要一鍵匯入去雲端同屋企人共用？（按「取消」可之後喺設定手動匯入）`
        );
        if (ok) {
          syncInFlight = null;
          return await importLocalToCloud({ skipConfirm: true });
        }
        setSyncStatus("待匯入資料", "err", "本機有舊資料未匯入・請入設定按匯入");
        return false;
      }

      applyCloudState(state);
      if (!silent) showToast("已同步最新家庭雪櫃！");
      return true;
    } catch (err) {
      const msg = (err && err.message) || "同步失敗";
      setSyncStatus("同步失敗", "err", `⚠️ 同步失敗：${msg}`);
      if (!silent) showToast(msg);
      return false;
    } finally {
      syncInFlight = null;
      if (syncNowBtn) syncNowBtn.disabled = false;
    }
  })();

  return syncInFlight;
}

async function importLocalToCloud({ skipConfirm = false } = {}) {
  if (!isCloudEnabled()) {
    if (aiConfigStatus) {
      aiConfigStatus.textContent = "⚠️ 請先填妥 Worker 網址並按「儲存」";
      aiConfigStatus.classList.remove("ready");
    }
    if (importLocalBtn) {
      importLocalBtn.textContent = "⚠️ 請先按上方「儲存」";
      setTimeout(() => {
        if (importLocalBtn) importLocalBtn.textContent = "📤 將呢部機舊資料匯入雲端";
      }, 2500);
    }
    showToast("請先填妥並儲存 Worker 網址");
    return false;
  }

  const localInv = loadJson(STORAGE_KEY, []);
  const localIcons = loadJson(CUSTOM_ICONS_KEY, {});
  const localPresets = loadPresets();
  const localRecipes = loadSavedRecipes();

  if (!skipConfirm && (localInv.length > 0 || localRecipes.length > 0)) {
    const ok = confirm(
      `確定將呢部機嘅 ${localInv.length} 樣食材同 ${localRecipes.length} 個食譜合併匯入雲端？`
    );
    if (!ok) return false;
  }

  if (importLocalBtn) {
    importLocalBtn.disabled = true;
    importLocalBtn.textContent = "匯入緊…";
  }
  try {
    const data = await apiRequest("/api/import", {
      method: "POST",
      body: {
        mode: "merge",
        inventory: localInv,
        customIcons: localIcons,
        presets: localPresets,
        savedRecipes: localRecipes
      },
      timeoutMs: 30000
    });
    applyCloudState(data.state);
    const msg = `✅ 已匯入完成（雲端現有 ${inventory.length} 樣食材）`;
    if (aiConfigStatus) {
      aiConfigStatus.textContent = msg;
      aiConfigStatus.classList.add("ready");
    }
    showToast(msg);
    return true;
  } catch (err) {
    const errMsg = (err && err.message) || "匯入失敗，請檢查網絡、網址或密碼";
    if (aiConfigStatus) {
      aiConfigStatus.textContent = `⚠️ ${errMsg}`;
      aiConfigStatus.classList.remove("ready");
    }
    showToast(errMsg);
    return false;
  } finally {
    if (importLocalBtn) {
      importLocalBtn.disabled = false;
      importLocalBtn.textContent = "📤 將呢部機舊資料匯入雲端";
    }
  }
}

// 編輯彈窗內數量加減按鈕
function getItemQtyStep() {
  return getDeductStep(itemUnitInput.value);
}

function syncItemQtyStepper() {
  if (!itemQtyMinusBtn) return;
  const step = getItemQtyStep();
  const current = parseFloat(itemQtyInput.value);
  itemQtyMinusBtn.disabled = !Number.isFinite(current) || current <= step;
}

function adjustItemQty(delta) {
  const step = getItemQtyStep();
  const raw = parseFloat(itemQtyInput.value);
  const current = Number.isFinite(raw) && raw > 0 ? raw : 0;
  const rawNext = roundQty(current + delta);
  const next = delta < 0 ? (rawNext >= 0.01 ? rawNext : step) : rawNext;
  itemQtyInput.value = String(next);
  syncItemQtyStepper();
}

if (itemQtyMinusBtn) {
  itemQtyMinusBtn.addEventListener("click", () => adjustItemQty(-getItemQtyStep()));
}
if (itemQtyPlusBtn) {
  itemQtyPlusBtn.addEventListener("click", () => adjustItemQty(getItemQtyStep()));
}
itemQtyInput.addEventListener("input", syncItemQtyStepper);
itemUnitInput.addEventListener("input", syncItemQtyStepper);
if (itemUnitPreset) itemUnitPreset.addEventListener("change", syncItemQtyStepper);

// 長按快速加減庫存彈窗
function openQuickQtyModal(item) {
  const latest = inventory.find((x) => x.id === item.id);
  if (!latest) return;

  const originalQty = Math.max(0, roundQty(Number(latest.qty)));
  const unitLabel = latest.unit || "份";
  const step = getDeductStep(unitLabel);

  quickQtyState = {
    itemId: latest.id,
    originalQty,
    currentQty: originalQty,
    unitLabel,
    step
  };

  quickQtyIcon.innerHTML = "";
  quickQtyIcon.appendChild(createIconNode(resolveIcon(latest), "", ""));
  quickQtyTitle.textContent = latest.name;
  quickQtyMeta.textContent = `${shelfKeyToLabel(getShelfKey(latest))}・現有 ${originalQty} ${unitLabel}${latest.expiry ? `・到期：${latest.expiry}${formatExpiryTag(daysUntil(latest.expiry))}` : ""}`;
  quickQtyUnit.textContent = unitLabel;
  quickQtyInput.value = String(originalQty);

  quickQtyChips.innerHTML = "";
  const chipDeltas = step === 1 ? [-2, -1, 1, 2, 5] : [-1, -0.5, -0.25, 0.25, 0.5, 1];
  chipDeltas.forEach((delta) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `qq-chip ${delta < 0 ? "qq-chip-minus" : "qq-chip-plus"}`;
    chip.textContent = delta > 0 ? `+${delta}` : String(delta).replace("-", "−");
    chip.addEventListener("click", () => {
      if (!quickQtyState) return;
      const base = quickQtyState.currentQty === null ? 0 : quickQtyState.currentQty;
      const next = Math.max(0, roundQty(base + delta));
      quickQtyState.currentQty = next;
      quickQtyInput.value = String(next);
      syncQuickQtyPreview();
    });
    quickQtyChips.appendChild(chip);
  });

  const zeroChip = document.createElement("button");
  zeroChip.type = "button";
  zeroChip.className = "qq-chip qq-chip-zero";
  zeroChip.textContent = "歸零";
  zeroChip.addEventListener("click", () => {
    if (!quickQtyState) return;
    quickQtyState.currentQty = 0;
    quickQtyInput.value = "0";
    syncQuickQtyPreview();
  });
  quickQtyChips.appendChild(zeroChip);

  syncQuickQtyPreview();
  quickQtyModal.classList.remove("hidden");
  updateBodyModalLock();
}

function closeQuickQtyModal() {
  quickQtyState = null;
  quickQtyModal.classList.add("hidden");
  updateBodyModalLock();
}

function refreshOpenQuickQtyModal() {
  if (!quickQtyModal || quickQtyModal.classList.contains("hidden") || !quickQtyState) return;
  const latest = inventory.find((x) => x.id === quickQtyState.itemId);
  if (!latest) {
    closeQuickQtyModal();
    return;
  }
  quickQtyState.originalQty = Math.max(0, roundQty(Number(latest.qty)));
  quickQtyState.unitLabel = latest.unit || "份";
  quickQtyTitle.textContent = latest.name;
  quickQtyIcon.innerHTML = "";
  quickQtyIcon.appendChild(createIconNode(resolveIcon(latest), "", ""));
  quickQtyMeta.textContent = `${shelfKeyToLabel(getShelfKey(latest))}・現有 ${quickQtyState.originalQty} ${quickQtyState.unitLabel}${latest.expiry ? `・到期：${latest.expiry}${formatExpiryTag(daysUntil(latest.expiry))}` : ""}`;
  quickQtyUnit.textContent = quickQtyState.unitLabel;
  syncQuickQtyPreview();
}

function syncQuickQtyPreview() {
  if (!quickQtyState) return;
  const { originalQty, currentQty, unitLabel } = quickQtyState;

  quickQtyPreview.classList.remove("is-changed", "is-depleted", "is-error");
  quickQtySaveBtn.classList.remove("btn-danger");
  quickQtySaveBtn.classList.add("btn-primary");

  if (currentQty === null || !Number.isFinite(currentQty) || currentQty < 0) {
    quickQtyPreview.textContent = "請輸入有效數量（0 或以上）";
    quickQtyPreview.classList.add("is-error");
    quickQtyMinusBtn.disabled = true;
    quickQtySaveBtn.disabled = true;
    quickQtySaveBtn.textContent = "儲存";
    return;
  }

  const next = roundQty(currentQty);
  quickQtyMinusBtn.disabled = next <= 0;
  quickQtySaveBtn.disabled = false;

  if (next === 0) {
    quickQtyPreview.textContent = `原本 ${originalQty} → 0 ${unitLabel}（儲存後將拎走移除）`;
    quickQtyPreview.classList.add("is-depleted");
    quickQtySaveBtn.classList.remove("btn-primary");
    quickQtySaveBtn.classList.add("btn-danger");
    quickQtySaveBtn.textContent = "拎走／移除";
  } else if (next === originalQty) {
    quickQtyPreview.textContent = `目前數量：${originalQty} ${unitLabel}（未改動）`;
    quickQtySaveBtn.textContent = "儲存";
  } else {
    const diff = roundQty(next - originalQty);
    const diffText = diff > 0 ? `+${diff}` : String(diff).replace("-", "−");
    quickQtyPreview.textContent = `原本 ${originalQty} → ${next} ${unitLabel}（${diffText}）`;
    quickQtyPreview.classList.add("is-changed");
    quickQtySaveBtn.textContent = "儲存";
  }
}

async function saveQuickQty() {
  if (!quickQtyState || quickQtyState.currentQty === null) return;
  const { itemId, originalQty, unitLabel } = quickQtyState;
  const nextQty = Math.max(0, roundQty(quickQtyState.currentQty));

  const latest = inventory.find((x) => x.id === itemId);
  if (!latest) {
    closeQuickQtyModal();
    showToast("呢樣食材可能已被屋企人刪除或用完");
    return;
  }

  if (nextQty === roundQty(Number(latest.qty))) {
    closeQuickQtyModal();
    return;
  }

  quickQtySaveBtn.disabled = true;
  quickQtyCancelBtn.disabled = true;
  quickQtyEditBtn.disabled = true;
  try {
    if (nextQty === 0) {
      if (isCloudEnabled()) {
        const data = await apiRequest(`/api/items/${encodeURIComponent(itemId)}`, {
          method: "DELETE"
        });
        applyCloudState(data.state);
      } else {
        inventory = inventory.filter((x) => x.id !== itemId);
        saveJson(STORAGE_KEY, inventory);
        renderFridge();
        renderRecommendations();
        if (lastAiResponse) renderAiResponse(lastAiResponse);
      }
      closeQuickQtyModal();
      showToast(`已拎走「${latest.name}」`);
    } else {
      const updatedItem = { ...latest, qty: nextQty };
      if (isCloudEnabled()) {
        const data = await apiRequest(`/api/items/${encodeURIComponent(itemId)}`, {
          method: "PUT",
          body: { item: updatedItem }
        });
        applyCloudState(data.state);
      } else {
        const idx = inventory.findIndex((x) => x.id === itemId);
        if (idx !== -1) {
          const prev = inventory[idx];
          inventory[idx] = updatedItem;
          const ok = saveJson(STORAGE_KEY, inventory, "儲存空間已滿，請縮減自定圖片數量");
          if (!ok) {
            inventory[idx] = prev;
            return;
          }
        }
        renderFridge();
        renderRecommendations();
        if (lastAiResponse) renderAiResponse(lastAiResponse);
      }
      closeQuickQtyModal();
      showToast(`已更新「${latest.name}」：${originalQty} → ${nextQty} ${unitLabel}`);
    }
  } catch (err) {
    showToast((err && err.message) || "更新數量失敗，請稍後再試");
  } finally {
    quickQtySaveBtn.disabled = false;
    quickQtyCancelBtn.disabled = false;
    quickQtyEditBtn.disabled = false;
  }
}

if (quickQtyBackdrop) quickQtyBackdrop.addEventListener("click", closeQuickQtyModal);
if (quickQtyClose) quickQtyClose.addEventListener("click", closeQuickQtyModal);
if (quickQtyCancelBtn) quickQtyCancelBtn.addEventListener("click", closeQuickQtyModal);
if (quickQtySaveBtn) quickQtySaveBtn.addEventListener("click", saveQuickQty);
if (quickQtyEditBtn) {
  quickQtyEditBtn.addEventListener("click", () => {
    if (!quickQtyState) return;
    const latest = inventory.find((x) => x.id === quickQtyState.itemId);
    closeQuickQtyModal();
    if (latest) openItemModal(latest);
    else showToast("呢樣食材已經唔喺庫存入面");
  });
}
if (quickQtyMinusBtn) {
  quickQtyMinusBtn.addEventListener("click", () => {
    if (!quickQtyState) return;
    const base = quickQtyState.currentQty === null ? 0 : quickQtyState.currentQty;
    const next = Math.max(0, roundQty(base - quickQtyState.step));
    quickQtyState.currentQty = next;
    quickQtyInput.value = String(next);
    syncQuickQtyPreview();
  });
}
if (quickQtyPlusBtn) {
  quickQtyPlusBtn.addEventListener("click", () => {
    if (!quickQtyState) return;
    const base = quickQtyState.currentQty === null ? 0 : quickQtyState.currentQty;
    const next = roundQty(base + quickQtyState.step);
    quickQtyState.currentQty = next;
    quickQtyInput.value = String(next);
    syncQuickQtyPreview();
  });
}
if (quickQtyInput) {
  quickQtyInput.addEventListener("input", () => {
    if (!quickQtyState) return;
    const raw = quickQtyInput.value.trim();
    if (raw === "") {
      quickQtyState.currentQty = null;
      syncQuickQtyPreview();
      return;
    }
    const parsed = parseFloat(raw);
    if (!Number.isFinite(parsed) || parsed < 0) {
      quickQtyState.currentQty = null;
    } else {
      quickQtyState.currentQty = roundQty(parsed);
    }
    syncQuickQtyPreview();
  });
  quickQtyInput.addEventListener("blur", () => {
    if (!quickQtyState) return;
    const val = quickQtyState.currentQty === null ? 0 : Math.max(0, roundQty(quickQtyState.currentQty));
    quickQtyState.currentQty = val;
    quickQtyInput.value = String(val);
    syncQuickQtyPreview();
  });
}

// 長按 + 短撳事件（支援手機滑動取消、熄系統長按選單、防重複觸發 click）
function attachLongPress(btn, item) {
  let pressTimer = null;
  let startX = 0;
  let startY = 0;
  let triggered = false;
  let suppressClickUntil = 0;
  let listening = false;

  const onDocMove = (e) => {
    if (!pressTimer) return;
    const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
    if (dist > LONG_PRESS_MOVE_PX) {
      clearPress();
    }
  };

  const onDocEnd = () => {
    if (triggered) {
      suppressClickUntil = Date.now() + 500;
      triggered = false;
    }
    clearPress();
  };

  function clearPress() {
    if (pressTimer) {
      clearTimeout(pressTimer);
      pressTimer = null;
    }
    btn.classList.remove("is-pressing");
    if (listening) {
      document.removeEventListener("pointermove", onDocMove);
      document.removeEventListener("pointerup", onDocEnd);
      document.removeEventListener("pointercancel", onDocEnd);
      listening = false;
    }
  }

  btn.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (!e.isPrimary) {
      clearPress();
      return;
    }
    clearPress();
    triggered = false;
    startX = e.clientX;
    startY = e.clientY;
    btn.classList.add("is-pressing");

    listening = true;
    document.addEventListener("pointermove", onDocMove, { passive: true });
    document.addEventListener("pointerup", onDocEnd);
    document.addEventListener("pointercancel", onDocEnd);

    pressTimer = setTimeout(() => {
      pressTimer = null;
      triggered = true;
      suppressClickUntil = Date.now() + 600;
      btn.classList.remove("is-pressing");
      if (navigator.vibrate) {
        try {
          navigator.vibrate(20);
        } catch (err) {}
      }
      const latest = inventory.find((x) => x.id === item.id);
      if (latest) openQuickQtyModal(latest);
    }, LONG_PRESS_MS);
  });

  btn.addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });

  btn.addEventListener("click", (e) => {
    if (e.detail !== 0 && (triggered || Date.now() < suppressClickUntil)) {
      e.preventDefault();
      e.stopPropagation();
      triggered = false;
      return;
    }
    const latest = inventory.find((x) => x.id === item.id) || item;
    openItemModal(latest);
  });
}

// 收合式公仔選擇器
function setEmojiPickerOpen(open) {
  const isOpen = Boolean(open);
  if (isOpen) setExpiryPickerOpen(false);
  if (emojiPickerPanel) emojiPickerPanel.classList.toggle("hidden", !isOpen);
  if (iconPreview) iconPreview.setAttribute("aria-expanded", String(isOpen));
  if (iconPreviewBadge) iconPreviewBadge.textContent = isOpen ? "▴" : "▾";
}

function toggleEmojiPicker() {
  if (!emojiPickerPanel) return;
  const isOpen = !emojiPickerPanel.classList.contains("hidden");
  setEmojiPickerOpen(!isOpen);
}

PALETTE_EMOJIS.forEach((em) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "emoji-pick-btn";
  b.textContent = em;
  b.addEventListener("click", () => {
    itemEmojiInput.value = em;
    currentCustomEmoji = em;
    currentCustomImg = "";
    iconManuallyChanged = true;
    resetRequested = false;
    renderIconPreview();
    setEmojiPickerOpen(false);
  });
  emojiPalette.appendChild(b);
});

if (iconPreview) iconPreview.addEventListener("click", toggleEmojiPicker);

// 單位下拉 Preset 綁定
function populateUnitSelect(selectEl) {
  if (!selectEl) return;
  selectEl.innerHTML = "";
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "-- 揀單位 --";
  selectEl.appendChild(placeholder);
  UNIT_PRESETS.forEach((u) => {
    const opt = document.createElement("option");
    opt.value = u;
    opt.textContent = u;
    selectEl.appendChild(opt);
  });
}

function syncUnitSelect(inputEl, selectEl) {
  if (!inputEl || !selectEl) return;
  const val = inputEl.value.trim();
  selectEl.value = UNIT_PRESETS.includes(val) ? val : "";
}

function bindUnitCombo(inputEl, selectEl, onChange) {
  if (!inputEl || !selectEl) return;
  populateUnitSelect(selectEl);
  selectEl.addEventListener("change", () => {
    if (selectEl.value) {
      inputEl.value = selectEl.value;
      if (typeof onChange === "function") onChange(inputEl.value);
    }
  });
  inputEl.addEventListener("input", () => {
    syncUnitSelect(inputEl, selectEl);
    if (typeof onChange === "function") onChange(inputEl.value);
  });
  syncUnitSelect(inputEl, selectEl);
}

bindUnitCombo(itemUnitInput, itemUnitPreset);
bindUnitCombo(presetUnitInput, presetUnitPreset);

// 到期日合併下拉（Preset ＋ 自訂日期）
function setExpiryPickerOpen(open) {
  const isOpen = Boolean(open);
  if (isOpen) setEmojiPickerOpen(false);
  if (expiryPickerPanel) expiryPickerPanel.classList.toggle("hidden", !isOpen);
  if (expiryTriggerBtn) expiryTriggerBtn.setAttribute("aria-expanded", String(isOpen));
  if (expiryTriggerBadge) expiryTriggerBadge.textContent = isOpen ? "▴" : "▾";
}

function toggleExpiryPicker() {
  if (!expiryPickerPanel) return;
  const isOpen = !expiryPickerPanel.classList.contains("hidden");
  setExpiryPickerOpen(!isOpen);
}

function addDays(baseDate, days) {
  const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  d.setDate(d.getDate() + days);
  return d;
}

function addMonthsClamped(baseDate, months) {
  const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  const targetMonthIndex = d.getMonth() + months;
  const targetYear = d.getFullYear() + Math.floor(targetMonthIndex / 12);
  const targetMonth = ((targetMonthIndex % 12) + 12) % 12;
  const lastDay = new Date(targetYear, targetMonth + 1, 0).getDate();
  return new Date(targetYear, targetMonth, Math.min(d.getDate(), lastDay));
}

const EXPIRY_PRESET_OPTIONS = [
  { label: "+2 日", days: 2 },
  { label: "+4 日", days: 4 },
  { label: "+1 週", days: 7 },
  { label: "+2 週", days: 14 },
  { label: "+1 個月", months: 1 },
  { label: "+3 個月", months: 3 },
  { label: "+半年", months: 6 },
  { label: "+1 年", months: 12 }
];

function computeExpiryFromPreset(opt) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (opt && opt.months !== undefined && opt.months !== "") {
    return toLocalDateStr(addMonthsClamped(today, Number(opt.months)));
  }
  const days = Number(opt && opt.days) || 0;
  return toLocalDateStr(addDays(today, days));
}

function computeExpiryFromBtn(btn) {
  return computeExpiryFromPreset(btn ? btn.dataset : null);
}

function formatExpiryTriggerLabel(dateStr) {
  if (!dateStr) return "📅 選擇到期日";
  let hint = "";
  const matchedMonthPreset = EXPIRY_PRESET_OPTIONS.find(
    (opt) => opt.months !== undefined && computeExpiryFromPreset(opt) === dateStr
  );
  if (matchedMonthPreset) {
    const months = Number(matchedMonthPreset.months);
    if (Number.isFinite(months) && months > 0) {
      hint = months % 12 === 0 ? `${months / 12} 年後` : `${months} 個月後`;
    }
  }
  if (!hint) {
    const days = daysUntil(dateStr);
    if (Number.isFinite(days)) {
      if (days < 0) hint = `已過期 ${Math.abs(days)} 日`;
      else if (days === 0) hint = "今日";
      else if (days === 1) hint = "聽日";
      else hint = `${days} 日後`;
    }
  }
  return hint ? `📅 ${dateStr}（${hint}）` : `📅 ${dateStr}`;
}

function syncExpiryPresetActive() {
  const currentVal = itemExpiryInput.value;
  if (expiryPresets) {
    expiryPresets.querySelectorAll(".expiry-preset-btn").forEach((btn) => {
      btn.classList.toggle("active", Boolean(currentVal && computeExpiryFromBtn(btn) === currentVal));
    });
  }
  if (expiryTriggerText) {
    expiryTriggerText.textContent = formatExpiryTriggerLabel(currentVal);
  }
}

if (expiryTriggerBtn) expiryTriggerBtn.addEventListener("click", toggleExpiryPicker);

if (expiryPresets) {
  expiryPresets.querySelectorAll(".expiry-preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      itemExpiryInput.value = computeExpiryFromBtn(btn);
      syncExpiryPresetActive();
      setExpiryPickerOpen(false);
    });
  });
}
itemExpiryInput.addEventListener("input", syncExpiryPresetActive);
itemExpiryInput.addEventListener("change", syncExpiryPresetActive);

document.addEventListener("click", (e) => {
  if (
    expiryPickerPanel &&
    !expiryPickerPanel.classList.contains("hidden") &&
    expiryCombo &&
    !expiryCombo.contains(e.target) &&
    e.target !== itemExpiryInput
  ) {
    setExpiryPickerOpen(false);
  }
});

aiPrefChips.querySelectorAll(".ai-chip").forEach((chip) => {
  chip.addEventListener("click", () => chip.classList.toggle("active"));
});

// 鍵盤 Escape 關閉最上層面板／彈窗
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (cookModal && !cookModal.classList.contains("hidden")) closeCookModal();
  else if (dupModal && !dupModal.classList.contains("hidden")) closeDupModal();
  else if (presetModal && !presetModal.classList.contains("hidden")) closePresetModal();
  else if (aiSettingsModal && !aiSettingsModal.classList.contains("hidden")) closeAiSettingsModal();
  else if (recipeDetailModal && !recipeDetailModal.classList.contains("hidden")) closeRecipeDetailModal();
  else if (quickQtyModal && !quickQtyModal.classList.contains("hidden")) closeQuickQtyModal();
  else if (itemModal && !itemModal.classList.contains("hidden")) {
    if (emojiPickerPanel && !emojiPickerPanel.classList.contains("hidden")) setEmojiPickerOpen(false);
    else if (expiryPickerPanel && !expiryPickerPanel.classList.contains("hidden")) setExpiryPickerOpen(false);
    else closeItemModal();
  } else if (aiInvModal && !aiInvModal.classList.contains("hidden")) closeAiInvModal();
else if (recommendModal && !recommendModal.classList.contains("hidden")) closeRecommendModal();
});

// 雲端手動同步 + 自動切返分頁同步
if (syncNowBtn) {
  syncNowBtn.addEventListener("click", () => {
    if (!isCloudEnabled()) {
      openAiSettingsModal();
      return;
    }
    syncFromCloud({ silent: false, offerImportIfEmpty: true });
  });
}

if (importLocalBtn) {
  importLocalBtn.addEventListener("click", () => importLocalToCloud({ skipConfirm: false }));
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && isCloudEnabled() && Date.now() - lastSyncTimestamp > 3000) {
    syncFromCloud({ silent: true, offerImportIfEmpty: false });
  }
});

// 事件綁定
openAddBtn.addEventListener("click", () => openItemModal(null));
openRecommendBtn.addEventListener("click", openRecommendModal);

recommendModalBackdrop.addEventListener("click", closeRecommendModal);
recommendModalClose.addEventListener("click", closeRecommendModal);

recipeDetailBackdrop.addEventListener("click", closeRecipeDetailModal);
recipeDetailClose.addEventListener("click", closeRecipeDetailModal);

recipeDetailCookBtn.addEventListener("click", () => {
  if (!activeRecipeDetailContext || activeRecipeDetailContext.matchedHave.length === 0) return;
  openCookModal({
    recipe: { name: activeRecipeDetailContext.name },
    have: activeRecipeDetailContext.matchedHave
  });
});

recipeDetailSaveBtn.addEventListener("click", async () => {
  if (!activeRecipeDetailContext || activeRecipeDetailContext.source !== "ai") return;
  const { name, saveIngredients, details } = activeRecipeDetailContext;
  recipeDetailSaveBtn.disabled = true;
  try {
    const nowSaved = await toggleSaveRecipe({ name, ingredients: saveIngredients, details });
    recipeDetailSaveBtn.classList.toggle("is-saved", nowSaved);
    recipeDetailSaveBtn.textContent = nowSaved ? "✓ 已加入食譜" : "☆ 加入食譜";
    if (lastAiResponse) renderAiResponse(lastAiResponse);
  } catch (err) {
    showToast((err && err.message) || "操作失敗，請稍後再試");
  } finally {
    recipeDetailSaveBtn.disabled = false;
  }
});

recipeDetailRemoveBtn.addEventListener("click", async () => {
  if (!activeRecipeDetailContext || activeRecipeDetailContext.source !== "saved" || !activeRecipeDetailContext.recipeId) {
    return;
  }
  const removed = await removeSavedRecipeById(activeRecipeDetailContext.recipeId, recipeDetailRemoveBtn);
  if (removed) closeRecipeDetailModal();
});

aiSettingsBtn.addEventListener("click", openAiSettingsModal);
aiSettingsBackdrop.addEventListener("click", closeAiSettingsModal);
aiSettingsClose.addEventListener("click", closeAiSettingsModal);
aiSettingsCancel.addEventListener("click", closeAiSettingsModal);
aiAskBtn.addEventListener("click", askAiForMeal);

aiSettingsForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const url = FIXED_WORKER_URL.trim().replace(/\/+$/, "");
  const passcode = aiPasscodeInput.value.trim();
  const prevUrl = aiConfig.workerUrl;
  const prevPasscode = aiConfig.passcode;
  aiConfig = { workerUrl: url, passcode };
  saveJson(AI_CONFIG_KEY, aiConfig);
  if (prevUrl !== url) {
    try {
      localStorage.removeItem(CLOUD_SYNCED_KEY);
    } catch (err) {}
  }
  if (prevPasscode !== passcode) {
    clearHouseholdBadge();
  }
  updateAiConfigStatus();
  closeAiSettingsModal();
  await syncFromCloud({ silent: false, offerImportIfEmpty: true });
});

aiClearBtn.addEventListener("click", () => {
  aiConfig = { workerUrl: FIXED_WORKER_URL.trim().replace(/\/+$/, ""), passcode: "" };
  lastAiResponse = null;
  saveLastAiResponse(null);
  clearHouseholdBadge();
  try {
    localStorage.removeItem(AI_CONFIG_KEY);
    localStorage.removeItem(CLOUD_SYNCED_KEY);
  } catch (err) {}
  aiWorkerUrlInput.value = aiConfig.workerUrl;
  aiPasscodeInput.value = "";
  aiResultArea.innerHTML = "";
  aiResultArea.classList.add("hidden");
  updateAiConfigStatus();
  setSyncStatus("未輸入密碼", "err", "請喺「⚙️ 設定」輸入家庭密碼");
  closeAiSettingsModal();
  showToast("已清除家庭密碼");
});

itemModalBackdrop.addEventListener("click", closeItemModal);
itemModalCancel.addEventListener("click", closeItemModal);

dupModalBackdrop.addEventListener("click", closeDupModal);
dupCancelBtn.addEventListener("click", closeDupModal);
dupSeparateBtn.addEventListener("click", () => {
  if (!pendingNewItem || dupSeparateBtn.disabled) return;
  createNewInventorySlot(pendingNewItem, true);
});

managePresetsBtn.addEventListener("click", openPresetModal);
presetModalBackdrop.addEventListener("click", closePresetModal);
presetModalClose.addEventListener("click", closePresetModal);
presetCancelEditBtn.addEventListener("click", resetPresetForm);

cookModalBackdrop.addEventListener("click", closeCookModal);
cookModalCancel.addEventListener("click", closeCookModal);
cookModalConfirm.addEventListener("click", confirmCook);

presetSelect.addEventListener("change", () => {
  const val = presetSelect.value;
  if (val === "") return;
  const preset = presets[Number(val)];
  if (!preset) return;
  itemNameInput.value = preset.name;
  itemCategoryInput.value = normalizeCategoryKey(preset.cat);
  itemUnitInput.value = preset.unit || "份";
  syncUnitSelect(itemUnitInput, itemUnitPreset);
  syncItemQtyStepper();
  categoryTouched = true;
  currentCustomImg = "";
  if (preset.emoji) {
    currentCustomEmoji = preset.emoji;
    itemEmojiInput.value = preset.emoji;
    iconManuallyChanged = true;
    resetRequested = false;
  } else {
    currentCustomEmoji = "";
    itemEmojiInput.value = "";
    iconManuallyChanged = false;
    resetRequested = false;
  }
  updateSubmitLabel();
  renderIconPreview();
});

presetForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = presetNameInput.value.trim();
  const cat = presetCatInput.value;
  const unit = presetUnitInput.value.trim() || "份";
  const emoji = presetEmojiInput.value.trim();
  if (!name) return;

  const editIdx = presetEditIndexInput.value;
  const nextPresets = presets.map((p) => ({ ...p }));
  if (editIdx !== "") {
    const idxNum = Number(editIdx);
    if (Number.isInteger(idxNum) && idxNum >= 0 && idxNum < nextPresets.length) {
      nextPresets[idxNum] = { name, cat, unit, emoji };
    } else {
      nextPresets.push({ name, cat, unit, emoji });
    }
  } else {
    nextPresets.push({ name, cat, unit, emoji });
  }

  presetSaveBtn.disabled = true;
  try {
    if (isCloudEnabled()) {
      const data = await apiRequest("/api/presets", {
        method: "PUT",
        body: { presets: nextPresets }
      });
      applyCloudState(data.state);
    } else {
      presets = nextPresets;
      saveJson(PRESETS_KEY, presets);
      renderPresetOptions();
      renderPresetManagerList();
    }
    resetPresetForm();
    showToast(editIdx !== "" ? `已更新常用「${name}」` : `已新增常用「${name}」`);
  } catch (err) {
    showToast((err && err.message) || "儲存常用食材失敗");
  } finally {
    presetSaveBtn.disabled = false;
  }
});

presetResetDefaultsBtn.addEventListener("click", async () => {
  if (!confirm("確定恢復預設常用食材清單？（唔會影響你雪櫃入面嘅庫存）")) return;
  const nextPresets = DEFAULT_PRESETS.map((p) => ({ ...p }));
  presetResetDefaultsBtn.disabled = true;
  try {
    if (isCloudEnabled()) {
      const data = await apiRequest("/api/presets", {
        method: "PUT",
        body: { presets: nextPresets }
      });
      applyCloudState(data.state);
    } else {
      presets = nextPresets;
      saveJson(PRESETS_KEY, presets);
      renderPresetOptions();
      renderPresetManagerList();
    }
    resetPresetForm();
    showToast("已恢復預設常用食材清單");
  } catch (err) {
    showToast((err && err.message) || "重設失敗");
  } finally {
    presetResetDefaultsBtn.disabled = false;
  }
});

itemCategoryInput.addEventListener("change", () => {
  categoryTouched = true;
  updateSubmitLabel();
  if (!iconManuallyChanged) renderIconPreview();
});

itemNameInput.addEventListener("input", () => {
  if (!categoryTouched && !itemIdInput.value) {
    const guess = detectCategoryByName(itemNameInput.value.trim());
    if (guess) {
      itemCategoryInput.value = guess;
      updateSubmitLabel();
    }
  }
  if (!iconManuallyChanged) renderIconPreview();
});

itemEmojiInput.addEventListener("input", () => {
  const val = itemEmojiInput.value.trim();
  currentCustomEmoji = val;
  if (val) {
    currentCustomImg = "";
    resetRequested = false;
  }
  iconManuallyChanged = true;
  renderIconPreview();
});

itemImgInput.addEventListener("change", () => {
  const file = itemImgInput.files && itemImgInput.files[0];
  if (!file) return;
  compressImageToDataUrl(file, 96, 0.78)
    .then((dataUrl) => {
      currentCustomImg = dataUrl;
      currentCustomEmoji = "";
      itemEmojiInput.value = "";
      iconManuallyChanged = true;
      resetRequested = false;
      renderIconPreview();
      setEmojiPickerOpen(false);
      showToast("已載入自定圖片！");
    })
    .catch(() => {
      showToast("圖片讀取失敗，請換另一張相試下");
    })
    .finally(() => {
      itemImgInput.value = "";
    });
});

resetIconBtn.addEventListener("click", () => {
  currentCustomEmoji = "";
  currentCustomImg = "";
  itemEmojiInput.value = "";
  iconManuallyChanged = true;
  resetRequested = true;
  renderIconPreview();
});

itemForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = itemIdInput.value;
  const name = itemNameInput.value.trim();
  const category = itemCategoryInput.value;
  const qty = parseFloat(itemQtyInput.value);
  const unit = itemUnitInput.value.trim() || "份";
  const expiry = itemExpiryInput.value;
  if (!name || isNaN(qty) || qty <= 0) return;
  if (!expiry) {
    setExpiryPickerOpen(true);
    showToast("請先揀到期日");
    return;
  }

  const iconFields = {
    customEmoji: currentCustomEmoji,
    customImg: currentCustomImg,
    useBuiltInIcon: resetRequested
  };
  const rememberIcon = rememberIconChk.checked;

  if (id) {
    const idx = inventory.findIndex((x) => x.id === id);
    if (idx === -1) {
      closeItemModal();
      return;
    }
    const prev = inventory[idx];
    const updatedItem = { ...prev, name, category, qty: roundQty(qty), unit, expiry, ...iconFields };

    itemSubmitBtn.disabled = true;
    try {
      if (isCloudEnabled()) {
        const data = await apiRequest(`/api/items/${encodeURIComponent(id)}`, {
          method: "PUT",
          body: { item: updatedItem }
        });
        applyCloudState(data.state);
      } else {
        inventory[idx] = updatedItem;
        const savedOk = saveJson(STORAGE_KEY, inventory, "儲存空間已滿，請縮減自定圖片數量");
        if (!savedOk) {
          inventory[idx] = prev;
          return;
        }
        renderFridge();
        renderRecommendations();
        if (lastAiResponse) renderAiResponse(lastAiResponse);
      }
      const iconOk = rememberIcon
        ? await applyRememberIcon(name, currentCustomImg, currentCustomEmoji, resetRequested)
        : true;
      showToast(iconOk ? `已更新「${name}」` : `已更新「${name}」，但記住公仔失敗`);
      closeItemModal();
    } catch (err) {
      showToast((err && err.message) || "更新失敗，請稍後再試");
    } finally {
      itemSubmitBtn.disabled = false;
    }
    return;
  }

  const payload = { name, category, qty: roundQty(qty), unit, expiry, ...iconFields, rememberIcon };
  const matches = findDuplicateItems(name);
  if (matches.length > 0) {
    pendingNewItem = payload;
    openDupModal(payload, matches);
    return;
  }

  await createNewInventorySlot(payload, false);
});

deleteItemBtn.addEventListener("click", async () => {
  const id = itemIdInput.value;
  if (!id) return;
  deleteItemBtn.disabled = true;
  try {
    if (isCloudEnabled()) {
      const data = await apiRequest(`/api/items/${encodeURIComponent(id)}`, {
        method: "DELETE"
      });
      applyCloudState(data.state);
    } else {
      inventory = inventory.filter((x) => x.id !== id);
      saveJson(STORAGE_KEY, inventory);
      renderFridge();
      renderRecommendations();
      if (lastAiResponse) renderAiResponse(lastAiResponse);
    }
    closeItemModal();
    showToast("已從庫存拎走");
  } catch (err) {
    showToast((err && err.message) || "刪除失敗，請稍後再試");
  } finally {
    deleteItemBtn.disabled = false;
  }
});

// AI 設定與呼叫
function loadAiConfig() {
  const saved = loadJson(AI_CONFIG_KEY, {});
  const passcode = saved && typeof saved === "object"
    ? String(saved.passcode || "").trim()
    : "";
  return {
    workerUrl: FIXED_WORKER_URL.trim().replace(/\/+$/, ""),
    passcode
  };
}

function loadSavedRecipes() {
  const saved = loadJson(SAVED_RECIPES_KEY, []);
  return Array.isArray(saved) ? saved : [];
}

function updateAiConfigStatus() {
  if (!aiConfigStatus) return;
  if (aiConfig.workerUrl) {
    aiConfigStatus.textContent = "✅ 已連接家庭雲端 Worker";
    aiConfigStatus.classList.add("ready");
  } else {
    aiConfigStatus.textContent = "未設定 Worker 網址，請先撳右上角「⚙️ 設定」貼上你嘅網址";
    aiConfigStatus.classList.remove("ready");
  }
}

function openAiSettingsModal() {
  aiWorkerUrlInput.value = aiConfig.workerUrl || "";
  aiPasscodeInput.value = aiConfig.passcode || "";
  aiSettingsModal.classList.remove("hidden");
  updateBodyModalLock();
}

function closeAiSettingsModal() {
  aiSettingsModal.classList.add("hidden");
  updateBodyModalLock();
}

function showAiError(msg) {
  aiResultArea.innerHTML = "";
  const banner = buildExpiredBanner();
  if (banner) aiResultArea.appendChild(banner);
  const box = document.createElement("div");
  box.className = "ai-error";
  box.textContent = msg;
  aiResultArea.appendChild(box);
  aiResultArea.classList.remove("hidden");
}

function getSelectedAiPrefs() {
  return [...aiPrefChips.querySelectorAll(".ai-chip.active")].map((b) => b.dataset.pref);
}

function getExpiredInventoryItems() {
  return inventory
    .filter((i) => {
      const d = daysUntil(i.expiry);
      return Number.isFinite(d) && d < 0;
    })
    .map((i) => ({ item: i, days: daysUntil(i.expiry) }))
    .sort((a, b) => a.days - b.days);
}

function buildExpiredBanner() {
  const expiredList = getExpiredInventoryItems();
  if (expiredList.length === 0) return null;
  const banner = document.createElement("div");
  banner.className = "ai-expired-banner";
  const detail = expiredList
    .map(({ item, days }) => `${item.name}（已過期 ${Math.abs(days)} 日）`)
    .join("、");
  banner.textContent = `⚠️ 雪櫃有 ${expiredList.length} 樣食材已過期：${detail}`;
  return banner;
}

function extractJsonRecipesFromString(rawText) {
  if (typeof rawText !== "string") return null;
  const cleaned = rawText
    .replace(/^\uFEFF/, "")
    .replace(/[\u200B-\u200D]/g, "")
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .trim()
    .replace(/^\x60{3}(?:json)?\s*/i, "")
    .replace(/\s*\x60{3}$/i, "")
    .trim();

  function tryParseObj(str) {
    try {
      const obj = JSON.parse(str);
      if (obj && typeof obj === "object" && Array.isArray(obj.recipes)) {
        return obj;
      }
      if (typeof obj === "string") {
        const nested = JSON.parse(obj);
        if (nested && typeof nested === "object" && Array.isArray(nested.recipes)) {
          return nested;
        }
      }
    } catch (err) {}
    return null;
  }

  const direct = tryParseObj(cleaned);
  if (direct) return direct;

  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start > -1 && end > start) {
    const sliced = cleaned.slice(start, end + 1);
    const fromSlice = tryParseObj(sliced);
    if (fromSlice) return fromSlice;
    const noTrailingComma = sliced.replace(/,\s*([}\]])/g, "$1");
    const fromFixed = tryParseObj(noTrailingComma);
    if (fromFixed) return fromFixed;
  }
  return null;
}

function parseAiRecipesPayload(data) {
  if (!data) return null;
  if (typeof data === "string") return extractJsonRecipesFromString(data);
  if (data.data && typeof data.data === "object" && Array.isArray(data.data.recipes)) {
    return data.data;
  }
  if (Array.isArray(data.recipes)) return data;
  if (typeof data.data === "string") {
    const parsedData = extractJsonRecipesFromString(data.data);
    if (parsedData) return parsedData;
  }
  if (typeof data.raw === "string") {
    const parsedRaw = extractJsonRecipesFromString(data.raw);
    if (parsedRaw) return parsedRaw;
  }
  return null;
}

async function toggleSaveRecipe({ name, ingredients, details }) {
  const cleanName = String(name || "").trim();
  if (!cleanName) return false;
  const key = normalizeRecipeKey(cleanName);
  const existing = savedRecipes.find((r) => normalizeRecipeKey(r.name) === key);

  if (existing) {
    if (isCloudEnabled()) {
      const data = await apiRequest(`/api/recipes/${encodeURIComponent(existing.id)}`, {
        method: "DELETE"
      });
      applyCloudState(data.state);
    } else {
      savedRecipes = savedRecipes.filter((r) => r.id !== existing.id);
      saveJson(SAVED_RECIPES_KEY, savedRecipes);
      renderRecommendations();
      refreshOpenRecipeDetailModal();
    }
    showToast(`已從我嘅食譜移除「${cleanName}」`);
    return false;
  }

  const normalizedDetails = details || normalizeRecipeDetails({});
  const newRecipe = {
    id: `sr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    ingredients: Array.isArray(ingredients)
      ? ingredients.map((ing) => ({ name: extractIngName(ing), qty: Number(ing.qty) || 1 })).filter((i) => i.name)
      : [],
    summary: normalizedDetails.summary,
    cookTime: normalizedDetails.cookTime,
    servings: normalizedDetails.servings,
    difficulty: normalizedDetails.difficulty,
    detailedIngredients: normalizedDetails.detailedIngredients,
    seasonings: normalizedDetails.seasonings,
    steps: normalizedDetails.steps,
    tips: normalizedDetails.tips,
    savedAt: new Date().toISOString()
  };

  if (isCloudEnabled()) {
    const data = await apiRequest("/api/recipes", {
      method: "POST",
      body: { recipe: newRecipe }
    });
    applyCloudState(data.state);
  } else {
    savedRecipes.unshift(newRecipe);
    saveJson(SAVED_RECIPES_KEY, savedRecipes);
    renderRecommendations();
    refreshOpenRecipeDetailModal();
  }
  showToast(`已加入「${cleanName}」同詳細煮法到我嘅食譜！`);
  return true;
}

async function removeSavedRecipeById(id, btnEl) {
  const target = savedRecipes.find((r) => r.id === id);
  if (!target) return false;
  if (!confirm(`確定從我嘅食譜移除「${target.name}」？`)) return false;
  if (btnEl) btnEl.disabled = true;
  try {
    if (isCloudEnabled()) {
      const data = await apiRequest(`/api/recipes/${encodeURIComponent(id)}`, {
        method: "DELETE"
      });
      applyCloudState(data.state);
    } else {
      savedRecipes = savedRecipes.filter((r) => r.id !== id);
      saveJson(SAVED_RECIPES_KEY, savedRecipes);
      renderRecommendations();
      if (lastAiResponse) renderAiResponse(lastAiResponse);
    }
    showToast(`已移除「${target.name}」`);
    return true;
  } catch (err) {
    showToast((err && err.message) || "移除食譜失敗");
    return false;
  } finally {
    if (btnEl) btnEl.disabled = false;
  }
}

async function askAiForMeal() {
  if (!aiConfig.workerUrl) {
    showToast("先填好 Cloudflare Worker 網址！");
    openAiSettingsModal();
    return;
  }

  const note = aiNoteInput.value.trim();
  const items = [...inventory]
    .sort(compareExpiry)
    .slice(0, 60)
    .map((i) => {
      const entry = {
        name: i.name,
        qty: i.qty,
        unit: i.unit || "份",
        category: shelfKeyToLabel(getShelfKey(i)),
        expiry: i.expiry || ""
      };
      const days = daysUntil(i.expiry);
      if (Number.isFinite(days)) entry.daysLeft = days;
      return entry;
    });

  if (!note && items.length === 0) {
    showAiError("雪櫃暫時冇食材。可以喺備註欄直接打想搵嘅菜式，或者先按 Memo 紙記低幾樣料再問 AI 啦！");
    return;
  }

  aiAskBtn.disabled = true;
  aiAskBtn.textContent = "諗緊點配搭中…";
  aiResultArea.innerHTML = "";
  const loading = document.createElement("div");
  loading.className = "ai-loading";
  loading.textContent = items.length === 0
    ? "AI 幫你搵緊食譜同詳細煮法，稍等幾秒…"
    : note
      ? "AI 睇緊你嘅要求同雪櫃，稍等幾秒…"
      : "AI 睇緊你雪櫃啲餸同到期日，稍等幾秒…";
  aiResultArea.appendChild(loading);
  aiResultArea.classList.remove("hidden");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45000);

  try {
    const headers = { "Content-Type": "application/json" };
    if (aiConfig.passcode) headers["X-App-Passcode"] = aiConfig.passcode;

    const res = await fetch(aiConfig.workerUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        items,
        preferences: getSelectedAiPrefs(),
        note
      }),
      signal: controller.signal
    });

    let data = null;
    try {
      data = await res.json();
    } catch (err) {
      data = null;
    }

    if (!res.ok) {
      if (res.status === 401) clearHouseholdBadge();
      let msg = (data && data.error) || `請求失敗（HTTP ${res.status}），請檢查 Worker 設定或 CORS`;
      if (res.status === 429) {
        msg += "（免費模型暫時限速，等幾秒再試一次）";
      }
      showAiError(msg);
      return;
    }

    lastAiResponse = data;
    saveLastAiResponse(data);
    renderAiResponse(data);
  } catch (err) {
    if (err && err.name === "AbortError") {
      showAiError("等太耐超時咗（超過 45 秒），請再試一次。");
    } else {
      showAiError("連唔到 Cloudflare Worker，請檢查網址、網絡或 Worker 嘅 ALLOWED_ORIGIN 設定。");
    }
  } finally {
    clearTimeout(timer);
    aiAskBtn.disabled = false;
    aiAskBtn.textContent = "✨ 問 AI";
  }
}

function buildRecipeBadges({ dueTodayHits, expiringHits, expiredHits }) {
  const soonOnlyHits = expiringHits - dueTodayHits;
  if (dueTodayHits <= 0 && soonOnlyHits <= 0 && expiredHits <= 0) return null;

  const badgeGroup = document.createElement("div");
  badgeGroup.className = "ai-badge-group";

  if (dueTodayHits > 0) {
    const todayBadge = document.createElement("span");
    todayBadge.className = "badge badge-today";
    todayBadge.textContent = `今日到期 x${dueTodayHits}`;
    badgeGroup.appendChild(todayBadge);
  }
  if (soonOnlyHits > 0) {
    const urgentBadge = document.createElement("span");
    urgentBadge.className = "badge badge-accent";
    urgentBadge.textContent = `清快到期 x${soonOnlyHits}`;
    badgeGroup.appendChild(urgentBadge);
  }
  if (expiredHits > 0) {
    const expBadge = document.createElement("span");
    expBadge.className = "badge badge-expired";
    expBadge.textContent = `已過期 x${expiredHits}`;
    badgeGroup.appendChild(expBadge);
  }
  return badgeGroup;
}

function buildCardHintRow(details) {
  const hint = document.createElement("div");
  hint.className = "recipe-card-hint";

  const actionText = document.createElement("span");
  actionText.textContent = details.steps.length > 0 ? "📖 撳卡片睇詳細煮法" : "📖 撳卡片睇詳情";
  hint.appendChild(actionText);

  if (details.cookTime) {
    const metaSpan = document.createElement("span");
    metaSpan.className = "recipe-card-meta";
    metaSpan.textContent = `⏱️ ${details.cookTime}`;
    hint.appendChild(metaSpan);
  }
  return hint;
}

function attachCardClick(card, onOpen) {
  card.classList.add("is-clickable");
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    onOpen();
  });
  card.addEventListener("keydown", (e) => {
    if (e.target.closest("button")) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  });
}

function evaluateAiRecipeCard(r, originalIndex = 0) {
  const recipeName = String(r.name || r.title || "AI 建議菜式").trim();
  const details = normalizeRecipeDetails(r);

  let rawUseList = details.useIngredients.filter((s) => !isUntrackedSeasoning(s));
  let rawMissList = details.missing.filter((s) => !isUntrackedSeasoning(s));
  if (rawUseList.length === 0 && rawMissList.length === 0 && details.detailedIngredients.length > 0) {
    rawUseList = details.detailedIngredients.filter((s) => !isUntrackedSeasoning(s));
  }

  const seenIds = new Set();
  const matchedHave = [];
  const matchedNormNames = new Set();
  const missByNorm = new Map();
  let dueTodayHits = 0;
  let expiringHits = 0;
  let expiredHits = 0;

  function addMatchedItem(matched) {
    if (!matched || seenIds.has(matched.id)) return;
    seenIds.add(matched.id);
    matchedNormNames.add(normalizeFoodText(matched.name));
    const days = daysUntil(matched.expiry);
    if (Number.isFinite(days) && days < 0) expiredHits++;
    else if (Number.isFinite(days) && days === 0) dueTodayHits++;
    if (Number.isFinite(days) && days >= 0 && days <= 3) expiringHits++;
    matchedHave.push({ name: matched.name, qty: 1, matched, days });
  }

  function addMissCandidate(label, expiredDays) {
    const cleanLabel = String(label || "").trim();
    if (!cleanLabel || isUntrackedSeasoning(cleanLabel)) return;
    const norm = normalizeFoodText(stripIngredientMeta(cleanLabel) || cleanLabel);
    if (!norm || matchedNormNames.has(norm)) return;
    const prev = missByNorm.get(norm);
    if (!prev) {
      missByNorm.set(norm, { label: cleanLabel, expiredDays: Number.isFinite(expiredDays) ? expiredDays : null });
    } else if (prev.expiredDays === null && Number.isFinite(expiredDays)) {
      prev.label = cleanLabel;
      prev.expiredDays = expiredDays;
    }
  }

  rawUseList.forEach((ingName) => {
    const baseName = stripIngredientMeta(ingName) || ingName;
    const matched = matchInventoryItem(baseName);
    if (matched) addMatchedItem(matched);
    else addMissCandidate(ingName, null);
  });

  rawMissList.forEach((ingName) => {
    const baseName = stripIngredientMeta(ingName) || ingName;
    const exactInv = findExactInventoryMatch(baseName);
    if (exactInv) {
      const exactDays = daysUntil(exactInv.expiry);
      if (!Number.isFinite(exactDays) || exactDays >= 0) {
        addMatchedItem(exactInv);
        return;
      }
      addMissCandidate(exactInv.name, exactDays);
      return;
    }
    addMissCandidate(ingName, null);
  });

  const missList = [...missByNorm.values()].filter(
    (m) => !matchedNormNames.has(normalizeFoodText(stripIngredientMeta(m.label) || m.label))
  );
  const expiredMiss = missList.filter((m) => Number.isFinite(m.expiredDays) && m.expiredDays < 0);

  const saveIngredients = [];
  const seenSaveNorm = new Set();
  [...matchedHave.map((h) => h.name), ...missList.map((m) => m.label)].forEach((n) => {
    const clean = String(n || "").trim();
    if (!clean || isUntrackedSeasoning(clean)) return;
    const norm = normalizeFoodText(stripIngredientMeta(clean) || clean);
    if (!norm || seenSaveNorm.has(norm)) return;
    seenSaveNorm.add(norm);
    saveIngredients.push({ name: clean, qty: 1 });
  });

  return {
    r,
    recipeName,
    details,
    originalIndex,
    matchedHave,
    missList,
    saveIngredients,
    dueTodayHits,
    expiringHits,
    expiredHits,
    expiredMiss
  };
}

function clearAiResult() {
  lastAiResponse = null;
  saveLastAiResponse(null);
  aiResultArea.innerHTML = "";
  aiResultArea.classList.add("hidden");
}

function buildAiResultToolbar(labelText = "AI 建議（本機保留）") {
  const bar = document.createElement("div");
  bar.className = "ai-result-toolbar";

  const label = document.createElement("span");
  label.className = "ai-result-label";
  label.textContent = labelText;

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className = "ai-clear-result-btn";
  clearBtn.textContent = "✕ 清除建議";
  clearBtn.addEventListener("click", () => {
    clearAiResult();
    showToast("已清除 AI 建議");
  });

  bar.appendChild(label);
  bar.appendChild(clearBtn);
  return bar;
}

function renderAiResponse(data) {
  aiResultArea.innerHTML = "";
  if (!data) {
    aiResultArea.classList.add("hidden");
    return;
  }

  aiResultArea.appendChild(buildAiResultToolbar());

  const expiredBanner = buildExpiredBanner();
  if (expiredBanner) aiResultArea.appendChild(expiredBanner);

  const payload = parseAiRecipesPayload(data);
  if (payload && Array.isArray(payload.recipes)) {
    if (payload.recipes.length === 0) {
      const empty = document.createElement("div");
      empty.className = "ai-raw-text";
      empty.textContent = "今次 AI 未有回傳菜式，請再撳一次試下！";
      aiResultArea.appendChild(empty);
      aiResultArea.classList.remove("hidden");
      return;
    }

    const evaluatedCards = payload.recipes.map((r, idx) => evaluateAiRecipeCard(r, idx));
    evaluatedCards.sort((a, b) => {
      if (b.dueTodayHits !== a.dueTodayHits) return b.dueTodayHits - a.dueTodayHits;
      if (b.expiringHits !== a.expiringHits) return b.expiringHits - a.expiringHits;
      if (a.expiredHits !== b.expiredHits) return a.expiredHits - b.expiredHits;
      return a.originalIndex - b.originalIndex;
    });

    evaluatedCards.forEach((ev) => {
      const { recipeName, details, matchedHave, missList, saveIngredients, dueTodayHits, expiringHits, expiredHits, expiredMiss } = ev;
      const card = document.createElement("div");
      const stateClass = dueTodayHits > 0
        ? "due-today"
        : expiringHits > 0
          ? "urgent"
          : (expiredHits > 0 || expiredMiss.length > 0)
            ? "has-expired"
            : "";
      card.className = `recipe-card ai-recipe-card ${stateClass}`;

      const top = document.createElement("div");
      top.className = "recipe-top";

      const title = document.createElement("h3");
      title.textContent = recipeName;
      top.appendChild(title);

      const badgeGroup = buildRecipeBadges({ dueTodayHits, expiringHits, expiredHits });
      if (badgeGroup) top.appendChild(badgeGroup);
      card.appendChild(top);

      const haveText = matchedHave.length
        ? matchedHave.map((h) => `${h.name}${formatExpiryTag(h.days)}`).join("、")
        : "未有相符庫存";
      const missText = missList.length
        ? missList.map((m) => (
          Number.isFinite(m.expiredDays) && m.expiredDays < 0
            ? `${m.label}（已過期 ${Math.abs(m.expiredDays)} 日）`
            : m.label
        )).join("、")
        : "-";

      const haveLine = document.createElement("div");
      haveLine.className = "ing-group ing-have";
      const haveStrong = document.createElement("strong");
      haveStrong.textContent = "現有：";
      haveLine.appendChild(haveStrong);
      haveLine.appendChild(document.createTextNode(haveText));
      card.appendChild(haveLine);

      const missLine = document.createElement("div");
      missLine.className = "ing-group ing-miss";
      const missStrong = document.createElement("strong");
      missStrong.textContent = "缺少：";
      missLine.appendChild(missStrong);
      missLine.appendChild(document.createTextNode(missText));
      card.appendChild(missLine);

      card.appendChild(buildCardHintRow(details));

      const actions = document.createElement("div");
      actions.className = "recipe-actions";

      const cookBtn = document.createElement("button");
      cookBtn.type = "button";
      cookBtn.className = "btn btn-primary btn-sm recipe-cook-btn";
      cookBtn.disabled = matchedHave.length === 0;
      cookBtn.textContent = matchedHave.length > 0 ? "就煮呢味（扣庫存）" : "暫時冇對應食材可扣";
      cookBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (matchedHave.length === 0) return;
        openCookModal({ recipe: { name: recipeName }, have: matchedHave });
      });

      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "btn btn-secondary btn-sm btn-save-recipe";
      const syncSaveBtn = (saved) => {
        saveBtn.classList.toggle("is-saved", saved);
        saveBtn.textContent = saved ? "✓ 已加入食譜" : "☆ 加入食譜";
      };
      syncSaveBtn(isRecipeSaved(recipeName));
      saveBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        saveBtn.disabled = true;
        try {
          const nowSaved = await toggleSaveRecipe({ name: recipeName, ingredients: saveIngredients, details });
          syncSaveBtn(nowSaved);
        } catch (err) {
          showToast((err && err.message) || "操作失敗，請稍後再試");
        } finally {
          saveBtn.disabled = false;
        }
      });

      actions.appendChild(cookBtn);
      actions.appendChild(saveBtn);
      card.appendChild(actions);

      attachCardClick(card, () => openRecipeDetailModal(buildContextFromAi(ev)));
      aiResultArea.appendChild(card);
    });
  } else {
    const rawBox = document.createElement("div");
    rawBox.className = "ai-raw-text";
    rawBox.textContent = String((data && data.raw) || "收到空內容");
    aiResultArea.appendChild(rawBox);
  }

  aiResultArea.classList.remove("hidden");
}

// 食譜詳細煮法彈窗
function buildContextFromAi(ev) {
  return {
    source: "ai",
    recipeId: null,
    rawRecipe: ev.r,
    name: ev.recipeName,
    details: ev.details,
    matchedHave: ev.matchedHave,
    missList: ev.missList,
    saveIngredients: ev.saveIngredients,
    dueTodayHits: ev.dueTodayHits,
    expiringHits: ev.expiringHits,
    expiredHits: ev.expiredHits
  };
}

function buildContextFromSaved(ev) {
  return {
    source: "saved",
    recipeId: ev.recipe.id,
    rawRecipe: ev.recipe,
    name: ev.recipe.name,
    details: normalizeRecipeDetails(ev.recipe),
    matchedHave: ev.have,
    missList: ev.missing.map((m) => ({ label: m.name, expiredDays: null })),
    saveIngredients: Array.isArray(ev.recipe.ingredients) ? ev.recipe.ingredients : [],
    dueTodayHits: ev.dueTodayHits,
    expiringHits: ev.expiringHits,
    expiredHits: ev.expiredHits
  };
}

function openRecipeDetailModal(ctx) {
  activeRecipeDetailContext = ctx;
  renderRecipeDetailContent(ctx);
  recipeDetailModal.classList.remove("hidden");
  updateBodyModalLock();
}

function closeRecipeDetailModal() {
  activeRecipeDetailContext = null;
  recipeDetailModal.classList.add("hidden");
  updateBodyModalLock();
}

function refreshOpenRecipeDetailModal() {
  if (!recipeDetailModal || recipeDetailModal.classList.contains("hidden") || !activeRecipeDetailContext) return;
  const ctx = activeRecipeDetailContext;
  if (ctx.source === "saved") {
    const found = savedRecipes.find((r) => r.id === ctx.recipeId);
    if (!found) {
      closeRecipeDetailModal();
      return;
    }
    activeRecipeDetailContext = buildContextFromSaved(evaluateSavedRecipe(found));
    renderRecipeDetailContent(activeRecipeDetailContext);
  } else if (ctx.source === "ai" && ctx.rawRecipe) {
    activeRecipeDetailContext = buildContextFromAi(evaluateAiRecipeCard(ctx.rawRecipe, 0));
    renderRecipeDetailContent(activeRecipeDetailContext);
  }
}

function renderRecipeDetailContent(ctx) {
  const { source, name, details, matchedHave, missList, dueTodayHits, expiringHits, expiredHits } = ctx;
  recipeDetailTitle.textContent = name;
  recipeDetailBadges.innerHTML = "";
  const badges = buildRecipeBadges({ dueTodayHits, expiringHits, expiredHits });
  if (badges) {
    while (badges.firstChild) recipeDetailBadges.appendChild(badges.firstChild);
  }

  recipeDetailBody.innerHTML = "";

  // Meta Chips
  const metaRow = document.createElement("div");
  metaRow.className = "recipe-meta-row";
  if (details.cookTime) {
    const chip = document.createElement("span");
    chip.className = "recipe-meta-chip";
    chip.textContent = `⏱️ ${details.cookTime}`;
    metaRow.appendChild(chip);
  }
  if (details.servings) {
    const chip = document.createElement("span");
    chip.className = "recipe-meta-chip";
    chip.textContent = `🍽️ ${details.servings}`;
    metaRow.appendChild(chip);
  }
  if (details.difficulty) {
    const chip = document.createElement("span");
    chip.className = "recipe-meta-chip";
    chip.textContent = `🔥 ${details.difficulty}`;
    metaRow.appendChild(chip);
  }
  if (metaRow.childNodes.length > 0) recipeDetailBody.appendChild(metaRow);

  // 簡介
  if (details.summary) {
    const summaryEl = document.createElement("p");
    summaryEl.className = "recipe-detail-summary";
    summaryEl.textContent = details.summary;
    recipeDetailBody.appendChild(summaryEl);
  }

  // 雪櫃食材配對狀況
  const ingSec = document.createElement("section");
  ingSec.className = "recipe-detail-section";
  const ingH = document.createElement("h4");
  ingH.textContent = "🧊 雪櫃食材對照";
  ingSec.appendChild(ingH);

  const chipWrap = document.createElement("div");
  chipWrap.className = "recipe-ing-chips";

  matchedHave.forEach((h) => {
    const chip = document.createElement("span");
    let tone = "is-have";
    if (Number.isFinite(h.days) && h.days < 0) tone = "is-expired";
    else if (Number.isFinite(h.days) && h.days === 0) tone = "is-today";
    else if (Number.isFinite(h.days) && h.days <= 3) tone = "is-soon";
    chip.className = `recipe-ing-chip ${tone}`;
    chip.textContent = `✓ ${h.name}${formatExpiryTag(h.days)}`;
    chipWrap.appendChild(chip);
  });

  missList.forEach((m) => {
    const chip = document.createElement("span");
    const isExp = Number.isFinite(m.expiredDays) && m.expiredDays < 0;
    chip.className = `recipe-ing-chip ${isExp ? "is-expired" : "is-miss"}`;
    chip.textContent = isExp
      ? `⚠ ${m.label}（已過期 ${Math.abs(m.expiredDays)} 日）`
      : `缺少：${m.label}`;
    chipWrap.appendChild(chip);
  });

  if (chipWrap.childNodes.length === 0) {
    const emptyIng = document.createElement("p");
    emptyIng.className = "recipe-seasoning-list";
    emptyIng.textContent = "暫無對應食材資料";
    ingSec.appendChild(emptyIng);
  } else {
    ingSec.appendChild(chipWrap);
  }
  recipeDetailBody.appendChild(ingSec);

  // 詳細份量與材料清單
  const hasRichAmounts = details.detailedIngredients.some((line) => /\d|半|適量|少許|湯匙|茶匙|克|個|隻|條|塊|片|包|盒/.test(line));
  if (details.detailedIngredients.length > 0 && hasRichAmounts) {
    const amtSec = document.createElement("section");
    amtSec.className = "recipe-detail-section";
    const amtH = document.createElement("h4");
    amtH.textContent = "📋 材料與份量";
    amtSec.appendChild(amtH);

    const amtText = document.createElement("p");
    amtText.className = "recipe-seasoning-list";
    amtText.textContent = details.detailedIngredients.join("、");
    amtSec.appendChild(amtText);
    recipeDetailBody.appendChild(amtSec);
  }

  // 調味料
  if (details.seasonings.length > 0) {
    const sSec = document.createElement("section");
    sSec.className = "recipe-detail-section";
    const sH = document.createElement("h4");
    sH.textContent = "🧂 調味料";
    sSec.appendChild(sH);

    const sText = document.createElement("p");
    sText.className = "recipe-seasoning-list";
    sText.textContent = details.seasonings.join("、");
    sSec.appendChild(sText);
    recipeDetailBody.appendChild(sSec);
  }

  // 煮法步驟
  const stepSec = document.createElement("section");
  stepSec.className = "recipe-detail-section";
  const stepH = document.createElement("h4");
  stepH.textContent = "👩‍🍳 煮法步驟";
  stepSec.appendChild(stepH);

  if (details.steps.length > 0) {
    const ol = document.createElement("ol");
    ol.className = "recipe-steps-list";
    details.steps.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      ol.appendChild(li);
    });
    stepSec.appendChild(ol);
  } else {
    const empty = document.createElement("div");
    empty.className = "recipe-steps-empty";
    empty.textContent = source === "saved"
      ? "呢個係舊版收藏或未包含煮法步驟。下次問 AI 重新收藏就會連步驟一齊儲存！"
      : "暫未收到呢味菜嘅煮法步驟，請確認 Cloudflare Worker 有回傳 steps 欄位。";
    stepSec.appendChild(empty);
  }
  recipeDetailBody.appendChild(stepSec);

  // 小貼士
  if (details.tips.length > 0) {
    const tipSec = document.createElement("section");
    tipSec.className = "recipe-detail-section";
    const tipH = document.createElement("h4");
    tipH.textContent = "💡 小貼士";
    tipSec.appendChild(tipH);

    const tipBox = document.createElement("div");
    tipBox.className = "recipe-tip-box";
    tipBox.textContent = details.tips.join("\n");
    tipSec.appendChild(tipBox);
    recipeDetailBody.appendChild(tipSec);
  }

  // Footer 按鈕同步
  recipeDetailCookBtn.disabled = matchedHave.length === 0;
  recipeDetailCookBtn.textContent = matchedHave.length > 0 ? "就煮呢味（扣庫存）" : "暫時冇對應食材可扣";

  if (source === "saved") {
    recipeDetailSaveBtn.classList.add("hidden");
    recipeDetailRemoveBtn.classList.remove("hidden");
    recipeDetailRemoveBtn.disabled = false;
  } else {
    recipeDetailRemoveBtn.classList.add("hidden");
    recipeDetailSaveBtn.classList.remove("hidden");
    recipeDetailSaveBtn.disabled = false;
    const saved = isRecipeSaved(name);
    recipeDetailSaveBtn.classList.toggle("is-saved", saved);
    recipeDetailSaveBtn.textContent = saved ? "✓ 已加入食譜" : "☆ 加入食譜";
  }
}

async function applyRememberIcon(name, customImg, customEmoji, useBuiltInIcon) {
  let iconPayload = undefined;
  if (isSafeDataImage(customImg)) {
    iconPayload = { type: "img", value: customImg };
  } else if (customEmoji) {
    iconPayload = { type: "emoji", value: customEmoji };
  } else if (useBuiltInIcon && Object.prototype.hasOwnProperty.call(customIcons, name)) {
    iconPayload = null;
  } else {
    return true;
  }

  if (isCloudEnabled()) {
    try {
      const data = await apiRequest("/api/custom-icons", {
        method: "PUT",
        body: { name, icon: iconPayload }
      });
      applyCloudState(data.state);
      return true;
    } catch (err) {
      return false;
    }
  }

  const hadKey = Object.prototype.hasOwnProperty.call(customIcons, name);
  const prevIcon = customIcons[name];
  if (iconPayload === null) delete customIcons[name];
  else customIcons[name] = iconPayload;

  const ok = saveJson(CUSTOM_ICONS_KEY, customIcons, "自定圖片太多，儲存空間已滿，請刪除部分舊圖片");
  if (!ok) {
    if (hadKey) customIcons[name] = prevIcon;
    else delete customIcons[name];
  } else {
    renderPresetOptions();
  }
  return ok;
}

// 支援同義詞查重複（如：番茄 / 蕃茄 / 西紅柿）
function findDuplicateItems(name) {
  const key = normalizeFoodText(name) || name.trim().toLowerCase();
  if (!key) return [];
  return inventory
    .filter((x) => {
      const invKey = normalizeFoodText(x.name) || (x.name || "").trim().toLowerCase();
      return invKey === key;
    })
    .sort(compareExpiry);
}

function openDupModal(payload, matches) {
  const hasExactName = matches.some((m) => (m.name || "").trim().toLowerCase() === payload.name.trim().toLowerCase());
  dupModalTitle.textContent = hasExactName
    ? `已經有「${payload.name}」`
    : `已經有相似食材（同屬「${normalizeFoodText(payload.name)}」）`;

  dupModalDesc.textContent = matches.length === 1
    ? "你想直接加落現有數量，定係分開新開一格？"
    : `現有 ${matches.length} 格同名／相似食材，可以揀加落邊一格，或者分開新開一格：`;

  dupExistingList.innerHTML = "";
  matches.forEach((existing) => {
    const card = document.createElement("div");
    card.className = "dup-option-card";

    const head = document.createElement("div");
    head.className = "dup-option-head";

    const iconWrap = document.createElement("div");
    iconWrap.className = "dup-option-icon";
    iconWrap.appendChild(createIconNode(resolveIcon(existing), "", ""));
    head.appendChild(iconWrap);

    const textWrap = document.createElement("div");
    const titleEl = document.createElement("div");
    titleEl.className = "dup-option-title";
    titleEl.textContent = `${existing.name}（${existing.qty} ${existing.unit || "份"}）`;

    const metaEl = document.createElement("div");
    metaEl.className = "dup-option-meta";
    metaEl.textContent = `${shelfKeyToLabel(getShelfKey(existing))}・到期：${existing.expiry}${formatExpiryTag(daysUntil(existing.expiry))}`;
    textWrap.appendChild(titleEl);
    textWrap.appendChild(metaEl);
    head.appendChild(textWrap);
    card.appendChild(head);

    const nextQty = roundQty(Number(existing.qty) + Number(payload.qty));
    const unitLabel = existing.unit || "份";
    const newUnitLabel = payload.unit || "份";

    let expiryNote = `保留原有到期日 ${existing.expiry}`;
    if (!existing.expiry || payload.expiry < existing.expiry) {
      expiryNote = `改用較早到期日 ${payload.expiry}`;
    } else if (payload.expiry > existing.expiry) {
      expiryNote = `保留較早到期日 ${existing.expiry}`;
    }

    const noteEl = document.createElement("div");
    noteEl.className = "dup-option-note";
    noteEl.textContent = `合併後變 ${nextQty} ${unitLabel}・${expiryNote}（保留此格公仔）`;
    card.appendChild(noteEl);

    if (unitLabel !== newUnitLabel) {
      const warnEl = document.createElement("div");
      warnEl.className = "dup-option-warn";
      warnEl.textContent = `⚠️ 單位唔同：現有「${unitLabel}」、新輸入「${newUnitLabel}」`;
      card.appendChild(warnEl);
    }

    const mergeBtn = document.createElement("button");
    mergeBtn.type = "button";
    mergeBtn.className = "btn btn-primary btn-sm dup-merge-btn";
    mergeBtn.textContent = `加落現有數量（變 ×${nextQty} ${unitLabel}）`;
    mergeBtn.addEventListener("click", () => mergeIntoExistingSlot(existing.id, mergeBtn));
    card.appendChild(mergeBtn);

    dupExistingList.appendChild(card);
  });

  dupModal.classList.remove("hidden");
  updateBodyModalLock();
}

function closeDupModal() {
  pendingNewItem = null;
  dupModal.classList.add("hidden");
  updateBodyModalLock();
}

async function createNewInventorySlot(payload, isSeparate) {
  const { name, category, qty, unit, expiry, customEmoji, customImg, useBuiltInIcon, rememberIcon } = payload;
  const newItem = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name,
    category,
    qty: roundQty(qty),
    unit,
    expiry,
    customEmoji,
    customImg,
    useBuiltInIcon
  };

  dupSeparateBtn.disabled = true;
  itemSubmitBtn.disabled = true;
  try {
    if (isCloudEnabled()) {
      const data = await apiRequest("/api/items", {
        method: "POST",
        body: { item: newItem }
      });
      applyCloudState(data.state);
    } else {
      inventory.push(newItem);
      const savedOk = saveJson(STORAGE_KEY, inventory, "儲存空間已滿，請縮減自定圖片數量");
      if (!savedOk) {
        inventory.pop();
        return false;
      }
      renderFridge();
      renderRecommendations();
      if (lastAiResponse) renderAiResponse(lastAiResponse);
    }

    const iconOk = rememberIcon
      ? await applyRememberIcon(name, customImg, customEmoji, useBuiltInIcon)
      : true;

    const place = category === "室溫乾糧" ? "室溫儲物櫃" : "雪櫃";
    const baseMsg = isSeparate ? `已另開一格將「${name}」放入${place}！` : `已將「${name}」放入${place}！`;
    showToast(iconOk ? baseMsg : `${baseMsg}（但記住公仔失敗）`);
    closeDupModal();
    closeItemModal();
    return true;
  } catch (err) {
    showToast((err && err.message) || "新增失敗，請稍後再試");
    return false;
  } finally {
    dupSeparateBtn.disabled = false;
    itemSubmitBtn.disabled = false;
  }
}

async function mergeIntoExistingSlot(targetId, btnEl) {
  if (!pendingNewItem) return;
  const idx = inventory.findIndex((x) => x.id === targetId);
  if (idx === -1) {
    closeDupModal();
    return;
  }

  const prev = inventory[idx];
  const addedQty = roundQty(pendingNewItem.qty);
  const newExpiry = pendingNewItem.expiry || "";
  const rememberPayload = {
    rememberIcon: pendingNewItem.rememberIcon,
    name: pendingNewItem.name,
    customImg: pendingNewItem.customImg,
    customEmoji: pendingNewItem.customEmoji,
    useBuiltInIcon: pendingNewItem.useBuiltInIcon
  };

  if (btnEl) btnEl.disabled = true;
  dupSeparateBtn.disabled = true;
  try {
    if (isCloudEnabled()) {
      const data = await apiRequest(`/api/items/${encodeURIComponent(targetId)}/merge`, {
        method: "POST",
        body: { qty: addedQty, expiry: newExpiry }
      });
      applyCloudState(data.state);
    } else {
      const nextQty = roundQty(Number(prev.qty) + addedQty);
      const nextExpiry = !prev.expiry || (newExpiry && newExpiry < prev.expiry) ? newExpiry : prev.expiry;
      inventory[idx] = { ...prev, qty: nextQty, expiry: nextExpiry };
      const savedOk = saveJson(STORAGE_KEY, inventory, "儲存空間已滿，請縮減自定圖片數量");
      if (!savedOk) {
        inventory[idx] = prev;
        return;
      }
      renderFridge();
      renderRecommendations();
      if (lastAiResponse) renderAiResponse(lastAiResponse);
    }

    const iconOk = rememberPayload.rememberIcon
      ? await applyRememberIcon(
        rememberPayload.name,
        rememberPayload.customImg,
        rememberPayload.customEmoji,
        rememberPayload.useBuiltInIcon
      )
      : true;

    const latest = inventory.find((x) => x.id === targetId);
    const displayQty = latest ? latest.qty : roundQty(Number(prev.qty) + addedQty);
    const unitLabel = (latest && latest.unit) || prev.unit || "份";
    closeDupModal();
    closeItemModal();
    showToast(
      iconOk
        ? `已將 +${addedQty} 併入「${prev.name}」，現共 ${displayQty} ${unitLabel}！`
        : `已併入「${prev.name}」，但記住公仔失敗`
    );
  } catch (err) {
    showToast((err && err.message) || "合併失敗，請稍後再試");
    if (!inventory.some((x) => x.id === targetId)) {
      closeDupModal();
    }
  } finally {
    if (btnEl) btnEl.disabled = false;
    dupSeparateBtn.disabled = false;
  }
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}

function loadPresets() {
  try {
    const raw = localStorage.getItem(PRESETS_KEY);
    if (raw === null) return DEFAULT_PRESETS.map((p) => ({ ...p }));
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_PRESETS.map((p) => ({ ...p }));
  } catch (err) {
    return DEFAULT_PRESETS.map((p) => ({ ...p }));
  }
}

function saveJson(key, data, quotaMsg) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (err) {
    showToast(quotaMsg || "儲存失敗：瀏覽器空間不足");
    return false;
  }
}

function compressImageToDataUrl(file, maxSize, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = maxSize;
        canvas.height = maxSize;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, maxSize, maxSize);
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, 0, 0, maxSize, maxSize);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function renderPresetOptions() {
  presetSelect.innerHTML = "";
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "-- 揀常用食材 --";
  presetSelect.appendChild(placeholder);

  CAT_ORDER.forEach((group) => {
    const matches = [];
    presets.forEach((p, idx) => {
      if (normalizeCategoryKey(p.cat) === group.key) matches.push({ p, idx });
    });
    if (matches.length === 0) return;

    const optgroup = document.createElement("optgroup");
    optgroup.label = group.label;
    matches.forEach(({ p, idx }) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = `${resolvePresetOptionEmoji(p)} ${p.name}`;
      optgroup.appendChild(opt);
    });
    presetSelect.appendChild(optgroup);
  });
}

function openPresetModal() {
  resetPresetForm();
  renderPresetManagerList();
  presetModal.classList.remove("hidden");
  updateBodyModalLock();
}

function closePresetModal() {
  presetModal.classList.add("hidden");
  updateBodyModalLock();
}

function resetPresetForm() {
  presetEditIndexInput.value = "";
  presetNameInput.value = "";
  presetEmojiInput.value = "";
  presetCatInput.value = "蔬果/菌藥";
  presetUnitInput.value = "份";
  syncUnitSelect(presetUnitInput, presetUnitPreset);
  presetSaveBtn.textContent = "新增常用";
  presetCancelEditBtn.classList.add("hidden");
}

function renderPresetManagerList() {
  presetManagerList.innerHTML = "";
  if (presets.length === 0) {
    const empty = document.createElement("div");
    empty.className = "shelf-empty";
    empty.textContent = "未有常用食材，喺上面新增或撳恢復預設啦！";
    presetManagerList.appendChild(empty);
    return;
  }

  presets.forEach((p, idx) => {
    const normalizedCat = normalizeCategoryKey(p.cat);
    const row = document.createElement("div");
    row.className = "preset-item-row";

    const info = document.createElement("div");
    info.className = "preset-item-info";

    const iconWrap = document.createElement("span");
    iconWrap.className = "preset-item-icon";
    const iconObj = p.emoji
      ? { type: "emoji", value: p.emoji }
      : resolveIcon({ name: p.name, category: normalizedCat });
    iconWrap.appendChild(createIconNode(iconObj, "mini-icon-img", ""));
    info.appendChild(iconWrap);

    const textWrap = document.createElement("div");
    textWrap.className = "preset-item-text";
    const nameEl = document.createElement("div");
    nameEl.className = "preset-item-name";
    nameEl.textContent = p.name;
    const metaEl = document.createElement("div");
    metaEl.className = "preset-item-meta";
    metaEl.textContent = `${normalizedCat}・${p.unit || "份"}`;
    textWrap.appendChild(nameEl);
    textWrap.appendChild(metaEl);
    info.appendChild(textWrap);

    const actions = document.createElement("div");
    actions.className = "preset-item-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn-secondary btn-xs";
    editBtn.textContent = "編輯";
    editBtn.addEventListener("click", () => {
      presetEditIndexInput.value = String(idx);
      presetNameInput.value = p.name;
      presetEmojiInput.value = p.emoji || "";
      presetCatInput.value = normalizedCat;
      presetUnitInput.value = p.unit || "份";
      syncUnitSelect(presetUnitInput, presetUnitPreset);
      presetSaveBtn.textContent = "儲存修改";
      presetCancelEditBtn.classList.remove("hidden");
      presetModalBox.scrollTo({ top: 0, behavior: "smooth" });
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-danger btn-xs";
    delBtn.textContent = "刪除";
    delBtn.addEventListener("click", async () => {
      const removedName = p.name;
      const nextPresets = presets.filter((_, i) => i !== idx);
      delBtn.disabled = true;
      try {
        if (isCloudEnabled()) {
          const data = await apiRequest("/api/presets", {
            method: "PUT",
            body: { presets: nextPresets }
          });
          applyCloudState(data.state);
        } else {
          presets = nextPresets;
          saveJson(PRESETS_KEY, presets);
          renderPresetOptions();
          renderPresetManagerList();
        }
        resetPresetForm();
        showToast(`已刪除常用「${removedName}」`);
      } catch (err) {
        showToast((err && err.message) || "刪除常用食材失敗");
      } finally {
        delBtn.disabled = false;
      }
    });

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    row.appendChild(info);
    row.appendChild(actions);
    presetManagerList.appendChild(row);
  });
}

function toLocalDateStr(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function defaultExpiryStr() {
  const d = new Date();
  d.setDate(d.getDate() + 4);
  return toLocalDateStr(d);
}

function daysUntil(dateStr) {
  const ts = parseExpiryTimestamp(dateStr);
  if (!Number.isFinite(ts)) return NaN;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((ts - today.getTime()) / (1000 * 60 * 60 * 24));
}

function updateSubmitLabel() {
  if (itemIdInput.value) {
    itemSubmitBtn.textContent = "儲存修改";
  } else if (itemCategoryInput.value === "室溫乾糧") {
    itemSubmitBtn.textContent = "放入室溫櫃";
  } else {
    itemSubmitBtn.textContent = "放入雪櫃";
  }
}

function renderIconPreview() {
  const draftItem = {
    name: itemNameInput.value.trim(),
    category: itemCategoryInput.value,
    customEmoji: currentCustomEmoji,
    customImg: currentCustomImg,
    useBuiltInIcon: resetRequested
  };
  const iconObj = resolveIcon(draftItem);
  iconPreviewContent.innerHTML = "";
  iconPreviewContent.appendChild(createIconNode(iconObj, "", ""));
}

function openRecommendModal() {
  updateAiConfigStatus();
  renderRecommendations();
  if (lastAiResponse) renderAiResponse(lastAiResponse);
  recommendModal.classList.remove("hidden");
  updateBodyModalLock();
  if (isCloudEnabled() && Date.now() - lastSyncTimestamp > 3000) {
    syncFromCloud({ silent: true, offerImportIfEmpty: false });
  }
}

function closeRecommendModal() {
  closeRecipeDetailModal();
  recommendModal.classList.add("hidden");
  updateBodyModalLock();
}

function openItemModal(item) {
  categoryTouched = false;
  pendingNewItem = null;
  presetSelect.value = "";
  rememberIconChk.checked = false;
  setEmojiPickerOpen(false);
  setExpiryPickerOpen(false);

  if (item) {
    itemModalTitle.textContent = `編輯「${item.name}」`;
    itemIdInput.value = item.id;
    itemNameInput.value = item.name;
    itemCategoryInput.value = shelfKeyToCategory(getShelfKey(item));
    itemQtyInput.value = item.qty;
    itemUnitInput.value = item.unit || "份";
    itemExpiryInput.value = item.expiry;
    deleteItemBtn.classList.remove("hidden");
    categoryTouched = true;

    currentCustomEmoji = item.customEmoji || "";
    currentCustomImg = item.customImg || "";
    itemEmojiInput.value = currentCustomEmoji;
    resetRequested = Boolean(item.useBuiltInIcon);
    iconManuallyChanged = Boolean(currentCustomEmoji || currentCustomImg || resetRequested);
  } else {
    itemModalTitle.textContent = "📝 記錄買咗嘅餸";
    itemIdInput.value = "";
    itemNameInput.value = "";
    itemCategoryInput.value = "蔬果/菌藥";
    itemQtyInput.value = "1";
    itemUnitInput.value = "份";
    itemExpiryInput.value = defaultExpiryStr();
    deleteItemBtn.classList.add("hidden");

    currentCustomEmoji = "";
    currentCustomImg = "";
    itemEmojiInput.value = "";
    resetRequested = false;
    iconManuallyChanged = false;
  }

  syncUnitSelect(itemUnitInput, itemUnitPreset);
  syncItemQtyStepper();
  syncExpiryPresetActive();
  updateSubmitLabel();
  renderIconPreview();
  itemModal.classList.remove("hidden");
  updateBodyModalLock();
}

function closeItemModal() {
  setEmojiPickerOpen(false);
  setExpiryPickerOpen(false);
  itemModal.classList.add("hidden");
  updateBodyModalLock();
}

function renderFridge() {
  const sorted = [...inventory].sort(compareExpiry);
  const expiredCount = sorted.filter((i) => {
    const d = daysUntil(i.expiry);
    return Number.isFinite(d) && d < 0;
  }).length;
  const soonOrTodayCount = sorted.filter((i) => {
    const d = daysUntil(i.expiry);
    return Number.isFinite(d) && d >= 0 && d <= 3;
  }).length;

  if (sorted.length === 0) {
    memoSummary.textContent = "未有食材紀錄";
  } else if (soonOrTodayCount > 0 && expiredCount > 0) {
    memoSummary.textContent = `${sorted.length} 樣食材\n⚠️ ${soonOrTodayCount} 快到期・${expiredCount} 已過期`;
  } else if (soonOrTodayCount > 0) {
    memoSummary.textContent = `${sorted.length} 樣食材\n⚠️ ${soonOrTodayCount} 快到期`;
  } else if (expiredCount > 0) {
    memoSummary.textContent = `${sorted.length} 樣食材\n${expiredCount} 已過期`;
  } else {
    memoSummary.textContent = `${sorted.length} 樣食材\n全部新鮮`;
  }

  magnetDot.classList.toggle("hidden", (soonOrTodayCount + expiredCount) === 0);

  shelfPantry.innerHTML = "";
  shelfSeason.innerHTML = "";
  shelfDairy.innerHTML = "";
  shelfFreezer.innerHTML = "";
  shelfFresh.innerHTML = "";

  const groups = { pantry: [], season: [], dairy: [], freezer: [], fresh: [] };
  sorted.forEach((item) => {
    groups[getShelfKey(item)].push(item);
  });

  fillShelf(shelfPantry, groups.pantry);
  fillShelf(shelfSeason, groups.season);
  fillShelf(shelfDairy, groups.dairy);
  fillShelf(shelfFreezer, groups.freezer);
  fillShelf(shelfFresh, groups.fresh);
}

function fillShelf(container, items) {
  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "shelf-empty";
    empty.textContent = "空空如也";
    container.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const days = daysUntil(item.expiry);
    let cls = "fresh";
    let tagText = "";
    let tagCls = "";

    if (Number.isFinite(days) && days < 0) {
      cls = "expired";
      tagText = `過期 ${Math.abs(days)} 日`;
      tagCls = "is-expired";
    } else if (Number.isFinite(days) && days === 0) {
      cls = "due-today";
      tagText = "今日到期";
      tagCls = "is-today";
    } else if (Number.isFinite(days) && days <= 3) {
      cls = "soon";
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `food-sprite ${cls}`;

    const qtyBadge = document.createElement("span");
    qtyBadge.className = "food-qty";
    qtyBadge.textContent = `×${item.qty}`;
    btn.appendChild(qtyBadge);

    const iconNode = createIconNode(resolveIcon(item), "food-custom-img", "food-emoji");
    btn.appendChild(iconNode);

    const nameEl = document.createElement("div");
    nameEl.className = "food-name";
    nameEl.textContent = item.name;
    btn.appendChild(nameEl);

    if (tagText) {
      const tagEl = document.createElement("div");
      tagEl.className = `food-expiry-tag ${tagCls}`;
      tagEl.textContent = tagText;
      btn.appendChild(tagEl);
    }

    attachLongPress(btn, item);
    container.appendChild(btn);
  });
}

function findExactInventoryMatch(keyword) {
  const clean = normalizeFoodText(keyword);
  if (!clean) return null;
  const exact = inventory.filter((i) => normalizeFoodText(i.name) === clean);
  if (exact.length > 0) return sortMatchCandidates(exact)[0];
  return null;
}

function matchInventoryItem(keyword) {
  const clean = normalizeFoodText(keyword);
  if (!clean) return null;

  const exact = findExactInventoryMatch(clean);
  if (exact) return exact;

  const fuzzy = inventory.filter((i) => {
    const invName = normalizeFoodText(i.name);
    if (!invName) return false;
    const invContainsKey = clean.length >= 2 || SAFE_SINGLE_CHAR_FOODS.has(clean);
    const keyContainsInv = invName.length >= 2 || SAFE_SINGLE_CHAR_FOODS.has(invName);
    return (invContainsKey && invName.includes(clean)) || (keyContainsInv && clean.includes(invName));
  });
  if (fuzzy.length > 0) return sortMatchCandidates(fuzzy)[0];

  return null;
}

function evaluateSavedRecipe(recipe) {
  const have = [];
  const missing = [];
  const seenIds = new Set();
  let dueTodayHits = 0;
  let expiringHits = 0;
  let expiredHits = 0;

  const ingList = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
  ingList.forEach((ing) => {
    const rawName = extractIngName(ing);
    if (!rawName || isUntrackedSeasoning(rawName)) return;

    const baseName = stripIngredientMeta(rawName) || rawName;
    const matched = matchInventoryItem(baseName);
    if (matched) {
      if (seenIds.has(matched.id)) return;
      seenIds.add(matched.id);
      const days = daysUntil(matched.expiry);
      if (Number.isFinite(days) && days < 0) expiredHits++;
      else if (Number.isFinite(days) && days === 0) dueTodayHits++;
      if (Number.isFinite(days) && days >= 0 && days <= 3) expiringHits++;
      have.push({ name: matched.name, qty: Number(ing && ing.qty) || 1, matched, days });
    } else {
      missing.push({ name: rawName });
    }
  });

  const score =
    dueTodayHits * 25 +
    expiringHits * 15 +
    (have.length - expiredHits) * 10 -
    expiredHits * 8 -
    missing.length * 2;

  return { recipe, have, missing, dueTodayHits, expiringHits, expiredHits, score };
}

function renderRecommendations() {
  if (!recipeList) return;
  recipeList.innerHTML = "";

  if (savedRecipes.length === 0) {
    const empty = document.createElement("div");
    empty.className = "saved-recipes-empty";
    empty.textContent = "仲未有收藏食譜。問完 AI 之後，撳卡片上面嘅「☆ 加入食譜」就會連埋煮法記喺呢度，方便全屋隨時再用！";
    recipeList.appendChild(empty);
    return;
  }

  const evaluated = savedRecipes.map(evaluateSavedRecipe).sort((a, b) => b.score - a.score);

  evaluated.forEach((item) => {
    const { recipe, have, missing, dueTodayHits, expiringHits, expiredHits } = item;
    const details = normalizeRecipeDetails(recipe);
    const card = document.createElement("div");
    const stateClass = dueTodayHits > 0
      ? "due-today"
      : expiringHits > 0
        ? "urgent"
        : expiredHits > 0
          ? "has-expired"
          : "";
    card.className = `recipe-card ${stateClass}`;

    const top = document.createElement("div");
    top.className = "recipe-top";

    const title = document.createElement("h3");
    title.textContent = recipe.name;
    top.appendChild(title);

    const badgeGroup = buildRecipeBadges({ dueTodayHits, expiringHits, expiredHits });
    if (badgeGroup) top.appendChild(badgeGroup);
    card.appendChild(top);

    const haveText = have.length
      ? have.map((h) => `${h.name}${formatExpiryTag(h.days)}`).join("、")
      : "未有相符庫存";
    const missText = missing.length
      ? missing.map((m) => m.name).join("、")
      : "-";

    const haveLine = document.createElement("div");
    haveLine.className = "ing-group ing-have";
    const haveStrong = document.createElement("strong");
    haveStrong.textContent = "現有：";
    haveLine.appendChild(haveStrong);
    haveLine.appendChild(document.createTextNode(haveText));
    card.appendChild(haveLine);

    const missLine = document.createElement("div");
    missLine.className = "ing-group ing-miss";
    const missStrong = document.createElement("strong");
    missStrong.textContent = "缺少：";
    missLine.appendChild(missStrong);
    missLine.appendChild(document.createTextNode(missText));
    card.appendChild(missLine);

    card.appendChild(buildCardHintRow(details));

    const actions = document.createElement("div");
    actions.className = "recipe-actions";

    const cookBtn = document.createElement("button");
    cookBtn.type = "button";
    cookBtn.className = "btn btn-primary btn-sm recipe-cook-btn";
    cookBtn.disabled = have.length === 0;
    cookBtn.textContent = have.length > 0 ? "就煮呢味（扣庫存）" : "暫時冇對應食材可扣";
    cookBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (have.length > 0) openCookModal(item);
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-danger btn-sm btn-remove-recipe";
    delBtn.textContent = "移除";
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      removeSavedRecipeById(recipe.id, delBtn);
    });

    actions.appendChild(cookBtn);
    actions.appendChild(delBtn);
    card.appendChild(actions);

    attachCardClick(card, () => openRecipeDetailModal(buildContextFromSaved(item)));
    recipeList.appendChild(card);
  });
}

// 扣庫存彈窗
function openCookModal(evaluatedItem) {
  pendingCookRecipe = evaluatedItem;
  cookSelections = [];
  cookModalTitle.textContent = `確認煮「${evaluatedItem.recipe.name}」？`;
  cookModalDesc.textContent = "可以自由調整每樣食材要扣幾多（支援小數，例如 0.25 盒），唔用就取消勾選：";
  cookDeductList.innerHTML = "";

  evaluatedItem.have.forEach((h) => {
    const matched = h.matched;
    const maxQty = Math.max(0, roundQty(Number(matched.qty)));
    const defaultQty = Math.min(maxQty, Math.max(0, roundQty(Number(h.qty) || 1)));
    const unitLabel = matched.unit || "份";
    const step = getDeductStep(unitLabel);
    const days = daysUntil(matched.expiry);

    const sel = {
      itemId: matched.id,
      matched,
      checked: defaultQty > 0,
      deductQty: defaultQty,
      rawOverflow: false,
      maxQty,
      unitLabel,
      step
    };
    cookSelections.push(sel);

    const li = document.createElement("li");
    li.className = "deduct-row";

    const topRow = document.createElement("div");
    topRow.className = "deduct-top";

    const checkLabel = document.createElement("label");
    checkLabel.className = "deduct-check-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "deduct-checkbox";
    checkbox.checked = sel.checked;

    const iconNode = createIconNode(resolveIcon(matched), "mini-icon-img", "");
    const nameSpan = document.createElement("span");
    nameSpan.textContent = matched.name;

    checkLabel.appendChild(checkbox);
    checkLabel.appendChild(iconNode);
    checkLabel.appendChild(nameSpan);

    if (Number.isFinite(days) && days < 0) {
      const tag = document.createElement("span");
      tag.className = "deduct-expiry-tag is-expired";
      tag.textContent = `已過期 ${Math.abs(days)} 日`;
      checkLabel.appendChild(tag);
    } else if (Number.isFinite(days) && days === 0) {
      const tag = document.createElement("span");
      tag.className = "deduct-expiry-tag is-today";
      tag.textContent = "今日到期";
      checkLabel.appendChild(tag);
    }

    const previewEl = document.createElement("span");
    previewEl.className = "deduct-preview";

    topRow.appendChild(checkLabel);
    topRow.appendChild(previewEl);
    li.appendChild(topRow);

    const controlsRow = document.createElement("div");
    controlsRow.className = "deduct-controls";

    const stepper = document.createElement("div");
    stepper.className = "deduct-stepper";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "deduct-step-btn";
    minusBtn.textContent = "−";

    const qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.inputMode = "decimal";
    qtyInput.min = "0";
    qtyInput.max = String(maxQty);
    qtyInput.step = "any";
    qtyInput.className = "deduct-qty-input";
    qtyInput.value = String(sel.deductQty);

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "deduct-step-btn";
    plusBtn.textContent = "+";

    const unitSpan = document.createElement("span");
    unitSpan.className = "deduct-unit";
    unitSpan.textContent = unitLabel;

    stepper.appendChild(minusBtn);
    stepper.appendChild(qtyInput);
    stepper.appendChild(plusBtn);
    stepper.appendChild(unitSpan);
    controlsRow.appendChild(stepper);

    const chipsWrap = document.createElement("div");
    chipsWrap.className = "deduct-chips";

    const chipDefs = [];
    [0.25, 0.5, 1].forEach((val) => {
      if (val < maxQty) chipDefs.push({ label: String(val), val });
    });
    if (maxQty > 0) chipDefs.push({ label: "全用", val: maxQty });

    const chipRefs = chipDefs.map((def) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "deduct-chip";
      btn.textContent = def.label;
      btn.addEventListener("click", () => {
        sel.deductQty = roundQty(def.val);
        sel.rawOverflow = false;
        sel.checked = sel.deductQty > 0;
        checkbox.checked = sel.checked;
        qtyInput.value = String(sel.deductQty);
        syncRow();
        updateCookModalSummary();
      });
      chipsWrap.appendChild(btn);
      return { btn, val: roundQty(def.val) };
    });

    controlsRow.appendChild(chipsWrap);
    li.appendChild(controlsRow);
    cookDeductList.appendChild(li);

    function syncRow() {
      const clamped = roundQty(Math.min(sel.maxQty, Math.max(0, Number(sel.deductQty) || 0)));
      const willDeduct = sel.checked && clamped > 0;
      const after = willDeduct ? Math.max(0, roundQty(sel.maxQty - clamped)) : sel.maxQty;

      li.classList.toggle("is-skipped", !willDeduct);
      previewEl.classList.remove("is-depleted", "is-over");

      if (!sel.checked || clamped <= 0) {
        previewEl.textContent = `唔扣（維持 ${sel.maxQty} ${sel.unitLabel}）`;
      } else if (sel.rawOverflow) {
        previewEl.textContent = `最多 ${sel.maxQty} → 0 ${sel.unitLabel}（用完移除）`;
        previewEl.classList.add("is-over");
      } else if (after === 0) {
        previewEl.textContent = `${sel.maxQty} → 0 ${sel.unitLabel}（用完移除）`;
        previewEl.classList.add("is-depleted");
      } else {
        previewEl.textContent = `${sel.maxQty} → ${after} ${sel.unitLabel}`;
      }

      minusBtn.disabled = clamped <= 0;
      plusBtn.disabled = clamped >= sel.maxQty;

      chipRefs.forEach(({ btn, val }) => {
        btn.classList.toggle("active", willDeduct && clamped === val);
      });
    }

    checkbox.addEventListener("change", () => {
      sel.checked = checkbox.checked;
      syncRow();
      updateCookModalSummary();
    });

    minusBtn.addEventListener("click", () => {
      const current = roundQty(Math.min(sel.maxQty, Math.max(0, Number(sel.deductQty) || 0)));
      const next = Math.max(0, roundQty(current - sel.step));
      sel.deductQty = next;
      sel.rawOverflow = false;
      sel.checked = next > 0;
      checkbox.checked = sel.checked;
      qtyInput.value = String(next);
      syncRow();
      updateCookModalSummary();
    });

    plusBtn.addEventListener("click", () => {
      const current = roundQty(Math.min(sel.maxQty, Math.max(0, Number(sel.deductQty) || 0)));
      const next = Math.min(sel.maxQty, roundQty(current + sel.step));
      sel.deductQty = next;
      sel.rawOverflow = false;
      sel.checked = next > 0;
      checkbox.checked = sel.checked;
      qtyInput.value = String(next);
      syncRow();
      updateCookModalSummary();
    });

    qtyInput.addEventListener("input", () => {
      const raw = qtyInput.value.trim();
      if (raw === "") {
        sel.deductQty = 0;
        sel.rawOverflow = false;
        syncRow();
        updateCookModalSummary();
        return;
      }
      const parsed = parseFloat(raw);
      if (isNaN(parsed)) return;
      if (parsed > sel.maxQty) {
        sel.deductQty = sel.maxQty;
        sel.rawOverflow = true;
      } else if (parsed < 0) {
        sel.deductQty = 0;
        sel.rawOverflow = false;
      } else {
        sel.deductQty = roundQty(parsed);
        sel.rawOverflow = false;
      }
      if (parsed > 0 && !sel.checked) {
        sel.checked = true;
        checkbox.checked = true;
      }
      syncRow();
      updateCookModalSummary();
    });

    qtyInput.addEventListener("blur", () => {
      const clamped = roundQty(Math.min(sel.maxQty, Math.max(0, Number(sel.deductQty) || 0)));
      sel.deductQty = clamped;
      sel.rawOverflow = false;
      qtyInput.value = String(clamped);
      if (clamped <= 0) {
        sel.checked = false;
        checkbox.checked = false;
      }
      syncRow();
      updateCookModalSummary();
    });

    syncRow();
  });

  updateCookModalSummary();
  cookModal.classList.remove("hidden");
  updateBodyModalLock();
}

function updateCookModalSummary() {
  const activeCount = cookSelections.filter((sel) => {
    const qty = roundQty(Math.min(sel.maxQty, Math.max(0, Number(sel.deductQty) || 0)));
    return sel.checked && qty > 0;
  }).length;

  cookModalConfirm.disabled = activeCount === 0;
  cookModalConfirm.textContent = activeCount > 0
    ? `確認扣減（${activeCount} 樣）`
    : "未揀要扣嘅食材";
}

function closeCookModal() {
  pendingCookRecipe = null;
  cookSelections = [];
  cookModal.classList.add("hidden");
  updateBodyModalLock();
}

async function confirmCook() {
  if (!pendingCookRecipe) return;
  const deductions = [];

  cookSelections.forEach((sel) => {
    if (!sel.checked) return;
    const amount = roundQty(Math.min(sel.maxQty, Math.max(0, Number(sel.deductQty) || 0)));
    if (amount > 0) deductions.push({ id: sel.itemId, amount });
  });

  if (deductions.length === 0) {
    showToast("請至少揀一樣份量大於 0 嘅食材");
    return;
  }

  const cookedName = pendingCookRecipe.recipe.name;
  cookModalConfirm.disabled = true;
  try {
    let deductedCount = 0;
    if (isCloudEnabled()) {
      const data = await apiRequest("/api/cook", {
        method: "POST",
        body: { deductions }
      });
      deductedCount = Number(data.deductedCount) || deductions.length;
      applyCloudState(data.state);
    } else {
      deductions.forEach(({ id, amount }) => {
        const idx = inventory.findIndex((i) => i.id === id);
        if (idx === -1) return;
        const currentQty = Math.max(0, roundQty(Number(inventory[idx].qty)));
        const nextQty = roundQty(currentQty - Math.min(currentQty, amount));
        if (nextQty <= 0) inventory.splice(idx, 1);
        else inventory[idx].qty = nextQty;
        deductedCount++;
      });
      saveJson(STORAGE_KEY, inventory);
      renderFridge();
      renderRecommendations();
      if (lastAiResponse) renderAiResponse(lastAiResponse);
      refreshOpenRecipeDetailModal();
    }
    closeCookModal();
    showToast(`已煮好「${cookedName}」，已扣減 ${deductedCount} 樣食材！`);
  } catch (err) {
    showToast((err && err.message) || "扣庫存失敗，請稍後再試");
  } finally {
    updateCookModalSummary();
  }
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.add("hidden"), 2500);
}

// =========================================================
// AI 快速增減庫存（純文字輸入 → 預覽確認 → 批次寫入 D1）
// =========================================================
const openAiInvBtn = document.getElementById("open-ai-inv-btn");
const aiInvModal = document.getElementById("ai-inv-modal");
const aiInvBackdrop = document.getElementById("ai-inv-backdrop");
const aiInvCloseBtn = document.getElementById("ai-inv-close");
const aiInvStatus = document.getElementById("ai-inv-status");
const aiInvInput = document.getElementById("ai-inv-input");
const aiInvClearBtn = document.getElementById("ai-inv-clear-btn");
const aiInvParseBtn = document.getElementById("ai-inv-parse-btn");
const aiInvError = document.getElementById("ai-inv-error");
const aiInvResults = document.getElementById("ai-inv-results");
const aiInvResultsCount = document.getElementById("ai-inv-results-count");
const aiInvList = document.getElementById("ai-inv-list");
const aiInvCancelBtn = document.getElementById("ai-inv-cancel-btn");
const aiInvApplyBtn = document.getElementById("ai-inv-apply-btn");

let aiInvDrafts = [];
let lastAiInvModel = "";

function updateAiInvStatus() {
  if (!aiInvStatus) return;
  if (aiConfig.workerUrl) {
    aiInvStatus.textContent = "✅ 已連接家庭雲端 Worker";
    aiInvStatus.classList.add("ready");
  } else {
    aiInvStatus.textContent = "⚠️ 尚未設定 Worker 網址，請先撳「🔄 同步」設定";
    aiInvStatus.classList.remove("ready");
  }
}

function showAiInvError(msg) {
  if (!aiInvError) return;
  if (!msg) {
    aiInvError.textContent = "";
    aiInvError.classList.add("hidden");
    return;
  }
  aiInvError.textContent = msg;
  aiInvError.classList.remove("hidden");
}

function openAiInvModal() {
  if (!aiConfig.workerUrl) {
    showToast("請先設定 Cloudflare Worker 網址！");
    openAiSettingsModal();
    return;
  }
  updateAiInvStatus();
  showAiInvError("");
  aiInvModal.classList.remove("hidden");
  updateBodyModalLock();
  if (isCloudEnabled() && Date.now() - lastSyncTimestamp > 3000) {
    syncFromCloud({ silent: true, offerImportIfEmpty: false });
  }
}

function closeAiInvModal() {
  aiInvModal.classList.add("hidden");
  updateBodyModalLock();
}

function getAiInvActionMeta(action) {
  if (action === "add") return { label: "➕ 新增", cls: "is-add" };
  if (action === "deduct") return { label: "➖ 扣減", cls: "is-deduct" };
  if (action === "set") return { label: "✏️ 改剩", cls: "is-set" };
  return { label: "🗑️ 移除", cls: "is-remove" };
}

function getAiInvTargetItem(targetId) {
  return inventory.find((x) => x.id === targetId) || null;
}

function validateAiInvDraft(d) {
  if (!d.checked) return { ok: true, skipped: true };
  if (d.action === "add") {
    if (!String(d.name || "").trim()) return { ok: false, reason: "缺少食材名稱" };
    if (!Number.isFinite(Number(d.qty)) || Number(d.qty) <= 0) return { ok: false, reason: "數量必須大於 0" };
    if (!d.expiry) return { ok: false, reason: "請揀到期日" };
    return { ok: true };
  }
  const target = getAiInvTargetItem(d.targetId);
  if (!target) return { ok: false, reason: "請先揀對應食材" };
  if (d.action === "deduct") {
    if (!Number.isFinite(Number(d.qty)) || Number(d.qty) <= 0) return { ok: false, reason: "扣減數量必須大於 0" };
  } else if (d.action === "set") {
    if (!Number.isFinite(Number(d.qty)) || Number(d.qty) < 0) return { ok: false, reason: "剩餘數量須為 0 或以上" };
  }
  return { ok: true };
}

function updateAiInvApplySummary() {
  const checked = aiInvDrafts.filter((d) => d.checked);
  const invalid = checked.filter((d) => !validateAiInvDraft(d).ok);
  aiInvResultsCount.textContent = `拆解出 ${aiInvDrafts.length} 項變動（已揀 ${checked.length} 項）${lastAiInvModel ? `・${lastAiInvModel.split("/").pop()}` : ""}`;
  aiInvApplyBtn.disabled = checked.length === 0 || invalid.length > 0;
  if (checked.length === 0) {
    aiInvApplyBtn.textContent = "確認套用（0 項）";
  } else if (invalid.length > 0) {
    aiInvApplyBtn.textContent = `尚有 ${invalid.length} 項待確認`;
  } else {
    aiInvApplyBtn.textContent = `確認套用（${checked.length} 項）`;
  }
}

function closeAllAiInvExpiryPickers(exceptCombo = null) {
  if (!aiInvList) return;
  aiInvList.querySelectorAll(".ai-inv-expiry-combo").forEach((combo) => {
    if (exceptCombo && combo === exceptCombo) return;
    const panel = combo.querySelector(".expiry-picker-panel");
    const btn = combo.querySelector(".expiry-trigger-btn");
    const badge = combo.querySelector(".expiry-trigger-badge");
    if (panel) panel.classList.add("hidden");
    if (btn) btn.setAttribute("aria-expanded", "false");
    if (badge) badge.textContent = "▾";
  });
}

document.addEventListener("click", (e) => {
  if (!aiInvList) return;
  aiInvList.querySelectorAll(".ai-inv-expiry-combo").forEach((combo) => {
    const panel = combo.querySelector(".expiry-picker-panel");
    if (!panel || panel.classList.contains("hidden")) return;
    if (!combo.contains(e.target)) {
      const btn = combo.querySelector(".expiry-trigger-btn");
      const badge = combo.querySelector(".expiry-trigger-badge");
      panel.classList.add("hidden");
      if (btn) btn.setAttribute("aria-expanded", "false");
      if (badge) badge.textContent = "▾";
    }
  });
});

function renderAiInvDrafts() {
  aiInvList.innerHTML = "";
  if (aiInvDrafts.length === 0) {
    aiInvResults.classList.add("hidden");
    updateAiInvApplySummary();
    return;
  }

  aiInvDrafts.forEach((draft, idx) => {
    const card = document.createElement("div");
    const meta = getAiInvActionMeta(draft.action);
    card.className = `ai-inv-card ${meta.cls}${draft.checked ? "" : " is-skipped"}`;

    const head = document.createElement("div");
    head.className = "ai-inv-card-head";

    const chkLabel = document.createElement("label");
    chkLabel.className = "ai-inv-chk-label";
    const chk = document.createElement("input");
    chk.type = "checkbox";
    chk.checked = draft.checked;
    const badge = document.createElement("span");
    badge.className = `ai-inv-badge ${meta.cls}`;
    badge.textContent = meta.label;
    chkLabel.appendChild(chk);
    chkLabel.appendChild(badge);
    head.appendChild(chkLabel);

    if (draft.action !== "add") {
      const actionSel = document.createElement("select");
      actionSel.className = "ai-inv-mini-select";
      [
        { v: "deduct", t: "扣減" },
        { v: "set", t: "改剩" },
        { v: "remove", t: "移除" }
      ].forEach((optDef) => {
        const opt = document.createElement("option");
        opt.value = optDef.v;
        opt.textContent = optDef.t;
        if (draft.action === optDef.v) opt.selected = true;
        actionSel.appendChild(opt);
      });
      actionSel.addEventListener("change", () => {
        draft.action = actionSel.value;
        const target = getAiInvTargetItem(draft.targetId);
        if (draft.action === "deduct" && (draft.qty === null || draft.qty <= 0)) {
          draft.qty = target ? Math.min(roundQty(Number(target.qty)), getDeductStep(target.unit)) : 1;
        } else if (draft.action === "set" && target && draft.qty === 0 && draft.prevAction === "remove") {
          draft.qty = roundQty(Number(target.qty));
        }
        draft.prevAction = draft.action;
        renderAiInvDrafts();
      });
      head.appendChild(actionSel);
    }

    card.appendChild(head);

    const body = document.createElement("div");
    body.className = "ai-inv-card-body";
    const previewEl = document.createElement("div");
    previewEl.className = "ai-inv-preview";

    const warnEl = document.createElement("div");
    warnEl.className = "dup-option-warn hidden";

    if (draft.action === "add") {
      const row1 = document.createElement("div");
      row1.className = "ai-inv-grid";

      const nameIn = document.createElement("input");
      nameIn.type = "text";
      nameIn.className = "ai-inv-field";
      nameIn.value = draft.name;
      nameIn.placeholder = "食材名稱";

      const catSel = document.createElement("select");
      catSel.className = "ai-inv-field";
      CAT_ORDER.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c.key;
        opt.textContent = c.label;
        if (normalizeCategoryKey(draft.category) === c.key) opt.selected = true;
        catSel.appendChild(opt);
      });

      row1.appendChild(nameIn);
      row1.appendChild(catSel);
      body.appendChild(row1);

      const row2 = document.createElement("div");
      row2.className = "ai-inv-qty-row";

      const stepper = document.createElement("div");
      stepper.className = "deduct-stepper";
      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "deduct-step-btn";
      minusBtn.textContent = "−";
      const qtyIn = document.createElement("input");
      qtyIn.type = "number";
      qtyIn.min = "0.01";
      qtyIn.step = "any";
      qtyIn.inputMode = "decimal";
      qtyIn.className = "deduct-qty-input";
      qtyIn.value = String(draft.qty);
      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "deduct-step-btn";
      plusBtn.textContent = "+";
      stepper.appendChild(minusBtn);
      stepper.appendChild(qtyIn);
      stepper.appendChild(plusBtn);

      const unitCombo = document.createElement("div");
      unitCombo.className = "unit-combo ai-inv-unit-combo";
      const unitIn = document.createElement("input");
      unitIn.type = "text";
      unitIn.className = "ai-inv-unit-input";
      unitIn.value = draft.unit || "份";
      unitIn.placeholder = "單位";
      unitIn.setAttribute("aria-label", "單位");
      const unitSelectWrap = document.createElement("div");
      unitSelectWrap.className = "unit-select-wrap";
      const unitArrow = document.createElement("span");
      unitArrow.className = "unit-select-arrow";
      unitArrow.setAttribute("aria-hidden", "true");
      unitArrow.textContent = "▾";
      const unitPresetSel = document.createElement("select");
      unitPresetSel.className = "unit-preset-select";
      unitPresetSel.setAttribute("aria-label", "選擇常用單位");
      unitSelectWrap.appendChild(unitArrow);
      unitSelectWrap.appendChild(unitPresetSel);
      unitCombo.appendChild(unitIn);
      unitCombo.appendChild(unitSelectWrap);

      row2.appendChild(stepper);
      row2.appendChild(unitCombo);
      body.appendChild(row2);

      // 到期日下拉 Preset ＋ 自訂日期
      const expCombo = document.createElement("div");
      expCombo.className = "expiry-combo ai-inv-expiry-combo";
      const expPanelId = `ai-inv-exp-panel-${idx}`;
      const expInputId = `ai-inv-exp-input-${idx}`;

      const expTriggerBtn = document.createElement("button");
      expTriggerBtn.type = "button";
      expTriggerBtn.className = "expiry-trigger-btn";
      expTriggerBtn.setAttribute("aria-expanded", "false");
      expTriggerBtn.setAttribute("aria-controls", expPanelId);
      const expTriggerText = document.createElement("span");
      const expTriggerBadge = document.createElement("span");
      expTriggerBadge.className = "expiry-trigger-badge";
      expTriggerBadge.setAttribute("aria-hidden", "true");
      expTriggerBadge.textContent = "▾";
      expTriggerBtn.appendChild(expTriggerText);
      expTriggerBtn.appendChild(expTriggerBadge);

      const expPanel = document.createElement("div");
      expPanel.id = expPanelId;
      expPanel.className = "expiry-picker-panel hidden";

      const expPresetsWrap = document.createElement("div");
      expPresetsWrap.className = "expiry-presets";
      const expPresetBtns = EXPIRY_PRESET_OPTIONS.map((opt) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "expiry-preset-btn";
        b.textContent = opt.label;
        expPresetsWrap.appendChild(b);
        return { btn: b, opt };
      });

      const expCustomRow = document.createElement("div");
      expCustomRow.className = "expiry-custom-row";
      const expCustomLabel = document.createElement("label");
      expCustomLabel.className = "expiry-custom-label";
      expCustomLabel.htmlFor = expInputId;
      expCustomLabel.textContent = "🗓️ 自訂日期";
      const expIn = document.createElement("input");
      expIn.type = "date";
      expIn.id = expInputId;
      expIn.className = "ai-inv-field ai-inv-date";
      expIn.value = draft.expiry || defaultExpiryStr();
      expCustomRow.appendChild(expCustomLabel);
      expCustomRow.appendChild(expIn);

      expPanel.appendChild(expPresetsWrap);
      expPanel.appendChild(expCustomRow);
      expCombo.appendChild(expTriggerBtn);
      expCombo.appendChild(expPanel);
      body.appendChild(expCombo);

      const setExpPanelOpen = (open) => {
        const isOpen = Boolean(open);
        if (isOpen) closeAllAiInvExpiryPickers(expCombo);
        expPanel.classList.toggle("hidden", !isOpen);
        expTriggerBtn.setAttribute("aria-expanded", String(isOpen));
        expTriggerBadge.textContent = isOpen ? "▴" : "▾";
      };

      const syncExpUI = () => {
        const currentVal = expIn.value;
        expPresetBtns.forEach(({ btn, opt }) => {
          btn.classList.toggle("active", Boolean(currentVal && computeExpiryFromPreset(opt) === currentVal));
        });
        expTriggerText.textContent = formatExpiryTriggerLabel(currentVal);
      };

      const dupWrap = document.createElement("div");
      dupWrap.className = "ai-inv-dup-wrap";
      const dupSel = document.createElement("select");
      dupSel.className = "ai-inv-field ai-inv-target-sel";
      dupWrap.appendChild(dupSel);
      body.appendChild(dupWrap);

      const syncAddState = () => {
        const matches = findDuplicateItems(draft.name);
        dupSel.innerHTML = "";
        if (matches.length === 0) {
          draft.mergeTargetId = "";
          dupWrap.classList.add("hidden");
        } else {
          dupWrap.classList.remove("hidden");
          const newOpt = document.createElement("option");
          newOpt.value = "";
          newOpt.textContent = "處理方式：另開新格（保留新到期日）";
          dupSel.appendChild(newOpt);
          matches.forEach((m) => {
            const opt = document.createElement("option");
            opt.value = m.id;
            opt.textContent = `併入現有：${m.name} ×${m.qty}${m.unit || "份"}（${m.expiry || "無到期日"}）`;
            dupSel.appendChild(opt);
          });
          if (!matches.some((m) => m.id === draft.mergeTargetId)) draft.mergeTargetId = "";
          dupSel.value = draft.mergeTargetId;
        }

        const mergeTarget = draft.mergeTargetId ? getAiInvTargetItem(draft.mergeTargetId) : null;
        if (mergeTarget && (mergeTarget.unit || "份") !== (draft.unit || "份")) {
          warnEl.textContent = `⚠️ 單位唔同：現有「${mergeTarget.unit || "份"}」、新輸入「${draft.unit || "份"}」，合併會直接相加數字`;
          warnEl.classList.remove("hidden");
        } else {
          warnEl.classList.add("hidden");
        }

        const v = validateAiInvDraft(draft);
        previewEl.className = "ai-inv-preview";
        if (!draft.checked) {
          previewEl.textContent = "已跳過（唔會寫入）";
        } else if (!v.ok) {
          previewEl.textContent = `⚠️ ${v.reason}`;
          previewEl.classList.add("is-error");
        } else if (mergeTarget) {
          const nextQty = roundQty(Number(mergeTarget.qty) + Number(draft.qty));
          previewEl.textContent = `併入後：${mergeTarget.qty} → ${nextQty} ${mergeTarget.unit || "份"}`;
        } else {
          previewEl.textContent = `新增一格：${draft.name} ×${draft.qty} ${draft.unit || "份"}・到期 ${draft.expiry}`;
        }
        updateAiInvApplySummary();
      };

      nameIn.addEventListener("input", () => {
        draft.name = nameIn.value.trim();
        syncAddState();
      });
      catSel.addEventListener("change", () => {
        draft.category = catSel.value;
        syncAddState();
      });
      bindUnitCombo(unitIn, unitPresetSel, () => {
        draft.unit = unitIn.value.trim() || "份";
        syncAddState();
      });
      expTriggerBtn.addEventListener("click", () => {
        setExpPanelOpen(expPanel.classList.contains("hidden"));
      });
      expPresetBtns.forEach(({ btn, opt }) => {
        btn.addEventListener("click", () => {
          const nextDate = computeExpiryFromPreset(opt);
          expIn.value = nextDate;
          draft.expiry = nextDate;
          syncExpUI();
          setExpPanelOpen(false);
          syncAddState();
        });
      });
      const onExpChange = () => {
        draft.expiry = expIn.value;
        syncExpUI();
        syncAddState();
      };
      expIn.addEventListener("input", onExpChange);
      expIn.addEventListener("change", onExpChange);
      syncExpUI();
      dupSel.addEventListener("change", () => {
        draft.mergeTargetId = dupSel.value;
        syncAddState();
      });
      minusBtn.addEventListener("click", () => {
        const step = getDeductStep(draft.unit);
        const cur = Number(draft.qty) || 0;
        const next = roundQty(cur - step);
        draft.qty = next >= 0.01 ? next : step;
        qtyIn.value = String(draft.qty);
        syncAddState();
      });
      plusBtn.addEventListener("click", () => {
        const step = getDeductStep(draft.unit);
        const cur = Number(draft.qty) || 0;
        draft.qty = roundQty(cur + step);
        qtyIn.value = String(draft.qty);
        syncAddState();
      });
      qtyIn.addEventListener("input", () => {
        const val = parseFloat(qtyIn.value);
        draft.qty = Number.isFinite(val) ? roundQty(val) : NaN;
        syncAddState();
      });
      chk.addEventListener("change", () => {
        draft.checked = chk.checked;
        card.classList.toggle("is-skipped", !draft.checked);
        if (!draft.checked) setExpPanelOpen(false);
        syncAddState();
      });

      body.appendChild(warnEl);
      body.appendChild(previewEl);
      syncAddState();
    } else {
      // deduct / set / remove
      const targetSel = document.createElement("select");
      targetSel.className = "ai-inv-field ai-inv-target-sel";
      const emptyOpt = document.createElement("option");
      emptyOpt.value = "";
      emptyOpt.textContent = draft.name
        ? `-- 請揀「${draft.name}」對應雪櫃項目 --`
        : "-- 請揀對應雪櫃項目 --";
      targetSel.appendChild(emptyOpt);

      [...inventory].sort(compareExpiry).forEach((inv) => {
        const opt = document.createElement("option");
        opt.value = inv.id;
        opt.textContent = `${inv.name} ×${inv.qty}${inv.unit || "份"}（${shelfKeyToLabel(getShelfKey(inv))}${inv.expiry ? `・${inv.expiry}${formatExpiryTag(daysUntil(inv.expiry))}` : ""}）`;
        targetSel.appendChild(opt);
      });
      targetSel.value = getAiInvTargetItem(draft.targetId) ? draft.targetId : "";
      body.appendChild(targetSel);

      let minusBtn = null;
      let plusBtn = null;
      let qtyIn = null;
      let unitTag = null;

      if (draft.action !== "remove") {
        const qtyRow = document.createElement("div");
        qtyRow.className = "ai-inv-qty-row";

        const opLabel = document.createElement("span");
        opLabel.className = "ai-inv-op-label";
        opLabel.textContent = draft.action === "deduct" ? "扣減：" : "改剩：";

        const stepper = document.createElement("div");
        stepper.className = "deduct-stepper";
        minusBtn = document.createElement("button");
        minusBtn.type = "button";
        minusBtn.className = "deduct-step-btn";
        minusBtn.textContent = "−";
        qtyIn = document.createElement("input");
        qtyIn.type = "number";
        qtyIn.min = draft.action === "set" ? "0" : "0.01";
        qtyIn.step = "any";
        qtyIn.inputMode = "decimal";
        qtyIn.className = "deduct-qty-input";
        qtyIn.value = String(draft.qty);
        plusBtn = document.createElement("button");
        plusBtn.type = "button";
        plusBtn.className = "deduct-step-btn";
        plusBtn.textContent = "+";
        stepper.appendChild(minusBtn);
        stepper.appendChild(qtyIn);
        stepper.appendChild(plusBtn);

        unitTag = document.createElement("span");
        unitTag.className = "deduct-unit";

        qtyRow.appendChild(opLabel);
        qtyRow.appendChild(stepper);
        qtyRow.appendChild(unitTag);
        body.appendChild(qtyRow);
      }

      const syncExistState = () => {
        const target = getAiInvTargetItem(draft.targetId);
        const unitLabel = target ? (target.unit || "份") : (draft.parsedUnit || draft.unit || "份");
        if (unitTag) unitTag.textContent = unitLabel;

        const hasUnitMismatch = Boolean(
          target &&
          draft.action !== "remove" &&
          draft.parsedUnit &&
          (target.unit || "份") !== draft.parsedUnit
        );

        if (!target) {
          warnEl.textContent = `⚠️ 雪櫃搵唔到對應食材${draft.name ? `「${draft.name}」` : ""}，請手動揀選或取消勾選`;
          warnEl.classList.remove("hidden");
        } else if (hasUnitMismatch) {
          warnEl.textContent = `⚠️ 單位唔同：庫存記「${unitLabel}」，你輸入「${draft.parsedUnit}」，請按「${unitLabel}」調整數字`;
          warnEl.classList.remove("hidden");
        } else if (draft.suspectHallucination) {
          warnEl.textContent = `⚠️ 你輸入嘅句子好似冇提過「${target.name}」，可能係 AI 誤認，已自動取消勾選`;
          warnEl.classList.remove("hidden");
        }

        const v = validateAiInvDraft(draft);
        previewEl.className = "ai-inv-preview";
        if (!draft.checked) {
          previewEl.textContent = "已跳過（唔會寫入）";
        } else if (!v.ok) {
          previewEl.textContent = `⚠️ ${v.reason}`;
          previewEl.classList.add("is-error");
        } else if (draft.action === "remove") {
          previewEl.textContent = `將整格移除：${target.name} ×${target.qty} ${unitLabel}`;
          previewEl.classList.add("is-depleted");
        } else if (draft.action === "deduct") {
          const cur = roundQty(Number(target.qty));
          const after = Math.max(0, roundQty(cur - Number(draft.qty)));
          previewEl.textContent = after <= 0
            ? `${cur} → 0 ${unitLabel}（將用完移除）`
            : `${cur} → ${after} ${unitLabel}`;
          if (after <= 0) previewEl.classList.add("is-depleted");
        } else if (draft.action === "set") {
          const cur = roundQty(Number(target.qty));
          const next = roundQty(Number(draft.qty));
          previewEl.textContent = next <= 0
            ? `${cur} → 0 ${unitLabel}（將整格移除）`
            : `${cur} → ${next} ${unitLabel}`;
          if (next <= 0) previewEl.classList.add("is-depleted");
        }
        updateAiInvApplySummary();
      };

      targetSel.addEventListener("change", () => {
        draft.targetId = targetSel.value;
        syncExistState();
      });
      if (minusBtn && plusBtn && qtyIn) {
        minusBtn.addEventListener("click", () => {
          const target = getAiInvTargetItem(draft.targetId);
          const step = getDeductStep(target ? target.unit : draft.unit);
          const cur = Number(draft.qty) || 0;
          const next = roundQty(cur - step);
          draft.qty = draft.action === "set" ? Math.max(0, next) : (next >= 0.01 ? next : step);
          qtyIn.value = String(draft.qty);
          syncExistState();
        });
        plusBtn.addEventListener("click", () => {
          const target = getAiInvTargetItem(draft.targetId);
          const step = getDeductStep(target ? target.unit : draft.unit);
          const cur = Number(draft.qty) || 0;
          draft.qty = roundQty(cur + step);
          qtyIn.value = String(draft.qty);
          syncExistState();
        });
        qtyIn.addEventListener("input", () => {
          const val = parseFloat(qtyIn.value);
          draft.qty = Number.isFinite(val) ? roundQty(val) : NaN;
          syncExistState();
        });
      }
      chk.addEventListener("change", () => {
        draft.checked = chk.checked;
        card.classList.toggle("is-skipped", !draft.checked);
        syncExistState();
      });

      body.appendChild(warnEl);
      body.appendChild(previewEl);
      syncExistState();
    }

    card.appendChild(body);
    aiInvList.appendChild(card);
  });

  aiInvResults.classList.remove("hidden");
  updateAiInvApplySummary();
}

async function parseAiInventoryInput() {
  if (!aiConfig.workerUrl) {
    showToast("請先填妥 Cloudflare Worker 網址");
    openAiSettingsModal();
    return;
  }
  const text = aiInvInput.value.trim();
  if (!text) {
    showAiInvError("請先輸入買咗、用咗或者掉咗咩食材！");
    return;
  }

  aiInvParseBtn.disabled = true;
  aiInvParseBtn.textContent = "拆解緊…";
  showAiInvError("");

  try {
    const data = await apiRequest("/api/ai-inventory", {
      method: "POST",
      body: {
        text,
        today: toLocalDateStr(new Date())
      },
      timeoutMs: 45000
    });

    const rawActions = data && data.data && Array.isArray(data.data.actions)
      ? data.data.actions
      : [];

    lastAiInvModel = data && data.model ? String(data.model) : "";

    if (rawActions.length === 0) {
      aiInvDrafts = [];
      renderAiInvDrafts();
      showAiInvError("AI 未能從呢段文字拆出食材增減，試下寫清楚數量同動作（例如：買咗20隻雞蛋、用咗2片火腿）。");
      return;
    }

    aiInvDrafts = rawActions.map((a) => ({
      checked: !a.suspectHallucination && (a.action === "add" || Boolean(a.targetId)),
      suspectHallucination: Boolean(a.suspectHallucination),
      action: a.action,
      prevAction: a.action,
      targetId: a.targetId || "",
      mergeTargetId: "",
      name: a.name || "",
      qty: a.action === "remove" ? 0 : roundQty(Number(a.qty)),
      unit: a.unit || "份",
      parsedUnit: a.parsedUnit || "",
      category: normalizeCategoryKey(a.category) || "蔬果/菌藥",
      expiry: a.expiry || defaultExpiryStr()
    }));

    renderAiInvDrafts();
  } catch (err) {
    showAiInvError((err && err.message) || "AI 解析失敗，請稍後再試");
  } finally {
    aiInvParseBtn.disabled = false;
    aiInvParseBtn.textContent = "✨ AI 拆解清單";
  }
}

async function applyAiInventoryDrafts() {
  const selected = aiInvDrafts.filter((d) => d.checked);
  if (selected.length === 0) return;

  const operations = [];
  let addCount = 0;
  let editCount = 0;
  let removeCount = 0;

  selected.forEach((d, i) => {
    if (d.action === "add") {
      if (d.mergeTargetId && getAiInvTargetItem(d.mergeTargetId)) {
        operations.push({
          type: "merge",
          id: d.mergeTargetId,
          qty: roundQty(d.qty),
          expiry: d.expiry || ""
        });
      } else {
        operations.push({
          type: "add",
          item: {
            id: `${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
            name: d.name.trim(),
            category: d.category,
            qty: roundQty(d.qty),
            unit: (d.unit || "份").trim(),
            expiry: d.expiry,
            customEmoji: "",
            customImg: "",
            useBuiltInIcon: false
          }
        });
      }
      addCount++;
    } else if (d.action === "deduct") {
      const target = getAiInvTargetItem(d.targetId);
      if (!target) return;
      operations.push({ type: "deduct", id: target.id, qty: roundQty(d.qty) });
      if (roundQty(Number(target.qty) - Number(d.qty)) <= 0) removeCount++;
      else editCount++;
    } else if (d.action === "set") {
      const target = getAiInvTargetItem(d.targetId);
      if (!target) return;
      operations.push({ type: "set", id: target.id, qty: Math.max(0, roundQty(d.qty)) });
      if (roundQty(d.qty) <= 0) removeCount++;
      else editCount++;
    } else if (d.action === "remove") {
      operations.push({ type: "remove", id: d.targetId });
      removeCount++;
    }
  });

  if (operations.length === 0) return;

  aiInvApplyBtn.disabled = true;
  aiInvCancelBtn.disabled = true;
  aiInvParseBtn.disabled = true;
  try {
    const data = await apiRequest("/api/items/batch", {
      method: "POST",
      body: { operations }
    });
    applyCloudState(data.state);

    const parts = [];
    if (addCount > 0) parts.push(`新增 ${addCount}`);
    if (editCount > 0) parts.push(`調整 ${editCount}`);
    if (removeCount > 0) parts.push(`移除 ${removeCount}`);
    showToast(`✅ 已更新庫存（${parts.join("、")}）`);

    aiInvInput.value = "";
    aiInvDrafts = [];
    renderAiInvDrafts();
    closeAiInvModal();
  } catch (err) {
    showAiInvError((err && err.message) || "寫入庫存失敗，請稍後再試");
  } finally {
    aiInvCancelBtn.disabled = false;
    aiInvParseBtn.disabled = false;
    updateAiInvApplySummary();
  }
}

if (openAiInvBtn) openAiInvBtn.addEventListener("click", openAiInvModal);
if (aiInvBackdrop) aiInvBackdrop.addEventListener("click", closeAiInvModal);
if (aiInvCloseBtn) aiInvCloseBtn.addEventListener("click", closeAiInvModal);
if (aiInvCancelBtn) aiInvCancelBtn.addEventListener("click", closeAiInvModal);
if (aiInvClearBtn) {
  aiInvClearBtn.addEventListener("click", () => {
    aiInvInput.value = "";
    aiInvDrafts = [];
    showAiInvError("");
    renderAiInvDrafts();
    aiInvInput.focus();
  });
}
if (aiInvParseBtn) aiInvParseBtn.addEventListener("click", parseAiInventoryInput);
if (aiInvApplyBtn) aiInvApplyBtn.addEventListener("click", applyAiInventoryDrafts);

// =========================================================
// 顯示目前登入嘅家庭名稱（防入錯家庭）
// =========================================================
const HOUSEHOLD_CACHE_KEY = "fridge_household_info";
const householdBadgeEl = document.getElementById("household-badge");
const householdSettingsHintEl = document.getElementById("household-settings-hint");

function getHouseholdColorIndex(id) {
  const key = String(id || "").trim().toLowerCase();
  if (!key || key === "home") return 0;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return (hash % 5) + 1;
}

function renderHouseholdInfo(info) {
  const id = info && info.id ? String(info.id).trim() : "";
  const label = info && info.label ? String(info.label).trim() : id;
  const hasInfo = Boolean(aiConfig.workerUrl && id);

  if (householdBadgeEl) {
    if (!hasInfo) {
      householdBadgeEl.textContent = "";
      householdBadgeEl.className = "household-badge hidden";
    } else {
      const colorIdx = getHouseholdColorIndex(id);
      householdBadgeEl.textContent = `🏠 ${label}`;
      householdBadgeEl.className = `household-badge hh-tone-${colorIdx}`;
      householdBadgeEl.title = label === id ? `目前家庭：${id}` : `目前家庭：${label}（代號：${id}）`;
    }
  }

  if (householdSettingsHintEl) {
    if (!hasInfo) {
      householdSettingsHintEl.textContent = "";
      householdSettingsHintEl.classList.add("hidden");
    } else {
      const suffix = label && label !== id ? `（代號：${id}）` : "";
      householdSettingsHintEl.textContent = `✅ 目前對應家庭：🏠 ${label}${suffix}`;
      householdSettingsHintEl.classList.remove("hidden");
    }
  }
}

function updateHouseholdBadge(state) {
  if (!state || !state.householdId) return;
  const id = String(state.householdId).trim();
  const label = String(state.householdLabel || id).trim() || id;
  const info = { id, label };
  try {
    localStorage.setItem(HOUSEHOLD_CACHE_KEY, JSON.stringify(info));
  } catch (err) {}
  renderHouseholdInfo(info);
}

function clearHouseholdBadge() {
  try {
    localStorage.removeItem(HOUSEHOLD_CACHE_KEY);
  } catch (err) {}
  renderHouseholdInfo(null);
}

(function restoreCachedHousehold() {
  if (!aiConfig.workerUrl) {
    clearHouseholdBadge();
    return;
  }
  try {
    const cached = JSON.parse(localStorage.getItem(HOUSEHOLD_CACHE_KEY) || "null");
    renderHouseholdInfo(cached);
  } catch (err) {
    renderHouseholdInfo(null);
  }
})();

// 首次載入：先畫本機快取，再背景同步雲端家庭雪櫃
renderPresetOptions();
updateAiConfigStatus();
renderFridge();
if (isCloudEnabled()) {
  syncFromCloud({ silent: true, offerImportIfEmpty: true });
} else {
  setSyncStatus("未連接", "", "本機模式（未連接家庭雲端）");
}
