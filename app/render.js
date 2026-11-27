// Deal card rendering for DealHound.
// One job: turn a deal object into the HTML of its card, and turn a list of
// deals into the grid. No filtering or state lives here.

import { CHECKED_ON, discountPct, savedAmount } from './deals.js';

const VERDICT_CLASS = {
  'Real deal': 'v-real',
  'Strong deal': 'v-strong',
  'Good deal': 'v-good',
  'Fair deal': 'v-fair',
  'Routine sale': 'v-routine',
};

export function money(n) {
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
}

function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  const vClass = VERDICT_CLASS[deal.verdict] || 'v-fair';
  return `
  <article class="card" data-id="${escapeHtml(deal.id)}">
    <div class="card-top">
      <span class="tag">${escapeHtml(deal.cat)}</span>
      <span class="store">${escapeHtml(deal.store)}</span>
      <span class="pct">-${pct}%</span>
    </div>
    <h3 class="card-name">${escapeHtml(deal.name)}</h3>
    <div class="prices">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="saved">save ${money(saved)}</span>
    </div>
    <p class="verdict ${vClass}"><strong>${escapeHtml(deal.verdict)}</strong> — ${escapeHtml(deal.why)}</p>
    <p class="meta">Checked ${escapeHtml(CHECKED_ON)} · Source: ${escapeHtml(deal.source)}</p>
    <a class="buy" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} ↗</a>
  </article>`;
}

export function renderGrid(deals) {
  if (!deals.length) {
    return `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
  }
  return deals.map(dealCard).join('\n');
}

export function renderStats(deals) {
  const total = deals.length;
  const avg = total
    ? Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / total)
    : 0;
  const saved = deals.reduce((s, d) => s + savedAmount(d), 0);
  return { total, avg, saved: Math.round(saved) };
}
