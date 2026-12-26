# adjiebrotots.com

The personal site of Adjie Brotosukmono at **https://www.adjiebrotots.com**: a homepage and the
story at `/about/`. Static files only, published by GitHub Pages. Sister sites:
[Adjie Brotools](https://tool.adjiebrotots.com/) and the
[Adjie Brotot Blog](https://blog.adjiebrotots.com/).

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Homepage: the Jakarta, energy and Perth skyline (click the plane, bus or train for another), links to about, blog and tools |
| `about/index.html` | The story so far, as a train ride through five places (Bandung, a street of online classrooms, Jakarta, the grid, Perth) with the projects at each stop |
| `id/about/index.html` | The same story in Bahasa Indonesia, written natively (not line by line); the two pages link to each other with `hreflang` |
| `404.html` | Not found: a halt off the line |
| `llms.txt` | Who Adjie is, written for answer engines |
| `robots.txt`, `sitemap.xml`, `site.webmanifest`, `CNAME` | Crawling, install and domain |
| `assets/` | Fonts (DM Sans, Caveat, subset), images, and `incursion.js`: another universe crashing into the skyline, fetched only when someone presses its button on the homepage (generated, never edited) |
| `logos/` | The favicon (`logo.svg`), the app icons and the Apple touch icon, wired the way the tool site does it; also the Tot Academy (wide, stacked, square) and Anthem Madness (wide, square) logos as SVG and PNG (drawn by `_build/brand_logos.py`, PNGs by `node _build/brand_logos_png.mjs`) |
| `_build/` | The shared design tokens, scene paint and about-page styles (`core.css`), the drawings (`art/`), the scripts (`layers.js` for every scene, `turn.js` for day and night, `journey.js` for the about pages), the incursion (`incursion/`: script, styles and the song as MIDI), checks, the sitemap and the social images (never published) |
| `DESIGN.md` | The design system: tokens, parts, and how to add to them |

Everything a page needs to paint is inline in it (CSS, SVG, a few lines of JS), so each page
is one request plus two small font files. The incursion is the one thing that comes later, and only when asked for.

## Check and regenerate

```sh
python3 _build/core.py         # after editing core.css, layers.js, turn.js, journey.js, incursion/ or art/ in _build/: copy them into every page
python3 _build/check.py        # one h1 per page, JSON-LD, links, images, page weight, design tokens in sync
python3 _build/sitemap.py      # after adding a page or changing one (bump its date in PAGES)
python3 -m http.server 8411 &  # then
node _build/og.mjs             # social preview images, after the homepage or the about views change
```

## Going live (one time)

The domain still points at the old Blogger blog, which is retired.

1. Merge into `main`. In GitHub, **Settings → Pages**: Source **Deploy from a branch**, branch
   `main`, folder `/ (root)`. Custom domain `www.adjiebrotots.com` (the `CNAME` file says so).
2. In Blogger, **Settings → Publishing → Custom domain**: remove `www.adjiebrotots.com` (or
   delete the blog).
3. At the DNS provider (Cloudflare): `CNAME www → adjiebrotot.github.io`, and for the bare
   domain the four GitHub Pages `A` records (185.199.108.153, .109.153, .110.153, .111.153), so
   `adjiebrotots.com` redirects to `www`. Turn on **Enforce HTTPS** in GitHub once the
   certificate is issued.
4. In Google Search Console (Domain property for `adjiebrotots.com`) and Bing Webmaster Tools,
   submit `https://www.adjiebrotots.com/sitemap.xml`. Old Blogger addresses will drop out of
   the index on their own once they return 404.
