/* ==========================================================================
   SOME COFFEE — script.js
   ========================================================================== */

/* --------------------------------------------------------------------------
   CONFIG — link-uri ușor de completat quando disponibile
   -------------------------------------------------------------------------- */
const CONFIG = {
  // Adaugă aici link-ul real Google Maps / Waze când este disponibil.
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Strada+Ion+Brezoianu+60+Bucuresti",
  // Adaugă aici link-ul real de Facebook al cafenelei când este furnizat.
  facebookUrl: "https://www.facebook.com/somecoffee",
};

/* --------------------------------------------------------------------------
   MENU_ITEMS — meniu demonstrativ / placeholder.
   ATENȚIE: produsele și prețurile de mai jos NU sunt informații confirmate.
   Înlocuiește acest array cu meniul real înainte de publicare.
   -------------------------------------------------------------------------- */
const MENU_ITEMS = [
  {
    category: "Cafea",
    items: [
      { name: "Espresso", price: "10 lei" },
      { name: "Espresso Double", price: "12 lei" },
      { name: "Americano", price: "12 lei" },
      { name: "Cappuccino", price: "16 lei" },
      { name: "Flat White", price: "18 lei" },
      { name: "Latte", price: "18 lei" },
      { name: "Iced Latte", price: "20 lei" },
    ],
  },
  {
    category: "Specialty",
    items: [
      { name: "V60", price: "25 lei" },
      { name: "Aeropress", price: "25 lei" },
      { name: "Cold Brew", price: "20 lei" },
    ],
  },
  {
    category: "Ceva rece",
    items: [
      { name: "Fresh de portocale", price: "22 lei" },
      { name: "Lemonade", price: "18 lei" },
      { name: "Iced Tea", price: "18 lei" },
    ],
  },
  {
    category: "Ceva dulce",
    items: [
      { name: "Croissant", price: "12 lei" },
      { name: "Cookie", price: "10 lei" },
      { name: "Banana Bread", price: "15 lei" },
      { name: "Cheesecake", price: "20 lei" },
    ],
  },
];

document.addEventListener("DOMContentLoaded", () => {
  applyConfigLinks();
  renderMenu();
  initNavbarScrollState();
  initMobileMenu();
  initScrollReveal();
});

/* --------------------------------------------------------------------------
   Config links — Maps & Facebook
   -------------------------------------------------------------------------- */
function applyConfigLinks() {
  const mapsTargets = [
    document.getElementById("mapsLink"),
    document.getElementById("finalCtaMaps"),
  ];
  mapsTargets.forEach((el) => {
    if (el) el.href = CONFIG.mapsUrl;
  });

  const fbTarget = document.getElementById("footerFacebookLink");
  if (fbTarget) fbTarget.href = CONFIG.facebookUrl;
}

/* --------------------------------------------------------------------------
   Menu rendering — dintr-o singură sursă de date (MENU_ITEMS)
   -------------------------------------------------------------------------- */
function renderMenu() {
  const ticket = document.getElementById("menuTicket");
  if (!ticket) return;

  const html = MENU_ITEMS.map((group) => {
    const rows = group.items
      .map(
        (item) => `
        <div class="menu-row">
          <span class="menu-row__name">${escapeHtml(item.name)}</span>
          <span class="menu-row__leader" aria-hidden="true"></span>
          <span class="menu-row__price">${escapeHtml(item.price)}</span>
        </div>`
      )
      .join("");

    return `
      <div class="menu-category">
        <p class="menu-category__title">${escapeHtml(group.category)}</p>
        ${rows}
      </div>`;
  }).join("");

  ticket.innerHTML = html;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* --------------------------------------------------------------------------
   Navbar — stare la scroll
   -------------------------------------------------------------------------- */
function initNavbarScrollState() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const updateState = () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 40);
  };

  updateState();
  window.addEventListener("scroll", updateState, { passive: true });
}

/* --------------------------------------------------------------------------
   Mobile menu
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const burger = document.getElementById("burgerBtn");
  const menu = document.getElementById("mobileMenu");
  if (!burger || !menu) return;

  const closeMenu = () => {
    menu.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  };

  burger.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

/* --------------------------------------------------------------------------
   Scroll reveal — IntersectionObserver, respectă reduced motion
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const revealEls = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = (i % 4) * 70;
          setTimeout(() => el.classList.add("is-visible"), delay);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}