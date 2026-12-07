import { PRODUCTS } from "./catalog-data.js";
import { cardHtml } from "./cards.js";
import { $, $$, money } from "./utils.js";

const LOOK_SEASONS = ["Весна", "Лето", "Осень", "Зима"];
const LOOK_STYLES = ["Повседневный", "Деловой", "Вечерний"];

const EVENING_LOOKS = [
  ["dress", "shoes", "bag"],
  ["top", "skirt", "shoes"],
  ["dress", "bag"],
  ["dress", "shoes"],
  ["top", "skirt"],
];
const BUSINESS_LOOKS = [
  ["jacket", "top", "pants"],
  ["top", "pants", "shoes"],
  ["top", "skirt", "shoes"],
  ["top", "pants", "accessory"],
  ["top", "pants"],
  ["top", "skirt"],
];
const CASUAL_LOOKS = [
  ["top", "pants", "shoes"],
  ["top", "skirt", "shoes"],
  ["dress", "shoes", "bag"],
  ["top", "pants", "accessory"],
  ["top", "pants"],
  ["top", "skirt"],
];

function setBudget(input) {
  const min = Number(input.min);
  const max = Number(input.max);
  const value = Number(input.value);
  const percent = ((value - min) / (max - min)) * 100;
  input.style.setProperty("--p", percent + "%");
  const label = $("[data-budget-label]");
  if (label) label.textContent = "До " + money(value);
}

function lookTemplates(season, style) {
  if (style === "Вечерний") {
    return season === "Лето"
      ? [["dress", "shoes", "bag", "jewelry"], ...EVENING_LOOKS]
      : EVENING_LOOKS;
  }
  if (style === "Деловой") {
    return season === "Зима"
      ? [["outerwear", "top", "pants"], ...BUSINESS_LOOKS]
      : BUSINESS_LOOKS;
  }
  if (season === "Зима") {
    return [
      ["outerwear", "knit", "pants"],
      ["knit", "pants", "shoes"],
      ["knit", "pants"],
      ...CASUAL_LOOKS,
    ];
  }
  if (season === "Лето") {
    return [["top", "pants", "shoes", "accessory"], ...CASUAL_LOOKS];
  }
  return [
    ["jacket", "top", "pants"],
    ["knit", "pants", "shoes"],
    ...CASUAL_LOOKS,
  ];
}

function lookSignature(ids) {
  return [...ids].sort().join(",");
}

const featuredLook = ["sweater", "jeans", "bag"];
const featuredLookSignature = lookSignature(featuredLook);

function findLook(season, style, budget, shownLooks) {
  if (
    season === "Осень" &&
    style === "Повседневный" &&
    budget === 10000 &&
    !shownLooks?.has(featuredLookSignature)
  ) {
    return featuredLook;
  }
  const availableByRole = {};
  for (const [id, product] of Object.entries(PRODUCTS)) {
    if (
      !product.lookRole ||
      product.price > budget ||
      !product.seasons.includes(season) ||
      !product.styles.includes(style)
    )
      continue;
    (availableByRole[product.lookRole] ??= []).push(id);
    if (product.lookRole === "bag") (availableByRole.accessory ??= []).push(id);
  }

  for (const template of lookTemplates(season, style)) {
    const groups = template.map((role) => availableByRole[role] || []);
    let best = [];
    let bestTotal = 0;
    let bestSeasonMatches = -1;
    const ids = [];

    function chooseNext(total, seasonMatches) {
      if (ids.length === groups.length) {
        if (shownLooks?.size && shownLooks.has(lookSignature(ids))) return;
        if (
          seasonMatches > bestSeasonMatches ||
          (seasonMatches === bestSeasonMatches && total > bestTotal)
        ) {
          best = [...ids];
          bestTotal = total;
          bestSeasonMatches = seasonMatches;
        }
        return;
      }
      for (const id of groups[ids.length]) {
        const nextTotal = total + PRODUCTS[id].price;
        if (nextTotal > budget) continue;
        ids.push(id);
        chooseNext(
          nextTotal,
          seasonMatches + Number(PRODUCTS[id].seasons.length === 1),
        );
        ids.pop();
      }
    }

    chooseNext(0, 0);
    if (best.length) return best;
  }
  return [];
}

function getLookParams() {
  const params = new URLSearchParams(location.search);
  const requestedSeason = params.get("season");
  const requestedStyle = params.get("style");
  const season = LOOK_SEASONS.includes(requestedSeason)
    ? requestedSeason
    : "Осень";
  const style = LOOK_STYLES.includes(requestedStyle)
    ? requestedStyle
    : "Повседневный";
  const requestedBudget = Number(params.get("budget") || 10000);
  const budget = Number.isFinite(requestedBudget)
    ? Math.max(10000, Math.min(100000, requestedBudget))
    : 10000;
  return { season, style, budget };
}

function selectSeason(season) {
  $$("[data-season]").forEach((button) => {
    const selected = button.dataset.season === season;
    button.classList.toggle("is-on", selected);
    button.setAttribute("aria-checked", String(selected));
  });
  const input = $("[data-season-input]");
  if (input) input.value = season;
}

function fillResult() {
  const root = $("[data-result]");
  if (!root) return;
  const { season, style, budget } = getLookParams();
  const edit = $(".edit-look", root);
  if (edit)
    edit.href =
      "constructor.html?" + new URLSearchParams({ season, style, budget });
  $$("[data-chip-season]").forEach((el) => {
    el.textContent = season;
  });
  $$("[data-chip-style]").forEach((el) => {
    el.textContent = style;
  });
  $$("[data-chip-budget]").forEach((el) => {
    el.textContent = money(budget);
  });
  const previousButton = $("[data-previous-look]", root);
  const nextButton = $("[data-next-look]", root);
  const status = $("[data-next-look-status]", root);
  const ids = findLook(season, style, budget);
  renderLook(root, ids);
  if (!ids.length || !previousButton || !nextButton) return;

  const history = [ids];
  const shownLooks = new Set([lookSignature(ids)]);
  const nextLabel = nextButton.textContent;
  let index = 0;
  let next = findLook(season, style, budget, shownLooks);
  if (!next.length) return;

  previousButton.hidden = false;
  nextButton.hidden = false;

  function showCurrentLook() {
    const current = history[index];
    renderLook(root, current);
    previousButton.disabled = index === 0;
    nextButton.disabled = index === history.length - 1 && !next.length;
    nextButton.textContent = nextButton.disabled
      ? "Все образы просмотрены"
      : nextLabel;
    status.textContent =
      "Текущий комплект: " +
      current.map((id) => PRODUCTS[id].name).join(", ") +
      ".";
  }

  previousButton.addEventListener("click", () => {
    index -= 1;
    showCurrentLook();
  });

  nextButton.addEventListener("click", () => {
    if (index === history.length - 1) {
      history.push(next);
      shownLooks.add(lookSignature(next));
      next = findLook(season, style, budget, shownLooks);
    }
    index += 1;
    showCurrentLook();
  });
}

function renderLook(root, ids) {
  root.dataset.ids = ids.join(",");
  const preview = $("[data-look-preview]", root);
  const featured = lookSignature(ids) === featuredLookSignature;
  const resultImage = (id) =>
    featured && id === "sweater"
      ? "images/layout/knit-look.jpg"
      : PRODUCTS[id].img;
  if (preview) {
    preview.classList.toggle("is-featured", featured);
    preview.hidden = ids.length === 0;
    preview.dataset.items = ids.length;
    if (featured) {
      const photo = document.createElement("img");
      photo.src = "images/layout/autumn.jpg";
      photo.alt = "Собранный образ со свитером, джинсами и сумкой";
      preview.replaceChildren(photo);
    } else {
      preview.replaceChildren(
        ...ids.map((id) => {
          const product = PRODUCTS[id];
          const photo = document.createElement("img");
          photo.src = product.img;
          photo.alt = product.name;
          return photo;
        }),
      );
    }
  }
  const total = ids.reduce((sum, id) => sum + PRODUCTS[id].price, 0);
  $$("[data-look-total]").forEach((el) => {
    el.textContent = money(total);
  });
  const desktop = $("[data-look-cards]");
  if (desktop) {
    desktop.innerHTML =
      ids
        .map((id) =>
          cardHtml(id, { showControls: true, image: resultImage(id) }),
        )
        .join("") ||
      '<p class="empty">Не найден комплект в пределах бюджета. Измените параметры.</p>';
  }
  const list = $("[data-look-list]");
  if (list) {
    list.innerHTML =
      ids
        .map((id) => {
          const product = PRODUCTS[id];
          return `<article class="look-row"><a class="look-link" href="product.html?id=${id}">
        <img src="${resultImage(id)}" alt="${product.name}">
        <span><strong>${product.name}</strong><br>${money(product.price)}</span>
      </a></article>`;
        })
        .join("") ||
      '<p class="empty">Комплект не найден. Измените параметры подбора.</p>';
  }
}

export function initConstructor() {
  const budget = $("[data-budget]");
  if (!budget) return;

  const { season, style, budget: amount } = getLookParams();
  selectSeason(season);
  $("#style").value = style;
  budget.value = amount;
  setBudget(budget);
  budget.addEventListener("input", () => setBudget(budget));
  $$("[data-season]").forEach((button) => {
    button.addEventListener("click", () => selectSeason(button.dataset.season));
  });
}

export { fillResult, findLook };
