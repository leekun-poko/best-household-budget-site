// Kakeibo House — every page of the site, built from data.js.
// Pages: this month (dashboard) / ledger / envelopes / plan & tools / reflect.
// Every control here works: filters filter, the add-entry form adds, the
// envelope sliders re-plan the month, the what-if calculator calculates,
// and the reflection checklist keeps its ticks while you stay on the site.

import { bills, envelopes, goals, household, income, japanStats, japanStatsSource, ledger, questions, subscriptions } from './data.js';

// Little ink drawings for the rooms of the house, drawn once here and used
// both in the big cross-section on the home page and as small inserts on
// the envelope page, so the whole site speaks one picture language.
// Each icon is drawn inside a 48x48 box; stroke is ink, fill is the room colour.
export const ICONS = {
  home: (c) => `<path d="M8 25 L24 10 L40 25" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/><path d="M13 24 V39 H35 V24" fill="${c}" opacity="0.3"/><path d="M20 39 V30 H28 V39" fill="none" stroke="${c}" stroke-width="2.6"/>`,
  food: (c) => `<path d="M9 21 H39 V26 a15 11 0 0 1 -30 0 Z" fill="${c}" opacity="0.35"/><path d="M7 21 H41" stroke="${c}" stroke-width="3" stroke-linecap="round"/><path d="M17 15 q2.4 -3.4 0 -6.6 M24 15 q2.4 -3.4 0 -6.6 M31 15 q2.4 -3.4 0 -6.6" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`,
  utilities: (c) => `<path d="M24 6 C27 13 33 17 33 27 a9 10 0 0 1 -18 0 C15 18 20 14 22 9 C23.4 12.6 25 14.4 26.6 15.6 C25.8 12.4 24.6 9.4 24 6 Z" fill="${c}" opacity="0.75"/><path d="M24 26 c1.6 2.4 4 4 4 6.6 a4 4.4 0 0 1 -8 0 C20 29.8 22.4 28.4 24 26 Z" fill="#f7f2e7"/>`,
  travel: (c) => `<circle cx="15" cy="33" r="7" fill="none" stroke="${c}" stroke-width="3"/><circle cx="34" cy="33" r="7" fill="none" stroke="${c}" stroke-width="3"/><path d="M15 33 L23 18 H31 M23 18 L34 33 M19 33 H30" fill="none" stroke="${c}" stroke-width="2.6"/><path d="M28 14 h6" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`,
  children: (c) => `<path d="M24 14 C19 10.6 12.6 10 7 11.4 V37 C12.6 35.6 19 36.2 24 39.6 C29 36.2 35.4 35.6 41 37 V11.4 C35.4 10 29 10.6 24 14 Z" fill="${c}" opacity="0.3"/><path d="M24 14 V39.6 M7 11.4 C12.6 10 19 10.6 24 14 C29 10.6 35.4 10 41 11.4 V37 C35.4 35.6 29 36.2 24 39.6 C19 36.2 12.6 35.6 7 37 Z" fill="none" stroke="${c}" stroke-width="2.6"/>`,
  health: (c) => `<circle cx="24" cy="24" r="16" fill="${c}" opacity="0.25"/><path d="M24 14 V34 M14 24 H34" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  joy: (c) => `<circle cx="24" cy="13" r="5.4" fill="${c}" opacity="0.8"/><circle cx="34" cy="20" r="5.4" fill="${c}" opacity="0.8"/><circle cx="31" cy="31" r="5.4" fill="${c}" opacity="0.8"/><circle cx="17" cy="31" r="5.4" fill="${c}" opacity="0.8"/><circle cx="14" cy="20" r="5.4" fill="${c}" opacity="0.8"/><circle cx="24" cy="22.6" r="4.6" fill="#b98a2f"/>`,
  future: (c) => `<rect x="9" y="27" width="30" height="13" rx="2" fill="${c}" opacity="0.4"/><rect x="12" y="15" width="24" height="11" rx="2" fill="${c}" opacity="0.65"/><path d="M9 33.5 H39 M24 27 V40 M24 15 V26" stroke="${c}" stroke-width="2.2"/>`,
  buffer: (c) => `<rect x="8" y="28" width="32" height="11" rx="5.5" fill="${c}" opacity="0.4"/><rect x="11" y="16" width="26" height="10" rx="5" fill="${c}" opacity="0.7"/><path d="M24 8 v4" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`,
};

// The house itself, drawn as a cross-section in ink and paper colours.
// Rooms sit where their names say they should: the storehouse under the
// roof, the hearth at the heart, the doorway at the bottom centre, the
// garden opening to the right. Every room carries its live numbers.
function houseSvg() {
  const place = {
    future: [0, 0], home: [1, 0], children: [2, 0],
    food: [0, 1], utilities: [1, 1], health: [2, 1],
    buffer: [0, 2], travel: [1, 2], joy: [2, 2],
  };
  const X0 = 84, Y0 = 196, CW = 277, CH = 158;
  const cells = envelopes.map((e) => {
    const [col, row] = place[e.id];
    const x = X0 + col * CW, y = Y0 + row * CH;
    const spent = spentByEnv(e.id), leftAmt = e.budget - spent;
    const pct = Math.max(0, Math.min(100, (spent / e.budget) * 100));
    const barW = CW - 44;
    return `<a href="#/envelopes"><g>
      <rect x="${x + 3}" y="${y + 3}" width="${CW - 6}" height="${CH - 6}" rx="9" fill="${e.color}" opacity="0.10"/>
      <rect x="${x + 3}" y="${y + 3}" width="${CW - 6}" height="${CH - 6}" rx="9" fill="none" stroke="#1d2a3a" stroke-width="1.6"/>
      <g transform="translate(${x + 16},${y + 13}) scale(0.92)">${ICONS[e.id](e.color)}</g>
      <text x="${x + 70}" y="${y + 34}" class="hs-room">${esc(e.room.toUpperCase())}</text>
      <text x="${x + 70}" y="${y + 58}" class="hs-label">${esc(e.label)}</text>
      <text x="${x + 22}" y="${y + 102}" class="hs-amt" fill="${leftAmt < 0 ? '#c73e2e' : '#1d2a3a'}">${yen(leftAmt)}<tspan class="hs-left" dy="-4"> left</tspan></text>
      <rect x="${x + 22}" y="${y + 116}" width="${barW}" height="9" rx="4.5" fill="#e7dcc3"/>
      <rect x="${x + 22}" y="${y + 116}" width="${(barW * pct) / 100}" height="9" rx="4.5" fill="${e.color}"/>
      <text x="${x + 22}" y="${y + 143}" class="hs-used">${yen(spent)} of ${yen(e.budget)} used</text>
    </g></a>`;
  }).join('');
  return `<svg class="houseSvg" viewBox="0 0 1000 712" role="img" aria-label="A drawn cross-section of the house: nine rooms, one for each envelope, with the money left in each">
    <path d="M52 200 L500 52 L948 200" fill="none" stroke="#1d2a3a" stroke-width="10" stroke-linecap="round"/>
    <path d="M84 186 L500 66 L916 186" fill="none" stroke="#c73e2e" stroke-width="3.4"/>
    <rect x="788" y="88" width="34" height="76" fill="#fbf8ef" stroke="#1d2a3a" stroke-width="3.4"/>
    <path d="M796 74 q5 -8 0 -14 M810 74 q5 -8 0 -14" fill="none" stroke="#8a7a5c" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="78" y="190" width="844" height="486" fill="#fbf8ef" stroke="#1d2a3a" stroke-width="4.4"/>
    ${cells}
    <path d="M40 688 H960" stroke="#1d2a3a" stroke-width="4.4" stroke-linecap="round"/>
    <path d="M58 700 H942" stroke="#8a7a5c" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`;
}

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
  const soraFood = spentByEnv('food'), soraUtilities = spentByEnv('utilities');
  const soraConsumption = totalSpent - spentByEnv('future');
  const statCards = japanStats.map((s) => `<div class="card"><h3>${esc(s.label)}</h3><div class="big num">${yen(s.value)}</div><p class="small">${esc(s.note)}</p></div>`).join('');
  return `
  <p class="kicker">A household budget, kept the kakeibo way · ${esc(household.month)}</p>
  <h1>One month, one house,<br>every yen with a job.</h1>
  <p class="lede">${esc(household.name)} — ${esc(household.members)}. On payday the month&rsquo;s money is
  divided into nine envelopes, one for each room of the house. This site is their whole budget:
  the month at a glance, the ledger behind it, the envelopes, the plan, and the quiet page at the end
  where they ask what November taught them.</p>
  ${qband()}
  <h2>The house of envelopes</h2>
  <p class="small">The house, drawn in section — each room is an envelope, with its own drawing, its own colour,
  and the money still inside it. Tap any room to open the envelope page and re-plan it.</p>
  <div class="card houseCard">${houseSvg()}</div>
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
  <h2>Japan, in real numbers</h2>
  <p class="small">The Soras are a fictional sample. These are not. Official averages for real households in
  Japan, set beside the sample so the sample has something honest to be measured against.</p>
  <div class="grid g3">${statCards}</div>
  <div class="card"><p style="margin:0">Set side by side: the average household spent <strong class="num">${yen(japanStats[0].value)}</strong>
  a month in 2024; the Soras spent <strong class="num">${yen(soraConsumption)}</strong> on living costs
  (their ${yen(spentByEnv('future'))} savings move not counted as spending). On food, the average is
  <strong class="num">${yen(japanStats[1].value)}</strong> against the Soras&rsquo; <strong class="num">${yen(soraFood)}</strong> —
  the market-and-home-cooking habit shows. On fuel, light &amp; water the Soras ran hotter:
  <strong class="num">${yen(soraUtilities)}</strong> against an average of <strong class="num">${yen(japanStats[2].value)}</strong>,
  which is exactly the envelope December&rsquo;s plan watches.</p>
  <p class="small" style="margin-bottom:0">${esc(japanStatsSource)}</p>
  <p class="small" style="margin-bottom:0">One honest footnote: the 28.3% Engel coefficient above is the survey&rsquo;s own
  published figure, calculated from food spending that excludes gifts to other households — so it is
  deliberately not just ${yen(japanStats[1].value)} divided by ${yen(japanStats[0].value)}.</p></div>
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
      <svg class="envIcon" viewBox="0 0 48 48" aria-hidden="true">${ICONS[e.id](e.color)}</svg>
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
