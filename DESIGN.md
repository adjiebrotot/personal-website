# Design system

A hand-drawn sticker book: flat colour, a 2px ink outline, a hard offset shadow, a slight tilt,
and a handwritten note on top. Everything below exists to keep that look the same on every page,
in both themes.

The shared part lives in `_build/core.css` and is copied into each page's `<style>` between
`/* @sync core */` markers by `python3 _build/core.py`. Never edit between the markers.
`python3 _build/check.py` fails when a page drifts.

## Tokens (`_build/core.css`)

| Group | Tokens | Use |
| --- | --- | --- |
| Ink and paper | `--ink` `--muted` `--line` `--card` `--card-2` | Text, outlines, card fills |
| Brand | `--brand` `--accent` `--accent-soft` `--teal` `--teal-soft` `--gold` `--gold-soft` `--rose` `--hl` | Links, handwriting (gold or accent), the marker highlight (`--hl`) |
| Sticker fills | `--gold-soft` `--mint-soft` `--sky-soft`, text in `--on-soft` | Pastel fills that stay the same day and night, so the text on them is always dark |
| Pop | `--pop-0` to `--pop-4`, colour `--pop-c` | The offset shadow: 0 pressed, 1 small bits (notes, badges, bubbles), 2 round buttons and pins, 3 cards and big buttons, 4 hover |
| Corners | `--r-sm` `--r-md` `--r-lg` `--r-xl` | Chips and bubbles, buttons and quiet cards, sticker cards, dashed regions |
| Handwriting | `--hand-s` `--hand-m` `--hand-l` | Caveat sizes: asides, kickers, the page eyebrow |
| Headings | `--fs-h2` `--fs-h2-s` | Big and small section headings; a stop's own heading is one size up, over its view (tracking `-.025em`) |
| Measure | `--measure` `--measure-wide` | Reading blocks, and rows of cards or photos |
| Motion | `--t-fast` `--ease-pop` | Hover and press |

Paint for the drawings (sky, towers, trees, soil, by day and by night) is shared too: the `scene`
block in `core.css`. A page keeps only what no other page uses in its own `:root` block after the
synced ones. It never redefines a shared token.

## One landscape

Every picture on the site is a part of the same place, so the pages read as one journey: the
homepage shows it whole, the about page rides through it stop by stop, and the 404 is a halt
off the line.

- **Drawings** live once each in `_build/art/*.svg` and are copied between `<!-- @art name -->`
  markers by `core.py`, which also strips comments, shortens the paths (each step relative or absolute, whichever is shorter) and puts every shape's attributes
  in one order (gzip likes the repeats); a plain rect is published as the path it is. The logos on the borrowed vehicles are
  rounded to a twentieth of a unit on the way (`coarse`), so refine them in `index.html`. Edit the file, never the copy. `DRAWINGS` in `core.py` says which
  page gets which. Rows of bars (railings, shutters, fences, fins) are one thick dashed stroke, not a line each.
- **One coordinate system**: 1600 wide, the ground at y 480, the road 498 to 520, the rail at
  y 545. A tower drawn for one page stands on any other without scaling.
- **Light**: the sun is on the left. Towers get a `.sunlit` overlay, things stand on a `.cast`
  shadow, far things fade into `.haze` at the foot, and a `.glow` rises behind a city at night.
  `.lit` is anything that only shines after dark.
- **Real vehicles**: the plane, buses, tram and trains wear their real liveries. They are drawn once, in
  `index.html`, and the other pages borrow them (`VEHICLES` in `core.py`), so a page never has a made-up one.
  The Whoosh (`art/whoosh.svg`) is the homepage's CR400 with its own red swoosh off (`--sw: none`) and KCIC's
  livery painted over it.
- **Flat, side on**: everything is a straight-on 2D elevation, vehicles and boats in pure side view. A photo is for
  picking out the shape, colours and a few telling parts; don't trace it, and never bring its perspective along.
- **Real places**: a building is drawn from the real one and named in a comment. Fill the
  distance with haze, not with invented landmarks. A sign on a tower is the real tenant's logo, and there are few of
  them on purpose: behind the stadium only PwC on WTC 3 and FWD and Citi on FWD Tower. Don't add more. Jakarta reads north to south: Kota Tua (`kota-tua`), Monas, Istiqlal
  and the Cathedral, Thamrin with the tallest towers behind it (`jakarta-tall`), then Senayan, which is
  the Gelora Bung Karno stadium (`senayan`), with the World Trade Center and SCBD standing behind it (`scbd`; their
  heights are eased so the white towers clear the stadium roof). The bus stop, Bundaran HI (in `busway`), is the real
  two-storey one, built like a ship: arches in a patterned hull, a silver gunwale that rises at both ends, an open deck on top. Bandung reads west to east the way a visitor meets it:
  Gedung Sate, ITB, the Pasupati bridge (all in `bandung`), then Al Jabbar over its lake (`al-jabbar`). ITB is seen along its
  axis: Tugu Bendera and Tugu Kubus stand in front, then the round pond with its map, its jet (`.jet`) and the disc sculpture
  on its post, and the Labtek Kembar either side (`#labtek`, mirrored). A Labtek's end is symmetrical: a narrow gabled roof
  stands in front of a wider, higher one on the same middle line, over a skirt roof as wide as the building. Its long side
  is the one thing on the site that goes back in depth; every line of it runs to the same point, x 800, y 426. Indonesia 1 is drawn under construction: when it opens, take off its bare
  floors and its cranes (`#jib`, `#crane` and the `.slew`, `.rope` and `.load` rules in `core.css`).
- **The light shows** on the stadium, FWD Tower and the stays of the Pasupati bridge are two copies of the same lights in
  two sets of colours (`.show` and `.show.alt`), one fading in as the other goes. `--o` starts one later than the next, which
  is how the colours run along the bridge. The wave that climbs FWD Tower is `.chase`, one fin at a time. `--show` and
  `--chase` name the animations by night and are `none` by day.
- **A stop** (about pages) is `.stop-top` (sky, pin, place, heading), a full-width `.view`, then
  the `.story`. `.view.tall` keeps a high skyline clear of the heading, and `--over` on it makes room for one that rises
  past the top of its drawing (a share of the height). The road and the ground
  edge (`#edge`) run through every view, which is what ties them together, and each place has its own ride:
  the Whoosh on a viaduct in Bandung (`.view.deep` makes room for the piers), a TransJakarta in its busway,
  a quad road train on the highway in the Pilbara (set lower than the other roads, so the switchyard stays in sight),
  a Transperth train in Perth. The teaching stop is a street in lockdown: no
  train, one courier. `#road` is the road alone, `#track` adds the ground-level railway.
- **Equipment is real too**: the substation and the towers follow the side elevations of the site owner's Substation
  Designer (132 kV, 9 units to the metre), in the order the current meets them. The mine's haul truck and excavator and
  the road train are in `art/pilbara.svg`, to scale. A vehicle never turns round on the spot: it drives one way and
  leaves the picture, or goes in behind something (the stockpile hides the haul truck).
- **Motion**: `_build/journey.js` moves the ride and the line map with the scroll and plays a
  view only while it is on screen. A `.ride` states its length in `data-len` (580 if it doesn't) and goes right to
  left with `.back`. Vehicles in one lane share one `--d`, or the fast one drives
  through the slow one. The cars on the Pasupati bridge (`.traffic.deck`) come and go behind the right-hand Labtek. Only `transform` and `opacity` animate, and with reduced motion everything stands still in a
  place that makes sense.
- **Sheets**: `_build/layers.js` deals each drawing into stacked copies of its `<svg>`, moving parts on their own, so the
  city is painted once and the graphics chip does the moving. A new moving class goes in its `MOVES` (whole parts) or
  `BITS` (small ones). Three things put the work back on the main thread, every frame: a loop inside something at
  `opacity: 0`, a loop shorter than about half a second, and measuring positions in `requestAnimationFrame`. A `BITS` element
  comes up onto the next moving sheet, so it is painted over everything that stands still before that sheet: keep lights
  clear of what should cover them (FWD's stop at the stadium roof), and give a sign that hangs over lights `.sign`.
- **The kangaroo** is in parts in `art/kit.svg`: `#rooShape` sits, `#rooHop` hops (seven joints, one .6 s loop in
  `core.css`). Use those two anywhere; don't draw another.
- **People** are in parts too, in `art/people.svg`: `#stroll` walks (hips, knees and shoulders), `#wait` stands. Wrap
  `#stroll` in `<g class="stroll" style="--x: 690">` (`.back` walks left, with the figure flipped); `--x` is where they
  start. Their speed belongs to the stride: at another scale, set `--d` as `core.css` says, or the feet slide. The
  homepage keeps the small still `#walk`.
- **A part a drawing reuses** goes in `<defs>`. Left outside, its master copy is painted at the drawing's origin.

## The incursion

A second button in the homepage's header (two Earths colliding) brings another universe down on the skyline: the same
city, upside down and tinted purple. The roo, the bus and the train stop, look up and comment; Magneto, Shang-Chi and
Namor hold it off for a while and fail; the other city comes down in pieces on ours, the line is cut, the wind farm stops, the
lights go out, and all that is left is "Rebuild the world", with the small print (Marvel Studios, the song's publisher) and, well below
the button, one ad. Google's script is fetched for that screen only; `advert()` in the script places it.

- **Files**: `_build/incursion/` (`incursion.js`, `incursion.css`, the song as MIDI) and `_build/art/heroes.svg`. `core.py` packs
  them into `assets/incursion.js`, which `index.html` fetches on the first press. Only the button and its few lines are on the page.
- **The city is the page's own.** The script copies the drawings that are already there, so a new tower joins the crash by
  itself, and the vehicles are whichever real ones are on the page. Nothing of the skyline is drawn twice.
- **The clock** is the song: every time in the script is a second of it. `LINES` holds who says what and when, `TOUCH`, `DARK` and
  `BACK` the turning points. `track()` takes `[second, frame, easing]`. To look at one moment, call it with `from: 30`.
- **The heroes** are rigs in `heroes.svg`: every `<g data-j="...">` is a joint that turns about its own 0 0, and `POSES` says how far, in
  degrees. `act()` takes a hero from pose to pose, `fly()` from place to place, `LAG` lets hands, head and cape follow a little
  late. They stay small, about a fifth of a tall tower. Magneto and Namor hang in the air; Shang-Chi can't fly, so he crosses the
  roofs in `ROOFS` and stands on the BCA tower (move a tower there and its roof moves in `ROOFS` too).
- **The ruin is different every time.** `ruin()` works it out once, before the show, in the drawings' units: where each tower breaks
  in each world, who gives first, and how it falls. Everything falls towards our ground, theirs onto ours. A rotor from their
  wind farm cuts our line, and only then do our lights fail and our turbines stop. Chance goes in there, not in the timeline.
- **Motion**: each part is a picture painted once, and only `transform` and `opacity` change, never per frame from script. Nothing
  inside a drawing loops there (`--play: paused`), or the whole city would repaint. With reduced motion nothing moves: the
  other city, the heroes and the dark come and go as fades.
- **Keep it on the graphics chip.** `unfold()` turns a rig into nested boxes, because a part of an SVG can't move without a repaint.
  Loops go through `loop()`, not CSS: the page listens for `animationiteration`, and each turn of a CSS loop would wake it. What
  only shows for a while is `inc-off` until then and gets its animation in `when()`: one started on a hidden element stays on the
  main thread. One animation per property on an element, and none that changes nothing.
- **A new vehicle** on the homepage needs a line in `NOSE` and `EYES` (its front and where its eyes sit) and in the lines that
  differ by vehicle.
- **It leaves nothing behind.** The night it turns on is not saved as the reader's pick. The round button and Escape stop it at
  any point, and its overlay, styles and sound are gone afterwards.

## Parts

- **Sticker** (button, card, pin): `background: var(--card)`, `border: 2px solid var(--line)`,
  a `--pop` shadow, a radius from the scale. Hover lifts one step: small ones
  `translate(-1px, -1px)` to `--pop-3`, cards and big buttons `translate(-2px, -2px)` to
  `--pop-4`. Pressed is `translate(2px, 2px)` with `--pop-0`.
- **Quiet card** (project rows, quick answers): `border: 2px solid var(--rule)`, no shadow,
  `--r-md`. It becomes a sticker on hover or when open. Use it for lists, so a page has few
  loud things.
- **Handwriting** (`.hand`): short, lower case, tilted a few degrees, gold for kickers and
  accent for place names. Never for facts a reader needs.
- **Marker highlight**: a `linear-gradient` band of `--hl` under a few words of a heading.
- **Callout** (`.callout` on the homepage, the incursion's too): the words are solid, the box under them (an `<i>`) is see-through, so
  it hides little of a small screen. `fit()` fills it and makes it as narrow as its words; never set its text any other way.
- **Tape, polaroids, the boarding pass**: props. They keep their own soft shadows and paper
  colours, because they are objects on the page, not stickers.

## Night

`--line` stays bright, and `--pop-c` steps back to a deeper blue, so a card reads as an outline
with depth instead of a double border. Write night values once in `core.css` inside
`@dark { }`; the script expands it for the reader's pick (`data-theme`) and the system setting.
A page's own night tokens are written twice by hand, and the check compares the two.

The round button plays a sunset or a sunrise (`_build/turn.js`, styles at `.dusk` and `.lit` in `core.css`): whichever of
sun and moon is up sinks behind the city under a warm sky (1 s), the page's colours fade as two pictures (a view
transition, 1.2 s), and the other one rises while the lights go on, or off, one after another. Keep it cheap: only
`translate` and `opacity` move, each light switches at once in one of ten steps, and there is never a `transition` on the
colours, which would repaint every drawing on every frame. A second press on the way down brings it back up. With the sky
scrolled away the colours fade straight away, and with reduced motion everything switches at once.

## Adding a page or a part

1. Copy the marker pairs into the new page's `<style>`, add the page to `PAGES` in
   `_build/core.py` and `MAIN` in `_build/check.py`, then run `core.py`.
2. Build parts from the tokens. If a value is missing from a scale, add a step to `core.css`
   instead of writing a one-off.
3. Look at it in both themes and at 390px wide, then run `check.py`.
