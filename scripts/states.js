/* Only for states.html: marks the state you picked and switches the preview width. Leave it out of the app. */
(() => {
  const links = [...document.querySelectorAll('a[target="preview"]')];
  const widths = [...document.querySelectorAll("[data-set-width]")];
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[target="preview"]');
    if (link) {
      links.forEach((el) => el.setAttribute("aria-current", el === link));
      document.querySelector("[data-open-alone]").href = link.href;
    }
    const width = event.target.closest("[data-set-width]");
    if (width) {
      document.querySelector("[data-width]").dataset.width = width.dataset.setWidth;
      widths.forEach((el) => el.setAttribute("aria-pressed", el === width));
    }
  });
})();
