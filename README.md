[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/sontv01034/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/sontv01034/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# DealHound — Real Black Friday & Cyber Monday Deals 2026

A static deal finder for Black Friday and Cyber Monday 2026: **43 real deals**,
each checked at its store on 27 November 2026, with the product, store, store link,
sale price, usual price, discount, check time and source — plus an honest verdict
on whether each one is really a deal.

## What it does

- **Search** across all 43 deals by product, store or category.
- **Filter** by category (TVs, Apple, Gaming, Audio, Home, Kitchen, Laptops, Beauty),
  store (Amazon, Best Buy, Walmart) and minimum discount (25% / 40% / 50%).
- **Sort** by biggest discount, biggest dollar saving, price or name.
- **Verdict on every deal**: Real deal, Strong deal, Good deal, Fair deal or
  Routine sale — with the evidence for it, so a routine 9% cut on a new console
  is never dressed up as a bargain.
- **Stats bar**: deal count, average discount, total savings, and how many deals
  earned the top “Real deal” verdict.
- Filter state lives in the URL hash (`#cat=TVs&store=Amazon&q=airpods`), so any
  view can be shared or screenshotted.
- Works on desktop and on a phone; runs entirely from static files with no
  network requests at runtime.

## How a deal was checked

Each price was read on 27 November 2026 (Black Friday) at the store named, or
from a deals source that names the store (The Verge, MacRumors, AppleInsider,
Popular Science, DealNews, 9to5Mac, 2nd Shift and the stores’ own Black Friday
pages). The site shows the source and the check time on every card. Prices move
fast on Black Friday — the site tells shoppers to confirm the price in the cart
before paying.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

Or serve `app/` with any static HTTP server. `main.ts` (Node 22) copies `app/`
and `screenshots/` to `/output` and writes `dossier.json` with the vendored
make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — page shell: hero, stats, controls, grid, method footer
- `app/style.css` — the whole look (original midnight-sale theme)
- `app/deals.js` — the 43 checked deals and their sources
- `app/filters.js` — search / filter / sort rules and URL-hash state
- `app/render.js` — deal cards and stats rendering
- `app/app.js` — wiring: controls, grid, hash sync
- `main.ts` — entrypoint: copies the site and builds the dossier
- `vendor/makefun-frontend.ts` — make.fun dossier library (kit copy, unchanged)

## License

MIT — see [LICENSE](LICENSE).
