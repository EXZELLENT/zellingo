// The placement test island. The questions are already in the page as radio buttons;
// this shows one at a time, then works out the starting level and shows the result.
// Nothing is stored or sent anywhere.
const root = document.querySelector<HTMLElement>('[data-quiz]');
if (root) {
  const form = root.querySelector<HTMLFormElement>('[data-form]')!;
  const qs = [...root.querySelectorAll<HTMLFieldSetElement>('[data-q]')];
  const rail = [...root.querySelectorAll<HTMLElement>('.quiz__rail li')];
  const now = root.querySelector<HTMLElement>('[data-now]')!;
  const hint = root.querySelector<HTMLElement>('[data-hint]')!;
  const back = root.querySelector<HTMLButtonElement>('[data-back]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
  const result = root.querySelector<HTMLElement>('[data-result]')!;
  const review = root.querySelector<HTMLElement>('[data-review]')!;
  const levels = root.dataset.levels!.split(' ');
  const pass = Number(root.dataset.pass);
  const picked = (q: HTMLFieldSetElement) => q.querySelector<HTMLInputElement>('input:checked');
  let at = 0;

  const show = (i: number, focus = true) => {
    at = i;
    qs.forEach((q, k) => (q.hidden = k !== i));
    rail.forEach((li, k) => { li.classList.toggle('is-on', k === i); li.classList.toggle('is-done', k < i); });
    now.textContent = String(i + 1).padStart(2, '0');
    back.disabled = i === 0;
    const last = i === qs.length - 1;
    next.firstChild!.textContent = (last ? next.dataset.finishLabel : next.dataset.nextLabel) + ' ';
    hint.textContent = '';
    if (focus) qs[i].querySelector<HTMLElement>('legend')!.focus();
  };

  const finish = () => {
    const perLevel = new Map(levels.map((lv) => [lv, { right: 0, total: 0 }]));
    let right = 0;
    for (const q of qs) {
      const choice = picked(q);
      const ok = choice !== null && choice.value === q.dataset.answer;
      const tally = perLevel.get(q.dataset.level!)!;
      tally.total++;
      if (ok) { tally.right++; right++; }
      q.querySelectorAll<HTMLElement>('[data-verdict]').forEach((v) => (v.hidden = v.dataset.verdict !== (ok ? 'right' : choice ? 'wrong' : 'none')));
      q.classList.toggle('is-right', ok);
      q.classList.toggle('is-wrong', !ok);
      q.querySelectorAll<HTMLInputElement>('input').forEach((inp) => (inp.disabled = true));
      q.hidden = false;
      review.append(q);
    }
    // Starting level: the first level with fewer than `pass` right answers. All reached: one above the last tested.
    const start = levels.find((lv) => perLevel.get(lv)!.right < pass) ?? 'C1';
    result.querySelectorAll<HTMLElement>('[data-outcome]').forEach((o) => (o.hidden = o.dataset.outcome !== start));
    result.querySelectorAll<HTMLElement>('[data-stair]').forEach((s) => s.classList.toggle('is-you', s.dataset.stair === start));
    for (const [lv, tally] of perLevel) result.querySelector<HTMLElement>(`[data-level-score="${lv}"]`)!.textContent = `${tally.right} / ${tally.total}`;
    result.querySelector<HTMLElement>('[data-scoreline]')!.textContent = root.dataset.score!.replace('{n}', String(right)).replace('{total}', String(qs.length));
    // The button to the enquiry form takes the level along; nothing is sent until the visitor sends it.
    const ask = result.querySelector<HTMLAnchorElement>('[data-ask-level]')!;
    const url = new URL(ask.href);
    url.searchParams.set('level', start);
    ask.href = url.href;
    form.hidden = true;
    result.hidden = false;
    result.querySelector<HTMLElement>('[data-outcome]:not([hidden]) h2')!.focus();
    result.scrollIntoView({ block: 'start' });
  };

  next.addEventListener('click', () => {
    if (!picked(qs[at])) { hint.textContent = hint.dataset.text!; return; }
    if (at === qs.length - 1) finish(); else show(at + 1);
  });
  back.addEventListener('click', () => { if (at > 0) show(at - 1); });
  form.addEventListener('change', () => (hint.textContent = ''));
  form.addEventListener('submit', (e) => e.preventDefault());
  root.querySelector<HTMLButtonElement>('[data-again]')!.addEventListener('click', () => {
    for (const q of qs) {
      q.classList.remove('is-right', 'is-wrong');
      q.querySelectorAll<HTMLInputElement>('input').forEach((inp) => { inp.disabled = false; inp.checked = false; });
      q.querySelectorAll<HTMLElement>('[data-verdict]').forEach((v) => (v.hidden = true));
      hint.before(q);
    }
    result.hidden = true;
    form.hidden = false;
    show(0);
    root.scrollIntoView({ block: 'start' });
  });

  root.classList.add('is-live');
  show(0, false);
}
