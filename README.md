# The Craigslist Chronicles: web edition

Static site for GitHub Pages (works under `/Craigslist-Chronicles/`; all links are relative).

- `index.html`: homepage (synopsis, books, Continue Reading, epilogue, archives, About/Explore, downloads)
- `about.html`: Behind the Chronicles, dedication, acknowledgements and credits, edition information (editorial drafts, awaiting author approval)
- `encyclopaedia.html`, `transformations.html`: spoiler-gated companion pages; `data/characters.json` lists the encyclopaedia entries
- `favicon.ico`, `icons/`: site icons; `img/social-preview-1200x630.jpg`: Open Graph / Twitter card image
- `read/`: one page per opener/chapter/epilogue/archive entry (`c01`–`c24`, `epilogue`, `a02`–`a29`, `b1`–`b3`)
- `assets/reader.js`, `reader.css`: shared reader (paged + scrolling, settings, bookmarks, artwork viewer)
- `assets/manifest.js`: reading order and chapter lengths (progress); `assets/phase-config.js`: canonical 24-phase table
- `assets/homepage.css`, `assets/pub.css`: homepage and companion-page styles
- `fonts/`, `img/` (artworks and covers), `pdf/` (illustrated PDFs, each under GitHub's 100 MB limit)

Reader data is stored only in the visitor's browser (localStorage): `cc-prefs`, `cc-pos`, `cc-done`, `cc-bm`.

The companion pages (`about`, `encyclopaedia`, `transformations`), the social/icon tags in every page `<head>` and the covers on `read/a02.html` and `read/epilogue.html` are written by `webpub.py` / `webpub2.py` in the build folder; both are idempotent. `webhome.py` predates them and would overwrite the homepage edits, so do not re-run it.
