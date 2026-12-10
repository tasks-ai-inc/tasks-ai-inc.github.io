// Shared by every page: menu button, icons, reveal on scroll, governance scenes.
(() => {
  const nav = document.getElementById("nav"), btn = document.getElementById("menu-btn");
  if (!nav || !btn) return;
  const close = () => { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
  btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", String(o)); });
  // Choosing an item closes the menu; a link to the section already shown also scrolls to its top
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    close();
    const h = a.getAttribute("href");
    if (h && h[0] === "#" && (location.hash || "#home") === h) window.scrollTo(0, 0);
  }));
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  document.addEventListener("click", e => { if (!nav.contains(e.target) && !btn.contains(e.target)) close(); });
})();

// ---------- Governance scenes ----------
(() => {
  const btns = [...document.querySelectorAll(".gov-list [role=tab]")];
  const panes = [...document.querySelectorAll(".gov-stage [data-g]")];
  const crumb = document.getElementById("g-crumb");
  const CRUMB = ["Organization settings", "Finance close", "Finance close", "Sales ops", "Finance close", "Organization settings"];
  if (!btns.length) return;
  let auto = true, t = null, cur = 0;
  function show(n) {
    cur = n;
    btns.forEach((b, i) => b.setAttribute("aria-selected", String(i === n)));
    panes.forEach(p => p.hidden = Number(p.dataset.g) !== n);
    crumb.textContent = CRUMB[n];
  }
  btns.forEach((b, i) => b.addEventListener("click", () => { auto = false; clearInterval(t); show(i); }));
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    t = setInterval(() => { if (auto) show((cur + 1) % btns.length); }, 6000);
  }
  show(0);
})();


// ---------- Icons and motion ----------
(() => {
  try { if (window.lucide) lucide.createIcons(); } catch (e) {}
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const els = [...document.querySelectorAll(".reveal")];
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove("pre"); io.unobserve(e.target); } }), { threshold: 0.15 });
    els.forEach(el => { const r = el.getBoundingClientRect(); if (r.top > innerHeight) { el.classList.add("pre"); io.observe(el); } });
  }
  // The governance bar stops once someone picks a scene.
  document.querySelectorAll(".gov-list [role=tab]").forEach(b => b.addEventListener("click", () => b.parentElement.classList.add("still")));
  // Restart the bar's animation on each new scene.
  new MutationObserver(ms => ms.forEach(m => { if (m.attributeName === "aria-selected" && m.target.getAttribute("aria-selected") === "true") {
    m.target.style.animation = "none"; void m.target.offsetWidth; m.target.style.animation = ""; } }))
    .observe(document.querySelector(".gov-list") || document.body, { attributes: true, subtree: true, attributeFilter: ["aria-selected"] });
  // Count the dashboard's figures up when it shows.
  const kp = document.querySelector('[data-s="2"]');
  if (kp && !reduce) new MutationObserver(() => { if (!kp.hidden) kp.querySelectorAll(".k b").forEach(b => {
    const m = b.firstChild && b.firstChild.nodeValue && b.firstChild.nodeValue.match(/^(\$?)(\d+)/); if (!m) return;
    const end = Number(m[2]), pre = m[1], node = b.firstChild, rest = node.nodeValue.slice(m[0].length); let t0 = null;
    const step = ts => { t0 = t0 || ts; const k = Math.min(1, (ts - t0) / 900); node.nodeValue = pre + Math.round(end * (1 - Math.pow(1 - k, 3))) + rest; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }); }).observe(kp, { attributes: true, attributeFilter: ["hidden"] });
})();


// ---------- Motion 2 ----------
(() => {
  const bar = document.querySelector("header.bar");
  addEventListener("scroll", () => bar && bar.classList.toggle("scrolled", scrollY > 8), { passive: true });
  const wrap = document.getElementById("gov-scroll");
  const btns = [...document.querySelectorAll(".gov-list [role=tab]")];
  if (!wrap || !btns.length) return;
  const wide = matchMedia("(min-width: 921px)");
  let last = -1;
  function onScroll() {
    if (!wide.matches || wrap.offsetParent === null) return;
    const r = wrap.getBoundingClientRect(), span = r.height - innerHeight;
    if (span < 200) return; // the block is not taller than the screen: scenes change by click or on their own
    const k = Math.min(0.999, Math.max(0, -r.top / Math.max(1, span)));
    const n = Math.floor(k * btns.length), within = (k * btns.length - n) * 100;
    if (n !== last) { last = n; btns[n].click(); btns[n].parentElement.classList.remove("still"); }
    btns.forEach((b, i) => b.style.setProperty("--gp", i === n ? within.toFixed(1) + "%" : "0%"));
  }
  addEventListener("scroll", onScroll, { passive: true });
  // On wide screens a click scrolls to that screen's place.
  btns.forEach((b, i) => b.addEventListener("click", e => {
    if (!wide.matches || !e.isTrusted) return;
    const r = wrap.getBoundingClientRect(), span = r.height - innerHeight;
    if (span < 200) return;
    scrollTo({ top: scrollY + r.top + span * (i + 0.5) / btns.length, behavior: "smooth" });
  }));
})();
