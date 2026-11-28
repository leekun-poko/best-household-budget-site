// Kakeibo House — routing and the working controls.
// Hash routes: #/ (this month) · #/ledger · #/envelopes · #/plan · #/reflect
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { added, envelopesPage, home, ledgerPage, missing, planPage, reflectPage, reflectTick, yen } from './views.js';

const app = document.getElementById('app');
const plan = {}; // envelope re-planning, kept for the session
let filter = 'all';

function wire() {
  // Ledger: filter chips + add-entry form
  document.querySelectorAll('[data-filter]').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.filter; render(); }));
  const form = document.getElementById('addForm');
  if (form) form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const label = document.getElementById('fLabel').value.trim();
    const amount = Number(document.getElementById('fAmount').value);
    const env = document.getElementById('fEnv').value;
    if (!label || !(amount > 0)) return;
    added.push({ day: 28, label, env, amount });
    render();
    const note = document.getElementById('addNote');
    if (note) note.textContent = `Added “${label}” — ${yen(amount)}. The totals above already include it.`;
  });
  // Envelopes: sliders re-plan the month
  document.querySelectorAll('[data-env]').forEach((r) => r.addEventListener('input', () => { plan[r.dataset.env] = Number(r.value); render(); }));
  // Plan: what-if calculator
  const calc = document.getElementById('wCalc');
  if (calc) calc.addEventListener('click', () => {
    const food = Number(document.getElementById('wFood').value) || 0;
    const joy = Number(document.getElementById('wJoy').value) || 0;
    const cancel = Number(document.getElementById('wCancel').value) || 0;
    const extra = Math.max(0, 72000 - food) + Math.max(0, 20000 - joy) + cancel;
    document.getElementById('wOut').textContent = yen(extra);
    document.getElementById('wWhy').textContent =
      `Food trim ${yen(Math.max(0, 72000 - food))} + joy trim ${yen(Math.max(0, 20000 - joy))} + subscriptions ${yen(cancel)} — that is ${yen(extra * 12)} over a year, and the bicycle fund (${yen(45000)}) fills in ${extra > 0 ? Math.ceil(13500 / extra) + ' month(s) of this pace (¥13,500 still to go)' : '— set a trim above to see it move'}.`;
  });
  // Reflect: checklist ticks
  document.querySelectorAll('[data-tick]').forEach((c) => c.addEventListener('change', () => {
    const n = reflectTick(Number(c.dataset.tick), c.checked);
    const note = document.getElementById('tickNote');
    if (note) note.textContent = `${n} of 5 ticked.`;
  }));
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  let html, title = 'Kakeibo House — The Sora Household Budget';
  if (hash.startsWith('#/ledger')) { html = ledgerPage(filter); title = 'Ledger | Kakeibo House'; }
  else if (hash.startsWith('#/envelopes')) { html = envelopesPage(plan); title = 'Envelopes | Kakeibo House'; }
  else if (hash.startsWith('#/plan')) { html = planPage(); title = 'Plan & tools | Kakeibo House'; }
  else if (hash.startsWith('#/reflect')) { html = reflectPage(); title = 'Reflect | Kakeibo House'; }
  else if (hash === '#/' || hash === '#') { html = home(); }
  else { html = missing(); title = 'Not found | Kakeibo House'; }
  document.title = title;
  app.innerHTML = html;
  wire();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
