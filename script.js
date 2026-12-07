/* ------------------------------------------------------------------
   TO ADD A NEW PAGE:
   1. Copy accountability.html and rename it (e.g. teamwork.html)
   2. Add one line to the PAGES list below
   The nav bar and home page cards update automatically.
------------------------------------------------------------------- */
const SITE_NAME = "Melanie Uchida";

const PAGES = [
  { title: "Accountability", file: "accountability.html", icon: "🎯", blurb: "What it means to own your actions and follow through." },
  // { title: "Your Next Page", file: "next-page.html", icon: "📘", blurb: "A short description of the page." },
];

const here = location.pathname.split("/").pop() || "index.html";

/* ---------- Navigation ---------- */
function buildNav() {
  const links = document.getElementById("nav-links");
  if (!links) return;

  const items = [{ title: "Home", file: "index.html" }, ...PAGES];
  links.innerHTML = items
    .map((p) => `<a href="${p.file}" class="${p.file === here ? "active" : ""}">${p.title}</a>`)
    .join("");

  const menuBtn = document.getElementById("menu-btn");
  menuBtn?.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
}

/* ---------- Home page cards ---------- */
function buildCards() {
  const grid = document.getElementById("page-grid");
  if (!grid) return;

  const cards = PAGES.map(
    (p) => `
    <a class="card reveal" href="${p.file}">
      <div class="tag">${p.icon}</div>
      <h3>${p.title}</h3>
      <p>${p.blurb}</p>
      <span class="go">Open page &rarr;</span>
    </a>`
  );

  cards.push(`
    <div class="card soon reveal">
      <div class="tag">➕</div>
      <h3>More coming soon</h3>
      <p>New pages will show up here automatically.</p>
    </div>`);

  grid.innerHTML = cards.join("");
}

/* ---------- Dark / light toggle ---------- */
function setupTheme() {
  const btn = document.getElementById("theme-btn");
  const root = document.documentElement;

  const saved = (() => { try { return localStorage.getItem("theme"); } catch { return null; } })();
  if (saved) root.dataset.theme = saved;

  const current = () =>
    root.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

  const paint = () => { if (btn) btn.textContent = current() === "dark" ? "☀️" : "🌙"; };
  paint();

  btn?.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    paint();
  });
}

/* ---------- Accordion ---------- */
function setupAccordions() {
  document.querySelectorAll(".acc-item").forEach((item) => {
    const btn = item.querySelector(".acc-btn");
    const panel = item.querySelector(".acc-panel");
    btn.setAttribute("aria-expanded", "false");

    btn.addEventListener("click", () => {
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      panel.style.maxHeight = open ? panel.scrollHeight + "px" : 0;
    });
  });
}

/* ---------- Scroll reveal ---------- */
function setupReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    }),
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Footer year ---------- */
function setupFooter() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  buildNav();
  buildCards();
  setupTheme();
  setupAccordions();
  setupReveal();
  setupFooter();
});
