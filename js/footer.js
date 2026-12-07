async function loadFooter() {
  const mount = document.getElementById("footer");
  if (!mount) return;

  const response = await fetch("footer.html?v=1");
  if (!response.ok) throw new Error("Не удалось загрузить футер");
  mount.innerHTML = await response.text();

  const mobile = window.matchMedia("(max-width: 980px)");
  const buttons = mount.querySelectorAll(".acc__btn");
  const syncSections = () => {
    buttons.forEach((button) => {
      button.disabled = !mobile.matches;
      const expanded = !mobile.matches || button.parentElement.classList.contains("is-open");
      button.setAttribute("aria-expanded", String(expanded));
    });
  };
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const expanded = button.parentElement.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(expanded));
    });
  });
  mobile.addEventListener("change", syncSections);
  syncSections();

  const form = mount.querySelector("[data-news]");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    form.querySelector(".news__ok").hidden = false;
  });
}

loadFooter().catch((error) => console.error(error));
