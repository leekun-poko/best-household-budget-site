// Kakeibo House — every page of the site, built from data.js.
// Pages: this month (dashboard) / ledger / envelopes / plan & tools / reflect.
// Every control here works: filters filter, the add-entry form adds, the
// envelope sliders re-plan the month, the what-if calculator calculates,
// and the reflection checklist keeps its ticks while you stay on the site.

import { bills, envelopes, goals, household, income, ledger, questions, subscriptions } from './data.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const yen = (n) => '¥' + Math.round(n).toLocaleString('en-US');
const envById = (id) => envelopes.find((e) => e.id === id);
export const totalIncome = income.reduce((s, i) => s + i.amount, 0);
export const spentByEnv = (id) => ledger.filter((l) => l.env === id).reduce((s, l) => s + l.amount, 0);
export const totalSpent = ledger.reduce((s, l) => s + l.amount, 0);

// Extra entries added on the ledger page live here for the session.
export const added = [];

function qband() {
  return `<div class="qband">${questions.map((x, i) => `
    <section><div class="qn">Question ${i + 1}</div><h3>${esc(x.q)}</h3><p>${esc(x.a)}</p></section>`).join('')}
  </div>`;
}

export function home() {
  const left = totalIncome - totalSpent;
  const days = [...Array(28)].map((_, i) => ledger.filter((l) => l.day === i + 1).reduce((s, l) => s + l.amount, 0));
  const peak = Math.max(...days);
  const river = days.map((v, i) => `<i class="${v === peak ? 'peak' : ''}" style="height:${Math.max(4, (v / peak) * 100)}%" title="Nov ${i + 1}: ${yen(v)}"></i>`).join('');
  const rooms = envelopes.map((e) => {
    const spent = spentByEnv(e.id); const pct = Math.min(100, (spent / e.budget) * 100);
    return `<a class="room" href="#/envelopes">
      <div class="roof">${esc(e.room)}</div><h3>${esc(e.label)}</h3>
      <div class="mid num">${yen(e.budget - spent)} <span class="small">left</span></div>
      <div class="bar"><i style="width:${pct}%;background:${e.color}"></i></div>
      <p class="small">${yen(spent)} of ${yen(e.budget)} used</p></a>`;
  }).join('');
  return `
  <p class="kicker">A household budget, kept the kakeibo way · ${esc(household.month)}</p>
  <h1>One month, one house,<br>every yen with a job.</h1>
  <p class="lede">${esc(household.name)} — ${esc(household.members)}. On payday the month&rsquo;s money is
  divided into nine envelopes, one for each room of the house. This site is their whole budget:
  the month at a glance, the ledger behind it, the envelopes, the plan, and the quiet page at the end
  where they ask what November taught them.</p>
  ${qband()}
  <h2>The house of envelopes</h2>
  <p class="small">Each room is an envelope. Tap any room to open the envelope page and re-plan it.</p>
  <div class="house">${rooms}</div>
  <h2>The river of days</h2>
  <div class="card"><div class="river">${river}</div>
  <p class="small">Daily spending, Nov 1–28. The tall red day is the 1st — rent and the savings move leave together,
  which is the whole point: the two biggest promises are kept before the month can drift.</p></div>
  <h2>The month in four numbers</h2>
  <div class="grid g4">
    <div class="card"><h3>Came in</h3><div class="big num">${yen(totalIncome)}</div><p class="small">${income.map((i) => esc(i.label) + ' — ' + yen(i.amount)).join('<br>')}</p></div>
    <div class="card"><h3>Went out</h3><div class="big num">${yen(totalSpent)}</div><p class="small">${ledger.length} ledger entries, Nov 1–28, each one written down on the day it happened.</p></div>
    <div class="card"><h3>Still in the house</h3><div class="big num">${yen(left)}</div><p class="small">What is left for the last two days of November — and the envelopes say exactly where it may go.</p></div>
    <div class="card"><h3>Saved first</h3><div class="big num">${yen(spentByEnv('future'))}</div><p class="small">Moved to savings on Nov 1, before a single market trip. Pay the future first, then live on the rest.</p></div>
  </div>
  <h2>Coming up in December</h2>
  <div class="card"><table><tr><th>Bill</th><th>Due</th><th class="r">Amount</th></tr>
  ${bills.map((b) => `<tr><td>${esc(b.label)}</td><td>${esc(b.due)}</td><td class="r num">${yen(b.amount)}</td></tr>`).join('')}
  </table><p class="small">Total waiting in December: <strong class="num">${yen(bills.reduce((s, b) => s + b.amount, 0))}</strong> — already counted in the plan, never a surprise.</p></div>
  <p><a class="btn" href="#/ledger">Open the ledger</a> <a class="btn ghost" href="#/plan">Try the planning tools</a></p>`;
}

export function ledgerPage(filter = 'all') {
  const rows = [...ledger, ...added]
    .filter((l) => filter === 'all' || l.env === filter)
    .sort((a, b) => a.day - b.day)
    .map((l) => `<tr><td>Nov ${l.day}</td><td>${esc(l.label)}</td><td><span class="tag">${esc(envById(l.env).label)}</span></td><td class="r num">${yen(l.amount)}</td></tr>`).join('');
  const chips = ['all', ...envelopes.map((e) => e.id)].map((id) =>
    `<button class="btn ${filter === id ? 'on' : 'ghost'}" data-filter="${id}">${id === 'all' ? 'Everything' : esc(envById(id).label)}</button>`).join(' ');
  const opts = envelopes.map((e) => `<option value="${e.id}">${esc(e.label)}</option>`).join('');
  return `
  <p class="kicker">The ledger · write it on the day</p>
  <h1>November, written down.</h1>
  <p class="lede">Every purchase the Soras made this month, in the order it happened. Filter by envelope,
  or add today&rsquo;s entry at the bottom — it joins the table, the totals and the envelope bars at once.</p>
  <p>${chips}</p>
  <div class="card"><table><tr><th>Day</th><th>What it was</th><th>Envelope</th><th class="r">Amount</th></tr>${rows}
  <tr><th colspan="3">Total shown</th><th class="r num">${yen([...ledger, ...added].filter((l) => filter === 'all' || l.env === filter).reduce((s, l) => s + l.amount, 0))}</th></tr></table></div>
  <h2>Add an entry</h2>
  <form id="addForm" class="card">
    <div class="grid g3">
      <div class="field"><label for="fLabel">What was it?</label><input id="fLabel" required maxlength="60" placeholder="e.g. Weekly market — greens and eggs"></div>
      <div class="field"><label for="fEnv">Envelope</label><select id="fEnv">${opts}</select></div>
      <div class="field"><label for="fAmount">Amount (yen)</label><input id="fAmount" required type="number" min="1" max="999999" placeholder="4500"></div>
    </div>
    <button class="btn" type="submit">Write it in the ledger</button>
    <span class="small" id="addNote"></span>
  </form>`;
}

export function envelopesPage(plan) {
  const cards = envelopes.map((e) => {
    const spent = spentByEnv(e.id); const budget = plan[e.id] ?? e.budget;
    const left = budget - spent; const pct = Math.min(100, (spent / budget) * 100);
    return `<div class="card">
      <div class="roof small">${esc(e.room)}</div><h3>${esc(e.label)}</h3>
      <p class="small">${esc(e.blurb)}</p>
      <div class="bar"><i style="width:${pct}%;background:${e.color}"></i></div>
      <p><span class="mid num">${yen(spent)}</span> spent of <span class="num">${yen(budget)}</span> —
      <span class="${left < 0 ? 'over' : ''} num">${left < 0 ? yen(-left) + ' over' : yen(left) + ' left'}</span></p>
      <label for="r-${e.id}">Re-plan this envelope (yen)</label>
      <input type="range" id="r-${e.id}" data-env="${e.id}" min="0" max="${e.budget * 2}" step="1000" value="${budget}">
      <div class="small num">Slider: ${yen(budget)}</div></div>`;
  }).join('');
  const planned = envelopes.reduce((s, e) => s + (plan[e.id] ?? e.budget), 0);
  return `
  <p class="kicker">Envelopes · divide it on payday</p>
  <h1>Nine envelopes, nine rooms.</h1>
  <p class="lede">Drag a slider and the whole month re-plans itself: the total at the top must stay inside income,
  and any envelope already overspent turns red instead of pretending otherwise.</p>
  <div class="result"><div class="small" style="color:#e9e0c9">Planned in envelopes</div>
  <div class="big num">${yen(planned)} <span class="small" style="color:#e9e0c9">of ${yen(totalIncome)} income</span></div>
  <p class="small" style="color:#e9e0c9">${planned <= totalIncome ? yen(totalIncome - planned) + ' unassigned — give it a job, or it will wander off.' : 'Over income by ' + yen(planned - totalIncome) + ' — something has to give before payday, not after.'}</p></div>
  <div class="grid g2" style="margin-top:16px">${cards}</div>`;
}

export function planPage() {
  const goalCards = goals.map((g) => {
    const pct = Math.min(100, (g.saved / g.target) * 100);
    return `<div class="card"><h3>${esc(g.label)}</h3><div class="bar"><i style="width:${pct}%;background:var(--matcha)"></i></div>
    <p class="num"><strong>${yen(g.saved)}</strong> of ${yen(g.target)} · ${esc(g.due)}</p></div>`;
  }).join('');
  const subRows = subscriptions.map((s) => `<tr><td>${esc(s.label)}</td><td class="r num">${yen(s.monthly)}</td><td>${esc(s.used)}</td></tr>`).join('');
  const subTotal = subscriptions.reduce((s, x) => s + x.monthly, 0);
  return `
  <p class="kicker">Plan &amp; tools · look ahead</p>
  <h1>Goals, subscriptions, and one honest calculator.</h1>
  <h2>Savings goals</h2><div class="grid g2">${goalCards}</div>
  <h2>The subscription audit</h2>
  <div class="card"><table><tr><th>Subscription</th><th class="r">Per month</th><th>Honestly, how used?</th></tr>${subRows}
  <tr><th>Total</th><th class="r num">${yen(subTotal)}</th><th>${yen(subTotal * 12)} a year</th></tr></table>
  <p class="small">Two of these are dead weight — the gym app (¥1,200, unopened in 74 days) and the second news
  subscription (¥980, Sundays only). Cancelling both frees <strong class="num">¥2,180 a month, ¥26,160 a year</strong> —
  more than half the bicycle fund, found without earning a yen more.</p></div>
  <h2>What-if calculator — a quieter December</h2>
  <div class="card">
    <div class="grid g3">
      <div class="field"><label for="wFood">Food envelope for December (yen)</label><input id="wFood" type="number" value="68000" min="0" step="1000"></div>
      <div class="field"><label for="wJoy">Joy envelope for December (yen)</label><input id="wJoy" type="number" value="14000" min="0" step="1000"></div>
      <div class="field"><label for="wCancel">Cancel the two dead subscriptions?</label><select id="wCancel"><option value="2180">Yes — save ¥2,180</option><option value="0">Not yet</option></select></div>
    </div>
    <button class="btn" id="wCalc">Work it out</button>
    <div class="result" style="margin-top:14px"><div class="small" style="color:#e9e0c9">Extra saved in December</div>
    <div class="big num" id="wOut">Press the button</div><p class="small" id="wWhy" style="color:#e9e0c9"></p></div>
    <p class="small">The maths: November&rsquo;s food envelope was ¥72,000 and joy was ¥20,000. Anything you trim,
    plus any subscription you cancel, drops straight into the storehouse envelope.</p>
  </div>`;
}

const ticks = new Set();
export function reflectPage() {
  const items = [
    'We wrote down every purchase in November — 28 entries, none reconstructed later.',
    'Savings left the account on the 1st, not with whatever was left on the 30th.',
    'The food envelope ran close but never broke: the market list is written before the market.',
    'Two subscriptions were found that nobody would miss.',
    'One thing we will not repeat: buying shoes a size hopeful. Children grow; budgets should too.',
  ];
  const lis = items.map((t, i) => `<li><label style="font-size:15px;color:var(--ink)"><input type="checkbox" data-tick="${i}" ${ticks.has(i) ? 'checked' : ''}> ${esc(t)}</label></li>`).join('');
  return `
  <p class="kicker">Reflect · the fourth question</p>
  <h1>What November taught us.</h1>
  <p class="lede">Kakeibo ends where most budget apps stop. The Soras sit down on the last Sunday,
  read the month back, and tick what is true — not what sounds good.</p>
  ${qband()}
  <h2>The honest checklist</h2>
  <div class="card"><ul class="check" style="list-style:none;padding:0;margin:0">${lis}</ul>
  <p class="small" id="tickNote">${ticks.size} of ${items.length} ticked.</p></div>
  <h2>December, decided in advance</h2>
  <div class="grid g3">
    <div class="card"><h3>Trim, gently</h3><p class="small">Food envelope ¥72,000 → ¥68,000. The market list worked; the extra was habit, not hunger.</p></div>
    <div class="card"><h3>Cancel, finally</h3><p class="small">The gym app and the second news subscription go on Dec 1. ¥2,180 a month joins the bicycle fund.</p></div>
    <div class="card"><h3>Keep, proudly</h3><p class="small">The joy envelope stays. A budget that forbids matcha sweets and cinema matinees is a budget that gets abandoned by February.</p></div>
  </div>
  <p><a class="btn" href="#/">Back to this month</a></p>`;
}
export function reflectTick(i, on) { if (on) ticks.add(i); else ticks.delete(i); return ticks.size; }
export function missing() {
  return `<h1>That page is not in this house.</h1><p class="lede">The address does not match any room. <a href="#/">Return to this month</a>.</p>`;
}
