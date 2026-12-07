import { PRODUCTS, COLORS } from "./catalog-data.js";
import { $, $$, money, write } from "./utils.js";

const selections = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem("siluet-options"));
    return saved && typeof saved === "object" && !Array.isArray(saved)
      ? saved
      : {};
  } catch {
    return {};
  }
})();
function optionsFor(id) {
  const p = PRODUCTS[id];
  const saved =
    Object.hasOwn(selections, id) &&
    selections[id] &&
    typeof selections[id] === "object"
      ? selections[id]
      : {};
  if (!p.colors.includes(saved.color)) saved.color = p.colors[0];
  if (!p.sizes.includes(saved.size))
    saved.size = p.sizes.includes("M")
      ? "M"
      : p.sizes.includes("38")
        ? "38"
        : p.sizes[0];
  selections[id] = saved;
  return saved;
}
function colorButtons(id) {
  const chosen = optionsFor(id).color;
  return PRODUCTS[id].colors
    .map(
      (code) =>
        `<button class="dot ${code === chosen ? "is-on" : ""}" type="button" style="background:${COLORS[code].hex}" data-variant-id="${id}" data-variant-color="${code}" aria-label="${COLORS[code].name}" aria-pressed="${code === chosen}"></button>`,
    )
    .join("");
}
function cardHtml(id, { showControls = false, image } = {}) {
  const p = PRODUCTS[id];
  return `<article class="pcard" data-product-id="${id}">
    <a class="pcard__media" href="product.html?id=${id}"><img loading="lazy" src="${image ?? p.img}" alt="${p.name}"></a>
    <a class="pcard__name" href="product.html?id=${id}">${p.name}</a>
    <p class="pcard__price">${money(p.price)}</p>
    ${
      showControls
        ? `<div class="swatches" role="group" aria-label="Цвет">${colorButtons(id)}</div>
    <button type="button" class="btn" disabled>в корзину</button>`
        : ""
    }
  </article>`;
}
function syncOptions(id) {
  const selected = optionsFor(id);
  $$(`[data-variant-id="${id}"]`).forEach((button) => {
    const on = button.dataset.variantColor === selected.color;
    button.classList.toggle("is-on", on);
    button.setAttribute("aria-pressed", String(on));
  });
  if ($("[data-product-page]")?.dataset.current === id) {
    $("[data-color-name]").textContent = COLORS[selected.color].name;
    $$(".pinfo [data-size]").forEach((button) => {
      const on = button.dataset.size === selected.size;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
    });
    const note = $("[data-photo-color]");
    if (note) {
      note.hidden = selected.color === PRODUCTS[id].colors[0];
      note.textContent = "На фото показан основной цвет модели.";
    }
  }
}

export function initCardOptions() {
  document.addEventListener("click", (event) => {
    const color = event.target.closest("[data-variant-color]");
    if (color) {
      const id = color.dataset.variantId;
      optionsFor(id).color = color.dataset.variantColor;
      write("siluet-options", selections);
      syncOptions(id);
    }
  });
}

export { selections, optionsFor, colorButtons, cardHtml, syncOptions };
