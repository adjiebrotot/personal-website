// Renders the social preview images from the live pages (Playwright).
//   python3 -m http.server 8411 &      # from the repository root
//   node _build/og.mjs                 # writes assets/img/og.png and og-about.png
// A card is read at about 400 px wide in a chat app, so it follows the same rules on all three sites:
// one subject, at most two or three elements, 2 to 4 words of bold text (100 px or more here), strong contrast,
// the subject on a third, nothing that matters in the bottom-left corner (X lays the domain over it).
// A new page gets its own block below (and its og:image tags); its words go in the card, not the page text.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); } catch { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); }
const base = process.env.BASE || 'http://localhost:8411';
const browser = await pw.chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light', reducedMotion: 'reduce' });
// The pages pick night from the clock in Perth; the cards are always drawn by day.
await page.addInitScript(() => { try { localStorage.setItem('www-theme', 'light'); } catch (e) {} });

await page.goto(base + '/', { waitUntil: 'load' });
// The card is read at about 400 px wide in a chat app: the greeting alone (no roles line), as big as it fits,
// and the skyline as the picture.
await page.addStyleTag({ content: `
  .top, .loc, .hub, .socials, .formal, .ground, .sky .cloud, .roles, .wave { display: none !important; }
  .stage { min-height: 630px !important; height: 630px; }
  .hello { padding-top: 40px !important; }
  .title { font-size: 168px !important; line-height: .9 !important; letter-spacing: -.05em !important; }
  .scene-wrap { --h: 400px !important; }
  .sun { top: 40px !important; left: 70px !important; width: 90px !important; }
  .plane { transform: translate(760px, -40px) scale(1.5) !important; }
  .train { transform: translateX(760px) !important; }
  .bus { transform: translateX(1480px) !important; }
  .roo { transform: translateX(1010px) !important; }
`});
await page.waitForTimeout(500);
await page.screenshot({ path: 'assets/img/og.png' });

await page.goto(base + '/about/', { waitUntil: 'load' });
await page.evaluate(() => {
  const map = document.createElement('div');
  map.className = 'map-card';
  map.appendChild(document.getElementById('map').cloneNode(true));
  document.body.innerHTML = '';
  const wrap = document.createElement('div');
  wrap.className = 'og';
  wrap.innerHTML = '<div class="og-text"><p class="hand og-eyebrow">about me</p><h1>From Bandung<br>to <span>Perth</span>.</h1></div>';
  wrap.appendChild(map);
  document.body.appendChild(wrap);
  map.querySelector('svg').classList.add('go');
});
await page.addStyleTag({ content: `
  html, body { margin: 0; height: 630px; overflow: hidden; background: linear-gradient(135deg, #D6E6FF, #F3F7FF); }
  .og { display: grid; grid-template-columns: 1fr 600px; gap: 24px; align-items: center; height: 630px; padding: 0 0 0 60px; }
  .og h1 { font-size: 128px; line-height: .92; letter-spacing: -.05em; margin: 0; }
  .og h1 span { color: #0052CC; }
  .og-eyebrow { font-size: 52px; color: #B45309; margin: 0 0 6px; transform: rotate(-3deg); display: inline-block; }
  .og-name { font-size: 34px; font-weight: 800; margin: 0; }
  .og-sub { font-size: 24px; color: #4C5B76; margin: 4px 0 0; }
  .map-card { width: 600px; } .map-card svg { width: 100%; height: auto; display: block; }
`});
await page.waitForTimeout(400);
await page.screenshot({ path: 'assets/img/og-about.png' });
await browser.close();
console.log('wrote assets/img/og.png and assets/img/og-about.png');
