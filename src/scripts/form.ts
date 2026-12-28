// Sends the enquiry form without leaving the page (src/ask.ts says where to).
// Without scripts the button stays off and a note says so: nothing typed ever ends up in an address.
const form = document.querySelector<HTMLFormElement>('[data-ask]');
if (form) {
  const get = <T extends HTMLElement>(sel: string) => form.querySelector<T>(sel)!;
  const topic = get<HTMLSelectElement>('[name="service"]');
  const message = get<HTMLTextAreaElement>('[name="message"]');
  const wants = get<HTMLInputElement>('[data-call]');
  const call = get<HTMLElement>('[data-call-fields]');
  const phone = get<HTMLInputElement>('[name="phone"]');
  const button = get<HTMLButtonElement>('button[type="submit"]');
  const status = get<HTMLElement>('[data-status]');
  const say = form.dataset;
  const done = document.querySelector<HTMLElement>('[data-ask-done]')!;

  // The number and the time are asked only when a call is wanted; a message is then optional.
  const setCall = () => {
    call.hidden = !wants.checked;
    phone.required = wants.checked;
    message.required = !wants.checked;
    get<HTMLElement>('[data-optional]').hidden = !wants.checked;
  };
  wants.addEventListener('change', setCall);
  setCall();

  const choose = (key: string | null) => {
    const option = [...topic.options].find((o) => o.dataset.key === key);
    if (option) topic.value = option.value;
  };
  const asked = new URLSearchParams(location.search);
  choose(asked.get('topic'));
  const level = asked.get('level') ?? '', date = asked.get('date') ?? '';
  if (/^[ABC][12]$/.test(level)) message.value = say.level!.replace('{level}', level);
  if (/^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date))) {
    message.value = say.day!.replace('{day}', new Intl.DateTimeFormat(say.locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date)));
  }
  // The list beside the form chooses a topic without loading the page again.
  for (const a of document.querySelectorAll<HTMLAnchorElement>('[data-topic]')) {
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      choose(a.dataset.topic!);
      document.getElementById('contact-form')!.scrollIntoView({ block: 'start' });
      get<HTMLInputElement>('[name="name"]').focus({ preventScroll: true });
    });
  }

  button.disabled = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!wants.checked) { data.phone = ''; data.callback = ''; }
    if (!data.message.trim()) data.message = say.callOnly!;
    button.disabled = true;
    status.textContent = say.sending!;
    // The server may need a moment to wake up; after a minute it counts as failed.
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 60000);
    let problem = say.fail!;
    try {
      const res = await fetch(form.dataset.to!, {
        method: 'POST', credentials: 'omit', signal: stop.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        status.textContent = '';
        form.reset();
        setCall();
        form.hidden = true;
        done.querySelector<HTMLElement>('[data-done-call]')!.hidden = !data.callback;
        done.hidden = false;
        done.focus();
        return;
      }
      if (res.status === 429) problem = say.many!;
      if (res.status === 400) problem = say.check!;
    } catch { /* no connection, or it took too long: the text stays in the form */ } finally {
      clearTimeout(timer);
      button.disabled = false;
    }
    status.textContent = problem;
  });
  done.querySelector('button')!.addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    get<HTMLInputElement>('[name="name"]').focus();
  });
}
