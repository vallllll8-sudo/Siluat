import { $, $$, read, write } from "./utils.js";

const cityKey = "siluet-city";

let activeOverlay;
let overlayTrigger;

function setMenu(open) {
  $(".nav")?.classList.toggle("is-open", open);
  $("[data-menu-open]")?.setAttribute("aria-expanded", String(open));
}

function overlayControls() {
  return $$(
    "a[href], button, input, select, textarea, [tabindex]",
    activeOverlay,
  ).filter(
    (control) =>
      control.tabIndex >= 0 &&
      !control.disabled &&
      control.getClientRects().length,
  );
}

function openOverlay(panel, trigger, firstControl) {
  if (!panel) return;
  activeOverlay = panel;
  overlayTrigger = trigger;
  panel.classList.add("is-open");
  $("[data-overlay]")?.classList.add("is-open");
  document.body.classList.add("locked");
  (firstControl || overlayControls()[0])?.focus();
}

function closeAll() {
  const menuOpen = $(".nav")?.classList.contains("is-open");
  const trigger = overlayTrigger;
  activeOverlay?.classList.remove("is-open");
  if (activeOverlay?.id === "filters") {
    activeOverlay.removeAttribute("role");
    activeOverlay.removeAttribute("aria-modal");
  }
  activeOverlay = null;
  overlayTrigger = null;
  $("[data-overlay]")?.classList.remove("is-open");
  document.body.classList.remove("locked", "filters-open");
  setMenu(false);
  if (trigger?.getClientRects().length) {
    trigger.focus();
  } else if (menuOpen) {
    $("[data-menu-open]")?.focus();
  }
}

function syncHeader() {
  const city = read(cityKey, "");
  const label = $("[data-city-label]");
  if (city && label) label.textContent = city;
  $$("[data-city]").forEach((button) => {
    const selected = button.dataset.city === city;
    button.classList.toggle("is-on", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

export function initNavigation() {
  document.addEventListener("headerLoaded", syncHeader);
  syncHeader();
  document.addEventListener("click", (event) => {
    const cityTrigger = event.target.closest("[data-city-open]");
    if (cityTrigger) {
      openOverlay(
        $("[data-modal='city']"),
        cityTrigger,
        $("[data-city].is-on"),
      );
    }
    if (event.target.closest("[data-close], [data-overlay]")) closeAll();
    if (event.target.closest("[data-menu-open]")) {
      setMenu(!$(".nav")?.classList.contains("is-open"));
    }
    const city = event.target.closest("[data-city]");
    if (city) {
      write(cityKey, city.dataset.city);
      syncHeader();
      closeAll();
    }
    const navLink = event.target.closest(".nav a");
    if (navLink) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && (activeOverlay || $(".nav.is-open"))) {
      event.preventDefault();
      closeAll();
    }
    if (event.key !== "Tab" || !activeOverlay) return;
    const controls = overlayControls();
    const first = controls[0];
    const last = controls.at(-1);
    const focused = document.activeElement;
    if (
      !activeOverlay.contains(focused) ||
      focused === (event.shiftKey ? first : last)
    ) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
  });
  window.matchMedia("(max-width: 980px)").addEventListener("change", ({ matches }) => {
    if (!matches && activeOverlay?.id === "filters") closeAll();
    if (!matches) setMenu(false);
  });
}

export { openOverlay };
