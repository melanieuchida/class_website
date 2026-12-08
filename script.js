/* ------------------------------------------------------------------
   TO ADD A NEW PAGE:
   1. Copy accountability.html and rename it (e.g. teamwork.html)
   2. Add one line to the PAGES list below
   The nav bar and home page cards update automatically.
------------------------------------------------------------------- */
const SITE_NAME = "Melanie Uchida";

const PAGES = [
  { title: "Accountability", file: "accountability.html", icon: "🎯", blurb: "What it means to own your actions and follow through." },
  { title: "Environment", file: "environment.html", icon: "🏫", blurb: "Classroom culture, layout, organization, routines, and transitions." },
  { title: "Relationships", file: "relationships.html", icon: "🤝", blurb: "Building relationships with students, between students, and with families." },
  // { title: "Your Next Page", file: "next-page.html", icon: "📘", blurb: "A short description of the page." },
];

// Folder where script.js lives (the site root), so links work from any subfolder
const ROOT = new URL(".", document.currentScript.src).href;
const toUrl = (file) => new URL(file, ROOT).href;
const clean = (u) => u.split(/[?#]/)[0].replace(/index\.html$/, "");
const isHere = (file) => clean(toUrl(file)) === clean(location.href);

/* ---------- Navigation ---------- */
function buildNav() {
  const links = document.getElementById("nav-links");
  if (!links) return;

  const items = [{ title: "Home", file: "index.html" }, ...PAGES];
  links.innerHTML = items
    .map((p) => `<a href="${toUrl(p.file)}" class="${isHere(p.file) ? "active" : ""}">${p.title}</a>`)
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
    <a class="card reveal" href="${toUrl(p.file)}">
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

/* Keep open accordion panels the right height when the window is resized */
window.addEventListener("resize", () => {
  document.querySelectorAll(".acc-item.open .acc-panel").forEach((p) => {
    p.style.maxHeight = p.scrollHeight + "px";
  });
});

/* ---------- Side navigation highlight (long pages) ---------- */
function setupToc() {
  const links = [...document.querySelectorAll(".toc a")];
  if (!links.length || !("IntersectionObserver" in window)) return;

  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));

  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const link = byId.get(e.target.id);
      if (!link) return;
      links.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      const bar = link.parentElement; // scrolls sideways on phones
      bar.scrollTo({ left: link.offsetLeft - bar.clientWidth / 2 + link.clientWidth / 2, behavior: "smooth" });
    }),
    { rootMargin: "-20% 0px -70% 0px" }
  );

  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* ---------- SEL area filter (Relationships page) ---------- */
function setupSelFilter() {
  const buttons = [...document.querySelectorAll(".sel-filter button")];
  if (!buttons.length) return;
  const cards = [...document.querySelectorAll(".card[data-sel], .card.reveal:not(.res)")]
    .filter((c) => c.closest("#teacher-student, #student-student, #teacher-family"));

  buttons.forEach((btn) =>
    btn.addEventListener("click", () => {
      const area = btn.dataset.area;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      cards.forEach((c) => {
        const tags = (c.dataset.sel || "").split(" ");
        c.classList.toggle("dim", area !== "all" && !tags.includes(area));
      });
    })
  );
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
  setupToc();
  setupSelFilter();
  setupReveal();
  setupFooter();
});
