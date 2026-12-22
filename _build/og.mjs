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
  .top, .loc, .hub, .socials, .formal, .ground, .sky .cloud, .roles { display: none !important; }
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

// The story in one picture: Bandung on the left, Perth on the right, and the train on its way between them.
await page.goto(base + '/about/', { waitUntil: 'load' });
await page.evaluate(() => {
  const view = (n) => document.querySelector('#stop-' + n + ' .view svg').innerHTML;
  const kit = document.querySelector('body > svg').outerHTML;
  // One track runs through both halves, so Bandung leaves its viaduct and the Whoosh on the page.
  const bandung = view(1).replace(/<use href="#road"[\s\S]*/, '<use href="#track"></use><use href="#edge"></use>');
  document.body.innerHTML = kit + '<div class="og"><p class="hand og-eyebrow">about me</p><h1>From Bandung to <span>Perth</span></h1>'
    + '<svg class="og-a" viewBox="418 116 800 475"><g>' + bandung + '</g></svg>'
    + '<svg class="og-b" viewBox="400 116 800 475"><g>' + view(5) + '</g></svg>'
    + '<svg class="og-t" viewBox="0 0 1200 600"><use href="#tpTrain" transform="translate(285 517.5) scale(1.3)"/></svg></div>';
});
await page.addStyleTag({ content: `
  html, body { margin: 0; height: 630px; overflow: hidden; }
  .og { position: relative; height: 630px; overflow: hidden; background: linear-gradient(180deg, var(--sky-a), var(--sky-b) 45%, var(--sky-c) 80%); text-align: center; }
  .og h1 { position: relative; z-index: 2; font-size: 112px; line-height: .95; letter-spacing: -.05em; margin: 0; white-space: nowrap; }
  .og h1 span { color: #0052CC; }
  .og-eyebrow { font-size: 52px; color: #B45309; margin: 34px 0 0; transform: rotate(-3deg); display: inline-block; }
  .og svg { position: absolute; bottom: 0; overflow: hidden; }
  .og-a { left: 0; width: 640px; height: 380px; } .og-b { right: 0; width: 640px; height: 380px; -webkit-mask: linear-gradient(90deg, transparent, #000 80px); } .og-t { left: 0; width: 1200px; height: 600px; }
  .og .ride, .og .traffic, .og .fly, .og .drift, .og .edge { display: none; }
`});
await page.waitForTimeout(400);
await page.screenshot({ path: 'assets/img/og-about.png' });
await browser.close();
console.log('wrote assets/img/og.png and assets/img/og-about.png');
