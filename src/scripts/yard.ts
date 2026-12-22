// A tiny physics yard: every letter is a disc that falls, bumps, rolls and can be thrown.
// It starts when the yard comes into view, and goes to sleep as soon as the pile is calm.
type Body = { el: HTMLElement; x: number; y: number; vx: number; vy: number; a: number; va: number; r: number };
const yard = document.querySelector<HTMLElement>('[data-yard]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

if (yard && !reduce.matches && 'IntersectionObserver' in window) {
  const box = yard.querySelector<HTMLElement>('[data-yard-box]')!;
  const btn = yard.querySelector<HTMLButtonElement>('[data-yard-btn]')!;
  const els = [...box.querySelectorAll<HTMLElement>('.yl')];
  let bodies: Body[] = [];
  let W = 0, H = 0, raf = 0, calm = 0, prev = 0, tidy = false, held: Body | null = null;
  let hx = 0, hy = 0;

  const place = (b: Body) => { b.el.style.transform = `translate(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px) rotate(${b.a.toFixed(3)}rad)`; };

  const slots = () => {
    const d = bodies[0].r * 2.15, cols = Math.max(5, Math.min(15, Math.floor(W / d))), rows = Math.ceil(bodies.length / cols);
    return bodies.map((_, i) => ({ x: W / 2 + ((i % cols) - (cols - 1) / 2) * (W / cols), y: H - (rows - Math.floor(i / cols) - .5) * d }));
  };

  const step = (dt: number) => {
    // How far things really move, not their speed: gravity keeps pulling on a pile that stands still.
    let moved = 0;
    const from = bodies.map((b) => [b.x, b.y]);
    const goal = tidy ? slots() : null;
    bodies.forEach((b, i) => {
      if (b === held) { b.vx = (hx - b.x) * 14; b.vy = (hy - b.y) * 14; }
      else if (goal) { b.vx += ((goal[i].x - b.x) * 90 - b.vx * 14) * dt; b.vy += ((goal[i].y - b.y) * 90 - b.vy * 14) * dt; b.va += (-Math.atan2(Math.sin(b.a), Math.cos(b.a)) * 90 - b.va * 14) * dt; }
      else b.vy += 2200 * dt;
      b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt;
    });
    if (!goal) {
      for (let pass = 0; pass < 4; pass++) {
        for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
          const p = bodies[i], q = bodies[j], dx = q.x - p.x, dy = q.y - p.y, min = p.r + q.r, d2 = dx * dx + dy * dy;
          if (d2 >= min * min || d2 === 0) continue;
          const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, push = (min - d) / 2;
          if (p !== held) { p.x -= nx * push; p.y -= ny * push; }
          if (q !== held) { q.x += nx * push; q.y += ny * push; }
          const v = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
          if (v < 0) { const k = v * .62; p.vx += k * nx; p.vy += k * ny; q.vx -= k * nx; q.vy -= k * ny; }
        }
        for (const b of bodies) {
          if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * .4; }
          if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * .4; }
          if (b.y > H - b.r) { b.y = H - b.r; if (b.vy > 0) b.vy = b.vy > 120 ? -b.vy * .32 : 0; b.vx *= .985; }
        }
      }
      for (const b of bodies) { b.vx *= .988; b.va += (b.vx / b.r - b.va) * .12; }
    }
    bodies.forEach((b, i) => { moved += Math.hypot(b.x - from[i][0], b.y - from[i][1]); });
    return moved / bodies.length / dt;
  };

  const frame = (now: number) => {
    const dt = Math.min(.1, (now - prev) / 1000 || .016), parts = Math.ceil(dt / .009);
    prev = now;
    let speed = 0;
    for (let i = 0; i < parts; i++) speed = Math.max(speed, step(dt / parts));
    bodies.forEach(place);
    calm = speed < 14 && !held ? calm + dt : 0;
    // A pile never gets perfectly still, so it is put to sleep after half a calm second.
    if (calm > .4) { raf = 0; bodies.forEach((b) => { b.vx = b.vy = b.va = 0; }); return; }
    raf = requestAnimationFrame(frame);
  };
  const wake = () => { calm = 0; if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } };

  const drop = () => {
    W = box.clientWidth; H = box.clientHeight;
    bodies = els.map((el, i) => {
      const r = el.offsetWidth / 2;
      return { el, r, x: r + Math.random() * (W - 2 * r), y: -r - i * r * .9, vx: (Math.random() - .5) * 200, vy: 0, a: (Math.random() - .5) * 2, va: 0 };
    });
    bodies.forEach(place);
    wake();
  };

  const start = () => {
    yard.classList.add('is-live');
    drop();
    btn.addEventListener('click', () => {
      tidy = !tidy;
      btn.textContent = tidy ? btn.dataset.drop! : btn.dataset.tidy!;
      if (!tidy) for (const b of bodies) { b.vy = -500 - Math.random() * 700; b.vx = (Math.random() - .5) * 900; }
      wake();
    });
    let moved = 0;
    const at = (e: PointerEvent) => { const r = box.getBoundingClientRect(); hx = Math.max(0, Math.min(W, e.clientX - r.left)); hy = Math.max(-40, Math.min(H, e.clientY - r.top)); };
    box.addEventListener('pointerdown', (e) => {
      const el = (e.target as Element).closest('.yl');
      const b = bodies.find((x) => x.el === el);
      if (!b || tidy) return;
      at(e); moved = 0; held = b;
      if (e.pointerType === 'mouse') { box.setPointerCapture(e.pointerId); e.preventDefault(); }
      wake();
    });
    box.addEventListener('pointermove', (e) => { if (held) { moved += Math.abs(e.movementX) + Math.abs(e.movementY); at(e); } });
    const release = () => {
      const b = held;
      held = null;
      if (!b) return;
      // A tap without dragging kicks the letter up.
      if (moved < 6) { b.vy = -1100; b.vx = (Math.random() - .5) * 500; }
      wake();
    };
    addEventListener('pointerup', release);
    addEventListener('pointercancel', release);
    let width = W;
    addEventListener('resize', () => { if (box.clientWidth !== width) { width = box.clientWidth; W = width; H = box.clientHeight; bodies.forEach((b) => { b.r = b.el.offsetWidth / 2; }); wake(); } });
  };
  const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { io.disconnect(); start(); } }, { threshold: .35 });
  io.observe(box);
}
