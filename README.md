# The Craigslist Chronicles — web edition

Static site for GitHub Pages (works under `/Craigslist-Chronicles/`; all links are relative).

- `index.html` — homepage (books, Continue Reading, archives, downloads)
- `read/` — one page per opener/chapter/epilogue/archive entry (`c01`–`c24`, `epilogue`, `a02`–`a29`, `b1`–`b3`)
- `assets/reader.js`, `reader.css` — shared reader (paged + scrolling, settings, bookmarks, artwork viewer)
- `assets/manifest.js` — reading order and chapter lengths (progress); `assets/phase-config.js` — canonical 24-phase table
- `assets/homepage.css` — homepage styles
- `fonts/`, `img/` (128 artworks), `pdf/` (illustrated PDFs, each under GitHub's 100 MB limit)

Reader data is stored only in the visitor's browser (localStorage): `cc-prefs`, `cc-pos`, `cc-done`, `cc-bm`.
