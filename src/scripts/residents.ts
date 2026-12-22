// Brings the residents to life: scenes play when they come into view and again on hover,
// and the eyes follow the pointer. Nothing here runs when the visitor prefers reduced motion.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const scenes = [...document.querySelectorAll<SVGElement>('[data-scene]')];

const last = new WeakMap<Element, number>();
const play = (el: Element) => {
  if (reduce.matches || performance.now() - (last.get(el) ?? -1e4) < 4500) return;
  last.set(el, performance.now());
  el.classList.remove('play');
  void el.getBoundingClientRect();
  el.classList.add('play');
};
if ('IntersectionObserver' in window) {
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { play(e.target); seen.unobserve(e.target); }
  }, { threshold: 0.45 });
  scenes.forEach((s) => seen.observe(s));
}
for (const s of scenes) {
  const host = s.closest('a, article, .page-hero') ?? s;
  host.addEventListener('pointerenter', () => play(s));
  host.addEventListener('focusin', () => play(s));
}

const near = new Set<Element>();
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => { for (const e of entries) e.isIntersecting ? near.add(e.target) : near.delete(e.target); });
  document.querySelectorAll('.eye').forEach((e) => io.observe(e));
}
let px = 0, py = 0, queued = false;
const look = () => {
  queued = false;
  const boxes = [...near].map((eye) => [eye, eye.getBoundingClientRect()] as const);
  for (const [eye, b] of boxes) {
    const dx = px - (b.left + b.width / 2), dy = py - (b.top + b.height / 2);
    const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 60) * 42;
    (eye as SVGElement).style.setProperty('--ex', `${((dx / d) * k).toFixed(1)}%`);
    (eye as SVGElement).style.setProperty('--ey', `${((dy / d) * k).toFixed(1)}%`);
  }
};
const aim = (e: PointerEvent) => { px = e.clientX; py = e.clientY; if (!queued && !reduce.matches) { queued = true; requestAnimationFrame(look); } };
addEventListener('pointermove', aim, { passive: true });
addEventListener('pointerdown', aim, { passive: true });
