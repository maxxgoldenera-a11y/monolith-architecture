document.documentElement.classList.add("js");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll(".rv").forEach((el) => io.observe(el));
if (!calm) {
  const els = [...document.querySelectorAll("[data-parallax]")];
  let tick = false;
  const run = () => { tick = false; const h = innerHeight; els.forEach((el) => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > h) return; el.style.transform = "translateY(" + ((r.top + r.height / 2 - h / 2) * -0.05).toFixed(1) + "px)"; }); };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  run();
}
document.querySelectorAll("a[href]").forEach((a) => {
  const u = a.getAttribute("href");
  if (a.closest(".menu")) a.addEventListener("click", () => a.closest("details").removeAttribute("open"));
  if (calm || !u.endsWith(".html")) return;
  a.addEventListener("click", (e) => { e.preventDefault(); document.body.classList.add("out"); setTimeout(() => (location.href = u), 220); });
});
addEventListener("pageshow", () => document.body.classList.remove("out"));
