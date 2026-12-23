/* Interaction only: switching states, opening panels, counters, filters and messages.
   Nothing here draws a screen or decides how it looks. That is all in the HTML. */
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const query = new URLSearchParams(location.search);
  const memory = {
    set: (key, value) => { try { sessionStorage.setItem("fbw-" + key, value); } catch {} },
    take: (key) => { try { const value = sessionStorage.getItem("fbw-" + key); sessionStorage.removeItem("fbw-" + key); return value; } catch { return null; } },
  };

  /* ---------- States: quote.html#return shows <section data-state="return"> ---------- */
  const states = $$("[data-state]");
  let scope = {};
  let timer;

  const scopeFor = (section) => {
    const trip = FBW.trips[query.get("trip") || section.dataset.trip];
    const who = query.get("user") || section.dataset.user;
    const client = FBW.clients[trip?.client] || FBW.clients.james;
    return {
      ...FBW,
      trip,
      client,
      forClient: Boolean(trip?.client),
      forSelf: Boolean(trip && !trip.client),
      user: FBW.users[who] || FBW.users.guest,
      booker: FBW.users.concierge,
      route: FBW.routes.find((route) => route.id === (query.get("route") || section.dataset.route)),
      case: FBW.cases[section.dataset.case],
      who,
    };
  };

  function show(name, arrivedByLink) {
    const section = states.find((el) => el.dataset.state === name) || states[0];
    if (!section) return;
    /* A trip with several flights has its own state on some screens */
    if (section.dataset.severalFlights && FBW.trips[query.get("trip")]?.severalFlights) return show(section.dataset.severalFlights);
    clearTimeout(timer);
    $$("dialog[open]").forEach((dialog) => dialog.close());
    states.forEach((el) => (el.hidden = el !== section));
    scope = scopeFor(section);
    fill(section, scope);
    $$("[data-shared]").forEach((el) => fill(el, scope));
    $$("[data-for]").forEach((el) => (el.hidden = !el.dataset.for.split(" ").includes(scope.who)));
    if (section.dataset.opens) open(section.dataset.opens);
    if (section.dataset.then && arrivedByLink) timer = setTimeout(() => (location.hash = section.dataset.then), 4000);
    document.dispatchEvent(new CustomEvent("statechange", { detail: section }));
  }

  /* quote.html?all shows every state of the screen, one under the other */
  function showAll() {
    states.forEach((el) => {
      el.hidden = false;
      fill(el, scopeFor(el));
      const label = Object.assign(document.createElement("p"), { className: "bg-ink px-4 py-2 font-mono text-small text-on-dark", textContent: `${el.dataset.label}  #${el.dataset.state}` });
      el.prepend(label);
    });
    scope = scopeFor(states[0]);
    $$("[data-shared]").forEach((el) => fill(el, scope));
  }

  addEventListener("hashchange", () => {
    const name = location.hash.slice(1);
    if (!states.some((el) => el.dataset.state === name)) return;
    show(name, true);
    scrollTo(0, 0);
    toast(memory.take("toast"));
  });

  /* ---------- Panels and menus: data-open="chat" opens <dialog id="chat"> ---------- */
  let opener;

  function open(id, from) {
    const dialog = document.getElementById(id);
    opener = from;
    const plane = from?.dataset.plane && FBW.aircraft.find((item) => item.id === from.dataset.plane);
    fill(dialog, { ...scope, plane });
    if (dialog.classList.contains("menu") && from) {
      const box = from.getBoundingClientRect();
      dialog.style.setProperty("--menu-left", Math.max(16, Math.min(box.left, innerWidth - 376)) + "px");
      dialog.style.setProperty("--menu-top", box.bottom + scrollY + 10 + "px");
    }
    $$("[data-counter]", dialog).forEach((el) => (el.textContent = counts()[el.dataset.counter]));
    updateCounters(dialog);
    dialog.showModal();
  }

  /* A click outside an open panel closes it */
  document.addEventListener("click", (event) => {
    if (event.target.localName !== "dialog") return;
    const box = event.target.getBoundingClientRect();
    const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) event.target.close();
  });

  /* ---------- Fields in the trip search ---------- */
  const setField = (value, note) => {
    const field = opener?.matches(".trip-field") ? opener : opener?.parentElement;
    const text = field && $("[data-field-value]", field);
    if (!text) return;
    text.textContent = value;
    text.removeAttribute("data-empty");
    field.removeAttribute("aria-invalid");
    if (note != null && $("[data-field-note]", field)) $("[data-field-note]", field).textContent = note;
  };

  /* Who is travelling */
  const party = new WeakMap();
  const counts = () => {
    const key = $("[data-state]:not([hidden])") || document.body;
    if (!party.has(key)) party.set(key, { adults: 1, children: 0, infants: 0, pets: 0, bags: 1, ...scope.trip?.count });
    return party.get(key);
  };
  const plural = (n, one, many = one + "s") => (n ? `${n} ${n === 1 ? one : many}` : "");
  const updateCounters = (dialog) =>
    $$("[data-count]", dialog).forEach((button) => {
      const [sign, kind] = [button.dataset.count[0], button.dataset.count.slice(1)];
      button.disabled = sign === "-" && counts()[kind] <= (kind === "adults" ? 1 : 0);
    });

  function count(button) {
    const [sign, kind] = [button.dataset.count[0], button.dataset.count.slice(1)];
    const n = counts();
    n[kind] += sign === "+" ? 1 : -1;
    const dialog = button.closest("dialog");
    $(`[data-counter="${kind}"]`, dialog).textContent = n[kind];
    updateCounters(dialog);
    const people = [plural(n.adults, "adult"), plural(n.children, "child", "children"), plural(n.infants, "infant"), plural(n.pets, "dog")];
    setField(people.filter(Boolean).join(" · "), plural(n.bags, "bag") || "No bags");
  }

  /* Date and time */
  function setWhen(dialog) {
    const [date, time] = [$("[data-date]", dialog).value, $("[data-time]", dialog).value];
    if (!date) return;
    const day = new Date(date + "T12:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", "");
    setField(`${day} · ${time}`, scope.trip?.isReturn ? undefined : $('[data-choose][aria-pressed="true"]', dialog)?.textContent);
  }

  /* Legs of a multi-leg trip */
  const numberLegs = (legs) => $$("[data-leg-number]", legs).forEach((el, index) => (el.textContent = index + 1));
  function addLeg(section) {
    const legs = $("[data-legs]", section);
    if (legs.children.length >= 6) return toast("Up to 6 flights in one trip. Sofia can help with more.");
    legs.append($("#new-leg").content.cloneNode(true));
    numberLegs(legs);
  }

  /* ---------- Searching and filtering lists ---------- */
  function search(input) {
    const list = document.getElementById(input.dataset.search);
    const words = input.value.trim().toLowerCase();
    const rows = $$("[data-row]", list);
    rows.forEach((row) => (row.hidden = !row.textContent.toLowerCase().includes(words)));
    const none = rows.every((row) => row.hidden);
    $$("[data-no-match]", list).forEach((el) => (el.hidden = !none));
    $$("[data-searched]", list).forEach((el) => (el.textContent = input.value.trim()));
    $$("[data-list-heading]", list).forEach((el) => (el.hidden = Boolean(words)));
  }

  function filter(button) {
    const wanted = button.dataset.filter;
    choose(button);
    $$("[data-tags]", button.closest("[data-state]")).forEach((el) => (el.hidden = wanted !== "all" && !el.dataset.tags.split(" ").includes(wanted)));
  }

  /* One choice in a group */
  function choose(button) {
    const attribute = button.hasAttribute("aria-checked") ? "aria-checked" : "aria-pressed";
    $$(`[${attribute}]`, button.parentElement).forEach((el) => el.setAttribute(attribute, el === button));
  }

  /* ---------- Chat ---------- */
  function say(dialog, kind, text) {
    const message = $(`template[data-message="${kind}"]`, dialog).content.cloneNode(true);
    if (text) $("[data-message-text]", message).textContent = text;
    $("[data-messages]", dialog).append(message);
    $("[data-messages]", dialog).lastElementChild.scrollIntoView({ block: "nearest" });
  }

  document.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    if (!form.matches("[data-chat]")) return $(".button-primary", form)?.click();
    const input = $("input", form);
    if (!input.value.trim()) return;
    const dialog = form.closest("dialog");
    say(dialog, "mine", input.value.trim());
    input.value = "";
    setTimeout(() => say(dialog, "reply"), 1600);
  });

  /* ---------- Short messages at the bottom of the screen ---------- */
  function toast(text) {
    if (!text) return;
    const box = $("#toast");
    box.textContent = text;
    box.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => (box.hidden = true), 3200);
  }

  /* ---------- Links ---------- */
  function follow(event, link) {
    const url = new URL(link.href);
    if (link.hasAttribute("data-keep-trip")) {
      for (const key of ["trip", "user"]) if (query.has(key) && !url.searchParams.has(key)) url.searchParams.set(key, query.get(key));
      link.href = url;
    }
    if (link.dataset.toastNext) memory.set("toast", link.dataset.toastNext);
    memory.set("followed", "yes");
    if (link.dataset.loading) {
      event.preventDefault();
      const { trip, user } = link.closest("[data-state]").dataset;
      const loading = states.find((el) => el.dataset.state === link.dataset.loading);
      if (trip) loading.dataset.trip = trip;
      if (user) loading.dataset.user = user;
      show(link.dataset.loading);
      setTimeout(() => (location.href = url), 1200);
    } else if (url.href === location.href) {
      toast(memory.take("toast"));
    }
  }

  /* ---------- One listener for every button ---------- */
  document.addEventListener("click", (event) => {
    const el = event.target.closest("a[href], button, [data-toast]");
    if (!el) return;
    const data = el.dataset;
    if (el.localName === "a") follow(event, el);
    if ("dismiss" in data) el.closest("[data-dismissible]")?.setAttribute("hidden", "");
    if ("pick" in data) setField(data.pick, data.note);
    if ("choose" in data) choose(el);
    if (data.filter) filter(el);
    if (data.count) count(el);
    if (data.setDate) $("[data-date]", el.closest("dialog")).value = data.setDate;
    if ("setDate" in data) choose(el);
    if ("setWhen" in data) setWhen(el.closest("dialog"));
    if (data.setCurrency) setCurrency(data.setCurrency);
    if ("resend" in data) {
      const dialog = el.closest("dialog");
      $("[data-not-sent]", dialog).hidden = true;
      setTimeout(() => say(dialog, "reply"), 1600);
    }
    if (data.toggle) {
      const panel = document.getElementById(data.toggle);
      panel.hidden = !panel.hidden;
      el.setAttribute("aria-expanded", !panel.hidden);
      el.textContent = panel.hidden ? data.more : data.less;
    }
    if (data.add) addLeg(el.closest("[data-state]"));
    if (data.remove) {
      const legs = el.closest("[data-legs]");
      if (legs.children.length > 2) el.closest("[data-leg]").remove();
      else location.hash = "filled";
      numberLegs(legs);
    }
    if ("close" in data || "pick" in data) el.closest("dialog")?.close();
    if (data.toast) toast(data.toast);
    if (data.open) open(data.open, el);
  });

  document.addEventListener("input", (event) => event.target.dataset.search && search(event.target));

  /* ---------- Currency ---------- */
  function setCurrency(code) {
    fill.setCurrency(code);
    $$("[data-currency]").forEach((select) => (select.value = code));
    $$("[data-set-currency]").forEach((button) => button.setAttribute("aria-pressed", button.dataset.setCurrency === code));
  }
  document.addEventListener("change", (event) => "currency" in event.target.dataset && setCurrency(event.target.value));

  /* ---------- Start ---------- */
  if (query.has("all")) showAll();
  else show(location.hash.slice(1), memory.take("followed"));
  setCurrency(fill.currency());
  toast(memory.take("toast"));
})();
