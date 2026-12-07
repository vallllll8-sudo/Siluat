import { PRODUCTS } from "./catalog-data.js";
import { cardHtml } from "./cards.js";
import { openOverlay } from "./navigation.js";
import { $, $$ } from "./utils.js";

const catalogLayout = window.matchMedia("(max-width: 980px)");
let catalogPages = 1;

function updateCatalogPage() {
  const grid = $("[data-grid]");
  const more = $("[data-catalog-more]");
  const pageSize = catalogLayout.matches ? 6 : 9;
  const limit = catalogPages * pageSize;
  let matched = 0;
  $$("[data-card]", grid).forEach((card) => {
    const matches = card.hasAttribute("data-matches");
    if (matches) matched += 1;
    card.hidden = !matches || matched > limit;
  });
  if (more) more.hidden = matched <= limit;
}

function renderCatalog() {
  const grid = $("[data-grid]");
  if (!grid) return;
  const featured = [
    "trench",
    "blazer",
    "sweater",
    "shirt",
    "pants",
    "skirt",
    "boots",
    "dress",
    "sneakers",
  ];
  const ids = [...new Set([...featured, ...Object.keys(PRODUCTS)])];
  grid.innerHTML = ids
    .map((id) => cardHtml(id, { showControls: true }))
    .join("");
  Array.from(grid.children).forEach((card, order) => {
    const product = PRODUCTS[card.dataset.productId];
    card.dataset.card = "";
    card.dataset.order = order;
    card.dataset.name = product.name;
    card.dataset.price = product.price;
    card.dataset.cat = product.category;
    card.dataset.sizes = product.sizes.join(",");
    card.dataset.colors = product.colors.join(",");
    card.dataset.seasons = product.seasons.join(",");
    card.dataset.styles = product.styles.join(",");
  });

  catalogLayout.addEventListener("change", updateCatalogPage);
  $("[data-catalog-more]")?.addEventListener("click", () => {
    const nextCard = $("[data-matches][hidden]", grid);
    catalogPages += 1;
    updateCatalogPage();
    nextCard?.querySelector("a")?.focus();
  });
}

function applyCatalogQuery() {
  const grid = $("[data-grid]");
  if (!grid) return;
  const cat = new URLSearchParams(location.search).get("cat");
  if (!cat) return;
  const input = $$("[data-filter-cat]").find((input) => input.value === cat);
  if (input) input.checked = true;
  $$("[data-cat-chip]").forEach((chip) =>
    chip.classList.toggle("is-on", chip.dataset.catChip === cat),
  );
}

function applyFilters() {
  const grid = $("[data-grid]");
  if (!grid) return;
  const cats = $$("[data-filter-cat]:checked").map((el) => el.value);
  const sizes = $$("[data-filter-size].is-on").map(
    (el) => el.dataset.filterSize,
  );
  const colors = $$("[data-filter-color].is-on").map(
    (el) => el.dataset.filterColor,
  );
  const seasons = $$("[data-filter-season].is-on").map(
    (el) => el.dataset.filterSeason,
  );
  $$("[data-cat-chip]").forEach((button) =>
    button.classList.toggle(
      "is-on",
      cats.length === 0
        ? !button.dataset.catChip
        : cats.length === 1 && button.dataset.catChip === cats[0],
    ),
  );
  const style = $("[data-filter-style]")?.value || "";
  const min = Number($("[data-price-min]")?.value || 0);
  const max = Number($("[data-price-max]")?.value || 0);
  grid.classList.toggle(
    "is-filtered",
    Boolean(
      cats.length ||
      sizes.length ||
      colors.length ||
      seasons.length ||
      style ||
      min ||
      max,
    ),
  );
  let shown = 0;
  $$("[data-card]", grid).forEach((card) => {
    const okCat = !cats.length || cats.includes(card.dataset.cat);
    const has = (value, item) => value.split(",").includes(item);
    const okSize =
      !sizes.length || sizes.some((size) => has(card.dataset.sizes, size));
    const okColor =
      !colors.length || colors.some((color) => has(card.dataset.colors, color));
    const okSeason =
      !seasons.length ||
      seasons.some((season) => has(card.dataset.seasons, season));
    const okStyle = !style || has(card.dataset.styles, style);
    const price = Number(card.dataset.price);
    const okPrice = (!min || price >= min) && (!max || price <= max);
    const visible =
      okCat && okSize && okColor && okSeason && okStyle && okPrice;
    card.toggleAttribute("data-matches", visible);
    if (visible) shown += 1;
  });
  catalogPages = 1;
  updateCatalogPage();
  const empty = $("[data-catalog-empty]");
  if (empty) {
    empty.hidden = shown > 0;
    empty.textContent =
      min && max && min > max
        ? "Цена «от» больше цены «до». Исправьте диапазон."
        : "Товары не найдены. Измените фильтры или сбросьте их.";
  }
  const note = $("[data-found]");
  if (note) {
    const word =
      shown % 10 === 1 && shown % 100 !== 11
        ? "товар"
        : shown % 10 >= 2 &&
            shown % 10 <= 4 &&
            (shown % 100 < 10 || shown % 100 >= 20)
          ? "товара"
          : "товаров";
    note.textContent = `Найдено ${shown} ${word}`;
  }
}

function sortCards() {
  const grid = $("[data-grid]");
  const mode = $("[data-sort]")?.value;
  if (!grid || !mode) return;
  const cards = $$("[data-card]", grid);
  cards.sort((a, b) => {
    if (mode === "price-asc")
      return Number(a.dataset.price) - Number(b.dataset.price);
    if (mode === "price-desc")
      return Number(b.dataset.price) - Number(a.dataset.price);
    if (mode === "name")
      return a.dataset.name.localeCompare(b.dataset.name, "ru");
    return Number(a.dataset.order) - Number(b.dataset.order);
  });
  cards.forEach((card) => grid.appendChild(card));
  catalogPages = 1;
  updateCatalogPage();
}

export function initCatalog() {
  if (!$("[data-grid]")) return;
  renderCatalog();
  applyCatalogQuery();
  applyFilters();
  document.addEventListener("click", (event) => {
    const filterTrigger = event.target.closest("[data-filters-open]");
    if (filterTrigger) {
      document.body.classList.add("filters-open");
      const filters = $("#filters");
      filters?.setAttribute("role", "dialog");
      filters?.setAttribute("aria-modal", "true");
      openOverlay(filters, filterTrigger);
    }
    const chip = event.target.closest("[data-cat-chip]");
    if (chip) {
      $$("[data-cat-chip]").forEach((el) =>
        el.classList.toggle("is-on", el === chip),
      );
      const value = chip.dataset.catChip;
      $$("[data-filter-cat]").forEach((input) => {
        input.checked = value && input.value === value;
      });
      applyFilters();
    }
    const toggle = event.target.closest(
      "[data-filter-size], [data-filter-color], [data-filter-season]",
    );
    if (toggle) {
      toggle.classList.toggle("is-on");
      toggle.setAttribute(
        "aria-pressed",
        String(toggle.classList.contains("is-on")),
      );
      applyFilters();
    }
    if (event.target.closest("[data-reset-filters]")) {
      $$("[data-filter-cat]").forEach((input) => {
        input.checked = false;
      });
      $$(
        "[data-filter-size], [data-filter-color], [data-filter-season]",
      ).forEach((button) => {
        button.classList.remove("is-on");
        button.setAttribute("aria-pressed", "false");
      });
      $$("[data-price-min], [data-price-max], [data-filter-style]").forEach(
        (input) => {
          input.value = "";
        },
      );
      $$("[data-cat-chip]").forEach((button) =>
        button.classList.toggle("is-on", !button.dataset.catChip),
      );
      applyFilters();
    }
  });
  $("[data-sort]")?.addEventListener("change", sortCards);
  $("[data-filter-style]")?.addEventListener("change", applyFilters);
  $$("[data-filter-cat], [data-price-min], [data-price-max]").forEach((el) =>
    el.addEventListener("input", applyFilters),
  );
}
