# adjiebrotots.com

Static personal site at www.adjiebrotots.com, published by GitHub Pages. Sister sites:
`../tool` (tool.adjiebrotots.com, design tokens in its `dark.css` / `light.css`) and `../blog`
(blog.adjiebrotots.com). See `README.md` for the files.

## Published URLs are permanent

- `/` and `/about/` are linked from the tool site, the blog and elsewhere. Never rename either;
  a new page gets its own path and a line in `_build/sitemap.py`.
- Each page has one address: `https://www.adjiebrotots.com/...`. GitHub Pages can't send a 301,
  so every page's first script sends http, the bare domain, `/index.html` and Blogger's `?m=1`
  there. A new page copies it from `index.html` unchanged; `_build/check.py` fails without it.
- The old Blogger blog that used to live on this domain is retired on purpose. Don't bring its
  posts back.

## One identity across www, tool and blog

The Person node `https://www.adjiebrotots.com/#person` is the same `@id` in the tool's and the
blog's JSON-LD. Change the facts in it on all three sites at once (and in `llms.txt` and the
about page's text), or not at all.

## Keep it fast

- Each page inlines its own CSS, SVG and JS. No frameworks, no external scripts or fonts. The
  one exception is the async AdSense loader: in the about pages' `<head>`, the same tag the tool
  site and the blog use, and fetched by the incursion's end screen.
- The homepage's incursion (the two-Earths button) is a second file, `assets/incursion.js`, on purpose: fetched on the
  first press, never before, so no visit pays for it. Never load or preload it from a page. It is generated: edit
  `_build/incursion/` and `_build/art/heroes.svg`, then run `core.py`. Its rules are under "The incursion" in `DESIGN.md`.
- Animate only `transform` and `opacity`; honour `prefers-reduced-motion`; pause the skyline
  and the about views when they're off screen.
- `_build/check.py` holds the gzipped budget: 60 kB for the homepage, 90 kB for the about pages,
  26 kB for `assets/incursion.js`.
- Images are WebP with `width`/`height`, `loading="lazy"` below the fold.

## One design system

- Shared tokens and base styles live in `_build/core.css` and are copied into each page between
  `/* @sync ... */` markers by `python3 _build/core.py`. Never edit between the markers, and never
  redefine a shared token in a page. `DESIGN.md` explains the scales and the parts.
- Drawings live in `_build/art/*.svg` (copied between `<!-- @art name -->` markers) and the about pages' script in
  `_build/journey.js`, both by the same `core.py`. `_build/turn.js` is the day and night button. `_build/layers.js` keeps the scenes' motion off the main thread
  (rules under "Sheets" in `DESIGN.md`). All scenes share one coordinate system and one light; see "One
  landscape" in `DESIGN.md`.
- The plane, buses, tram and trains are the owner's branded designs (real liveries: Singapore Airlines, Qantas,
  Transperth, TransJakarta, PTV and so on), drawn in `index.html`. Every other page borrows them from there through
  `VEHICLES` in `core.py`. Add realism if asked, but never swap one for an unbranded or invented vehicle.
  The Pilbara stop's road train and mining machines are the owner's choice for that stop, in `art/pilbara.svg`.
- Offset shadows, corner radii, handwriting sizes and section headings come from the scales
  (`--pop-N`, `--r-*`, `--hand-*`, `--fs-h2*`). A missing step is added to `core.css`, not
  written as a one-off. `_build/check.py` fails on drift.

## Ads

- AdSense runs on the about pages: one hand-placed unit each (Display 5, `1821351030`),
  after the story and before the badges, labelled by CSS. The owner also asked for the same unit on the incursion's
  end screen ("Rebuild the world"), below the small print; its script loads only then. Never on the homepage itself (a signpost
  to about, blog and tools, which AdSense counts as a screen without content of its own) or
  the 404 (an error page); `_build/check.py` fails if either loads AdSense.
- A page with ads links to the privacy policy (`tool.adjiebrotots.com/privacy/`, which covers
  all three sites) with `rel="privacy-policy"`.
- The slot map for all three sites is in the tool repo, `shared.css`, above `.ad-slot`.

## Share cards

Each page's og:image is drawn by `node _build/og.mjs` (rules at its top: one subject, 2 to 4 bold words, readable
at 400 px wide). A new page gets a block there and its own `og:image` tags; redraw after the homepage or the about
views change.

## Page text

- No em-dashes in page text. No years or dates in the about story.
- The homepage notes on the About / Blog / Tools buttons live in `data-note` attributes drawn by
  CSS (`aria-hidden`, `data-nosnippet`), so jokes never become facts in search results. Keep
  them out of the page text.
- Both themes (day and night) must work; check at 390px wide that nothing scrolls sideways.
