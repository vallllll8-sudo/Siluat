import { PRODUCTS } from "./catalog-data.js";
import { openOverlay } from "./navigation.js";
import { $, money } from "./utils.js";

function renderSearch(query) {
  const list = $("[data-search-list]");
  if (!list) return;
  list.scrollTop = 0;
  const terms = query
    .toLowerCase()
    .replaceAll("ё", "е")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const items = Object.entries(PRODUCTS).filter(([, product]) => {
    const searchableText = `${product.name} ${product.cat}`
      .toLowerCase()
      .replaceAll("ё", "е");
    return terms.every((term) => searchableText.includes(term));
  });
  list.innerHTML =
    (terms.length ? items : items.slice(0, 12))
      .map(
        ([id, product]) =>
          `<a href="product.html?id=${id}">
            <img class="search-list__photo" src="${product.img}" width="44" height="44" loading="lazy" decoding="async" alt="" />
            <span class="search-list__name">${product.name}</span>
            <span class="search-list__price">${money(product.price)}</span>
          </a>`,
      )
      .join("") || '<p class="empty">Ничего не нашлось</p>';
}

export function initSearch() {
  document.addEventListener("click", (event) => {
    const searchTrigger = event.target.closest("[data-search-open]");
    if (searchTrigger) {
      const searchInput = $("[data-search-input]");
      renderSearch(searchInput?.value || "");
      openOverlay($("[data-modal='search']"), searchTrigger, searchInput);
    }
  });
  $("[data-search-input]")?.addEventListener("input", (event) =>
    renderSearch(event.target.value),
  );
}
