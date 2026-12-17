// Sends every [data-w3f] form to Web3Forms without leaving the page.
// The access key is the hidden access_key field, which the page fills from src/data/site.json.
// If that key is missing, empty or still the placeholder, nothing is sent and the visitor is told so.
for (const form of document.querySelectorAll<HTMLFormElement>('[data-w3f]')) {
  const status = form.querySelector<HTMLElement>('[data-status]');
  if (!status) continue;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const key = form.querySelector<HTMLInputElement>('input[name="access_key"]')?.value.trim() ?? '';
    const action = form.getAttribute('action') ?? '';
    const ready = form.dataset.ready === 'true'
      && key.length > 0
      && !/placeholder/i.test(key)
      && action.startsWith('https://api.web3forms.com/');
    if (!ready) { status.textContent = form.dataset.pending ?? ''; return; }
    try {
      const res = await fetch(action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      status.textContent = (res.ok ? form.dataset.ok : form.dataset.fail) ?? '';
      if (res.ok) form.reset();
    } catch { status.textContent = form.dataset.fail ?? ''; }
  });
}
