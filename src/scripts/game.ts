// The der/die/das game. Words come from the page (data-nouns). Streak and best score live in localStorage only.
interface Noun { word: string; article: string; en: string; rule?: string }
const KEY = 'zellingo.play.v1';
const root = document.querySelector<HTMLElement>('[data-game]');
if (root) {
  const nouns: Noun[] = JSON.parse(root.dataset.nouns!);
  const rules: Record<string, string> = JSON.parse(root.dataset.rules!);
  const wordEl = root.querySelector<HTMLElement>('[data-word]')!;
  const wordText = root.querySelector<HTMLElement>('[data-word-text]')!;
  const artEl = root.querySelector<HTMLElement>('[data-art]')!;
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-article]')];
  const feedback = root.querySelector<HTMLElement>('[data-feedback]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
  const streakEl = root.querySelector<HTMLElement>('[data-streak]')!;
  const bestEl = root.querySelector<HTMLElement>('[data-best]')!;
  const motion = document.documentElement.classList.contains('motion');

  // Storage can be switched off (private mode, settings): then the game just counts for this visit.
  const load = () => {
    try { const s = JSON.parse(localStorage.getItem(KEY) ?? '{}'); return { streak: Number(s.streak) || 0, best: Number(s.best) || 0 }; }
    catch { return { streak: 0, best: 0 }; }
  };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* not stored */ } };
  const state = load();

  // Every word once in random order, then a fresh shuffle.
  let queue: Noun[] = [];
  const draw = () => {
    if (queue.length === 0) {
      queue = [...nouns];
      for (let i = queue.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [queue[i], queue[j]] = [queue[j], queue[i]]; }
    }
    return queue.pop()!;
  };
  let current: Noun;

  const paint = () => { streakEl.textContent = String(state.streak); bestEl.textContent = String(state.best); };
  const setWord = (text: string) => {
    wordText.textContent = text;
    wordEl.textContent = '';
    [...text].forEach((ch, i) => {
      const span = document.createElement('span');
      span.className = 'ch';
      span.style.setProperty('--i', String(i));
      span.textContent = ch === ' ' ? ' ' : ch;
      wordEl.append(span);
    });
  };
  const ask = (focus: boolean) => {
    current = draw();
    root.classList.remove('is-right', 'is-wrong');
    setWord(current.word);
    artEl.textContent = '';
    feedback.textContent = '';
    next.hidden = true;
    buttons.forEach((b) => { b.disabled = false; b.classList.remove('is-answer', 'is-miss'); b.removeAttribute('aria-pressed'); });
    if (focus) buttons[0].focus();
  };
  const answer = (b: HTMLButtonElement) => {
    const ok = b.dataset.article === current.article;
    state.streak = ok ? state.streak + 1 : 0;
    state.best = Math.max(state.best, state.streak);
    save(); paint();
    root.classList.add(ok ? 'is-right' : 'is-wrong');
    buttons.forEach((x) => { x.disabled = true; x.classList.toggle('is-answer', x.dataset.article === current.article); });
    b.setAttribute('aria-pressed', 'true');
    if (!ok) b.classList.add('is-miss');
    artEl.textContent = current.article;
    const rule = current.rule ? ` ${rules[current.rule] ?? ''}` : '';
    feedback.textContent = `${ok ? root.dataset.right : root.dataset.wrong} ${current.article} ${current.word} · ${root.dataset.english}: ${current.en}.${rule}`;
    next.hidden = false;
    next.focus({ preventScroll: !motion });
  };

  buttons.forEach((b) => b.addEventListener('click', () => answer(b)));
  next.addEventListener('click', () => ask(true));
  root.querySelector<HTMLButtonElement>('[data-reset]')!.addEventListener('click', () => { state.streak = 0; state.best = 0; save(); paint(); });

  paint();
  root.classList.add('is-live');
  ask(false);
}
