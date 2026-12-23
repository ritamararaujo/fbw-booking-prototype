/* Puts sample data from data.js into the page. The HTML says what goes where:

   data-text="trip.title"              the text of the element
   data-money="trip.price"             an amount, in the chosen currency
   data-icon="step.icon"               the icon, by name
   data-value="user.email"             the value of an input
   data-if="trip.severalFlights"       hides the element when there is nothing to show
   data-attr="href:route.link"         any attribute; separate several with a space
   data-each="step in flight.steps"    on a <template>: repeats it for each item
   data-each="route in routes | first 4"

   In the app, the server and your components do this job. */
window.fill = (() => {
  const look = (path, scope) => path.split(".").reduce((value, key) => (value == null ? undefined : value[key]), scope);

  let currency = "GBP";
  try {
    currency = sessionStorage.getItem("fbw-currency") || currency;
  } catch {}

  const money = (amount) => {
    const { symbol, rate } = FBW.currencies[currency];
    return symbol + (rate === 1 ? amount : Math.round((amount * rate) / 10) * 10).toLocaleString("en-GB");
  };

  /* Facts FBW still has to confirm are written [like this] and get a grey background. */
  const write = (el, value) => {
    el.textContent = "";
    for (const part of String(value ?? "").split(/(\[[^\]]+\])/)) {
      if (!part.startsWith("[")) el.append(part);
      else el.append(Object.assign(document.createElement("span"), { className: "to-confirm", textContent: part }));
    }
  };

  const bindings = {
    text: write,
    money: (el, amount) => {
      if (amount == null) return;
      el.dataset.amount = amount;
      el.textContent = money(amount);
    },
    icon: (el, name) => name && el.classList.add("icon-" + name),
    value: (el, value) => (el.value = value ?? ""),
    if: (el, value) => (el.hidden = !value),
  };

  function fill(root, scope) {
    root.querySelectorAll("[data-made]").forEach((el) => el.remove());

    for (const [name, apply] of Object.entries(bindings)) {
      root.querySelectorAll(`[data-${name}]`).forEach((el) => apply(el, look(el.dataset[name], scope)));
    }
    root.querySelectorAll("[data-attr]").forEach((el) => {
      for (const pair of el.dataset.attr.split(" ")) {
        const [attribute, path] = pair.split(":");
        const value = look(path, scope);
        if (value == null || value === false) el.removeAttribute(attribute);
        else el.setAttribute(attribute, value === true ? "" : value);
      }
    });

    root.querySelectorAll("template[data-each]").forEach((template) => {
      const [, name, path, limit] = template.dataset.each.match(/^(\w+) in ([\w.]+)(?: \| first (\d+))?$/);
      const items = Object.values(look(path, scope) || []).slice(0, limit ? Number(limit) : undefined);
      items.forEach((item, index) => {
        const copy = template.content.cloneNode(true);
        fill(copy, { ...scope, [name]: item, first: index === 0 });
        for (const el of copy.children) if (el.localName !== "template") el.dataset.made = "";
        template.before(copy);
      });
    });
  }

  fill.currency = () => currency;
  fill.setCurrency = (code) => {
    currency = code;
    try {
      sessionStorage.setItem("fbw-currency", code);
    } catch {}
    document.querySelectorAll("[data-amount]").forEach((el) => (el.textContent = money(Number(el.dataset.amount))));
  };
  return fill;
})();
