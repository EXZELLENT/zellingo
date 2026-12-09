// Adds .in to [data-reveal] elements when they scroll into view. Without motion they are simply visible.
const root = document.documentElement;
const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (root.classList.contains('motion') && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('in'));
}
