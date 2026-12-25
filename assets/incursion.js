/* Made by _build/core.py from _build/incursion/ and _build/art/heroes.svg: edit those. */
var incursion=(function(){
var CSS=".inc-on{overflow:hidden}.inc-on .hello,.inc-on .top{opacity:0;transition:opacity .7s}.inc-on.inc-gone .hello{display:none}.inc-on .scene-wrap{--play:paused;opacity:0}.inc-on .scene-wrap *{animation-play-state:paused !important}.inc-back .hello,.inc-back .top{animation:inc-in 1.4s .5s both}.inc-back .scene-wrap{animation:inc-in 1.2s both}@keyframes inc-in{from{opacity:0;transform:translateY(18px)}}.inc{position:fixed;inset:0;z-index:50;overflow:hidden;--play:paused;color:var(--ink)}.inc-roo{--play:running}.inc div,.inc > svg{position:absolute}.inc svg{display:block;position:absolute}.inc-view,.inc-cam,.inc-mid{inset:0}.inc-world{left:0;width:calc(var(--u) * 1920px);height:calc(var(--u) * 490px);will-change:transform;transform-origin:0 100%}.inc-low{bottom:0}.inc-high{top:0}.inc-tops{inset:0}.inc-flip{inset:0;transform:scaleY(-1);--g-dark:#2a1c4a;--g-blue:#3a2468;--g-bca:#38285e;--g-bca-2:#2c1e4c;--bhp:#35204f;--bhp-2:#2b1a42;--far:#221a3a;--far-2:#2a2045;--peak:#221c40;--peak-2:#1c1635;--hill:#33243c;--hill-2:#2b1e34;--grass:#2c2036;--grass-2:#241a2e;--road:#241e33;--water:#3a2360;--water-hi:#5e3b91;--plaza:#302640}.inc-body{left:0;right:0;top:calc(100% - 1px);height:110vh;background:var(--grass-2) linear-gradient(transparent calc(var(--u) * 120px),#000 calc(var(--u) * 360px))}.inc-body svg{width:100%;height:calc(var(--u) * 360px)}.inc-part{will-change:transform}.inc .inc-fill{inset:0;width:100%;height:100%;overflow:visible}.inc-half{opacity:0;transform-origin:50% 28%}.inc-rotor{will-change:transform}.inc-zap .s-wire{stroke:#ffe14d;stroke-width:2;opacity:1}.inc .lit,.inc .glow{transition:none}.inc-out .lit,.inc-out .glow{opacity:0}.inc-look{transition:transform .4s cubic-bezier(.45,0,.4,1)}.inc-up .inc-look{transform:translate(0,-2.2px)}.inc-aside .inc-look{transform:translate(-1.6px,-1.6px)}.inc-aside .inc-bus .inc-look{transform:translate(1.6px,-1.6px)}.inc-veil{inset:0;background:radial-gradient(ellipse 95% 52% at 50% 56%,rgba(255,84,40,.62),rgba(150,20,44,.42) 48%,rgba(40,4,30,.25) 100%);opacity:0}.inc-rift{left:-10%;right:-10%;top:-17vh;height:34vh;background:radial-gradient(ellipse 50% 50%,#fff6de,rgba(255,190,110,.85) 22%,rgba(255,96,40,.4) 52%,rgba(255,60,30,0));opacity:0}.inc-field{opacity:.002}.inc-sea{will-change:transform;opacity:.9}.inc-flow{inset:0;overflow:hidden}.inc-flow div{left:0;width:100%}.inc-hero,.inc-rise{will-change:transform}.inc-rise{inset:0}.inc-off{display:none}.inc-bob{left:50%;top:51.300%}.inc-rig{transform:scale(var(--k))}.inc-rig svg{width:1px;height:1px;overflow:visible}.inc-cloth{transform:rotate(var(--r))}.inc-palm{opacity:0;transition:opacity .5s}.inc-power .inc-palm{opacity:1}.inc-orbit{inset:-6% -40% 26%}.inc-orbit svg{width:100%;height:100%}.inc-tail{transform:rotate(var(--r))}.inc-bands{transition:opacity .3s}.inc-spent .inc-bands{opacity:0}.inc-ring,.inc-ring div{will-change:transform}.inc-ring svg{width:100%;height:100%}.inc-splash{opacity:0;transform-origin:50% 98%;will-change:transform}.inc-chip{opacity:0;will-change:transform;border-radius:1px}.inc-dust{border-radius:50%;background:radial-gradient(closest-side,rgba(98,82,104,.95),rgba(74,60,84,.6) 50%,rgba(60,48,70,0));opacity:0;will-change:transform}.inc-spark{opacity:0;will-change:transform}.inc-spark svg,.inc-fire svg{width:100%;height:100%;overflow:visible}.inc-heap{opacity:0;transform-origin:50% 90%}.inc-fire{opacity:.002;transform-origin:50% 95%;will-change:transform}.inc-fire svg{transform-origin:50% 95%}.inc-smoke{opacity:0;transform-origin:50% 100%;will-change:transform;background:radial-gradient(50% 50% at 50% 50%,rgba(26,20,32,.85),rgba(34,26,40,.5) 55%,rgba(34,26,40,0))}.inc .callout{left:0;top:0;transition:none;z-index:3}.inc .callout p{max-width:min(250px,calc(100vw - 32px));font-size:1.25rem}@media (max-width:600px){.inc .callout p{max-width:200px;font-size:1.1rem}}.inc-stop{position:absolute;z-index:4;top:18px;right:max(16px,calc(50% - 590px))}.inc-black{inset:0;z-index:5;background:#000;opacity:0;pointer-events:none}.inc .inc-end{inset:0;z-index:6;overflow-y:auto;box-sizing:border-box;padding:28vh 20px 24px;text-align:center;animation:inc-dawn 1.2s both}.inc .inc-end div{position:static}.inc-print{max-width:54ch;margin:28px auto 0;font-size:.8125rem;line-height:1.5;color:var(--muted);text-wrap:balance}.inc-ad{max-width:680px;margin:96px auto 0}.inc-ad:has(ins[data-ad-status=\"filled\"])::before{content:\"Advertisement\";display:block;margin-bottom:6px;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}.inc-ad:has(ins[data-ad-status=\"unfilled\"]){display:none}.inc-again{width:max-content;padding:.85rem 1.5rem;font:800 1.15rem/1.2 'DM Sans',system-ui,sans-serif;color:var(--ink);cursor:pointer;background:var(--card);border:2px solid var(--line);border-radius:var(--r-lg);box-shadow:var(--pop-3);transform:rotate(-2deg);transition:transform .18s var(--ease-pop),box-shadow .18s}@keyframes inc-dawn{from{opacity:0}}.inc-again:hover,.inc-again:focus-visible{transform:translate(-2px,-2px);box-shadow:var(--pop-4)}.inc-again:active{transform:translate(2px,2px);box-shadow:var(--pop-0)}",ART="<defs><pattern patternUnits=\"userSpaceOnUse\" height=\"5\" width=\"5\" id=\"incScale\"><path d=\"M0 0a2.5 2.8 0 005 0m-7.5 2.5a2.5 2.8 0 005 0m0 0a2.5 2.8 0 005 0\" fill=\"none\" stroke-width=\".7\" stroke=\"#0b4a55\"/></pattern></defs><g id=\"incMagneto\"><g data-j=\"body\"><g transform=\"translate(0 -37)\"><g data-j=\"cape\"><g transform=\"translate(-9 0)\"><g class=\"inc-cloth\" style=\"--r:18deg;animation-delay:-.2s\"><path d=\"M-6-2c-2 20-4 38-5 54h22c-1-16-3-34-5-54z\" fill=\"#6a34a3\"/><g transform=\"translate(0 50)\"><g class=\"inc-cloth\" style=\"--r:6.3deg;animation-delay:-.65s\"><path d=\"M-11-1.5c-1 17.5-2 33.5-4 48.5 6-4 10 5 16 0 5-4 9 4 14-1-2-14-3-30-4-47.5z\" fill=\"#6a34a3\"/></g></g></g></g><g transform=\"translate(9 0)\"><g class=\"inc-cloth\" style=\"--r:-18deg;animation-delay:-.9s\"><path d=\"M-6-2c-2 20-4 38-5 54h22c-1-16-3-34-5-54z\" fill=\"#3b1a60\"/><g transform=\"translate(0 50)\"><g class=\"inc-cloth\" style=\"--r:-6.3deg;animation-delay:-1.35s\"><path d=\"M-11-1.5c-1 17.5-2 33.5-4 48.5 6-4 10 5 16 0 5-4 9 4 14-1-2-14-3-30-4-47.5z\" fill=\"#3b1a60\"/></g></g></g></g><g transform=\"translate(0 0)\"><g class=\"inc-cloth\" style=\"--r:0deg;animation-delay:-1.5s\"><path d=\"M-6-2c-2 20-4 38-5 54h22c-1-16-3-34-5-54z\" fill=\"#2e1450\"/><g transform=\"translate(0 50)\"><g class=\"inc-cloth\" style=\"--r:0deg;animation-delay:-1.95s\"><path d=\"M-11-1.5c-1 17.5-2 33.5-4 48.5 6-4 10 5 16 0 5-4 9 4 14-1-2-14-3-30-4-47.5z\" fill=\"#2e1450\"/></g></g></g></g><g transform=\"translate(-6 0)\"><g class=\"inc-cloth\" style=\"--r:9deg;animation-delay:-.6s\"><path d=\"M-6-2c-2 20-4 38-5 54h22c-1-16-3-34-5-54z\" fill=\"#54298a\"/><g transform=\"translate(0 50)\"><g class=\"inc-cloth\" style=\"--r:3.15deg;animation-delay:-1.05s\"><path d=\"M-11-1.5c-1 17.5-2 33.5-4 48.5 6-4 10 5 16 0 5-4 9 4 14-1-2-14-3-30-4-47.5z\" fill=\"#54298a\"/></g></g></g></g><g transform=\"translate(6 0)\"><g class=\"inc-cloth\" style=\"--r:-9deg;animation-delay:-1.2s\"><path d=\"M-6-2c-2 20-4 38-5 54h22c-1-16-3-34-5-54z\" fill=\"#472078\"/><g transform=\"translate(0 50)\"><g class=\"inc-cloth\" style=\"--r:-3.15deg;animation-delay:-1.65s\"><path d=\"M-11-1.5c-1 17.5-2 33.5-4 48.5 6-4 10 5 16 0 5-4 9 4 14-1-2-14-3-30-4-47.5z\" fill=\"#472078\"/></g></g></g></g></g></g><g transform=\"translate(-5 2)\"><g data-j=\"tL\"><path d=\"M-5.4-3c-1 13 .5 29 1.5 38h7.8c1-9 2.5-25 1.5-38z\" fill=\"#a81c2c\"/><g transform=\"translate(0 34)\"><g data-j=\"sL\"><path d=\"M-3.9-1.5C-5.4 8-3.4 22-2.5 32h5c.9-10 2.9-24 1.4-33.5a4 4 0 00-7.8 0z\" fill=\"#6a34a3\"/><path d=\"M-4.9-4l4.9 3 4.9-3-.5 6.5L0 5l-4.4-2.5z\" fill=\"#8a4fc4\"/><g transform=\"translate(0 32)\"><g data-j=\"oL\"><path d=\"M-2.5-1.5h5l.1 6.5c-.2 4-1.6 7.5-2.4 8.5-1.2-1.5-3-4.5-3-8.5z\" fill=\"#6a34a3\"/></g></g></g></g></g></g><g transform=\"translate(5 2)\"><g data-j=\"tR\"><path d=\"M-5.4-3c-1 13 .5 29 1.5 38h7.8c1-9 2.5-25 1.5-38z\" fill=\"#7e1322\"/><g transform=\"translate(0 34)\"><g data-j=\"sR\"><path d=\"M-3.9-1.5C-5.4 8-3.4 22-2.5 32h5c.9-10 2.9-24 1.4-33.5a4 4 0 00-7.8 0z\" fill=\"#4c2380\"/><path d=\"M-4.9-4l4.9 3 4.9-3-.5 6.5L0 5l-4.4-2.5z\" fill=\"#6a34a3\"/><g transform=\"translate(0 32)\"><g data-j=\"oR\"><path d=\"M-2.5-1.5h5l.1 6.5c-.2 4-1.6 7.5-2.4 8.5-1.2-1.5-3-4.5-3-8.5z\" fill=\"#4c2380\"/></g></g></g></g></g></g><path d=\"M-9.8-5h19.6l.6 8C7 8 3 9 0 12.5-3 9-7 8-10.4 3z\" fill=\"#4c2380\"/><g data-j=\"chest\"><path d=\"M-15.5-37c6.5-4 24.5-4 31 0 1 7-2.5 17-4.5 24l-1.2 13h-19.6l-1.2-13c-2-7-5.5-17-4.5-24z\" fill=\"#c42536\"/><path d=\"M3-40c5 .3 9.5 1.3 12.5 3 1 7-2.5 17-4.5 24l-1.2 13h-6.3c2-14 2-28-.5-40z\" fill=\"#8e1626\"/><path d=\"M-11-26.5c5 4 9 3 11 1 2 2 6 3 11-1m-11 1v18.5m-5.5-11h11M-5-12h10\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1\" stroke=\"#6e0f1c\"/><path d=\"M-10.3-5h20.6l-.3 3.5h-20z\" fill=\"#8a4fc4\"/><circle r=\"2.1\" fill=\"#e9c46a\" cy=\"-3.2\"/><g transform=\"translate(-14.2 -33.5)\"><g data-j=\"aL\"><path d=\"M-4.8-1c-1.2 7 .4 15 1.4 21h6.8c1-6 2.6-14 1.4-21a4.9 4.9 0 00-9.6 0z\" fill=\"#c42536\"/><g transform=\"translate(0 19)\"><g data-j=\"fL\"><path d=\"M-3.6-1.5c-1 6.5.6 14.5 1.3 20h4.6C3 13 4.6 5 3.6-1.5a3.7 3.7 0 00-7.2 0z\" fill=\"#6a34a3\"/><path d=\"M-5-2.5h10l-.7 5.5h-8.6z\" fill=\"#8a4fc4\"/><g transform=\"translate(0 18)\"><g data-j=\"hL\"><g class=\"inc-palm\"><circle r=\"15\" fill=\"#b96bff\" opacity=\".28\" cy=\"5\"/><circle r=\"8.5\" fill=\"#e3bfff\" opacity=\".6\" cy=\"5\"/></g><path d=\"M-2.3-1h4.6l.5 5.4h-5.6z\" fill=\"#6a34a3\"/><path d=\"M-2.4 4l-1.4 5m3-4.4-.3 5.6m2-5.6 .5 5.3m1-5.9 1.5 4.2M-2.2.6l-3 3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1.8\" stroke=\"#6a34a3\"/></g></g></g></g></g></g><g transform=\"translate(14.2 -33.5)\"><g data-j=\"aR\"><path d=\"M-4.8-1c-1.2 7 .4 15 1.4 21h6.8c1-6 2.6-14 1.4-21a4.9 4.9 0 00-9.6 0z\" fill=\"#8e1626\"/><g transform=\"translate(0 19)\"><g data-j=\"fR\"><path d=\"M-3.6-1.5c-1 6.5.6 14.5 1.3 20h4.6C3 13 4.6 5 3.6-1.5a3.7 3.7 0 00-7.2 0z\" fill=\"#4c2380\"/><path d=\"M-5-2.5h10l-.7 5.5h-8.6z\" fill=\"#6a34a3\"/><g transform=\"translate(0 18)\"><g data-j=\"hR\"><g class=\"inc-palm\"><circle r=\"15\" fill=\"#b96bff\" opacity=\".28\" cy=\"5\"/><circle r=\"8.5\" fill=\"#e3bfff\" opacity=\".6\" cy=\"5\"/></g><path d=\"M-2.3-1h4.6l.5 5.4h-5.6z\" fill=\"#4c2380\"/><path d=\"M-2.4 4l-1.4 5m3-4.4-.3 5.6m2-5.6 .5 5.3m1-5.9 1.5 4.2M2.2.6l3 3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1.8\" stroke=\"#4c2380\"/></g></g></g></g></g></g><path d=\"M-17-38.5c7-4 11-2.5 17 5 6-7.5 10-9 17-5-5 5.5-11 9-17 10-6-1-12-4.5-17-10z\" fill=\"#8a4fc4\"/><circle r=\"1.9\" fill=\"#e9c46a\" cy=\"-36.6\" cx=\"-10\"/><circle r=\"1.9\" fill=\"#e9c46a\" cy=\"-36.6\" cx=\"10\"/><g transform=\"translate(0 -38)\"><g data-j=\"head\"><g transform=\"scale(.7) translate(0 38)\"><path d=\"M-7.6-58h15.2v12c0 6-4.6 9-7.6 9-3 0-7.6-3-7.6-9z\" fill=\"#e0ae88\"/><path d=\"M1.5-58h6.1v12c0 6-4.6 9-7.6 9 2-7 2-14 1.5-21z\" fill=\"#b98360\"/><path d=\"M-3-42h6\" stroke-linecap=\"round\" stroke-width=\"1.1\" stroke=\"#8a5236\"/><path d=\"M0-51v5.4\" stroke-width=\"1\" stroke=\"#a8714e\"/><path d=\"M-11.6-46C-13.4-62-8-70 0-70c8 0 13.4 8 11.6 24l-2.8 8.6-4.6-3.2 .4-7.9 2.8-5.1-6.1 2.2-1.3 4.4-1.3-4.4-6.1-2.2 2.8 5.1 .4 7.9-4.6 3.2z\" fill=\"#c42536\"/><path d=\"M1.5-70c7.1.6 11.8 8.4 10.1 24l-2.8 8.6-4.6-3.2 .4-7.9 2.8-5.1C7-60 5-66 1.5-70z\" fill=\"#8e1626\"/><path d=\"M0-46.6l-1.6-4.4-7-2.4-5-9.6 9 6 4.6 2 4.6-2 9-6-5 9.6-7 2.4z\" fill=\"#6a34a3\"/><path d=\"M0-55l-4.6-2-9-6 5.6 7.4 8 3z\" fill=\"#8a4fc4\"/><path d=\"M-5.6-50.4l3.2 1.1m8-1.1-3.2 1.1\" stroke-linecap=\"round\" stroke-width=\"1.5\" stroke=\"#fff\"/></g></g></g></g></g></g><g id=\"incShang\"><g data-j=\"body\"><g data-j=\"chestF\"><g transform=\"translate(6 -33.5)\"><g data-j=\"aF\"><path d=\"M-4.8-1c-1.2 7 .4 15 1.4 21h6.8c1-6 2.6-14 1.4-21a4.9 4.9 0 00-9.6 0z\" fill=\"#8e1626\"/><g transform=\"translate(0 19)\"><g data-j=\"fF\"><path d=\"M-3.6-1.5c-1 6.5.6 14.5 1.3 20h4.6C3 13 4.6 5 3.6-1.5a3.7 3.7 0 00-7.2 0z\" fill=\"#c08c64\"/><path d=\"M-4.2-2.5h8.4L4 3h-8z\" fill=\"#8e1626\"/><g class=\"inc-bands\"><path d=\"M-3.6 5h7.2m-7 2.6h6.8m-6.6 2.6h6.4m-6.1 2.6h5.8m-5.5 2.6h5.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1.5\" stroke=\"#f2b33d\"/></g><g transform=\"translate(0 18)\"><g data-j=\"hF\"><path d=\"M-2.3-1h4.6l.5 5.4h-5.6z\" fill=\"#c08c64\"/><path d=\"M-2.4 4l-1.4 5m3-4.4-.3 5.6m2-5.6 .5 5.3m1-5.9 1.5 4.2M2.2.6l3 3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1.8\" stroke=\"#c08c64\"/></g></g></g></g></g></g></g><g transform=\"translate(1.5 2)\"><g data-j=\"tF\"><path d=\"M-6.2-3c-1.8 13-.4 27 1.5 38h9.4c1.9-11 2.7-25 1.3-38z\" fill=\"#2a3048\"/><g transform=\"translate(0 34)\"><g data-j=\"sF\"><path d=\"M-4.7-1.5C-6 8-4.4 19-3.3 28h6.6c1.3-9 2.3-20 1.4-29.5a4.7 4.7 0 00-9.4 0z\" fill=\"#2a3048\"/><path d=\"M-3.8 20.5l7.7 2M-3.5 24l7 2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1.7\" stroke=\"#8e1626\"/><g transform=\"translate(0 29)\"><g data-j=\"oF\"><path d=\"M-3.5-2h6.9l.5 3.4c3.6.6 7.5 1.6 8 4.6h-15.9z\" fill=\"#1c2032\"/><path d=\"M-4 5h15.7l.2 1.6h-15.9z\" fill=\"#e8e2d6\"/></g></g></g></g></g></g><g transform=\"translate(-5 -4)\"><g class=\"inc-tail\" style=\"--r:12deg\"><path d=\"M-4-3h11c0 9-3 17-7 25-4 1-9 0-12-3 4-7 7-14 8-22z\" fill=\"#7e1322\"/></g></g><g transform=\"translate(-1.5 2)\"><g data-j=\"tN\"><path d=\"M-6.2-3c-1.8 13-.4 27 1.5 38h9.4c1.9-11 2.7-25 1.3-38z\" fill=\"#3a415c\"/><g transform=\"translate(0 34)\"><g data-j=\"sN\"><path d=\"M-4.7-1.5C-6 8-4.4 19-3.3 28h6.6c1.3-9 2.3-20 1.4-29.5a4.7 4.7 0 00-9.4 0z\" fill=\"#3a415c\"/><path d=\"M-3.8 20.5l7.7 2M-3.5 24l7 2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1.7\" stroke=\"#c42536\"/><g transform=\"translate(0 29)\"><g data-j=\"oN\"><path d=\"M-3.5-2h6.9l.5 3.4c3.6.6 7.5 1.6 8 4.6h-15.9z\" fill=\"#1c2032\"/><path d=\"M-4 5h15.7l.2 1.6h-15.9z\" fill=\"#e8e2d6\"/></g></g></g></g></g></g><g data-j=\"chest\"><g transform=\"translate(3 -4)\"><g class=\"inc-tail\" style=\"--r:-6deg;animation-delay:-.5s\"><path d=\"M-10-3h15.5C7 5 8 12 9 19c-6 2.5-13 2-18-1 1-7 0-14-1-21z\" fill=\"#a81c2c\"/><path d=\"M5.5-3C7 5 8 12 9 19\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1.2\" stroke=\"#f2b33d\"/></g></g><path d=\"M-9.5-36.5c5.5-4 15.5-4 21 0C14-29 12-20 9.6-12l-.6 13h-17l-1.4-13c-2.6-8-3.1-18-.1-24.5z\" fill=\"#c42536\"/><path d=\"M-9.5-36.5c-3 6.5-2.5 16.5.1 24.5l1.4 13h5c-3-13-4-27-1.5-39.8-1.9.5-3.5 1.2-5 2.3z\" fill=\"#8e1626\"/><path d=\"M2.5-39c2 6 6.5 10 6 19l-1 21\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1.4\" stroke=\"#f2b33d\"/><path d=\"M-8.8-7.5h18.4l-.4 4.5h-17.7z\" fill=\"#1c2032\"/><path d=\"M4-8h4v5.5h-4z\" fill=\"#f2b33d\"/><g transform=\"translate(-3 -33.5)\"><g data-j=\"aN\"><path d=\"M-4.8-1c-1.2 7 .4 15 1.4 21h6.8c1-6 2.6-14 1.4-21a4.9 4.9 0 00-9.6 0z\" fill=\"#c42536\"/><g transform=\"translate(0 19)\"><g data-j=\"fN\"><path d=\"M-3.6-1.5c-1 6.5.6 14.5 1.3 20h4.6C3 13 4.6 5 3.6-1.5a3.7 3.7 0 00-7.2 0z\" fill=\"#e3b088\"/><path d=\"M-4.2-2.5h8.4L4 3h-8z\" fill=\"#c42536\"/><g class=\"inc-bands\"><path d=\"M-3.6 5h7.2m-7 2.6h6.8m-6.6 2.6h6.4m-6.1 2.6h5.8m-5.5 2.6h5.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1.5\" stroke=\"#f2b33d\"/></g><g transform=\"translate(0 18)\"><g data-j=\"hN\"><path d=\"M-2.3-1h4.6l.5 5.4h-5.6z\" fill=\"#e3b088\"/><path d=\"M-2.4 4l-1.4 5m3-4.4-.3 5.6m2-5.6 .5 5.3m1-5.9 1.5 4.2M2.2.6l3 3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1.8\" stroke=\"#e3b088\"/></g></g></g></g></g></g><g transform=\"translate(2 -38)\"><g data-j=\"head\"><path d=\"M-3-5h6.2v8h-6.2z\" fill=\"#b98360\"/><g transform=\"scale(.72) translate(0 41)\"><path d=\"M-7.8-58c0-6 15.6-6 15.6 0v8c0 5-4.8 9-7.8 9-3 0-7.8-4-7.8-9z\" fill=\"#e3b088\"/><path d=\"M2-62c3.5.4 5.8 1.6 5.8 4v8c0 5-4.8 9-7.8 9 3-6 3.6-14 2-21z\" fill=\"#c08c64\"/><path d=\"M-9-53c-1.6-10 3-16 10-16 7 0 10 6.4 8 16l-1.6-2c.2-3-.8-5-2.4-6-4 2-9 1.6-11.4-.6-1 2-1.2 4.2-1 6.6z\" fill=\"#15161f\"/><path d=\"M-6.6-64.6C-4-67.4-1-68 2-67.4c-3 1.4-6 2.4-8.6 2.8z\" fill=\"#343748\"/><path d=\"M-5.2-56l3.4 1m7-1-3.4 1\" stroke-linecap=\"round\" stroke-width=\"1.3\" stroke=\"#15161f\"/><circle r=\"1\" fill=\"#15161f\" cy=\"-53\" cx=\"-3.2\"/><circle r=\"1\" fill=\"#15161f\" cy=\"-53\" cx=\"3.2\"/><path d=\"M-2.2-45.6h4.4\" stroke-linecap=\"round\" stroke-width=\"1.1\" stroke=\"#8a5236\"/></g></g></g></g></g></g><g id=\"incNamor\"><g data-j=\"body\"><g transform=\"translate(-5 2)\"><g data-j=\"tL\"><path d=\"M-5.4-3c-1 13 .5 29 1.5 38h7.8c1-9 2.5-25 1.5-38z\" fill=\"#1f7f86\"/><g transform=\"translate(0 34)\"><g data-j=\"sL\"><g transform=\"translate(-2.5 28) scale(1 1)\"><g data-j=\"wL\"><g class=\"inc-wing\"><path d=\"M1-1c-9-2-18-9-24-19 1 9 3 13 6 16.5-3-.5-6-2.5-8-5C-23-1-18 3-13 4c-3 1-5 1-7 .5C-15 9-6 9 1 5z\" fill=\"#f4f7fb\"/><path d=\"M-2 1c-7-1-13-5-17-12M-3 3c-5 .5-9-.5-13-3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\".9\" stroke=\"#b9c6dc\"/></g></g></g><path d=\"M-3.9-1.5C-5.4 8-3.4 22-2.5 32h5c.9-10 2.9-24 1.4-33.5a4 4 0 00-7.8 0z\" fill=\"#e9b44c\"/><path d=\"M-3.9-3h7.8l-1.4 8-2.5-3.5-2.5 3.5z\" fill=\"#1f7f86\"/><g transform=\"translate(0 32)\"><g data-j=\"oL\"><path d=\"M-2.5-1.5h5l.1 6.5c-.2 4-1.6 7.5-2.4 8.5-1.2-1.5-3-4.5-3-8.5z\" fill=\"#e3a97c\"/></g></g></g></g></g></g><g transform=\"translate(5 2)\"><g data-j=\"tR\"><path d=\"M-5.4-3c-1 13 .5 29 1.5 38h7.8c1-9 2.5-25 1.5-38z\" fill=\"#125a66\"/><g transform=\"translate(0 34)\"><g data-j=\"sR\"><g transform=\"translate(2.5 28) scale(-1 1)\"><g data-j=\"wR\"><g class=\"inc-wing\"><path d=\"M1-1c-9-2-18-9-24-19 1 9 3 13 6 16.5-3-.5-6-2.5-8-5C-23-1-18 3-13 4c-3 1-5 1-7 .5C-15 9-6 9 1 5z\" fill=\"#f4f7fb\"/><path d=\"M-2 1c-7-1-13-5-17-12M-3 3c-5 .5-9-.5-13-3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\".9\" stroke=\"#b9c6dc\"/></g></g></g><path d=\"M-3.9-1.5C-5.4 8-3.4 22-2.5 32h5c.9-10 2.9-24 1.4-33.5a4 4 0 00-7.8 0z\" fill=\"#b98328\"/><path d=\"M-3.9-3h7.8l-1.4 8-2.5-3.5-2.5 3.5z\" fill=\"#125a66\"/><g transform=\"translate(0 32)\"><g data-j=\"oR\"><path d=\"M-2.5-1.5h5l.1 6.5c-.2 4-1.6 7.5-2.4 8.5-1.2-1.5-3-4.5-3-8.5z\" fill=\"#b97f56\"/></g></g></g></g></g></g><g data-j=\"chest\"><path d=\"M-15.5-37c6.5-4 24.5-4 31 0 1 7-2.5 17-4.5 24l-.4 16-4.6 8-6-4.5-6 4.5-4.6-8-.4-16c-2-7-5.5-17-4.5-24z\" fill=\"#2a9a9e\"/><path d=\"M3-40c5 .3 9.5 1.3 12.5 3 1 7-2.5 17-4.5 24l-.4 16-4.6 8-3.5-2.7C6-8 6-25 3-40z\" fill=\"#17697a\"/><path d=\"M-15.5-37c6.5-4 24.5-4 31 0 1 7-2.5 17-4.5 24l-.4 16-4.6 8-6-4.5-6 4.5-4.6-8-.4-16c-2-7-5.5-17-4.5-24z\" fill=\"url(#incScale)\"/><path d=\"M-11-7.5h22l-.3 5.3h-21.4z\" fill=\"#e9b44c\"/><path d=\"M3-7.5h8l-.3 5.3h-7.7z\" fill=\"#b98328\"/><circle r=\"3\" fill=\"#5be0c8\" cy=\"-4.9\"/><g transform=\"translate(-14.2 -33.5)\"><g data-j=\"aL\"><path d=\"M-4.8-1c-1.2 7 .4 15 1.4 21h6.8c1-6 2.6-14 1.4-21a4.9 4.9 0 00-9.6 0z\" fill=\"#2a9a9e\"/><g transform=\"translate(0 19)\"><g data-j=\"fL\"><path d=\"M-3.6-1.5c-1 6.5.6 14.5 1.3 20h4.6C3 13 4.6 5 3.6-1.5a3.7 3.7 0 00-7.2 0z\" fill=\"#e3a97c\"/><path d=\"M-4.3 6l1.7 11.5h5.2l1.7-11.5-4.3 3z\" fill=\"#e9b44c\"/><g transform=\"translate(0 18)\"><g data-j=\"hL\"><g transform=\"translate(0 4)\"><g data-j=\"spear\"><path d=\"M0 46v-104\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"2.3\" stroke=\"#c99a3c\"/><path d=\"M0 20v-7m0-53v-8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"3.2\" stroke=\"#5be0c8\"/><path d=\"M0-57l-5.5-5 5.5-22v24z\" fill=\"#dff7f4\"/><path d=\"M0-57l5.5-5-5.5-22z\" fill=\"#8ccfd2\"/></g></g><path d=\"M-2.3-1h4.6l.5 5.4h-5.6z\" fill=\"#e3a97c\"/><path d=\"M-2.4 4l-1.4 5m3-4.4-.3 5.6m2-5.6 .5 5.3m1-5.9 1.5 4.2M-2.2.6l-3 3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1.8\" stroke=\"#e3a97c\"/></g></g></g></g></g></g><g transform=\"translate(14.2 -33.5)\"><g data-j=\"aR\"><path d=\"M-4.8-1c-1.2 7 .4 15 1.4 21h6.8c1-6 2.6-14 1.4-21a4.9 4.9 0 00-9.6 0z\" fill=\"#17697a\"/><g transform=\"translate(0 19)\"><g data-j=\"fR\"><path d=\"M-3.6-1.5c-1 6.5.6 14.5 1.3 20h4.6C3 13 4.6 5 3.6-1.5a3.7 3.7 0 00-7.2 0z\" fill=\"#b97f56\"/><path d=\"M-4.3 6l1.7 11.5h5.2l1.7-11.5-4.3 3z\" fill=\"#b98328\"/><g transform=\"translate(0 18)\"><g data-j=\"hR\"><path d=\"M-2.3-1h4.6l.5 5.4h-5.6z\" fill=\"#b97f56\"/><path d=\"M-2.4 4l-1.4 5m3-4.4-.3 5.6m2-5.6 .5 5.3m1-5.9 1.5 4.2M2.2.6l3 3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"1.8\" stroke=\"#b97f56\"/></g></g></g></g></g></g><path d=\"M-19-35.5c4-5.5 10-6.5 14-6.5l5 9 5-9c4 0 10 1 14 6.5l-5.5 4-6.5-2.5-7 9.5-7-9.5-6.5 2.5z\" fill=\"#e9b44c\"/><path d=\"M0-33l5-9c4 0 10 1 14 6.5l-5.5 4-6.5-2.5-7 9.5z\" fill=\"#b98328\"/><circle r=\"1.8\" fill=\"#5be0c8\" cy=\"-29\"/><g transform=\"translate(0 -38)\"><g data-j=\"head\"><g transform=\"scale(.72) translate(0 41)\"><path d=\"M-7.4-52l-6-7.5 5.8 2z\" fill=\"#e3a97c\"/><path d=\"M7.4-52l6-7.5-5.8 2z\" fill=\"#b97f56\"/><circle r=\"1.7\" fill=\"#5be0c8\" cy=\"-50.6\" cx=\"-9\"/><circle r=\"1.7\" fill=\"#5be0c8\" cy=\"-50.6\" cx=\"9\"/><path d=\"M-7.8-59c0-6 15.6-6 15.6 0v9c0 5.4-4.8 10-7.8 10-3 0-7.8-4.6-7.8-10z\" fill=\"#e3a97c\"/><path d=\"M2-63c3.5.4 5.8 1.6 5.8 4v9c0 5.4-4.8 10-7.8 10 3-6 3.6-15 2-23z\" fill=\"#b97f56\"/><path d=\"M-8.6-54C-10-64-7-70 0-70c7 0 10 6 8.6 16l-1.4-4.4-3.2-3.6-4 4-4-4-3.2 3.6z\" fill=\"#12131b\"/><path d=\"M-6.6-65c2.6-3 5.6-3.8 8.6-3.2-3 1.4-6 2.6-8.6 3.2z\" fill=\"#343748\"/><path d=\"M-5.6-56.4l3.8 1.6m7.4-1.6-3.8 1.6\" stroke-linecap=\"round\" stroke-width=\"1.5\" stroke=\"#12131b\"/><circle r=\"1\" fill=\"#12131b\" cy=\"-52.6\" cx=\"-3.3\"/><circle r=\"1\" fill=\"#12131b\" cy=\"-52.6\" cx=\"3.3\"/><path d=\"M-3-45h6m-3 2v2\" stroke-linecap=\"round\" fill=\"none\" stroke-width=\"1.1\" stroke=\"#12131b\"/><path d=\"M-2-51h4l-.8 3h-2.4z\" fill=\"#e9b44c\"/></g></g></g></g></g></g><g id=\"incRing\" fill=\"none\"><ellipse rx=\"96\" stroke-width=\"7\" stroke=\"#ff9a2e\" opacity=\".28\" ry=\"15\"/><path d=\"M-96 0a96 15 0 01192 0\" stroke-width=\"2.2\" stroke=\"#a8651a\"/><path d=\"M-96 0a96 15 0 00192 0\" stroke-width=\"3.6\" stroke=\"#ffc24a\"/><path d=\"M-70 10.3a96 15 0 00110 3.3\" stroke-width=\"1.4\" stroke=\"#fff3c4\"/></g><linearGradient id=\"incSeaBlue\"><stop offset=\"0\" stop-color=\"#8fe3f5\"/><stop offset=\".14\" stop-color=\"#3fa9e0\"/><stop offset=\".5\" stop-color=\"#1e6fb8\"/><stop offset=\".86\" stop-color=\"#2f93d2\"/><stop offset=\"1\" stop-color=\"#b5f0fa\"/></linearGradient><g id=\"incSea\"><path d=\"M8 0c-10 25-10 45 0 70 10 25 10 40 2 65-8 25-10 45-2 65h104c8-20 10-40 2-60-10-28-10-45-2-70 10-25 10-45 0-70z\" fill=\"url(#incSeaBlue)\"/><path d=\"M30 0c-10 30 10 60 0 100-10 40 10 70 0 100M58 0c12 40-10 70 0 110 10 40-8 60 0 90M88 0c-10 40 10 60 0 100-10 40 10 60 0 100\" fill=\"none\" stroke-width=\"3\" stroke=\"#bdf1fb\" opacity=\".55\"/><path d=\"M44 0c-6 40 6 80 0 120-4 30 4 60 0 80M74 0c8 50-8 90 0 130 6 30-4 50 0 70\" fill=\"none\" stroke-width=\"4\" stroke=\"#0f4f92\" opacity=\".4\"/></g><g id=\"incFoam\" fill=\"#e9fcff\"><circle r=\"13\" cy=\"18\" cx=\"8\"/><circle r=\"15\" cy=\"11\" cx=\"28\"/><circle r=\"17\" cy=\"8\" cx=\"52\"/><circle r=\"16\" cy=\"10\" cx=\"78\"/><circle r=\"14\" cy=\"14\" cx=\"100\"/><circle r=\"10\" cy=\"21\" cx=\"114\"/><path d=\"M0 22c14-10 24 8 38-2 14-10 24 10 38 0 14-8 26 10 46 0v12h-122z\" fill=\"#a9e6f5\"/></g><g id=\"incField\" fill=\"none\" stroke=\"#c78bff\"><path d=\"M0-100c-60 30-60 170 0 200m0-200c60 30 60 170 0 200\"/></g><g id=\"incEyes\"><circle r=\"4.8\" fill=\"#fff\" stroke-width=\"1\" stroke=\"#14203a\" cx=\"-5\"/><circle r=\"4.8\" fill=\"#fff\" stroke-width=\"1\" stroke=\"#14203a\" cx=\"5\"/></g><g id=\"incSpark\"><path d=\"M0-46l6 32 24-18-16 25 32 7-31 8 13 22-22-15-6 31-7-31-24 15 17-23-32-7 31-7-14-24 23 17z\" fill=\"#ffc24a\"/><path d=\"M0-25l3.6 17 12.4-9-8 13 17 4-17 4 7 12-11.4-8-3.6 17-4-17-13 8 9-12-17-4 17-4-8-13 12.4 9z\" fill=\"#fff6de\"/></g><linearGradient x2=\"0\" y1=\"0\" y2=\"1\" x1=\"0\" id=\"incDeep\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\"/></linearGradient><g id=\"incEarth\"><path d=\"M0 14c120-10 220 8 360-2 160-10 280 12 440 2 160-10 300 10 460-1 160-10 300 9 440-1 90-6 160-2 220 2v346H0z\" fill=\"var(--soil)\"/><path d=\"M0 70c160-18 300 22 480 4 160-16 300 20 480 2 180-18 340 20 520-2 160-18 320 12 440-4v290H0z\" fill=\"var(--soil-2)\"/><path d=\"M0 146l120-18 140 30 160-24 170 30 170-26 170 22 160-28 180 30 170-26 180 24 160-26 140 12v214H0z\" fill=\"#17131c\"/><path d=\"M90 40l16-7 14 6-6 12-18 1zm246 6 22-6 10 9-14 10-16-3zm274-4 14-8 18 7-8 11-18-1zm274 6 20-8 12 8-10 12-20-3zm292-8 18-5 10 9-12 9-15-3zm254 6 15-9 17 8-7 11h-20zm286-6 20-6 11 8-13 11-17-3z\" fill=\"var(--soil-2)\"/><path d=\"M210 104l24-8 14 11-18 12-19-5zm490 6 20-10 20 9-10 13-24-1zm380-8 24-7 12 11-17 11-18-4zm480 6 19-10 19 9-9 13-23-1z\" fill=\"var(--soil)\" opacity=\".7\"/><path d=\"M0 0h1920v360H0z\" fill=\"url(#incDeep)\"/></g><g id=\"incScrap\"><path d=\"M58-10h20v3h-8v6h8v3h-20v-3h8v-6h-8zM-70 14l9-5 9 5v10l-9 5-9-5z\" fill=\"#9aa6bd\"/><circle r=\"4\" fill=\"#3a4260\" cy=\"19\" cx=\"-61\"/><path d=\"M-20-72l18 6-5 11-16-4zM22 60l26-8 1.5 4.5-26 8z\" fill=\"#6f7c98\"/><path d=\"M-52-44h10v5h-3v11h-4v-11h-3zm32 102 5-9 4 2-5 9zM44-50l12 4-2 5-12-4z\" fill=\"#c3ccdd\"/></g><g id=\"incSplash\"><path d=\"M-34 8c-2-18-14-26-20-42 14 4 22 12 28 22-2-22 2-40-4-60 16 14 20 32 21 50 5-22 11-38 9-62 12 20 14 42 11 62 7-16 13-28 27-38-4 18-6 32-11 48 7-8 15-14 27-16-6 14-18 20-20 36z\" fill=\"#5cb6e6\"/><path d=\"M-24 8c0-16-6-26-10-32 10 4 16 12 19 20 1-22 5-34 1-46 10 12 12 30 13 42 5-16 9-26 19-34-4 16-4 28-6 38 6-8 12-12 20-14-6 10-8 18-8 26z\" fill=\"#e9fcff\"/><g fill=\"#bdf1fb\"><circle r=\"3\" cy=\"-46\" cx=\"-42\"/><circle r=\"2.4\" cy=\"-80\" cx=\"-18\"/><circle r=\"3\" cy=\"-74\" cx=\"20\"/><circle r=\"2.4\" cy=\"-44\" cx=\"46\"/><circle r=\"2\" cy=\"-18\" cx=\"-52\"/></g></g><g id=\"incHeap\"><path d=\"M-22-14l-8-13m24 7 2-10m18 12 10-10m7 18 11-7\" fill=\"none\" stroke-width=\"1.2\" stroke=\"#8a5233\"/><path d=\"M-50 4l6-8 8-1 5-8 13-3 6-6 14 1 6-3 10 7 9 3 6 7 10 2 7 9z\" fill=\"#2a3048\"/><path d=\"M-40-4l11-8 9 6-11 7zm26-17 17 1-3 9-15-2zm24-2 10 7-6 8-10-5zm16 10 9 7-7 5-8-5z\" fill=\"#414a66\"/><path d=\"M-29-12l9 6 2-2.5-9-6zm15-9 17 1 .5-2.5-16.5-1zm24-2 10 7 1.5-2.5-9.5-6.5z\" fill=\"#5d6785\"/><path d=\"M-8-8l10-1 1 7-10 1zm-38 8 6-2 2 5-7 1zm82-2 6-1 1 6h-6z\" fill=\"#6b3e2a\"/></g><radialGradient id=\"incEmber\"><stop offset=\"0\" stop-color=\"#ffb04a\" stop-opacity=\".75\"/><stop offset=\".45\" stop-color=\"#ff6a2a\" stop-opacity=\".28\"/><stop offset=\"1\" stop-color=\"#ff4a1e\" stop-opacity=\"0\"/></radialGradient><g id=\"incFire\"><circle r=\"40\" fill=\"url(#incEmber)\" cy=\"-10\"/><path d=\"M-15 6c-5-12 3-19 3-29 6 4 7 9 8 13 2-10 6-17 4-30 9 9 11 20 9 29 3-3 4-6 4-10 7 9 6 19 1 27z\" fill=\"#ff6a2a\"/><path d=\"M-9 6c-3-8 3-12 3-19 4 3 5 7 6 10 1-6 4-10 3-18 6 7 7 19 5 27z\" fill=\"#ffc24a\"/><path d=\"M-4 6c-2-5 2-8 3-13 4 4 6 8 5 13z\" fill=\"#fff3c4\"/></g>",SONG="TVRoZAAAAAYAAQADAeBNVHJrAAAAMwD/AxRUaGUgRW5kIG9mIHRoZSBXb3JsZAD/UQMIeiQA/1gEDAMkCAD/WQL+AILoAP8vAE1UcmsAAAKKAP8DBk1lbG9keQDAAACQSl6HLIBKABSQSliBXIBKABSQSFiBXIBIABSQRl6HLIBGABSQSliBXIBKABSQT1iBXIBPABSQTV6DTIBNABSQSFiMfIBIAIVkkEZehyyARgAUkEZYgVyARgAUkEVYgVyARQAUkENehTyAQwAUkEZbg0yARgAUkEtYgVyASwAUkEpekFyASgCFZJBIXoU8gEgAFJBPW4NMgE8AFJBNWIFcgE0AFJBPXoU8gE8AggSQTViBXIBNABSQT1iBXIBPABSQUV6HLIBRABSQTViBXIBNABSQSliBXIBKABSQTV6FPIBNAIN0kEpYgVyASgAUkE9ehTyATwAUkE1bhTyATQAUkEteg0yASwAUkEpYgVyASgCCBJBIWIFcgEgAFJBKWIFcgEoAFJBLXosMgEsAizSQSl6HLIBKABSQSliBXIBKABSQSFiBXIBIABSQRl6HLIBGABSQSliBXIBKABSQT1iBXIBPABSQTV6DTIBNABSQSFiMfIBIAIVkkEZehyyARgAUkEZYgVyARgAUkEVYgVyARQAUkENehTyAQwAUkEZbg0yARgAUkEtYgVyASwAUkEpekFyASgCFZJBIXoU8gEgAFJBPW4NMgE8AFJBNWIFcgE0AFJBPXoU8gE8AggSQTViBXIBNABSQT1iBXIBPABSQUV6HLIBRABSQTViBXIBNABSQSliBXIBKABSQTV6FPIBNAIN0kEpYgVyASgAUkE9eg0yATwAUkEtYgVyASwAUkEhbg0yASAAUkEZYgVyARgAUkEVehTyARQCCBJBIWIFcgEgAFJBGWIFcgEYAFJBIXoFcgEgAFJBGWIx8gEYAhWSQRliBXIBGABT/LwBNVHJrAAAG0AD/AwVQaWFubwDBAACROkCBZoE6AAqRPjqBZoE+AAqRQTqBZoFBAAqRRj2BZoFGAAqRQTqBZoFBAAqRPjqBZoE+AAqROkCBZoE6AAqRPjqBZoE+AAqRQTqBZoFBAAqRRj2BZoFGAAqRQTqBZoFBAAqRPjqBZoE+AAqRNUCBZoE1AAqROTqBZoE5AAqRPDqBZoE8AAqRQT2BZoFBAAqRPDqBZoE8AAqROTqBZoE5AAqRNUCBZoE1AAqROTqBZoE5AAqRPDqBZoE8AAqRQT2BZoFBAAqRPDqBZoE8AAqROTqBZoE5AAqRN0CBZoE3AAqROjqBZoE6AAqRPjqBZoE+AAqRQz2BZoFDAAqRPjqBZoE+AAqROjqBZoE6AAqRN0CBZoE3AAqROjqBZoE6AAqRPjqBZoE+AAqRQz2BZoFDAAqRPjqBZoE+AAqROjqBZoE6AAqRMkCBZoEyAAqRNTqBZoE1AAqROTqBZoE5AAqRPj2BZoE+AAqROTqBZoE5AAqRNTqBZoE1AAqRMkCBZoEyAAqRNTqBZoE1AAqROTqBZoE5AAqRPj2BZoE+AAqROTqBZoE5AAqRNTqBZoE1AAqRMECBZoEwAAqRMzqBZoEzAAqRNzqBZoE3AAqRPD2BZoE8AAqRNzqBZoE3AAqRMzqBZoEzAAqRMECBZoEwAAqRMzqBZoEzAAqRNzqBZoE3AAqRPD2BZoE8AAqRNzqBZoE3AAqRMzqBZoEzAAqRMkCBZoEyAAqRNTqBZoE1AAqROTqBZoE5AAqRPj2BZoE+AAqROTqBZoE5AAqRNTqBZoE1AAqRN0CBZoE3AAqROzqBZoE7AAqRPjqBZoE+AAqRQT2BZoFBAAqRPjqBZoE+AAqROzqBZoE7AAqRMECBZoEwAAqRMzqBZoEzAAqRNzqBZoE3AAqRPD2BZoE8AAqRNzqBZoE3AAqRMzqBZoEzAAqRMECBZoEwAAqRMzqBZoEzAAqRNzqBZoE3AAqRPD2BZoE8AAqRNzqBZoE3AAqRMzqBZoEzAAqRM0CBZoEzAAqRNjqBZoE2AAqROjqBZoE6AAqRPz2BZoE/AAqRQjqBZoFCAAqRPzqBZoE/AAqRNUCBZoE1AAqROTqBZoE5AAqRPDqBZoE8AAqRPz2BZoE/AAqRPDqBZoE8AAqROTqBZoE5AAqROkCBZoE6AAqRPjqBZoE+AAqRQTqBZoFBAAqRRj2BZoFGAAqRQTqBZoFBAAqRPjqBZoE+AAqROkCBZoE6AAqRPjqBZoE+AAqRQTqBZoFBAAqRRj2BZoFGAAqRQTqBZoFBAAqRPjqBZoE+AAqRNUCBZoE1AAqROTqBZoE5AAqRPDqBZoE8AAqRQT2BZoFBAAqRPDqBZoE8AAqROTqBZoE5AAqRNUCBZoE1AAqROTqBZoE5AAqRPDqBZoE8AAqRQT2BZoFBAAqRPDqBZoE8AAqROTqBZoE5AAqRN0CBZoE3AAqROjqBZoE6AAqRPjqBZoE+AAqRQz2BZoFDAAqRPjqBZoE+AAqROjqBZoE6AAqRN0CBZoE3AAqROjqBZoE6AAqRPjqBZoE+AAqRQz2BZoFDAAqRPjqBZoE+AAqROjqBZoE6AAqRMkCBZoEyAAqRNTqBZoE1AAqROTqBZoE5AAqRPj2BZoE+AAqROTqBZoE5AAqRNTqBZoE1AAqRMkCBZoEyAAqRNTqBZoE1AAqROTqBZoE5AAqRPj2BZoE+AAqROTqBZoE5AAqRNTqBZoE1AAqRMECBZoEwAAqRMzqBZoEzAAqRNzqBZoE3AAqRPD2BZoE8AAqRNzqBZoE3AAqRMzqBZoEzAAqRMECBZoEwAAqRMzqBZoEzAAqRNzqBZoE3AAqRPD2BZoE8AAqRNzqBZoE3AAqRMzqBZoEzAAqRMkCBZoEyAAqRNTqBZoE1AAqROTqBZoE5AAqRPj2BZoE+AAqROTqBZoE5AAqRNTqBZoE1AAqRN0CBZoE3AAqROzqBZoE7AAqRPjqBZoE+AAqRQT2BZoFBAAqRPjqBZoE+AAqROzqBZoE7AAqRMECBZoEwAAqRMzqBZoEzAAqRNTqBZoE1AAqRNz2BZoE3AAqRMzqBZoEzAAqRMDqBZoEwAAqRNUCBZoE1AAqROTqBZoE5AAqRPDqBZoE8AAqRPz2BZoE/AAqRPDqBZoE8AAqROTqBZoE5AAqROkCBZoE6AAqRPjqBZoE+AAqRQTqBZoFBAAqRRj2BZoFGAAqRQTqBZoFBAAqRPjqBZoE+AAqROkCBZoE6AAqRPjqBZoE+AAqRQTqBZoFBAAqRRj2BZoFGAAqRQTqBZoFBAAqRPjqBZoE+AAr/LwA=";
var NS='http://www.w3.org/2000/svg';
var TOUCH=40,DARK=51,BACK=52.8,END=54;
var WIDE=1920,FOOT=600,TOP=110,TIP=108;
var list=function(x){return [].slice.call(x);};
var rand=function(lo,hi){return lo + Math.random()*(hi - lo);};
var clamp=function(v,lo,hi){return Math.max(lo,Math.min(hi,v));};
var div=function(cls,into){var d=document.createElement('div');d.className=cls;if(into)into.appendChild(d);return d;};
var picture=function(box,into,inner){
var s=document.createElementNS(NS,'svg');
s.setAttribute('viewBox',box.join(' '));
if(inner)s.innerHTML=inner;
if(into)into.appendChild(s);
return s;
};
var advert=function(into){
var ins=document.createElement('ins'),src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8730116101825381';
ins.className='adsbygoogle';
ins.style.display='block';
ins.setAttribute('data-ad-client','ca-pub-8730116101825381');
ins.setAttribute('data-ad-slot','1821351030');
ins.setAttribute('data-ad-format','auto');
ins.setAttribute('data-full-width-responsive','false');
div('inc-ad',into).appendChild(ins);
if(!document.querySelector('script[src="' + src + '"]')){
var s=document.createElement('script');
s.async=true;s.crossOrigin='anonymous';s.src=src;
document.head.appendChild(s);
}
try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch(e){}
};
var notes=function(file){
var b=atob(file),at=14,out=[],beat=.5,div=b.charCodeAt(12)<< 8|b.charCodeAt(13);
var byte=function(){return b.charCodeAt(at++);};
var count=function(){var v=0,c;do{c=byte();v=v << 7|c&127;}while(c > 127);return v;};
while(at < b.length){
at +=4;
var size=byte()* 16777216 +(byte()<< 16)+(byte()<< 8)+ byte(),end=at + size,tick=0,state=0,on={};
while(at < end){
tick +=count();
if(b.charCodeAt(at)> 127)state=byte();
var kind=state >> 4;
if(state===255){
var type=byte(),len=count();
if(type===81)beat=(b.charCodeAt(at)<< 16|b.charCodeAt(at + 1)<< 8|b.charCodeAt(at + 2))/ 1e6;
at +=len;
}else if(state >=240)at +=count();
else{
var p=byte(),v=kind===12||kind===13?0:byte();
if(kind===9&&v)on[p]=[tick,0,p,v,state&15];
else if((kind===8||kind===9)&&on[p]){on[p][1]=tick - on[p][0];out.push(on[p]);on[p]=null;}
}
}
at=end;
}
return out.map(function(n){return [n[0] / div * beat,n[1] / div * beat,n[2],n[3] / 127,n[4]];});
};
var play=function(ctx,from){
var out=ctx.createGain(),soft=ctx.createBiquadFilter(),echo=ctx.createDelay(1),back=ctx.createGain();
var wave=ctx.createPeriodicWave(new Float32Array([0,0,0,0,0,0]),new Float32Array([0,1,.34,.16,.05,.03]));
var zero=ctx.currentTime + .06 - from;
soft.type='lowpass';soft.frequency.value=3200;
echo.delayTime.value=.31;back.gain.value=.26;out.gain.value=.5;
soft.connect(out);soft.connect(echo);echo.connect(back);back.connect(echo);back.connect(out);out.connect(ctx.destination);
notes(SONG).forEach(function(n){
var t=zero + n[0],ring=n[1] +(n[4]?.5:1.1),loud=n[3] * n[3] *(n[4]?.3:.52);
if(n[0] < from)return;
var o=ctx.createOscillator(),g=ctx.createGain();
o.setPeriodicWave(wave);o.frequency.value=440 * Math.pow(2,(n[2] - 69)/ 12);
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(loud,t + .012);g.gain.exponentialRampToValueAtTime(loud * .4,t + .4);g.gain.exponentialRampToValueAtTime(.0004,t + ring);
o.connect(g);g.connect(soft);o.start(t);o.stop(t + ring + .02);
});
return function(){
out.gain.setValueAtTime(out.gain.value,ctx.currentTime);out.gain.linearRampToValueAtTime(0,ctx.currentTime + .4);
setTimeout(function(){ctx.close();},500);
};
};
var LEFT='defs, title, .plane, .bus, .train, .roo, .roo-wire',LIFTED='.blink, .jet, .swan, .flame-glow';
var survey=function(wrap){
var sheets=list(wrap.querySelectorAll('.scene')),dealt=sheets.length > 1,parts=[],front=null,last;
var add=function(kind,el,b){
var p=kind==='front'?front:last&&last.kind===kind&&kind !=='tower'?last:null;
if(!p){p={kind:kind,els:[],box:[1e4,1e4,-1e4,-1e4]};if(kind==='front')front=p;else{parts.push(p);last=p;}}
p.els.push(el);
p.box=[Math.min(p.box[0],b[0]),Math.min(p.box[1],b[1]),Math.max(p.box[2],b[2]),Math.max(p.box[3],b[3])];
};
var standing=false;
sheets.forEach(function(svg){
var m=svg.getScreenCTM();
list(svg.children).forEach(function(el){
if(el.matches(LEFT)||dealt&&!el.querySelector('.spin')&&(el.matches(LIFTED)||el.querySelector(LIFTED)))return;
var r=el.getBoundingClientRect();
var b=[(r.left - m.e)/ m.a - 2,(r.top - m.f)/ m.d - 2,(r.right - m.e)/ m.a + 2,(r.bottom - m.f)/ m.d + 2];
var tall=el.tagName==='g'&&b[3] - b[1] > 120&&b[1] < 345&&(b[3] > 465&&b[3] < 495||el.querySelector('.spin'));
if(tall)standing=true;
if(tall&&dealt&&el.querySelector('.spin'))return list(el.children).forEach(function(g){parts.push(last=mill(g,m));});
if(dealt&&el.querySelector('.s-wire'))return parts.push(last={kind:'grid',el:el,box:b});
var haze=el.matches('.f-far, .f-far2, [fill="url(#hazeG)"]');
add(tall?'tower':haze?(b[0] < 1000?'far':'far2'):standing?'front':'back',el,b);
});
});
if(front)parts.push(front);
parts.forEach(function(p){if(p.box)p.box[0]=Math.max(-30,p.box[0]);p.box[2]=Math.min(WIDE + 30,p.box[2]);p.box[3]=Math.min(FOOT,p.box[3]);});
return parts;
};
var mill=function(g,m){
var spin=g.querySelector('.spin'),f=g.getScreenCTM(),h=spin.getScreenCTM(),x=function(e){return(e.e - m.e)/ m.a;},y=function(e){return(e.f - m.f)/ m.d;};
var k=f.a / m.a,hub=[x(h),y(h)],pole=g.cloneNode(true);
pole.querySelector('.spin').remove();
return{kind:'mill',els:[pole],rotor:list(spin.children),hub:hub,size:k,turned:Math.atan2(h.b,h.a)* 180 / Math.PI,spd:parseFloat(g.style.getPropertyValue('--spd'))||6,
box:[x(f)- 24 * k,hub[1] - 9 * k,x(f)+ 24 * k,y(f)+ 3 * k]};
};
var copy=function(els){
return els.map(function(el){
var c=el.cloneNode(true);
[c].concat(list(c.querySelectorAll('[id]'))).forEach(function(e){e.removeAttribute('id');});
return c;
});
};
var px=function(v){return 'calc(var(--u) * ' + v.toFixed(2)+ 'px)';};
var place=function(el,b){el.style.cssText='left:' + px(b[0])+ ';top:' + px(b[1] - TOP)+ ';width:' + px(b[2] - b[0])+ ';height:' + px(b[3] - b[1]);return el;};
var cut=function(part,into,under,over){
var b=part.box,y0=over?Math.min.apply(null,over)- 14:b[1],y1=under?Math.max.apply(null,under)+ 1:b[3],box=[b[0],y0,b[2],y1];
var s=place(picture([b[0],y0,b[2] - b[0],y1 - y0],into),box);
s.setAttribute('class','inc-part');
if(under||over){
var at=function(x,y){return x.toFixed(1)+ '% ' +((y - y0)/(y1 - y0)* 100).toFixed(2)+ '%';},edge=[];
if(over)over.forEach(function(y,i){
var x=i /(over.length - 1)* 100;
edge.push(at(x,y - 2));
if(i&&i < over.length - 1&&Math.random()< .6)edge.push(at(x + .6,y - rand(6,13)),at(x + 1.6,y - 2));
});else edge.push('0 0','100% 0');
if(under)under.map(function(y,i){return at(i /(under.length - 1)* 100,y);}).reverse().forEach(function(e){edge.push(e);});else edge.push('100% 100%','0 100%');
s.style.clipPath='polygon(' + edge.join(',')+ ')';
}
copy(part.els).forEach(function(c){s.appendChild(c);});
return{el:s,x:(b[0] + b[2])/ 2,y:(y0 + y1)/ 2,w:b[2] - b[0],h:y1 - y0,foot:under?under.reduce(function(a,y){return a + y;})/ under.length:b[3]};
};
var pieces=function(part,into){
var b=part.box,h=b[3] - b[1],cuts=h > 290&&Math.random()< .7?[rand(.28,.44),rand(.62,.8)]:[rand(.36,.68)],out=[],under=null;
cuts.concat(1).forEach(function(c){
var slant=rand(-14,14),bite=rand(1,7),over=c===1?null:[0,1,2,3,4,5,6,7,8,9,10].map(function(i){return b[3] - h * c + slant *(i / 5 - 1)+ rand(-7,7)+(Math.abs(i - bite)< 1.5?rand(5,16):0);});
out.push(cut(part,into,under,over));
under=over;
});
return out;
};
var turbine=function(part,into){
var b=part.box,k=part.size,r=76 * k,pole=place(div('inc-part',into),b),hub=part.hub;
var s=picture([b[0],b[1],b[2] - b[0],b[3] - b[1]],pole),rot=div('inc-part',pole),blades=picture([-76,-76,152,152],rot);
s.setAttribute('class','inc-fill');blades.setAttribute('class','inc-fill inc-rotor');
copy(part.els).forEach(function(c){s.appendChild(c);});
copy(part.rotor).forEach(function(c){blades.appendChild(c);});
rot.style.cssText='left:' + px(hub[0] - r - b[0])+ ';top:' + px(hub[1] - r - b[1])+ ';width:' + px(2 * r)+ ';height:' + px(2 * r);
return{pole:{el:pole,x:(b[0] + b[2])/ 2,y:(b[1] + b[3])/ 2,w:10 * k,h:b[3] - b[1]},rotor:{el:rot,x:hub[0],y:hub[1],w:2 * r,h:2 * r},blades:blades,spd:part.spd,turned:part.turned};
};
var line=function(part,into){
var wires=list(part.el.querySelectorAll('.s-wire')).map(function(w){return w.getAttribute('d');}),spans=wires[0].split('M').slice(1).map(function(d){return d.match(/-?[\d.]+/g).map(Number);});
var feet=list(part.el.querySelectorAll('use')).map(function(e){return +/translate\(([\d.]+)/.exec(e.getAttribute('transform'))[1];});
var mix=function(a,b,k){return [a[0] +(b[0] - a[0])* k,a[1] +(b[1] - a[1])* k];},wire=function(d){return '<path class="s-wire" d="' + d + '"/>';},halves=['',''];
spans.forEach(function(q){
var k=rand(.3,.7),a=[q[0],q[1]],c=[q[2],q[3]],z=[q[4],q[5]],l=mix(a,c,k),m=mix(c,z,k),at=mix(l,m,k);
halves[0] +='M' + a + 'Q' + l + ' ' + at;halves[1] +='M' + z + 'Q' + m + ' ' + at;
});
var x0=feet[0] - 120,whole=place(picture([x0,370,feet[1] - x0 + 120,110],into,wire(wires.join(''))),[x0,370,feet[1] + 120,480]);
whole.setAttribute('class','inc-part inc-wires');
return{whole:whole,pylons:feet.map(function(x,i){
var b=[x - 30,366,x + 30,482],el=place(div('inc-part',into),b),s=picture([b[0],b[1],60,116],el,'<use href="#pylon" transform="translate(' + x + ' 480)"/>');
var half=picture([b[0],b[1],60,116],el,wire(halves[i]));
s.setAttribute('class','inc-fill');half.setAttribute('class','inc-fill inc-half');
return{el:el,x:x,y:424,w:24,h:116,half:half};
})};
};
var GROUND=480,PULL=640,CRUSH=600,TICK=.05;
var crush=function(t){
var node=function(n){return CRUSH * Math.pow(n / 2 /(DARK - TOUCH),1.3);},n=Math.max(0,(t - TOUCH)* 2),i=Math.floor(n);
return node(i)+(node(i + 1)- node(i))*(n - i);
};
var ruin=function(towers,mills,grids){
var out={moves:[],puffs:[],sparks:[],heaps:[],fires:[],dark:[],snap:0},free=[],side=function(){return Math.random()< .5?-1:1;};
var steps=Math.round((DARK - TOUCH)/ TICK),rad=Math.PI / 180;
var reach=function(p){return(Math.abs(p.h * Math.cos(p.a * rad))+ Math.abs(p.w * Math.sin(p.a * rad)))/ 2;};
var deep=function(p){return reach(p)*(p.how.thin?.8:.55);};
var body=function(p,up){
p.up=up;p.keys=[[TOUCH,0,0,0]];p.a=0;p.sunk=0;
out.moves.push(p);
return p;
};
var key=function(p,t){p.keys.push(p.up?[t,p.X - p.x,2 * TIP + crush(t)- p.Y - p.y,-p.a]:[t,p.X - p.x,p.Y - p.y,p.a]);};
var loose=function(p,t,how){
p.X=p.x;p.Y=p.up?2 * TIP - p.y + crush(t)- p.sunk:p.y + p.sunk;
p.vx=how.vx||0;p.vy=0;p.spin=how.spin||0;p.how=how;p.state=how.hinge?'hinge':'free';
if(how.hinge){p.spin=how.hinge * 4;p.px=p.X + how.hinge *(how.thin?0:p.w / 2);p.py=p.Y + p.h / 2;p.let=rand(50,78);}
p.keys.push([t,0,p.sunk,0]);
free.push(p);
};
var land=function(p,t){
p.Y=GROUND - deep(p);p.vy=0;p.state='down';key(p,t);
p.a +=p.spin * .05;p.X +=p.vx * .06;p.Y -=5;key(p,t + .1);
p.a +=p.spin * .03;p.X +=p.vx * .04;p.Y +=7;key(p,t + .24);
p.rest=t + .24;
var big=Math.sqrt(p.w * p.h);
if(!p.how.thin){out.puffs.push([t,p.X,GROUND - 24,big * 2.2]);out.heaps.push([t,p.X,clamp(big * 1.3,60,170)]);if(out.fires.length < 10&&Math.random()< .5)out.fires.push([t + rand(.2,.7),p.X + rand(-20,20),rand(26,48)]);}
};
var step=function(p,t){
if(p.state==='hinge'){
p.spin +=PULL * 1.1 / p.h * Math.sin(Math.min(90,Math.abs(p.a)+ 4)* rad)/ rad * TICK * p.how.hinge;
p.a +=p.spin * TICK;
var c=Math.cos(p.a * rad),s=Math.sin(p.a * rad),rx=p.how.thin?0:-p.how.hinge * p.w / 2,ry=-p.h / 2;
p.X=p.px + rx * c - ry * s;p.Y=p.py + rx * s + ry * c;
if(p.how.stop&&Math.abs(p.a)> p.how.stop){
p.a=p.how.hinge * p.how.stop;key(p,t);p.a -=p.how.hinge * 5;key(p,t + .13);p.a +=p.how.hinge * 6;key(p,t + .28);
p.state='down';p.rest=t + .28;
out.puffs.push([t,p.px + p.how.hinge * p.h * .6,GROUND - 30,p.h * .9]);
}else if(!p.how.stop&&Math.abs(p.a)> p.let){
p.state='free';p.vx=-p.spin * rad *(p.Y - p.py);p.vy=p.spin * rad *(p.X - p.px);p.spin *=.7;
}
}else if(p.state==='free'){
p.vy +=PULL * TICK;p.X +=p.vx * TICK;p.Y +=p.vy * TICK;p.a +=p.spin * TICK;
var under=p.how.on,foot=p.Y + reach(p);
if(under&&!p.hit&&foot > GROUND - under.tall + under.sunk){
p.hit=true;p.vy *=.3;
var way=p.vx < 0?-1:1;
p.vx=way * rand(45,105);p.spin=way * rand(25,95);
out.sparks.push([t,p.X,foot,rand(90,150)]);
under.strain +=rand(8,40);
}
if(p.how.line&&!out.snap&&p.Y > 424){out.snap=t;out.sparks.push([t,p.X,426,150],[t + .18,p.X - 60,420,90],[t + .3,p.X + 70,420,100]);}
if(p.Y + deep(p)> GROUND)land(p,t);
}
};
var pairs=towers.map(function(two){
return two.map(function(ps,i){
ps.forEach(function(p){body(p,!i);});
return{ps:ps,up:!i,tall:GROUND -(ps[ps.length - 1].y - ps[ps.length - 1].h / 2),sunk:0,strain:0,gives:rand(8,34),share:0,out:0};
});
});
pairs.forEach(function(two){two[0].share=rand(.2,.8);two[1].share=1 - two[0].share;two[0].late=rand(TOUCH + 1.6,47.4);});
var breaks=function(s,t,other){
var p=s.ps.pop(),way=side();
p.sunk=s.sunk;
s.tall=GROUND - p.foot;s.strain=0;s.gives=rand(10,60);
out.puffs.push([t,p.x,s.up?2 * TIP - p.foot + crush(t)- s.sunk:p.foot + s.sunk,p.w * 1.8]);
out.dark.push([p.el,t + rand(0,.15)]);
loose(p,t,s.up?{vx:way * rand(4,26),spin:way * rand(6,40),on:other}:Math.random()< .7?{hinge:way}:{vx:way * rand(35,80),spin:way * rand(20,60)});
};
var spins=[];
[0,1].forEach(function(w){
var up=!w,set=mills.map(function(m){return m[w];}).sort(function(){return Math.random()- .5;});
set.forEach(function(m,i){
var when=up?[TOUCH + .5,rand(42,43.2),rand(43.4,44.8),rand(45,46.4)][i]:[rand(42.9,43.8),rand(44,45),rand(45.4,46.8),0][i],first=!i;
body(first?m.rotor:m.pole,up);
spins.push({m:m,up:up,at:when,off:first});
if(when)m.go={t:when,p:first?m.rotor:m.pole,how:first?{vx:side()* rand(8,40),thin:1,line:up}:up?{vx:rand(-14,14),spin:side()* rand(14,40),thin:1}:{hinge:side(),thin:1,stop:rand(84,100)}};
});
});
grids.forEach(function(g,w){if(g)g.pylons.forEach(function(p,i){body(p,!w);p.go=w?{hinge:i?1:-1,thin:1,stop:i?rand(76,88):rand(80,90)}:{vx:rand(-10,10),spin:side()* rand(18,46),thin:1};p.late=rand(.5,2)+ i * rand(.6,1.8);});});
for(var n=0;n <=steps;n++){
var t=TOUCH + n * TICK,gap=2 *(GROUND - TIP)- crush(t);
pairs.forEach(function(two){
var over=two[0].tall - two[0].sunk + two[1].tall - two[1].sunk - gap;
if(over > 0){
if(!two.met){two.met=true;out.sparks.push([t,two[0].ps[0].x + rand(-12,12),GROUND - two[1].tall + two[1].sunk,rand(110,170)]);}
two.forEach(function(s){s.sunk +=over * s.share;});
two[Math.random()< .64?0:1].strain +=over * 2;
}
if(t > two[0].late){two[0].strain=1e3;two[0].late=t + rand(1.2,3);}
two.forEach(function(s,i){
if(s.strain > s.gives&&s.ps.length > 1)breaks(s,t,two[1 - i]);
s.ps.forEach(function(p){if(p.sunk !==s.sunk&&n % 2===0){p.keys.push([t,0,s.sunk,0]);p.sunk=s.sunk;}});
});
});
spins.forEach(function(s){var g=s.m.go;if(g&&!g.done&&t >=g.t){g.done=true;g.at=t;loose(g.p,t,g.how);}});
grids.forEach(function(g,w){
if(g)g.pylons.forEach(function(p){var from=w?out.snap:TOUCH + .7;if(from&&!p.state&&t > from + p.late)loose(p,t,p.go);});
});
free.forEach(function(p){
if(p.state !=='down'){step(p,t);if(p.state !=='down'&&n % 2===0)key(p,t);}
else if(p.up&&n % 10===0&&t > p.rest)key(p,t);
});
}
out.spins=spins;
pairs.forEach(function(two){two.forEach(function(s,i){var when=i?(out.snap||42)+ rand(.3,4.2):rand(TOUCH + .2,44.8);s.ps.forEach(function(p){out.dark.push([p.el,when]);});});});
return out;
};
var LINES=[
[4.6,2.8,'roo','Is this an incursion?'],
[7.6,2.8,'train','Is this the end of the world?'],
[10.6,2.8,'bus','I still need to work tomorrow, I guess?'],
[14.9,2.2,'magneto','Two Earths, four poles. I can hold this.'],
[17.2,2.4,'bus',{tpBus:'Oi, mate! I\'m made of steel!',tj:'Woi, bos! I\'m made of steel!',tram:'Oi! My flat white is floating!'}],
[20.5,2,'shang','Ten rings, one job.'],
[23.1,1.6,'namor','Imperius Rex!'],
[24.8,2.6,'roo','It\'s working! Nobody sneeze.'],
[28,2.4,'train',{tpTrain:'Mate, why is it coming back?',cr:'Aiya, why is it coming back?',n700:'Ano... why is it coming back?'}],
[30.4,1.9,'magneto','Wrong polarity!'],
[33.2,2.4,'namor','Out of water. Typical Perth summer.'],
[35.9,2.5,'shang','Nine rings... eight... seven...'],
[39,2.4,'roo','This was not in Adjie\'s base case.'],
[41.6,1.9,'bus','So... no work tomorrow?'],
[43.2,1.8,'train','This service terminates here. So does everything.'],
[45.8,2.4,'roo','See you in the next universe, mate.']
];
var NOSE={tpBus:0,tj:0,tram:0,tpTrain:563,cr:806,n700:811};
var EYES={tpBus:[11,3],tj:[12,3],tram:[14,3],tpTrain:[549,2],cr:[756,2],n700:[764,4]};
var POSES={
magneto:{
glide:{body:62,head:-34,aL:14,fL:8,aR:-168,fR:14,tL:8,sL:8,tR:3,sR:4,cape:4},
brake:{body:-14,chest:-4,head:10,aL:62,fL:30,aR:-58,fR:-34,hL:20,hR:-20,tL:30,sL:-52,oL:-10,tR:-6,sR:10,cape:16},
gather:{body:4,chest:3,head:4,aL:16,fL:-112,aR:-16,fR:112,hL:-20,hR:20,tL:14,sL:-30,tR:-4,sR:4,cape:-5},
cast:{chest:-3,head:-4,aL:142,fL:22,hL:18,aR:-112,fR:-22,hR:-18,tL:22,sL:-40,tR:-8,sR:6,cape:6},
hold:{chest:2,head:3,aL:128,fL:34,hL:26,aR:-124,fR:-30,hR:-24,tL:16,sL:-32,tR:-5,sR:8,cape:-4},
push:{chest:-5,head:-10,aL:158,fL:12,hL:8,aR:-156,fR:-14,hR:-10,tL:8,sL:-12,tR:-10,sR:8,cape:9},
strain:{body:-8,chest:-8,head:16,aL:112,fL:74,hL:24,aR:-108,fR:-78,hR:-26,tL:34,sL:-58,tR:-18,sR:30,cape:-8},
jolt:{body:12,chest:10,head:-26,aL:84,fL:-46,hL:-30,aR:-88,fR:50,hR:30,tL:36,sL:26,tR:-40,sR:-20,cape:22},
puzzled:{chest:2,head:14,aL:32,fL:92,hL:24,aR:-30,fR:-96,hR:-24,tL:12,sL:-26,tR:-4,sR:6,cape:2},
hauled:{body:-4,head:-6,aL:134,fL:118,hL:10,aR:-134,fR:-118,hR:-10,tL:24,sL:-34,tR:8,sR:-20,cape:6},
kick:{body:8,head:8,aL:142,fL:108,hL:10,aR:-128,fR:-122,hR:-10,tL:-10,sL:26,tR:-28,sR:40,cape:-10}
},
shang:{
stand:{aN:8,fN:-16,aF:-10,fF:-20},
runA:{body:10,chest:8,head:-12,aN:48,fN:-84,aF:-46,fF:-80,tN:-58,sN:74,oN:0,tF:34,sF:30,oF:30},
runB:{body:10,chest:8,head:-12,aN:-46,fN:-80,aF:48,fF:-84,tN:34,sN:30,oN:30,tF:-58,sF:74,oF:0},
crouch:{body:16,chest:20,head:-26,aN:52,fN:-20,aF:40,fF:-20,tN:-92,sN:112,tF:-66,sF:116,ground:1},
launch:{body:14,chest:2,head:-14,aN:-140,fN:-12,aF:46,fF:-50,tN:-78,sN:92,oN:20,tF:32,sF:6,oF:42},
sail:{body:6,chest:14,head:-18,aN:-96,fN:-8,aF:104,fF:-10,tN:-84,sN:26,oN:6,tF:62,sF:38,oF:40},
reach:{body:-10,chest:12,head:-2,aN:-70,fN:-20,aF:88,fF:-30,tN:-56,sN:22,oN:-8,tF:-22,sF:30,oF:4},
land:{body:20,chest:26,head:-40,aN:-30,fN:-16,hN:10,aF:118,fF:-8,tN:-104,sN:116,tF:-18,sF:96,ground:1},
bow:{chest:-4,head:-4,aN:-84,fN:-10,hN:-70,aF:52,fF:-92,tN:-64,sN:85,tF:21,sF:13,ground:1,roof:1},
gather:{chest:4,head:2,aN:-30,fN:-108,hN:-20,aF:-26,fF:-110,tN:-65,sN:88,tF:16,sF:23,ground:1,roof:1},
hoist:{chest:-8,head:-18,aN:-184,fN:4,hN:24,aF:-158,fF:-8,hF:-34,tN:-62,sN:83,tF:19,sF:13,ground:1,roof:1},
bear:{chest:-2,head:-10,aN:-146,fN:-36,hN:24,aF:-132,fF:-44,hF:-30,tN:-71,sN:93,tF:14,sF:35,ground:1,roof:1},
buckle:{body:2,chest:8,head:4,aN:-118,fN:-76,hN:28,aF:-108,fF:-70,hF:-34,tN:-87,sN:111,tF:4,sF:66,ground:1,roof:1},
blown:{body:-30,chest:-18,head:22,aN:-126,fN:-24,aF:-100,fF:-30,tN:-62,sN:34,tF:-36,sF:22},
flailA:{body:0,chest:12,head:-16,aN:-238,fN:-30,aF:-104,fF:-44,tN:-48,sN:80,tF:40,sF:40},
flailB:{body:0,chest:-10,head:14,aN:-110,fN:-40,aF:-232,fF:-36,tN:38,sN:44,tF:-54,sF:74}
},
namor:{
dive:{aL:174,fL:6,aR:-176,fR:-6,spear:180,tL:2,tR:-2,head:0},
open:{chest:-6,head:-8,aL:118,fL:20,spear:-152,aR:-110,fR:-26,hR:-20,tL:26,sL:-46,tR:-10,sR:10},
wind:{body:-6,chest:8,head:8,aL:58,fL:70,spear:-124,aR:-34,fR:-40,hR:-16,tL:34,sL:-60,tR:-8,sR:22},
call:{chest:-4,head:-8,aL:160,fL:8,spear:-170,aR:-138,fR:-18,hR:-24,tL:12,sL:-22,tR:-8,sR:4},
raise:{chest:3,head:3,aL:148,fL:24,spear:-176,aR:-122,fR:-40,hR:-34,tL:18,sL:-34,tR:-4,sR:10},
strain:{body:6,chest:6,head:12,aL:126,fL:60,spear:-188,aR:-116,fR:-72,hR:-30,tL:32,sL:-62,tR:-20,sR:34},
shrug:{head:12,chest:2,aL:36,fL:60,spear:-100,aR:-34,fR:-98,hR:-28,tL:10,sL:-16,tR:-6,sR:6},
sag:{body:8,chest:4,head:20,aL:78,fL:30,spear:-120,aR:-86,fR:-30,hR:10,tL:26,sL:-20,tR:-30,sR:20,wL:-50,wR:-34},
flailA:{chest:10,head:-14,aL:150,fL:40,spear:-210,aR:-70,fR:40,tL:44,sL:-30,tR:-10,sR:50,wL:-58,wR:-50},
flailB:{chest:-10,head:14,aL:84,fL:-30,spear:-80,aR:-152,fR:-40,tL:8,sL:-50,tR:-44,sR:26,wL:-44,wR:-62}
}
};
var LAG={fL:.05,fR:.05,fN:.05,fF:.05,hL:.1,hR:.1,hN:.1,hF:.1,sL:.04,sR:.04,oL:.07,oR:.07,head:.06,spear:.07,cape:.13,wL:.05,wR:.08};
var MOVES='[data-j], .inc-cloth, .inc-tail, .inc-wing';
var unfold=function(g,into,joints){
var flat=null;
list(g.children).forEach(function(c){
if(!c.matches(MOVES)&&!c.querySelector(MOVES)){flat=flat||picture([0,0,1,1],into);flat.appendChild(c);return;}
var d=div(c.getAttribute('class')||'',into),m=c.transform.baseVal.consolidate(),j=c.getAttribute('data-j');
d.style.cssText=c.getAttribute('style')||'';
if(m){m=m.matrix;d.style.transform='matrix(' + [m.a,m.b,m.c,m.d,m.e,m.f] + ')';}
if(j)joints[j]=d;
flat=null;
unfold(c,d,joints);
});
};
var turn=function(set,name,extra){
var pose=set[name],v={},tilt=(pose.body||0)+(extra||0),down=0,rad=Math.PI / 180;
for(var j in pose)v[j]=pose[j];
if(pose.ground){
var leg=function(n){return 2 + 34 * Math.cos((tilt + v['t' + n])* rad)+ Math.max(4.7,29 * Math.cos((tilt + v['t' + n] + v['s' + n])* rad)+ 6);};
['N','F'].forEach(function(n){v['o' + n]=-(tilt + v['t' + n] + v['s' + n]);});
down=71 -(pose.roof?leg('N'):Math.max(leg('N'),leg('F')));
if(pose.roof)v.oF -=22;
}
v.chestF=v.chest;v.body=tilt;v.down=down;
return v;
};
return function(page){
var root=document.documentElement,wrap=page.wrap,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var from=page.from||0,timers=[],anims=[],hush=null,over=false;
var style=document.createElement('style');
style.textContent=CSS;
document.head.appendChild(style);
page.hold(true);
page.night();
var city=survey(wrap),old=wrap.querySelector('.scene').getScreenCTM();
var where=function(sel){var e=document.querySelector(sel);return(e.getBoundingClientRect().left - old.e)/ old.a;};
var shown=function(sel){return document.querySelector(sel + ' .kind:not([display])');};
var shift=function(sel){var t=getComputedStyle(document.querySelector(sel)).transform;return t&&t !=='none'?new DOMMatrix(t).e:0;};
var seen=[-old.e / old.a,(innerWidth - old.e)/ old.a];
var inc=div('inc');
inc.setAttribute('role','dialog');inc.setAttribute('aria-modal','true');inc.setAttribute('aria-label','Incursion: another universe comes down on Jakarta and Perth');
inc.innerHTML='<svg width="0" height="0" aria-hidden="true"><defs>' + ART + '</defs></svg>';
var veil=div('inc-veil',inc),view=div('inc-view',inc),behind=div('inc-mid',view),cam=div('inc-cam',view),mid=div('inc-mid',view);
[veil,view].forEach(function(e){e.setAttribute('aria-hidden','true');});
var rift=div('inc-rift',behind);
var world=function(kind){return div('inc-world inc-' + kind,cam);};
var highs=[],lows=[],up=function(){highs.push(world('high'));return div('inc-flip',highs[highs.length - 1]);};
var highBack=up(),lowBack=world('low'),highCity=up(),low=world('low');
lows.push(lowBack,low);
var ground=function(w){picture([0,0,1920,360],div('inc-body',w),'<use href="#incEarth"/>');};
ground(low);
var tops=div('inc-tops',low),rubble=div('inc-tops',low);
var towers=[],mills=[],grids=[],hazes=[],dim=[],still=[];
city.forEach(function(part){
if(part.kind==='grid'){still.push(part);return;}
var two=[highCity,part.kind==='front'?low:lowBack].map(function(w,i){
if(part.kind==='back'||part.kind.indexOf('far')===0)w=i?lowBack:highBack;
if(part.kind==='mill')return turbine(part,w);
return part.kind==='tower'&&!calm?pieces(part,w):[cut(part,w)];
});
if(part.kind==='mill')mills.push(two);
else if(part.kind==='tower'&&!calm)towers.push(two);
else{
if(part.kind.indexOf('far')===0)hazes.push(two);
two.forEach(function(ps,i){dim.push([ps[0].el,(part.kind==='tower'?40.4 + Math.random()* 4:part.kind==='front'?43.6:44.6)+ i * 2]);});
}
});
still.forEach(function(part){grids=[highCity,low].map(function(w){return line(part,w);});});
ground(highCity);
var fall=calm?null:ruin(towers,mills,grids);
var cast={};
var actor=function(name,box,x,y){
var a=div('inc-part inc-' + name,low);
a.style.cssText='left:0;top:calc(var(--u) * ' +(y + box[1] - TOP)+ 'px);width:calc(var(--u) * ' + box[2] + 'px);height:calc(var(--u) * ' + box[3] + 'px)';
cast[name]={el:a,box:box,x:x};
return a;
};
var full='position:absolute;inset:0;width:100%;height:100%';
['bus','train'].forEach(function(name){
var kind=shown('.' + name),k=kind.getAttribute('data-k'),b=kind.getBBox(),box=[b.x - 6,-20,b.width + 12,b.height + b.y + 24],e=EYES[k];
var a=actor(name,box,shift('.' + name),name==='bus'?480:515),s=picture(box,a),c=copy([kind])[0];
c.setAttribute('class','');
s.style.cssText=full;
s.appendChild(c);
var eyes=picture(box,a,'<g transform="translate(' + e + ')"><use href="#incEyes"/><g class="inc-look"><circle cx="-5" r="2.300" fill="#14203A"/><circle cx="5" r="2.300" fill="#14203A"/></g></g>');
eyes.style.cssText=full;
cast[name].kind=k;cast[name].nose=NOSE[k];cast[name].eyes=eyes;cast[name].face=e;cast[name].lamp=s;
});
var roo=actor('roo',[-30,-58,70,62],(seen[0] + seen[1])/ 2,482),hops=picture([-30,-58,70,62],roo,'<use href="#rooHop" class="f-copper"/>');
var sits=picture([-30,-58,70,62],roo,'<g class="f-copper"><use href="#rT"/><use href="#rB"/><use href="#rN" transform="rotate(-38 18 -33.5)"/><use href="#rK"/><use href="#rF"/><g class="seam"><use href="#rA"/><use href="#rH"/></g></g>');
hops.style.cssText=sits.style.cssText=full;
var rooAt=where('.roo-fur')+ 30;
cast.roo.x=rooAt > seen[0]&&rooAt < seen[1]?rooAt:seen[0] - 40;
cast.roo.face=[20,-46];
var hero=function(name,id,into){
var x=div('inc-hero inc-off inc-' + name,into),y=div('inc-rise',x),joints={};
var art=inc.querySelector('#' + id);
unfold(art,div('inc-rig',div('inc-bob',y)),joints);
art.remove();
cast[name]={el:y,x:x,hero:true,joints:joints,set:POSES[name]};
return cast[name];
};
var field=div('inc-field',behind),sea=div('inc-sea',behind),rings=[];
for(var i=0;i < 4;i++)picture([-100,-100,200,200],field,'<use href="#incField" stroke-width="' +(3 - i * .5)+ '"/>').setAttribute('preserveAspectRatio','none');
for(i=0;i < 10;i++){var r={el:div('inc-ring',tops)};r.pop=div('inc-fill',r.el);picture([-104,-20,208,40],r.pop,'<use href="#incRing"/>');rings.push(r);}
var magneto=hero('magneto','incMagneto',mid),shang=hero('shang','incShang',tops),namor=hero('namor','incNamor',mid);
shang.side=true;
var orbit=div('inc-orbit',magneto.el),scrap=picture([-80,-80,160,160],orbit,'<use href="#incScrap"/>');
var flow=div('',div('inc-flow',sea)),foam=picture([-8,-12,136,46],sea,'<use href="#incFoam"/>');
var splashes=[21.7,37].map(function(){return picture([-60,-90,120,100],low,'<use href="#incSplash"/>');});
splashes.forEach(function(e){e.setAttribute('class','inc-splash');});
var turns={},during=function(el,a,b){
el.classList.add('inc-off');
[Math.floor(a * 2)/ 2,Math.ceil(b * 2)/ 2].forEach(function(t,i){(turns[t]=turns[t]||[]).push([el,!!i]);});
};
var chips=[];
if(!calm){
for(i=0;i < 46;i++){chips.push({el:div('inc-chip',mid),at:i < 9?28 + i * 1.25:TOUCH + 8.8 * Math.pow(rand(0,1),.8)});during(chips[i].el,chips[i].at,chips[i].at + 2);}
fall.heaps.forEach(function(h){h.el=picture([-50,-30,100,34],rubble,'<use href="#incHeap"' +(Math.random()< .5?' transform="scale(-1 1)"':'')+ '/>');h.el.setAttribute('class','inc-heap');during(h.el,h[0],END);});
fall.fires.forEach(function(f){f.smoke=div('inc-smoke',rubble);f.el=div('inc-fire',rubble);picture([-30,-50,60,60],f.el,'<use href="#incFire"/>');during(f.el,f[0],END);during(f.smoke,f[0],END);});
fall.puffs.forEach(function(f){f.el=div('inc-dust',low);during(f.el,f[0],f[0] + 3.4);});
fall.sparks.forEach(function(f){f.el=div('inc-spark',low);picture([-50,-50,100,100],f.el,'<use href="#incSpark"/>');during(f.el,f[0],f[0] + .6);});
}
var stop=document.createElement('button');
stop.type='button';stop.className='theme-btn inc-stop';
stop.setAttribute('aria-label','Stop the incursion');stop.title='Stop the incursion';
stop.innerHTML='<svg style="position:static" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
inc.appendChild(stop);
var black=div('inc-black',inc);
var zero=0;
var now=function(){return(document.timeline.currentTime - zero)/ 1000;};
var track=function(el,keys){
if(!keys[1])keys=[keys[0],[keys[0][0] + 1,keys[0][1]]];
var t0=keys[0][0],long=keys[keys.length - 1][0] - t0;
var a=el.animate(keys.map(function(k){
var o={offset:(k[0] - t0)/ long,easing:k[2]||'linear'};
for(var p in k[1])o[p]=k[1][p];
return o;
}),{duration:long * 1000,fill:'both'});
a.startTime=zero + t0 * 1000;
anims.push(a);
};
var loop=function(el,a,b,secs,frames,shift,ease){
var l=el.animate(frames.map(function(f){f=f.big?{transform:f}:f;f.easing=ease||'ease-in-out';return f;}),{duration:secs * 1000,iterations:(b - a)/ secs,iterationStart:shift||0,direction:ease?'normal':'alternate'});
l.startTime=zero + a * 1000;
anims.push(l);
};
var when=function(el,go){el.go=go;if(!el.classList.contains('inc-off'))go();};
var show=function(el,on){el.classList.toggle('inc-off',!on);if(on&&el.go)el.go();};
var at=function(t,fn){if(t <=from){if(t > from - 2.5||!fn.brief)fn();}else timers.push(setTimeout(fn,(t - from)* 1000));};
var T=function(x,y,more){return{transform:'translate(' + x.toFixed(1)+ 'px,' + y.toFixed(1)+ 'px)' +(more||'')};};
var O=function(o){return{opacity:o};};
var OUT='cubic-bezier(.2,.7,.3,1)',IN='cubic-bezier(.5,0,.9,.5)',BOTH='cubic-bezier(.45,0,.4,1)';
var RISE='cubic-bezier(.33,.67,.67,1)',DROP='cubic-bezier(.33,0,.67,.33)';
var act=function(h,keys){
var poses=keys.map(function(k){return turn(h.set,k[1],k[3]);});
for(var j in h.joints){
var bends=j==='body',frames=keys.map(function(k,i){
var v=poses[i];
bends=bends||v[j];
return [k[0] +(LAG[j]||0),{transform:(j==='body'?'translate(0px,' + v.down.toFixed(1)+ 'px) ':'')+ 'rotate(' +(v[j]||0)+ 'deg)'},k[2]||BOTH];
});
if(bends)track(h.joints[j],frames);
}
};
var fly=function(h,xs,ys){
track(h.x,xs.map(function(k){return [k[0],T(k[1],0),k[2]];}));
track(h.el,ys.map(function(k){return [k[0],T(0,k[1]),k[2]];}));
};
var pans=false;
var lay=function(){
anims.forEach(function(a){a.cancel();});anims=[];
var W=innerWidth,H=innerHeight,u=Math.max(W / WIDE,.42 * H / 490),sees=W / u,tall=(FOOT - TIP)* u;
inc.style.setProperty('--u',u);
var camAt=function(c){return -clamp(c - sees / 2,0,WIDE - sees)* u;},wide=sees > 1500,c1=wide?960:Math.max(613,sees / 2),x1=camAt(c1),x2=wide?x1:camAt(1440);
pans=!wide;
track(cam,[[45.2,T(x1,0),BOTH],[47.4,T(x2,0)]]);
var touch=H - 2 * tall,meet=H - tall;
var path=calm?[[0,-.05 * H]]:[[0,-(tall + 20)- touch],[1,-(tall + 20)- touch,OUT],[13.3,-.27 * H,BOTH],[17.5,-.2 * H],[22.6,-.17 * H,BOTH],[27.4,-.29 * H,BOTH],[33.4,-.17 * H],[35.6,-.15 * H,IN],[TOUCH,0]];
var press=[];
for(var t=TOUCH + .5;!calm&&t <=DARK;t +=.5)press.push([t,crush(t)* u]);
var both=path.concat(press);
highs.forEach(function(w){track(w,both.map(function(k){return [k[0],T(0,touch +(k[1] > 0?.6:1)* k[1]),k[2]];}));});
track(mid,both.map(function(k){return [k[0],T(0,meet +(k[1] > 0?.1:.5)* k[1]),k[2]];}));
track(behind,both.map(function(k){return [k[0],T(0,meet +(k[1] > 0?.1:.5)* k[1]),k[2]];}));
var size=old.a / u,start=T(old.e - x1,old.f + FOOT * old.d - H,' scale(' + size.toFixed(4)+ ')');
lows.forEach(function(w){track(w,(calm?[[0,T(0,0,' scale(1)')]]:[[0,start,BOTH],[2.6,T(0,0,' scale(1)')],[TOUCH,T(0,0,' scale(1)')]]).concat(press.map(function(k){return [k[0],T(0,-.4 * k[1],' scale(1)')];})));});
if(calm)highs.forEach(function(w){track(w,[[1.5,O(0)],[5,O(1)]]);});
if(!calm){
fall.moves.forEach(function(p){
if(p.keys.length > 1)track(p.el,p.keys.map(function(k){return [k[0],T(k[1] * u,k[2] * u,' rotate(' + k[3].toFixed(2)+ 'deg)')];}));
});
hazes.forEach(function(two,i){two.forEach(function(ps,j){track(ps[0].el,[[TOUCH,T(0,0)]].concat(press.map(function(k){return [k[0],T(0,Math.max(0,k[1] - 96 * u)*((i + j)% 2?.34:.62))];})));});});
var spot=function(f){f.el.style.cssText='left:' + f[1] * u + 'px;top:' +(f[2] - TOP)* u + 'px;width:' + f[3] * u + 'px;height:' + f[3] * u + 'px;margin:' + -f[3] * u / 2 + 'px';};
fall.sparks.forEach(function(f){spot(f);when(f.el,function(){track(f.el,[[f[0],{opacity:0,transform:'scale(.2) rotate(0deg)'}],[f[0] + .08,{opacity:1,transform:'scale(1) rotate(12deg)'},'ease-out'],[f[0] + .6,{opacity:0,transform:'scale(1.4) rotate(30deg)'}]]);});});
fall.puffs.forEach(function(f,i){spot(f);when(f.el,function(){track(f.el,[[f[0],{opacity:0,transform:'scale(.25,.2)'},'ease-out'],[f[0] + .5,{opacity:.9,transform:'scale(.95,.7)'},'ease-out'],[f[0] + 2.5 + i % 4 * .3,{opacity:0,transform:'translate(' +(i % 2?14:-14)* u + 'px,' + -26 * u + 'px) scale(1.9,1.3)'}]]);});});
fall.heaps.forEach(function(f,i){
f.el.style.cssText='left:' +(f[1] - f[2] / 2)* u + 'px;top:' +(484 + i % 3 * 3 - f[2] * .3 - TOP)* u + 'px;width:' + f[2] * u + 'px;height:' + f[2] * .34 * u + 'px';
when(f.el,function(){track(f.el,[[f[0] - .02,{opacity:0,transform:'scale(.6,.1)'},OUT],[f[0] + .3,{opacity:1,transform:'scale(1,1)'}]]);});
});
fall.fires.forEach(function(f,i){
var box='left:' +(f[1] - f[2] / 2)* u + 'px;width:' + f[2] * u + 'px;';
f.el.style.cssText=box + 'top:' +(476 - f[2] - TOP)* u + 'px;height:' + f[2] * u + 'px';
f.smoke.style.cssText=box + 'top:' +(470 - f[2] * 3 - TOP)* u + 'px;height:' + f[2] * 3 * u + 'px';
when(f.el,function(){
track(f.el,[[f[0],{opacity:.002,transform:'scale(.2)'},OUT],[f[0] + .9,{opacity:1,transform:'scale(1)'}]]);
loop(f.el.firstChild,f[0],END,.8,['scale(1,.92)','scale(.93,1.1) skewX(3deg)','scale(1.05,.96)','scale(.96,1.14) skewX(-3deg)'],i * .37);
});
when(f.smoke,function(){track(f.smoke,[[f[0] + .3,{opacity:0,transform:'scale(.5,.2)'},'ease-out'],[f[0] + 2.4,{opacity:.8,transform:'scale(1.1,1)'},'linear'],[f[0] + 5,{opacity:.5,transform:'scale(1.7,1.25)'}]]);});
});
fall.spins.forEach(function(s){
var v=360 / s.m.spd,a=s.m.turned,keys=[[0,a],[27,a +=27 * v],[33,a +=6 * 1.7 * v],[39.5,a +=6.5 * 2.6 * v]],v2=3 * v;
var end=s.off?s.m.go.p.rest:s.m.go?s.m.go.at + .4:0,brake=s.up?end||DARK:Math.min(end||99,(fall.snap||42)+ s.m.spd % 1);
keys.push([brake,a +=(brake - 39.5)* v2]);
if(!s.off)keys.push([brake + 2.4,a +=1.2 * v2]);
track(s.m.blades,keys.map(function(k,i){return [k[0],{transform:'rotate(' + k[1].toFixed(1)+ 'deg)'},i===4?RISE:'linear'];}));
});
grids.forEach(function(g,w){
var cutAt=w?fall.snap||42:TOUCH + .7;
track(g.whole,[[cutAt - .01,O(1)],[cutAt,O(0)]]);
g.pylons.forEach(function(p,i){
var to=(w?21:-82)*(i?-1:1),k=p.keys,j=0,keys=[],till=Math.max(cutAt + 2,p.rest||DARK);
for(var t=cutAt;t < till + .1;t +=.1){
while(k[j + 1]&&k[j + 1][0] < t)j++;
var a=k[j][3],n=k[j + 1],gone=t - cutAt;
if(n&&t > k[j][0])a +=(n[3] - a)*(t - k[j][0])/(n[0] - k[j][0]);
keys.push([t,{transform:'rotate(' +(to *(1 - Math.exp(-2 * gone)* Math.cos(6 * gone))*(1 - 1.4 * Math.min(90,Math.abs(a))/ 90)- a).toFixed(1)+ 'deg)'}]);
}
track(p.half,[[cutAt - .01,O(0)],[cutAt,O(1)]]);
track(p.half,keys);
});
});
}
if(!calm){
var quake=[[0,T(0,0)],[27,T(0,0)]];
for(t=27.4;t < DARK;t +=.11){
var by=t < TOUCH - 1?1.4:Math.min(9,2.5 +(t - TOUCH)* .8);
quake.push([t,T(rand(-by,by),rand(-by,by))]);
}
quake.push([DARK,T(0,0)]);
track(view,quake);
}
track(veil,[[1,O(0)],[13,O(.42)],[22.6,O(.5)],[27.4,O(.26)],[33,O(.6)],[TOUCH,O(1)]]);
track(rift,[[36,O(0)],[TOUCH + .4,O(1)],[47,O(.75)]]);
track(black,[[49,O(0),'ease-in'],[DARK,O(1)]]);
var fig=clamp(H * .077,54,76),k1=fig / 150,seen=function(x){return x * u + x1;};
var X=wide?{magneto:seen(800),namor:seen(1194)}:{magneto:W * .53,namor:W * .82},Y={magneto:-H * .02,namor:H * .02};
var put=function(el,x,y,w,h){el.style.cssText +=';left:' +(x - w / 2)+ 'px;top:' +(y - h / 2)+ 'px;width:' + w + 'px;height:' + h + 'px';};
[magneto,namor].forEach(function(h,i){put(h.x,X[i?'namor':'magneto'],Y[i?'namor':'magneto'],100 * k1,152 * k1);});
var ROOFS=[[238,140],[320,228],[463,170]],roof=function(i,dx){return(ROOFS[i][0] +(dx||0)- ROOFS[2][0])* u;},height=function(i){return(ROOFS[i][1] - ROOFS[2][1])* u;};
shang.x.style.cssText +=';left:' +(ROOFS[2][0] * u - 50 * k1)+ 'px;top:' +((ROOFS[2][1] - TOP)* u - 151 * k1)+ 'px;width:' + 100 * k1 + 'px;height:' + 152 * k1 + 'px';
inc.style.setProperty('--k',k1);
if(calm){
act(magneto,[[0,'hold']]);act(shang,[[0,'hoist']]);act(namor,[[0,'raise']]);
[[magneto,13.3,32.2],[shang,17.8,39.3],[namor,20.8,35.5]].forEach(function(h){track(h[0].x,[[h[1],O(0)],[h[1] + 1.6,O(1)],[h[2],O(1)],[h[2] + 1.3,O(0)]]);});
}else{
var sway=function(h,sel,a,b,secs,lo,hi){
list(h.x.querySelectorAll(sel)).forEach(function(e){
var r=parseFloat(e.style.getPropertyValue('--r')),R=function(v){return 'rotate(' +(r + v[0])+ 'deg) scaleX(' + v[1] + ') skewX(' + v[2] + 'deg)';};
loop(e,a,b,secs,[R(lo),R(hi)],-parseFloat(e.style.animationDelay||0)/ secs);
});
};
var bob=function(h,a,b,secs){loop(h.el.firstChild,a,b,secs,['translateY(-3px) rotate(-1deg)','translateY(3px) rotate(1deg)']);};
var shake=function(h,a,b){loop(h.el,a,b,.6,['0 0','1px -1px','-1.2px .4px','.8px 1px','-.6px -1.1px','1.2px .3px','-1px .8px','0 0'].map(function(v){return{translate:v};}),0,'linear');};
when(magneto.x,function(){
fly(magneto,[[13.1,-W * .5 - fig,OUT],[15,0],[30.4,0,OUT],[30.7,fig * .5,BOTH],[31.6,0],[32.3,0,IN],[33.8,-fig]],
[[13.1,-H * .2,BOTH],[14.5,fig * .3,BOTH],[15.3,0],[22.7,0,BOTH],[27.3,-fig * .25,BOTH],[30.3,fig * .2,OUT],[30.7,-fig * .1,BOTH],[31.4,0],[32.2,0,IN],[33.8,-H * .8]]);
act(magneto,[[13.1,'glide'],[14.2,'glide'],[14.9,'brake',OUT],[15.6,'gather'],[16,'gather'],[16.5,'cast',OUT],[17.5,'hold'],[19.6,'cast'],[21.4,'hold'],[22.8,'hold'],[23.5,'push',OUT],[25.2,'cast'],[27.1,'push'],
[27.9,'strain'],[28.8,'hold'],[29.6,'strain'],[30.3,'strain',OUT],[30.5,'jolt'],[30.9,'jolt'],[31.5,'puzzled'],[32.1,'puzzled',IN],[32.3,'hauled'],[32.6,'kick'],[32.9,'hauled'],[33.2,'kick'],[33.5,'hauled'],[33.8,'kick']]);
track(orbit,[[16.3,{opacity:.002,transform:'scale(2.6)'},OUT],[17.6,{opacity:1,transform:'scale(1)'}],[30.3,{opacity:1,transform:'scale(1)'},OUT],[31.2,{opacity:.002,transform:'scale(4)'}]]);
loop(scrap,16.3,31.2,5,['rotate(0deg)','rotate(360deg)'],0,'linear');
sway(magneto,'.inc-cloth',13,33.9,1.1,[-4.5,.94,0],[4.5,1.06,0]);bob(magneto,13,33.9,1.7);shake(magneto,27.6,30.4);
});
when(shang.x,function(){
fly(shang,[[17.3,roof(0,-190)],[18,roof(0)],[18.45,roof(0,4)],[19.05,roof(1,-14)],[19.2,roof(1,-10)],[19.5,roof(1,14)],[20.15,roof(2)],[39.1,0],[41,128 * u]],
[[17.3,height(0)- 10 * u,RISE],[17.5,height(0)- 22 * u,DROP],[18,height(0)],[18.45,height(0),RISE],[18.6,height(0)- 14 * u,DROP],[19.05,height(1)],[19.5,height(1),RISE],[19.92,height(2)- 20 * u,DROP],[20.15,0],[39.1,0,RISE],[39.6,-fig * .7,DROP],[41,350 * u]]);
act(shang,[[17.3,'sail'],[17.75,'reach'],[18.02,'land',OUT],[18.25,'crouch'],[18.45,'launch',OUT],[18.7,'sail'],[18.95,'reach'],[19.07,'crouch'],[19.2,'runA'],[19.35,'runB'],[19.5,'launch',OUT],[19.8,'sail'],[20.05,'reach'],[20.18,'land',OUT],
[20.5,'land'],[20.95,'bow',OUT],[21.2,'bow'],[21.5,'gather'],[21.9,'hoist',OUT],[24,'bear'],[25.6,'hoist'],[27.2,'hoist'],[28.6,'bear'],[30.8,'hoist'],[32.4,'bear'],[33.6,'buckle'],[34.6,'bear'],[35.7,'bear',OUT],
[35.95,'buckle'],[36.5,'bear',OUT],[36.7,'buckle'],[37.3,'bear',OUT],[37.5,'buckle'],[38.1,'bear',OUT],[38.35,'buckle'],[39.05,'buckle',OUT],
[39.2,'blown','linear'],[39.5,'flailA','linear',-50],[39.8,'flailB','linear',-115],[40.1,'flailA','linear',-180],[40.4,'flailB','linear',-245],[40.7,'flailA','linear',-310],[41,'flailB','linear',-370]]);
sway(shang,'.inc-tail',17.2,41.1,.7,[-5,1,0],[9,1,-5]);shake(shang,31,39.1);
});
var river=H -(FOOT - 488)* u - meet - Y.namor;
var beats=[],beat=0;
for(t=21.6;t < 35.4;t +=t < 33.4?.175:.1)beats.push([t,{transform:++beat % 2?'rotate(24deg) scaleY(.9)':'rotate(-30deg) scaleY(1.1)'},'ease-in-out']);
beats.push([35.8,{transform:'rotate(-20deg) scaleY(1)'}]);
when(namor.x,function(){
fly(namor,[[21.7,fig * .5,'linear'],[22.7,0],[35.6,0,IN],[37,fig * .7]],[[21.7,river + .09 * H,RISE],[22.5,-fig * .7,BOTH],[23.1,0],[33.4,0,BOTH],[34,fig * .12,BOTH],[34.6,-fig * .06,BOTH],[35.2,fig * .2,BOTH],[35.6,fig * .1,DROP],[37,river + .06 * H]]);
act(namor,[[21.7,'dive',null,-8],[22.15,'dive',null,-5],[22.55,'open',OUT],[23,'wind'],[23.3,'wind'],[23.6,'call',OUT],[24.7,'raise'],[26,'call'],[27.3,'raise'],[28.2,'strain'],[29.5,'raise'],[31,'strain'],[32.7,'strain'],[33.2,'raise'],[33.8,'shrug'],[34.9,'shrug'],[35.3,'sag'],[35.6,'sag'],
[35.8,'flailA',null,10],[36.05,'flailB',null,40],[36.3,'flailA',null,75],[36.55,'flailB',null,105],[36.8,'flailA',null,135],[37.05,'flailB',null,160]]);
list(namor.x.querySelectorAll('.inc-wing')).forEach(function(e){track(e,beats);});
bob(namor,21.6,37.1,1.2);shake(namor,28,32.8);
});
splashes.forEach(function(e,i){
var t=i?36.95:21.65,w=fig * 1.7,x=X.namor - x1 + fig *(i?.7:.5);
e.style.cssText='left:' +(x - w / 2)+ 'px;top:' +((490 - TOP)* u - w * .75)+ 'px;width:' + w + 'px;height:' + w * .83 + 'px';
track(e,[[t,{opacity:0,transform:'scale(.4,.1)'},OUT],[t + .1,{opacity:1,transform:'scale(.7,.6)'},OUT],[t + .4,{opacity:1,transform:'scale(1,1.1)'},DROP],[t + .95,{opacity:0,transform:'scale(1.25,.1)'}]]);
});
}
put(field,X.magneto,0,Math.min(W * .95,fig * 5.4),H * 1.1);
list(field.children).forEach(function(s,i){var w=30 + i * 23;s.style.cssText='top:0;height:100%;left:' +(50 - w / 2)+ '%;width:' + w + '%';if(!calm)loop(s,16.4,31.5,1.8,[{opacity:.16,transform:'scaleX(.94)'},{opacity:.95,transform:'scaleX(1.05)'}],i / 3);});
track(field,calm?[[15,O(0)],[16.6,O(.9)],[30.3,O(.9)],[31.5,O(0)]]:[[16.4,{opacity:.002,transform:'scaleX(.1)'},OUT],[17.6,{opacity:.9,transform:'scaleX(1)'}],[30.3,{opacity:1,transform:'scaleX(1)'}],[30.5,{opacity:.4,transform:'scaleX(1.1)'}],[30.8,{opacity:.9,transform:'scaleX(.8)'},'ease-out'],[31.5,{opacity:.002,transform:'scaleX(2.2)'}]]);
var seaW=clamp(fig * 2.3,120,170),tile=Math.round(seaW * 200 / 120);
put(sea,X.namor,0,seaW,H * 1.3);
if(!calm)loop(flow,23.4,35.2,1.5,['translateY(0px)','translateY(' + -tile + 'px)'],0,'linear');
foam.style.cssText='left:-6%;top:' + -seaW * .22 + 'px;width:112%;height:' + seaW * .38 + 'px';
flow.style.height=H * 1.3 + 2 * tile + 'px';
flow.innerHTML='';
for(var y=0;y < H * 1.3 + tile;y +=tile){
var wave=picture([0,0,120,200],flow,'<use href="#incSea"/>');
wave.setAttribute('preserveAspectRatio','none');
wave.style.cssText='left:0;width:100%;top:' + y + 'px;height:' +(tile + 1)+ 'px';
}
track(sea,calm?[[22.3,O(0)],[23.5,O(.9)],[33.4,O(.9)],[35,O(0)]]:[[23.4,T(0,H * 1.3,' scaleX(.7)'),OUT],[25,T(0,0,' scaleX(1)')],[32.6,T(0,0,' scaleX(1)'),BOTH],[33.3,T(0,H * .03,' scaleX(1.12)'),IN],[35.2,T(0,H * 1.4,' scaleX(.6)')]]);
var hands=(ROOFS[2][1] - TOP)* u - fig * 1.12,room=2 *(ROOFS[2][1] - TIP)* u - fig * 1.12 - 10;
rings.forEach(function(r,i){
var f=(i + .5)/ 10,w=fig *(1.15 + .1 * i),a=21.55 + i * .08,gone=35.7 +(9 - i)* .36;
r.el.style.cssText='left:' +(ROOFS[2][0] * u + 3 * k1 - w / 2)+ 'px;top:' +(hands - w * 20 / 208)+ 'px;width:' + w + 'px;height:' + w * 40 / 208 + 'px';
track(r.el,path.map(function(k){return [k[0],T(0,f *(k[1] - room)),k[2]];}));
if(!calm)loop(r.pop.firstChild,a,gone + .3,1.3,['rotate(-2.5deg)','rotate(2.5deg)'],i * .28);
track(r.pop,calm?[[19.4,O(0)],[20.4,O(1)],[gone,O(1)],[gone + .3,O(0)]]:[[a,{opacity:0,transform:'translate(0px,' + f *(.172 * H + room)+ 'px) scale(.2)'},OUT],[a + .1,{opacity:1,transform:'translate(0px,' + f *(.172 * H + room)+ 'px) scale(.3)'},OUT],
[a + .9,{opacity:1,transform:'translate(0px,0px) scale(1)'}],[gone,{opacity:1,transform:'translate(0px,0px) scale(1)'},'ease-out'],[gone + .28,{opacity:0,transform:'translate(0px,0px) scale(1.7)'}]]);
});
var half=sees / 2,near=clamp(half / 283,1,2.2);
var park=function(a,dir,mark){
var nose=a.x + a.nose,room=(mark - nose)* dir,inside=Math.abs(nose - c1)< half - 40&&room < 0&&room > -160;
if(room > 900||room < 0&&!inside)nose=c1 - dir *(half + 60);
else if(inside)mark=nose + dir * 40;
var x0=(nose - a.nose + a.box[0])* u,x=(mark - a.nose + a.box[0])* u,stops=clamp(Math.abs(mark - nose)/ 200,1.4,3.6);
a.stops=stops;
return [x0,x,stops];
};
var b=park(cast.bus,-1,c1 - 180 * near),tr=park(cast.train,1,c1 + 190 * near);
track(cast.bus.el,calm?[[0,T(b[1],0)]]:[[0,T(b[0],0,' rotate(0deg)'),OUT],[b[2],T(b[1],0,' rotate(0deg)')],[16.2,T(b[1],0,' rotate(0deg)'),BOTH],[17.5,T(b[1],-30 * u,' rotate(5deg)'),BOTH],
[20,T(b[1],-24 * u,' rotate(-4deg)'),BOTH],[23.5,T(b[1],-32 * u,' rotate(4deg)'),BOTH],[27,T(b[1],-25 * u,' rotate(-3deg)'),BOTH],[30.4,T(b[1],-30 * u,' rotate(3deg)'),IN],[30.9,T(b[1],0,' rotate(0deg)'),'ease-out'],[31.1,T(b[1],-5 * u,' rotate(0deg)'),'ease-in'],[31.3,T(b[1],0,' rotate(0deg)')]]);
track(cast.train.el,calm?[[0,T(tr[1],0)]]:[[0,T(tr[0],0),OUT],[tr[2],T(tr[1],0)]]);
['bus','train'].forEach(function(n){
var a=cast[n],s=a.stops,e=a.face;
a.eyes.style.transformOrigin=(e[0] - a.box[0])/ a.box[2] * 100 + '% ' +(e[1] - a.box[1])/ a.box[3] * 100 + '%';
track(a.eyes,calm?[[0,O(1)]]:[[s,{transform:'scale(0)'},'cubic-bezier(.3,1.6,.5,1)'],[s + .35,{transform:'scale(1)'}]]);
});
var r0=(cast.roo.x - 30)* u,r1=(c1 + 20 - 30)* u,land=calm?0:clamp(Math.ceil(Math.abs(r1 - r0)/ u / 95 / .6)* .6,1.2,3.6);
cast.roo.back=r1 < r0;
hops.style.transform=r1 < r0?'scaleX(-1)':'';
track(roo,calm?[[0,T(r1,0)]]:[[0,T(r0,0)],[land,T(r1,0)]]);
track(hops,[[land - .01,O(calm?0:1)],[land,O(0)]]);
track(sits,[[land - .01,O(calm?1:0)],[land,O(1)]]);
chips.forEach(function(chip,i){
var c=chip.el,s=chip.at,size=rand(3,i < 9?7:13),x=rand(0,W),y=-H * rand(.12,.34),way=rand(-70,70);
c.style.cssText='left:' + x + 'px;top:' + y + 'px;width:' + size + 'px;height:' + size * rand(.5,1.6)+ 'px;background:' + ['#3A3358','#2C4E8E','#4A4470','#5B6A86','#8A5233'][i % 5];
when(c,function(){track(c,[[s,{opacity:0,transform:'translate(0px,0px) rotate(0deg)'}],[s + .1,{opacity:1,transform:'translate(0px,4px) rotate(20deg)'},DROP],[s + rand(1.1,1.7),{opacity:1,transform:'translate(' + way + 'px,' + H * rand(.5,.72)+ 'px) rotate(' + rand(-600,600)+ 'deg)'},'ease-out'],[s + 1.95,{opacity:0,transform:'translate(' + way * 1.1 + 'px,' + H * .72 + 'px) rotate(0deg)'}]]);});
});
};
var order=0;
var say=function(who,line,secs){
var a=cast[who],c=a.say||(a.say=div('callout',a.el)),p=c.firstChild||c.appendChild(document.createElement('p'));
page.fit(p,typeof line==='string'?line:line[a.kind]);
c.classList.remove('on');
a.el.style.zIndex=++order;
var r=a.el.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
var x=a.hero?r.width / 2:(a.face[0] - a.box[0])/ a.box[2] * a.el.offsetWidth,y=a.hero?(a.side?r.height * .3:-4):(a.face[1] - a.box[1])/ a.box[3] * a.el.offsetHeight - 8;
if(r.left + x < 0||r.left + x > innerWidth)return;
var left=clamp(r.left +(a.side?r.width * 1.1:x - w / 2),8,innerWidth - w - 8)- r.left;
p.style.setProperty('--tail',clamp(x - left,14,w - 14)+ 'px');
c.style.transform='translate(' + left + 'px,' +(y - h - 8)+ 'px)';
p.getBoundingClientRect();
c.classList.add('on');
timers.push(setTimeout(function(){c.classList.remove('on');},secs * 1000));
};
var rest=list(document.body.children);
var turned=0,resized=function(){clearTimeout(turned);turned=setTimeout(lay,200);};
var keys=function(e){if(e.key==='Escape')leave();};
var leave=function(){
if(over)return;
over=true;
timers.forEach(clearTimeout);
clearTimeout(turned);removeEventListener('resize',resized);removeEventListener('keydown',keys);
if(hush)hush();
rest.forEach(function(e){e.inert=false;});
root.classList.remove('inc-on','inc-gone');root.classList.add('inc-back');
page.hold(false);
inc.style.pointerEvents='none';
inc.animate([{opacity:1},{opacity:0}],{duration:calm?300:1300,easing:'ease-in-out',fill:'both'});
page.button.focus({preventScroll:true});
setTimeout(function(){inc.remove();},1350);
setTimeout(function(){root.classList.remove('inc-back');style.remove();},2100);
};
stop.addEventListener('click',leave);
addEventListener('keydown',keys);
addEventListener('resize',resized);
document.body.appendChild(inc);
rest.forEach(function(e){e.inert=true;});
root.classList.add('inc-on');
scrollTo(0,0);
stop.focus({preventScroll:true});
zero=document.timeline.currentTime - from * 1000;
if(page.sound)try{hush=play(page.sound,from);}catch(e){hush=null;}
lay();
at(.8,function(){root.classList.add('inc-gone');});
var on=function(el,cls,from,to){at(from,function(){el.classList.add(cls);});at(to,function(){el.classList.remove(cls);});};
[[magneto,13,33.9],[shang,17.2,41.1],[namor,21.65,37.1]].forEach(function(h){
at(calm?h[1] - 1:h[1],function(){show(h[0].x,true);});
at(h[2] +(calm?1:0),function(){show(h[0].x,false);});
});
on(magneto.x,'inc-power',16.4,30.4);on(shang.x,'inc-spent',21.5,60);
at(4,function(){hops.remove();inc.classList.add('inc-up');});
at(30.4,function(){inc.classList.add('inc-aside');});
at(36,function(){inc.classList.remove('inc-aside');});
Object.keys(turns).forEach(function(t){at(+t,function(){turns[t].forEach(function(e){show(e[0],!e[1]);});});});
LINES.forEach(function(l){var f=function(){if(!pans||l[0] < 45)say(l[2],l[3],l[1]);};f.brief=true;at(l[0],f);});
var out=function(el,t){
var set=function(off){return function(){el.classList.toggle('inc-out',off);};},n=Math.round(t * 8);
at(n / 8,set(true));at((n + 1)/ 8,set(false));at((n + 2 + Math.floor(rand(0,4)))/ 8,set(true));
};
if(fall){
var first=[];
fall.dark.sort(function(a,b){return a[1] - b[1];}).forEach(function(d){if(first.indexOf(d[0])< 0){first.push(d[0]);out(d[0],d[1]);}});
if(grids[1])on(grids[1].whole,'inc-zap',(fall.snap||42)- .5,60);
}
dim.forEach(function(d){out(d[0],d[1]);});
out(cast.bus.lamp,47);out(cast.train.lamp,47.5);
at(DARK + .1,function(){view.remove();veil.remove();stop.remove();});
at(BACK,function(){
var again=document.createElement('button');
again.type='button';again.className='inc-again';again.textContent='Rebuild the world';
again.addEventListener('click',leave);
var end=div('inc-end',inc),print=document.createElement('p');
end.appendChild(again);
print.className='inc-print';
print.innerHTML='Inspired by <i>Avengers: Doomsday</i> by Marvel Studios.<br>"The End of the World" melody is copyright of Music Sales Corporation, written by Arthur Kent and Sylvia Dee.';
end.appendChild(print);
again.focus({preventScroll:true});
advert(end);
});
};
})();
