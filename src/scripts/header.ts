// The bar shrinks with the scroll: --hp goes from 0 to 1 over the first 170 px (110 on small screens), eased
// at both ends. The compact state has two thresholds, so hovering around one point cannot make it flicker.
// With reduced motion the bar keeps its size.
const header = document.querySelector<HTMLElement>('[data-header]');
const line = document.querySelector<HTMLElement>('[data-progress]');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let last = -1;
let queued = false;

const paint = () => {
  queued = false;
  const y = Math.max(0, window.scrollY);
  const room = document.documentElement.scrollHeight - window.innerHeight;
  line?.style.setProperty('--read', room > 0 ? Math.min(1, y / room).toFixed(4) : '0');
  if (!header) return;
  let p = calm.matches ? 0 : Math.min(1, y / (window.innerWidth < 1100 ? 110 : 170));
  p = Math.round(p * p * (3 - 2 * p) * 1000) / 1000;
  if (p === last) return;
  last = p;
  header.style.setProperty('--hp', String(p));
  header.classList.toggle('is-compact', header.classList.contains('is-compact') ? p > 0.6 : p >= 0.98);
};
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };

addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
calm.addEventListener('change', queue);
paint();
