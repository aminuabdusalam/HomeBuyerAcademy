# HomeBuyer Academy

A gamified, offline-capable Progressive Web App that teaches the home-buying process from "I want to own one day" through closing day and beyond. Built as a zero-dependency, single-page PWA.

**Live site:** https://aminuabdusalam.github.io/HomeBuyerAcademy/

## Why

Buying a home is one of the largest financial decisions most people make, and the info is scattered across dense articles, YouTube explainers, and jargon-heavy government sites. HomeBuyer Academy compresses it into 10 short chapters with quizzes and an XP/level progression, so learning feels less like homework.

## Chapters

1. Financial Readiness (credit score, DTI, down payment, closing costs)
2. Understanding Mortgages
3. Getting Pre-Approved
4. Building Your Team
5. House Hunting
6. Making an Offer
7. Home Inspection
8. Finalizing Your Mortgage
9. Closing Day
10. Post-Purchase Essentials

Each chapter has structured content, key-term callouts, and a quiz. Correct answers earn XP; XP raises your level from Dreamer through the tiers.

## Tech

| Piece | What it does |
| --- | --- |
| Vanilla HTML/CSS/JS | Entire UI. No framework, no build step, no npm. |
| `data.js` | Static array of chapters + quiz questions. Swap-in-place content. |
| `manifest.json` | PWA manifest. Installable, standalone display, inline SVG icon. |
| `sw.js` | Service worker. Cache-first with `index.html` offline fallback. |
| `localStorage` | Persists XP, level, and chapter progress per browser. |

No backend, no accounts, no analytics. Progress lives in the user's browser via `localStorage`, so it survives refreshes but is per-device.

## Run locally

Anything that serves the folder over HTTP works. Two easy options:

```bash
# Python
python -m http.server 5173

# Node (npx)
npx serve .
```

Then open http://localhost:5173. Opening `index.html` directly via `file://` will not work because service workers require an HTTP origin.

## Deploy

The site is hosted on GitHub Pages from the `main` branch. Any push to `main` republishes. Because Pages serves the app under the `/HomeBuyerAcademy/` sub-path, all asset paths in `sw.js` and `manifest.json` are relative (`./`), not absolute (`/`).

## License

MIT. See [LICENSE](LICENSE).
