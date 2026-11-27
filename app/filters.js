// Filter, search and sort logic for DealHound.
// Pure functions over the deal list: no DOM here, so the rules are easy to test
// and the render layer stays dumb.

import { discountPct } from './deals.js';

/**
 * A filter state: { q, cat, store, minPct, sort }.
 * q: free-text search across name, store and category.
 * cat / store: 'All' or an exact value. minPct: 0, 25, 40 or 50.
 * sort: 'discount' | 'saving' | 'price-asc' | 'price-desc' | 'name'.
 */
export function defaultFilters() {
  return { q: '', cat: 'All', store: 'All', minPct: 0, sort: 'discount' };
}

export function applyFilters(deals, f) {
  const q = (f.q || '').trim().toLowerCase();
  const out = deals.filter((d) => {
    if (f.cat !== 'All' && d.cat !== f.cat) return false;
    if (f.store !== 'All' && d.store !== f.store) return false;
    if (discountPct(d) < f.minPct) return false;
    if (q) {
      const hay = `${d.name} ${d.store} ${d.cat} ${d.verdict}`.toLowerCase();
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });
  return sortDeals(out, f.sort);
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  switch (sort) {
    case 'saving':
      return list.sort((a, b) => b.usual - b.sale - (a.usual - a.sale));
    case 'price-asc':
      return list.sort((a, b) => a.sale - b.sale);
    case 'price-desc':
      return list.sort((a, b) => b.sale - a.sale);
    case 'name':
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case 'discount':
    default:
      return list.sort((a, b) => discountPct(b) - discountPct(a));
  }
}

/** Read a filter state from the URL hash, e.g. #cat=TVs&store=Amazon&q=airpods. */
export function filtersFromHash(hash) {
  const f = defaultFilters();
  const params = new URLSearchParams((hash || '').replace(/^#/, ''));
  if (params.get('q')) f.q = params.get('q');
  if (params.get('cat')) f.cat = params.get('cat');
  if (params.get('store')) f.store = params.get('store');
  if (params.get('min')) f.minPct = Number(params.get('min')) || 0;
  if (params.get('sort')) f.sort = params.get('sort');
  return f;
}

/** Serialise a filter state back to a hash string (empty parts dropped). */
export function filtersToHash(f) {
  const p = new URLSearchParams();
  if (f.q) p.set('q', f.q);
  if (f.cat !== 'All') p.set('cat', f.cat);
  if (f.store !== 'All') p.set('store', f.store);
  if (f.minPct) p.set('min', String(f.minPct));
  if (f.sort !== 'discount') p.set('sort', f.sort);
  const s = p.toString();
  return s ? `#${s}` : '';
}
