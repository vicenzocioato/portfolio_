const root = document.documentElement;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sections = [...document.querySelectorAll("section")];
const pags = [...document.querySelectorAll(".pag")];
const heads = [...document.querySelectorAll(".head")];
const tl = document.getElementById("tl");
const bar = document.getElementById("progress");

document.fonts.ready.then(() => requestAnimationFrame(() => root.classList.add("ready")));

if (!calm) {
  const targets = new Set(document.querySelectorAll(".titulo, .card, .projeto, .item, .exp-card, #container > *, #conteudo aside > p:not(.adj), .dwl"));
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      reveal.unobserve(el);
      el.classList.add("in");
      const delay = parseFloat(el.style.getPropertyValue("--d")) || 0;
      setTimeout(() => el.classList.remove("rv", "in"), 1000 + delay);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  targets.forEach((el) => {
    const index = [...el.parentElement.children].indexOf(el);
    const base = el.closest("#comeco") ? 350 : 0;
    el.style.setProperty("--d", base + Math.min(index, 4) * 70 + "ms");
    el.classList.add("rv");
    reveal.observe(el);
  });
}

const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const i = sections.indexOf(entry.target);
    pags.forEach((p, k) => p.classList.toggle("ativa", k === i));
    heads.forEach((h) => h.classList.toggle("on", h.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-45% 0px -45% 0px" });
sections.forEach((s) => spy.observe(s));

let ticking = false;
function update() {
  ticking = false;
  const max = root.scrollHeight - innerHeight;
  bar.style.setProperty("--sp", max > 0 ? scrollY / max : 0);
  const r = tl.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
  tl.style.setProperty("--p", p);
}
function schedule() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(update);
}
addEventListener("scroll", schedule, { passive: true });
addEventListener("resize", schedule);
update();

if (fine) {
  root.classList.add("has-cursor");
  const dot = document.getElementById("cursor");
  const ring = document.getElementById("ring");
  const interactive = "a, .skill";
  let mx = innerWidth / 2, my = innerHeight / 2;
  let rx = mx, ry = my, rs = 1, ts = 1, seen = false;

  addEventListener("pointermove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (!seen) {
      seen = true;
      rx = mx;
      ry = my;
      dot.style.opacity = ring.style.opacity = 1;
    }
    const over = e.target.closest(interactive);
    ts = over ? 1.7 : 1;
    ring.classList.toggle("on", !!over);
  }, { passive: true });

  const frame = () => {
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    rs += (ts - rs) * 0.18;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${rs})`;
    requestAnimationFrame(frame);
  };
  frame();
}