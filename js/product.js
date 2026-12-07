import { PRODUCTS } from "./catalog-data.js";
import { colorButtons, optionsFor, selections, syncOptions } from "./cards.js";
import { $, $$, money, write } from "./utils.js";

function fillProduct() {
  const root = $("[data-product-page]");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id") || "coat";
  const product = Object.hasOwn(PRODUCTS, id) ? PRODUCTS[id] : null;
  if (!product) {
    root.innerHTML =
      '<h1 class="page-title">Товар не найден</h1><a class="btn" href="catalog.html">Вернуться в каталог</a>';
    return;
  }
  root.dataset.current = id;
  document.title = product.name + " — Силуэт";
  $(".product").classList.toggle("single-product", id !== "coat");
  $(".gallery").classList.toggle("is-single", id !== "coat");
  $(".thumbs").hidden = id !== "coat";
  const selected = optionsFor(id);
  $(".pinfo .swatches").innerHTML = colorButtons(id);
  $(".pinfo .sizes").innerHTML = product.sizes
    .map(
      (size) =>
        `<button class="size ${size === selected.size ? "is-on" : ""}" type="button" data-size="${size}" aria-pressed="${size === selected.size}">${size === "ONE" ? "Единый" : size}</button>`,
    )
    .join("");
  $$("[data-gallery] button").forEach((button) => {
    button.hidden = id !== "coat";
  });
  if (id !== "coat") {
    const features = $("[data-panel='about'] ul");
    if (features) features.hidden = true;
    $("[data-panel='fabric']").textContent =
      "Состав этой модели уточняется. Данные будут добавлены в карточку товара.";
    $("[data-panel='care']").textContent =
      "Соблюдайте рекомендации на ярлыке изделия.";
    $("[data-panel='reviews']").textContent = "У этой модели пока нет отзывов.";
    $("[data-tab='reviews']").textContent = "Отзывы (0)";
    $(".rating").textContent = "Пока нет отзывов";
  }
  syncOptions(id);
  const title = $("[data-product-title]");
  if (title) title.textContent = product.name;
  const price = $("[data-product-price]");
  if (price) price.textContent = money(product.price);
  const text = $("[data-product-text]");
  if (text) text.textContent = product.text;
  const crumb = $("[data-product-crumb]");
  if (crumb) crumb.textContent = product.name;
  const img = $("[data-main-image]");
  if (img) {
    img.src = PRODUCTS[id].img;
    img.alt = product.name;
  }
  const images =
    id === "coat"
      ? [
          "images/product_card/first_product_type.webp",
          "images/product_card/third_product_type.webp",
          "images/product_card/fifth_product_type.webp",
          "images/product_card/second_product_type.webp",
        ]
      : [product.img];
  $$("[data-thumb]").forEach((btn, index) => {
    const src = images[index];
    btn.hidden = !src;
    if (!src) return;
    btn.dataset.thumb = src;
    btn.classList.toggle("is-on", index === 0);
    const thumbImg = btn.querySelector("img");
    if (thumbImg) thumbImg.src = src;
  });
}

export function initProduct() {
  if (!$("[data-product-page]")) return;
  fillProduct();
  document.addEventListener("click", (event) => {
    const size = event.target.closest(".pinfo [data-size]");
    if (size) {
      const id = $("[data-product-page]").dataset.current;
      optionsFor(id).size = size.dataset.size;
      write("siluet-options", selections);
      syncOptions(id);
    }
    const tab = event.target.closest("[data-tab]");
    if (tab) {
      $$("[data-tab]").forEach((btn) =>
        btn.classList.toggle("is-on", btn === tab),
      );
      $$("[data-tab]").forEach((button) =>
        button.setAttribute("aria-selected", String(button === tab)),
      );
      $$("[data-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.panel !== tab.dataset.tab;
      });
    }
    const thumb = event.target.closest("[data-thumb]");
    if (thumb && !thumb.hidden && !thumb.closest(".thumbs")?.hidden) {
      $$("[data-thumb]").forEach((btn) => btn.classList.remove("is-on"));
      thumb.classList.add("is-on");
      const img = $("[data-main-image]");
      if (img) img.src = thumb.dataset.thumb;
    }
  });
  $$("[data-gallery]").forEach((gallery) => {
    const shift = (dir) => {
      if (gallery.querySelector("[data-next]")?.hidden) return;
      const thumbs = $$("[data-thumb]").filter((button) => !button.hidden);
      const current = thumbs.findIndex((btn) =>
        btn.classList.contains("is-on"),
      );
      const next = thumbs[(current + dir + thumbs.length) % thumbs.length];
      next?.click();
    };
    gallery
      .querySelector("[data-prev]")
      ?.addEventListener("click", () => shift(-1));
    gallery
      .querySelector("[data-next]")
      ?.addEventListener("click", () => shift(1));
  });
  if (location.hash === "#reviews") $("[data-tab='reviews']")?.click();
}
