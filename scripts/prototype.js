/* The small "States" button in the corner. A tool for looking around the prototype: leave it out of the app. */
(() => {
  if (window.self !== window.top) return;
  const states = [...document.querySelectorAll("[data-state]")];
  const box = document.createElement("details");
  box.className = "fixed top-16 left-2.5 z-40 text-small text-on-dark desk:top-auto desk:bottom-4.5 desk:left-4.5";
  const link = "block rounded-segment px-2 py-1.5 text-on-dark-soft hover:bg-on-dark/8 aria-[current=true]:bg-on-dark aria-[current=true]:text-ink";
  box.innerHTML = `
    <summary class="flex h-10 w-fit list-none items-center rounded-full border border-night-line-strong bg-night-raised px-3.5 shadow-bar">States</summary>
    <nav aria-label="Prototype" class="absolute top-12 left-0 max-h-96 w-72 overflow-y-auto rounded-panel border border-night-line-strong bg-night-raised p-3 shadow-popover desk:top-auto desk:bottom-12">
      <a class="${link}" href="states.html">All screens and states</a>
      <a class="${link}" href="?all">Show this screen’s states together</a>
      <hr class="my-2 border-night-line-strong">
      ${states.map((el) => `<a class="${link}" href="#${el.dataset.state}">${el.dataset.label}</a>`).join("")}
    </nav>`;
  document.body.append(box);
  const mark = () => {
    const current = states.find((el) => !el.hidden)?.dataset.state;
    box.querySelectorAll('a[href^="#"]').forEach((a) => a.setAttribute("aria-current", a.getAttribute("href") === "#" + current));
  };
  document.addEventListener("statechange", mark);
  mark();
})();
