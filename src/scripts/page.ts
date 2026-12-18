// Small enhancements for the homepage. Everything works without this script:
// menus are <details>, the area ruler is radio + CSS, content is visible.
const root = document.documentElement;
const desktop = window.matchMedia("(min-width: 64rem)");
const phone = window.matchMedia("(max-width: 47.99rem)");

// Header: compact after the first screen starts to scroll.
const header = document.querySelector<HTMLElement>("[data-header]");
if (header) {
  const onScroll = () => header.classList.toggle("is-compact", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Catalog panel (desktop): close on outside click, Escape and anchor jump.
const catalogMenu = document.querySelector<HTMLDetailsElement>("[data-catalog-menu]");
// Mobile menu: lock page scroll while open, close after an anchor tap.
const mnav = document.querySelector<HTMLDetailsElement>("[data-mnav]");

document.addEventListener("click", (e) => {
  const t = e.target as Node;
  if (catalogMenu?.open && !catalogMenu.contains(t)) catalogMenu.open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (catalogMenu?.open) {
    catalogMenu.open = false;
    catalogMenu.querySelector("summary")?.focus();
  }
  if (mnav?.open) {
    mnav.open = false;
    mnav.querySelector("summary")?.focus();
  }
});
if (mnav) {
  const summary = mnav.querySelector("summary");
  const sync = () => {
    root.classList.toggle("menu-open", mnav.open);
    summary?.setAttribute("aria-label", mnav.open ? "Закрити меню" : "Меню");
    summary?.setAttribute("aria-expanded", String(mnav.open));
  };
  mnav.addEventListener("toggle", sync);
  sync();
  mnav.querySelectorAll<HTMLAnchorElement>("[data-mnav-link]").forEach((a) =>
    a.addEventListener("click", () => {
      mnav.open = false;
    }),
  );
  desktop.addEventListener("change", (e) => {
    if (e.matches) mnav.open = false;
  });
}

// Area ruler: announce the result for screen readers (the visual switch is pure CSS).
const ruler = document.querySelector<HTMLFieldSetElement>("[data-ruler]");
const live = document.querySelector<HTMLElement>("[data-sizing-live]");
if (ruler && live) {
  ruler.addEventListener("change", (e) => {
    const input = e.target as HTMLInputElement;
    const result = document.querySelector<HTMLElement>(`[data-result="${input.value}"]`);
    if (result) live.textContent = (result.textContent ?? "").replace(/\s+/g, " ").trim();
  });
}

// Catalog groups: open lists on wide screens, folded accordions on phones.
const groups = document.querySelectorAll<HTMLDetailsElement>("[data-acc]");
const syncGroups = () => groups.forEach((g) => (g.open = !phone.matches));
syncGroups();
phone.addEventListener("change", syncGroups);

// Bottom call bar (phones): shown after #hero has left the screen, hidden inside #contacts.
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const heroEl = document.getElementById("hero");
const contactsEl = document.getElementById("contacts");
if (bar && heroEl && contactsEl && "IntersectionObserver" in window) {
  let heroVisible = true;
  let contactsVisible = false;
  const sync = () => bar.classList.toggle("is-shown", !heroVisible && !contactsVisible);
  new IntersectionObserver(([e]) => {
    heroVisible = e.isIntersecting;
    sync();
  }).observe(heroEl);
  new IntersectionObserver(
    ([e]) => {
      contactsVisible = e.isIntersecting;
      sync();
    },
    { rootMargin: "0px 0px -30% 0px" },
  ).observe(contactsEl);
} else if (bar) {
  bar.classList.add("is-shown");
}
