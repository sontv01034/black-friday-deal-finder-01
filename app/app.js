// DealHound wiring: reads the filter state, renders the grid, and keeps the
// URL hash in sync so a filtered view can be shared or screenshotted.

import { CATEGORIES, CHECKED_LABEL, DEALS, STORES } from './deals.js';
import { applyFilters, defaultFilters, filtersFromHash, filtersToHash } from './filters.js';
import { money, renderGrid, renderStats } from './render.js';

const $ = (id) => document.getElementById(id);

const searchInput = $('search');
const catSelect = $('cat');
const storeSelect = $('store');
const minSelect = $('min-discount');
const sortSelect = $('sort');
const grid = $('grid');
const countEl = $('count');
const statDeals = $('stat-deals');
const statAvg = $('stat-avg');
const statSaved = $('stat-saved');
const statReal = $('stat-real');

let filters = defaultFilters();

function fillOptions(select, values) {
  for (const v of values) {
    const opt = document.createElement('option');
    opt.value = v;
    opt.textContent = v;
    select.appendChild(opt);
  }
}

function readControls() {
  filters = {
    q: searchInput.value,
    cat: catSelect.value,
    store: storeSelect.value,
    minPct: Number(minSelect.value),
    sort: sortSelect.value,
  };
}

function writeControls() {
  searchInput.value = filters.q;
  catSelect.value = filters.cat;
  storeSelect.value = filters.store;
  minSelect.value = String(filters.minPct);
  sortSelect.value = filters.sort;
}

function render() {
  const shown = applyFilters(DEALS, filters);
  grid.innerHTML = renderGrid(shown);
  countEl.textContent =
    shown.length === DEALS.length
      ? `${shown.length} deals`
      : `${shown.length} of ${DEALS.length} deals`;
  const stats = renderStats(DEALS);
  statDeals.textContent = stats.total;
  statAvg.textContent = `${stats.avg}%`;
  statSaved.textContent = money(stats.saved);
  statReal.textContent = DEALS.filter((d) => d.verdict === 'Real deal').length;
}

function onChange(pushHash) {
  readControls();
  render();
  if (pushHash) {
    history.replaceState(null, '', filtersToHash(filters));
  }
}

function init() {
  fillOptions(catSelect, ['All', ...CATEGORIES]);
  fillOptions(storeSelect, ['All', ...STORES]);
  filters = filtersFromHash(location.hash);
  writeControls();
  render();
  document.getElementById('checked-line').textContent =
    `${CHECKED_LABEL} · all prices read at the store or a deals source naming the store`;
  for (const el of [searchInput, catSelect, storeSelect, minSelect, sortSelect]) {
    el.addEventListener('input', () => onChange(true));
    el.addEventListener('change', () => onChange(true));
  }
  document.getElementById('clear').addEventListener('click', () => {
    filters = defaultFilters();
    writeControls();
    render();
    history.replaceState(null, '', location.pathname);
  });
  window.addEventListener('hashchange', () => {
    filters = filtersFromHash(location.hash);
    writeControls();
    render();
  });
}

init();
