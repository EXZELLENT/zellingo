// The signature moment: the word on the stage changes script while you scroll.
// Without this script, or when the visitor prefers reduced motion, the stage stays a static
// specimen that shows every word at once (see .rail in site.css).
type Word = { lang: string; dir: 'ltr' | 'rtl'; word: string; roman: string; endonym: string; joined?: boolean; hello: string; name: string; gloss: string };

const root = document.documentElement;
const stage = document.querySelector<HTMLElement>('[data-stage]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 900px)');

if (stage) {
  const words: Word[] = JSON.parse(stage.dataset.words!);
  const box = stage.querySelector<HTMLElement>('.word-box')!;
  const guides = stage.querySelector<HTMLElement>('.guides')!;
  const rail = [...stage.querySelectorAll<HTMLElement>('.rail li')];
  const count = stage.querySelector<HTMLElement>('[data-count]')!;
  const endonym = stage.querySelector<HTMLElement>('[data-endonym]')!;
  const gloss = stage.querySelector<HTMLElement>('[data-gloss]')!;
  const visitor = stage.querySelector<HTMLElement>('[data-visitor]');
  const say = visitor?.querySelector<HTMLElement>('[data-say]');
  const spring = getComputedStyle(root).getPropertyValue('--z-spring').trim() || 'ease-out';
  const seg = 'Segmenter' in Intl ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
  let current = 0;
  let live = false;
  let ticking = false;

  const build = (w: Word) => {
    const el = document.createElement('span');
    el.className = 'word';
    el.lang = w.lang;
    el.dir = w.dir;
    // Joined scripts (Arabic) must stay one piece or the letters lose their connected shapes.
    const parts = w.joined ? [w.word] : seg ? [...seg.segment(w.word)].map((s) => s.segment) : [...w.word];
    for (const p of parts) {
      const ch = document.createElement('span');
      ch.className = 'ch';
      ch.textContent = p;
      el.append(ch);
    }
    return el;
  };

  const fit = (el: HTMLElement) => {
    el.style.fontSize = '';
    const pad = parseFloat(getComputedStyle(box).paddingLeft);
    let max = Math.min(guides.offsetWidth, box.clientWidth - pad);
    // On wide screens the word shares its line with the visitor and the list of languages.
    if (wide.matches && visitor && rail[0]) {
      const from = box.getBoundingClientRect().left + pad;
      max = Math.min(max, rail[0].getBoundingClientRect().left - from - visitor.offsetWidth * 1.15 - 28);
    }
    if (el.offsetWidth > max) el.style.fontSize = `${(max / el.offsetWidth).toFixed(3)}em`;
  };

  const label = (i: number) => {
    const w = words[i];
    count.textContent = String(i + 1).padStart(2, '0');
    endonym.textContent = w.endonym === w.name ? w.endonym : `${w.endonym} · ${w.name}`;
    gloss.textContent = w.roman ? `${w.roman} · ${w.gloss}` : w.gloss;
    // The visitor on the baseline hops and says hello in the language of the word.
    if (visitor && say) {
      say.textContent = w.hello; say.lang = w.lang; say.dir = w.dir;
      visitor.classList.remove('hop'); void visitor.offsetWidth; visitor.classList.add('hop');
    }
    rail.forEach((li, n) => li.classList.toggle('is-on', n === i));
  };

  const show = (i: number, animate: boolean) => {
    const dir = i >= current ? 1 : -1;
    current = i;
    label(i);
    const olds = [...box.querySelectorAll<HTMLElement>('.word')];
    const next = build(words[i]);
    box.append(next);
    fit(next);
    if (!animate) { olds.forEach((o) => o.remove()); return; }
    for (const old of olds) {
      if (old.dataset.leaving) continue;
      old.dataset.leaving = '1';
      const chs = [...old.children] as HTMLElement[];
      chs.forEach((ch, n) => {
        ch.getAnimations().forEach((a) => a.cancel());
        ch.animate(
          [{ transform: 'none', opacity: 1 }, { transform: `translateY(${dir * 0.45}em) rotate(${n % 2 ? 14 : -14}deg) scale(.6)`, opacity: 0 }],
          { duration: 220, delay: n * 28, easing: 'cubic-bezier(.5,0,.9,.4)', fill: 'both' },
        );
      });
      setTimeout(() => old.remove(), 260 + chs.length * 28);
    }
    [...next.children].forEach((ch, n) => {
      (ch as HTMLElement).animate(
        [{ transform: `translateY(${dir * -0.6}em) rotate(${n % 2 ? -18 : 18}deg) scale(.5)`, opacity: 0 }, { opacity: 1, offset: 0.25 }, { transform: 'none', opacity: 1 }],
        { duration: 900, delay: 140 + n * 70, easing: spring, fill: 'backwards' },
      );
    });
  };

  visitor?.addEventListener('click', () => { visitor.classList.remove('hop'); void visitor.offsetWidth; visitor.classList.add('hop'); });

  const measure = () => {
    ticking = false;
    if (!live) return;
    const rect = stage.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
    const i = Math.round(p * (words.length - 1));
    if (i !== current) show(i, true);
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(measure); } };
  const onResize = () => { box.querySelectorAll<HTMLElement>('.word:not([data-leaving])').forEach(fit); onScroll(); };

  const start = () => {
    live = true;
    root.classList.add('stage-live');
    show(0, false);
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onResize);
    document.fonts?.ready.then(onResize);
    measure();
  };
  const stop = () => {
    live = false;
    root.classList.remove('stage-live');
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onResize);
    show(0, false);
  };

  if (!reduce.matches) start();
  reduce.addEventListener('change', () => (reduce.matches ? stop() : start()));
}
