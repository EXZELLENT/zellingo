// Sends every [data-w3f] form to Web3Forms without leaving the page.
// While the access key in src/data/site.json is still the placeholder, the form has data-ready="false":
// nothing is sent and the visitor is told so.
for (const form of document.querySelectorAll<HTMLFormElement>('[data-w3f]')) {
  const status = form.querySelector<HTMLElement>('[data-status]');
  if (!status) continue;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.dataset.ready !== 'true') { status.textContent = form.dataset.pending ?? ''; return; }
    try {
      const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      status.textContent = (res.ok ? form.dataset.ok : form.dataset.fail) ?? '';
      if (res.ok) form.reset();
    } catch { status.textContent = form.dataset.fail ?? ''; }
  });
}
