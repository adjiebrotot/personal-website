/* Made by _build/core.py from _build/incursion/ and _build/art/heroes.svg: edit those. */
var incursion=(function(){
var CSS=".inc-on{overflow:hidden}.inc-on .hello,.inc-on .top{opacity:0;transition:opacity .7s}.inc-on.inc-gone .hello{display:none}.inc-on .scene-wrap{--play:paused;opacity:0}.inc-on .scene-wrap *{animation-play-state:paused !important}.inc-back .hello,.inc-back .top{animation:inc-in 1.4s .5s both}.inc-back .scene-wrap{animation:inc-in 1.2s both}@keyframes inc-in{from{opacity:0;transform:translateY(18px)}}.inc{position:fixed;inset:0;z-index:50;overflow:hidden;--play:paused;color:var(--ink)}.inc-roo{--play:running}.inc div,.inc > svg{position:absolute}.inc svg{display:block;position:absolute}.inc-view,.inc-cam,.inc-mid{inset:0}.inc-world{left:0;width:calc(var(--u) * 1920px);height:calc(var(--u) * 490px);will-change:transform;transform-origin:0 100%}.inc-low{bottom:0}.inc-high{top:0}.inc-flip{inset:0;transform:scaleY(-1);--g-dark:#2a1c4a;--g-blue:#3a2468;--g-bca:#38285e;--g-bca-2:#2c1e4c;--bhp:#35204f;--bhp-2:#2b1a42;--far:#221a3a;--far-2:#2a2045;--peak:#221c40;--peak-2:#1c1635;--hill:#33243c;--hill-2:#2b1e34;--grass:#2c2036;--grass-2:#241a2e;--road:#241e33;--water:#3a2360;--water-hi:#5e3b91;--plaza:#302640}.inc-body{left:0;right:0;top:calc(100% - 1px);height:110vh;background:var(--grass-2) linear-gradient(transparent calc(var(--u) * 120px),#000 calc(var(--u) * 360px))}.inc-body svg{width:100%;height:calc(var(--u) * 360px)}.inc-part{will-change:transform}.inc-out .lit,.inc-out .glow{opacity:0;transition:none}.inc-look{transition:transform .4s cubic-bezier(.45,0,.4,1)}.inc-up .inc-look{transform:translate(0,-2.2px)}.inc-aside .inc-look{transform:translate(-1.6px,-1.6px)}.inc-aside .inc-bus .inc-look{transform:translate(1.6px,-1.6px)}.inc-veil{inset:0;background:radial-gradient(ellipse 95% 52% at 50% 56%,rgba(255,84,40,.62),rgba(150,20,44,.42) 48%,rgba(40,4,30,.25) 100%);opacity:0}.inc-rift{left:-10%;right:-10%;top:-17vh;height:34vh;background:radial-gradient(ellipse 50% 50%,#fff6de,rgba(255,190,110,.85) 22%,rgba(255,96,40,.4) 52%,rgba(255,60,30,0));opacity:0}.inc-field{opacity:.002}.inc-field svg{animation:inc-pulse 1.8s ease-in-out infinite alternate}.inc-field svg:nth-child(2){animation-delay:-.6s}.inc-field svg:nth-child(3){animation-delay:-1.2s}.inc-field svg:nth-child(4){animation-delay:-1.8s}@keyframes inc-pulse{from{opacity:.16;transform:scaleX(.94)}to{opacity:.95;transform:scaleX(1.05)}}.inc-sea{will-change:transform}.inc-flow{inset:0;overflow:hidden}.inc-flow div{left:0;width:100%;animation:inc-flow 1.5s linear infinite}@keyframes inc-flow{to{transform:translateY(var(--tile))}}.inc-hero,.inc-ring{will-change:transform}.inc-bob{inset:0;animation:inc-bob 1.7s ease-in-out infinite alternate}@keyframes inc-bob{from{transform:translateY(-5px) rotate(-1.2deg)}to{transform:translateY(6px) rotate(1.2deg)}}.inc-chip{opacity:0;will-change:transform;border-radius:1px}.inc-dust{width:calc(var(--u) * 240px);height:calc(var(--u) * 170px);margin:calc(var(--u) * -85px) 0 0 calc(var(--u) * -120px);border-radius:50%;background:radial-gradient(closest-side,rgba(98,82,104,.95),rgba(74,60,84,.6) 50%,rgba(60,48,70,0));opacity:0;will-change:transform}.inc-spark{width:calc(var(--u) * 130px);height:calc(var(--u) * 130px);margin:calc(var(--u) * -65px) 0 0 calc(var(--u) * -65px);opacity:0;will-change:transform}.inc-spark svg{width:100%;height:100%}.inc .callout{left:0;top:0;transition:none;z-index:3}.inc .callout p{font-size:1.25rem;padding:.3rem .7rem .36rem;max-width:min(250px,calc(100vw - 32px));text-wrap:balance}.inc .callout.on p{opacity:1}.inc-stop{position:absolute;z-index:4;top:18px;right:max(16px,calc(50% - 590px))}.inc-black{inset:0;z-index:5;background:#000;opacity:0;pointer-events:none}.inc-again{position:absolute;z-index:6;left:50%;top:50%;width:max-content;padding:.85rem 1.5rem;font:800 1.15rem/1.2 'DM Sans',system-ui,sans-serif;color:var(--ink);cursor:pointer;background:var(--card);border:2px solid var(--line);border-radius:var(--r-lg);box-shadow:var(--pop-3);transform:translate(-50%,-50%) rotate(-2deg);transition:transform .18s var(--ease-pop),box-shadow .18s;animation:inc-dawn 1.2s both}@keyframes inc-dawn{from{opacity:0}}.inc-again:hover,.inc-again:focus-visible{transform:translate(-50%,-50%) translate(-2px,-2px);box-shadow:var(--pop-4)}.inc-again:active{transform:translate(-50%,-50%) translate(2px,2px);box-shadow:var(--pop-0)}",ART="<defs><pattern patternUnits=\"userSpaceOnUse\" height=\"5\" width=\"5\" id=\"incScale\"><path d=\"M0 0a2.5 2.8 0 005 0m-7.5 2.5a2.5 2.8 0 005 0m0 0a2.5 2.8 0 005 0\" fill=\"none\" stroke-width=\".7\" stroke=\"#0b4a55\"/></pattern></defs><g id=\"incMagneto\"><path d=\"M-13-39c-17 19-31 51-43 83 10-4 16 2 22 12 8-8 16-4 22 8 8-10 18-10 25 0 6-12 15-16 23-8 4-11 11-15 21-10-12-34-27-66-44-85z\" fill=\"#3b1a60\"/><path d=\"M-13-39c-17 19-31 51-43 83 10-4 16 2 22 12 1-30 10-64 25-90zm26 0c17 19 32 51 44 85-7-4-12-3-16 1-4-27-14-57-32-81z\" fill=\"#6a34a3\"/><path d=\"M-13-39c-17 19-31 51-43 83 4-1.6 7-1.6 10-.4C-38 14-26-14-11-36z\" fill=\"#8a4fc4\"/><path d=\"M-10 0h10l-1 40-2 6h-5.6l-2-10z\" fill=\"#a81c2c\"/><path d=\"M0 0h10l.6 36-2 10h-5.6l-2-6z\" fill=\"#7e1322\"/><path d=\"M-10.2 32l4.6 4 4.4-4-1 26-1.8 18h-3l-1.8-18z\" fill=\"#6a34a3\"/><path d=\"M10.2 32l-4.6 4-4.4-4 1 26 1.8 16h3l1.8-16z\" fill=\"#4c2380\"/><path d=\"M-16-38c7-4 25-4 32 0l-3.6 22-2.4 16h-20l-2.4-16z\" fill=\"#c42536\"/><path d=\"M2-40.6c6 0 11 1 14 2.6l-3.6 22-2.4 16h-7c2-14 2-28-1-40.6z\" fill=\"#8e1626\"/><path d=\"M-11-27c5 4 9 3 11 1 2 2 6 3 11-1M0-26v20m-6-7h12\" stroke-linecap=\"round\" fill=\"none\" stroke-width=\"1\" stroke=\"#6e0f1c\"/><path d=\"M-10.8-5h21.6l-.8 8c-4 5-7 6-10 10-3-4-6-5-10-10z\" fill=\"#4c2380\"/><path d=\"M-10.8-5h21.6l-.3 3.2h-21z\" fill=\"#8a4fc4\"/><circle r=\"2.3\" fill=\"#e9c46a\" cy=\"-3.4\"/><g stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M-14-34l-14-10-5-8\" stroke-width=\"8.4\" stroke=\"#c42536\"/><path d=\"M-31.6-50l-7.4-14\" stroke-width=\"8.4\" stroke=\"#6a34a3\"/><path d=\"M-28.4-46.6l-6.6-7.4\" stroke-width=\"9.6\" stroke=\"#8a4fc4\"/><path d=\"M-39.5-65l-7.5-5m7 4-4.5-9m4.7 9 .3-11m.5 11 4.5-8.5\" stroke-width=\"2.6\" stroke=\"#6a34a3\"/><path d=\"M14-34l15 6 7 5\" stroke-width=\"8.4\" stroke=\"#8e1626\"/><path d=\"M34-24l11 9\" stroke-width=\"8.4\" stroke=\"#4c2380\"/><path d=\"M31.5-26.2l7 5.6\" stroke-width=\"9.6\" stroke=\"#6a34a3\"/><path d=\"M46-14l9 1m-9-.5 7 7M45.5-13l2.5 9.5m-3.5-10-2 8.5\" stroke-width=\"2.6\" stroke=\"#4c2380\"/></g><path d=\"M-17-40c7-4 11-2 17 6 6-8 10-10 17-6-5 6-11 10-17 11-6-1-12-5-17-11z\" fill=\"#8a4fc4\"/><circle r=\"2.2\" fill=\"#e9c46a\" cy=\"-37.6\" cx=\"-10\"/><circle r=\"2.2\" fill=\"#e9c46a\" cy=\"-37.6\" cx=\"10\"/><path d=\"M-7.6-58h15.2v12c0 6-4.6 9-7.6 9-3 0-7.6-3-7.6-9z\" fill=\"#e0ae88\"/><path d=\"M1.5-58h6.1v12c0 6-4.6 9-7.6 9 2-7 2-14 1.5-21z\" fill=\"#b98360\"/><path d=\"M-3-42h6\" stroke-linecap=\"round\" stroke-width=\"1.1\" stroke=\"#8a5236\"/><path d=\"M0-51v5.4\" stroke-width=\"1\" stroke=\"#a8714e\"/><path d=\"M-11.6-46C-13.4-62-8-70 0-70c8 0 13.4 8 11.6 24l-2.8 8.6-4.6-3.2 .4-7.9 2.8-5.1-6.1 2.2-1.3 4.4-1.3-4.4-6.1-2.2 2.8 5.1 .4 7.9-4.6 3.2z\" fill=\"#c42536\"/><path d=\"M1.5-70c7.1.6 11.8 8.4 10.1 24l-2.8 8.6-4.6-3.2 .4-7.9 2.8-5.1C7-60 5-66 1.5-70z\" fill=\"#8e1626\"/><path d=\"M0-46.6l-1.6-4.4-7-2.4-5-9.6 9 6 4.6 2 4.6-2 9-6-5 9.6-7 2.4z\" fill=\"#6a34a3\"/><path d=\"M0-55l-4.6-2-9-6 5.6 7.4 8 3z\" fill=\"#8a4fc4\"/><path d=\"M-5.6-50.4l3.2 1.1m8-1.1-3.2 1.1\" stroke-linecap=\"round\" stroke-width=\"1.5\" stroke=\"#fff\"/></g><g id=\"incShang\"><path d=\"M-9-2h10c-1 10-7 16-16 21l-5 22-9-1 3-26c6-8 13-10 17-16z\" fill=\"#3a415c\"/><path d=\"M9-2h-10c1 10 7 16 16 21l5 22 9-1-3-26c-6-8-13-10-17-16z\" fill=\"#2a3048\"/><path d=\"M-29.3 38l9.7 1.4 .6 7.6c-2 3-15 3-18 1.6 0-3 5-4.6 7.4-6.6zm58.6 0-9.7 1.4-.6 7.6c2 3 15 3 18 1.6 0-3-5-4.6-7.4-6.6z\" fill=\"#1c2032\"/><path d=\"M-28 31l8 1.6m-8.2 1.8 8 1.6M28 31l-8 1.6m8.2 1.8-8 1.6\" stroke-width=\"1.8\" stroke=\"#c42536\"/><path d=\"M9-6c5 6 11 8 18 8-4 6-11 7-18 3zM-9-6c-5 7-10 10-17 11 5 5 12 5 18 0z\" fill=\"#7e1322\"/><path d=\"M-14.5-37c6.5-3.5 22.5-3.5 29 0l-3.1 21-1 19C4 6-4 6-10.4 3l-1-19z\" fill=\"#c42536\"/><path d=\"M3-39.6c5 .2 9 1.2 11.5 2.6l-3.1 21-1 19C8 4.3 5.5 4.9 3 5.1 5.5-10 5.5-26 3-39.6z\" fill=\"#8e1626\"/><path d=\"M-4-39.4c2 6.4 8 9.4 9 17.4l-1 26.5\" fill=\"none\" stroke-width=\"1.5\" stroke=\"#f2b33d\"/><path d=\"M-11-29l8 4m-7.6 2 9.6 4m9-5 3.6-3\" fill=\"none\" stroke-width=\"1\" stroke=\"#8e1626\"/><path d=\"M-11.2-8h22.4l-.4 5h-21.6z\" fill=\"#1c2032\"/><path d=\"M-2.5-8.4h5v5.8h-5z\" fill=\"#f2b33d\"/><g stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M13-34l9-14-1-8\" stroke-width=\"8.2\" stroke=\"#8e1626\"/><path d=\"M21-55l-1.4-15\" stroke-width=\"6.2\" stroke=\"#d09a72\"/><path d=\"M-13-34l-14 3-6-2\" stroke-width=\"8.2\" stroke=\"#c42536\"/><path d=\"M-32-33l-14-6\" stroke-width=\"6.2\" stroke=\"#e3b088\"/><path d=\"M-47-39l-3-8m2.5 7-6.5-5.5m6.5 5-8-1.5\" stroke-width=\"2.4\" stroke=\"#e3b088\"/><path d=\"M17.4-57.6l6.6-.6m-7-3.2 6.6-.6m-7-3.2 6.6-.6m-57.4 36 2.4-6.4m-6 4.8 2.4-6.4m-6 4.8 2.4-6.4\" stroke-width=\"2.2\" stroke=\"#f2b33d\"/></g><circle r=\"4.5\" fill=\"#d09a72\" cy=\"-73.4\" cx=\"19.2\"/><path d=\"M16.6-75h5.4m-5.6 2h5.6\" stroke-width=\".8\" stroke=\"#a8714e\"/><path d=\"M-4-44h8v7c-2 2-6 2-8 0z\" fill=\"#b98360\"/><path d=\"M-6-40.5l5 4 5.5-4 1.5 4c-4 2-9 2-12.5 0z\" fill=\"#1c2032\"/><path d=\"M-7.8-58c0-6 15.6-6 15.6 0v8c0 5-4.8 9-7.8 9-3 0-7.8-4-7.8-9z\" fill=\"#e3b088\"/><path d=\"M2-62c3.5.4 5.8 1.6 5.8 4v8c0 5-4.8 9-7.8 9 3-6 3.6-14 2-21z\" fill=\"#c08c64\"/><path d=\"M-9-53c-1.6-10 3-16 10-16 7 0 10 6.4 8 16l-1.6-2c.2-3-.8-5-2.4-6-4 2-9 1.6-11.4-.6-1 2-1.2 4.2-1 6.6z\" fill=\"#15161f\"/><path d=\"M-6.6-64.6C-4-67.4-1-68 2-67.4c-3 1.4-6 2.4-8.6 2.8z\" fill=\"#343748\"/><path d=\"M-5.2-56l3.4 1m7-1-3.4 1\" stroke-linecap=\"round\" stroke-width=\"1.3\" stroke=\"#15161f\"/><circle r=\"1\" fill=\"#15161f\" cy=\"-53\" cx=\"-3.2\"/><circle r=\"1\" fill=\"#15161f\" cy=\"-53\" cx=\"3.2\"/><path d=\"M-2.2-45.6h4.4\" stroke-linecap=\"round\" stroke-width=\"1.1\" stroke=\"#8a5236\"/></g><g id=\"incNamor\"><path d=\"M-10 60c-8-2-16-10-20-18 2 10 2 14 6 18-3 0-5-1-7-3 3 8 11 12 22 10zm20 0c8-2 16-10 20-18-2 10-2 14-6 18 3 0 5-1 7-3-3 8-11 12-22 10z\" fill=\"#f4f7fb\"/><path d=\"M-12 62c-6-1-10-4-13-9m37 9c6-1 10-4 13-9\" fill=\"none\" stroke-width=\"1\" stroke=\"#b9c6dc\"/><path d=\"M-10 0h10.5l-2 40-1.5 10h-6l-2-14z\" fill=\"#1f7f86\"/><path d=\"M10 0h-10.5l2 40 1.5 10h6l2-14z\" fill=\"#125a66\"/><path d=\"M-11 34l5 4 4.8-4-1.4 22-1.4 4h-4.4l-1.2-4z\" fill=\"#e9b44c\"/><path d=\"M11 34l-5 4-4.8-4 1.4 22 1.4 4h4.4l1.2-4z\" fill=\"#b98328\"/><path d=\"M-8.4 60h4.4v10l-2.6 8-2.4-8z\" fill=\"#e3a97c\"/><path d=\"M8.4 60h-4.4v10l2.6 8 2.4-8z\" fill=\"#b97f56\"/><path d=\"M-15.5-37c7.5-4 23.5-4 31 0l-3.5 21-1 19-5 9-6-5-6 5-5-9-1-19z\" fill=\"#2a9a9e\"/><path d=\"M3-39.8c5 .2 9.6 1.2 12.5 2.8l-3.5 21-1 19-5 9-4-3.2C6-8 6-25 3-39.8z\" fill=\"#17697a\"/><path d=\"M-15.5-37c7.5-4 23.5-4 31 0l-3.5 21-1 19-5 9-6-5-6 5-5-9-1-19z\" fill=\"url(#incScale)\"/><path d=\"M-11.8-8h23.6l-.4 5.6h-22.8z\" fill=\"#e9b44c\"/><path d=\"M3-8h8.8l-.4 5.6h-8.4z\" fill=\"#b98328\"/><circle r=\"3.2\" fill=\"#5be0c8\" cy=\"-5.2\"/><g stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M-14-34l-13-12-1-8\" stroke-width=\"8.2\" stroke=\"#2a9a9e\"/><path d=\"M-28-53l-2-15\" stroke-width=\"6.6\" stroke=\"#e3a97c\"/><path d=\"M-28.2-55.5l-.8-6\" stroke-width=\"8\" stroke=\"#e9b44c\"/><path d=\"M14-34l13-12 1-8\" stroke-width=\"8.2\" stroke=\"#17697a\"/><path d=\"M28-53l2-15\" stroke-width=\"6.6\" stroke=\"#b97f56\"/><path d=\"M28.2-55.5l.8-6\" stroke-width=\"8\" stroke=\"#b98328\"/><path d=\"M30-69l-5-8m5.5 7-.5-9m1 9 4-8m-3.5 8.5 7.5-5\" stroke-width=\"2.5\" stroke=\"#b97f56\"/><path d=\"M-45-10l23-90\" stroke-width=\"2.6\" stroke=\"#c99a3c\"/><path d=\"M-40.5-28l2-7m11-43 2-8\" stroke-width=\"3.4\" stroke=\"#5be0c8\"/></g><path d=\"M-22-98l-4.6-6 10.1-18v20.5z\" fill=\"#dff7f4\"/><path d=\"M-22-98l5.5-24v20.5z\" fill=\"#8ccfd2\"/><circle r=\"4.6\" fill=\"#e3a97c\" cy=\"-70\" cx=\"-30.4\"/><path d=\"M-33.5-72l5.5 1.5m-6 .9 5.6 1.6\" stroke-width=\".8\" stroke=\"#a8714e\"/><path d=\"M-20-36c4-6 11-7 14.5-7l5.5 10 5.5-10c3.5 0 10.5 1 14.5 7l-6 4.5-7-2.5-7 10-7-10-7 2.5z\" fill=\"#e9b44c\"/><path d=\"M0-33l5.5-10c3.5 0 10.5 1 14.5 7l-6 4.5-7-2.5-7 10z\" fill=\"#b98328\"/><circle r=\"2\" fill=\"#5be0c8\" cy=\"-29\"/><path d=\"M-7.4-52l-6-7.5 5.8 2z\" fill=\"#e3a97c\"/><path d=\"M7.4-52l6-7.5-5.8 2z\" fill=\"#b97f56\"/><circle r=\"1.7\" fill=\"#5be0c8\" cy=\"-50.6\" cx=\"-9\"/><circle r=\"1.7\" fill=\"#5be0c8\" cy=\"-50.6\" cx=\"9\"/><path d=\"M-7.8-59c0-6 15.6-6 15.6 0v9c0 5.4-4.8 10-7.8 10-3 0-7.8-4.6-7.8-10z\" fill=\"#e3a97c\"/><path d=\"M2-63c3.5.4 5.8 1.6 5.8 4v9c0 5.4-4.8 10-7.8 10 3-6 3.6-15 2-23z\" fill=\"#b97f56\"/><path d=\"M-8.6-54C-10-64-7-70 0-70c7 0 10 6 8.6 16l-1.4-4.4-3.2-3.6-4 4-4-4-3.2 3.6z\" fill=\"#12131b\"/><path d=\"M-6.6-65c2.6-3 5.6-3.8 8.6-3.2-3 1.4-6 2.6-8.6 3.2z\" fill=\"#343748\"/><path d=\"M-5.6-56.4l3.8 1.6m7.4-1.6-3.8 1.6\" stroke-linecap=\"round\" stroke-width=\"1.5\" stroke=\"#12131b\"/><circle r=\"1\" fill=\"#12131b\" cy=\"-52.6\" cx=\"-3.3\"/><circle r=\"1\" fill=\"#12131b\" cy=\"-52.6\" cx=\"3.3\"/><path d=\"M-3-45h6m-3 2v2\" stroke-linecap=\"round\" fill=\"none\" stroke-width=\"1.1\" stroke=\"#12131b\"/><path d=\"M-2-51h4l-.8 3h-2.4z\" fill=\"#e9b44c\"/></g><g id=\"incRing\" fill=\"none\"><ellipse rx=\"96\" stroke-width=\"7\" stroke=\"#ff9a2e\" opacity=\".28\" ry=\"15\"/><path d=\"M-96 0a96 15 0 01192 0\" stroke-width=\"2.2\" stroke=\"#a8651a\"/><path d=\"M-96 0a96 15 0 00192 0\" stroke-width=\"3.6\" stroke=\"#ffc24a\"/><path d=\"M-70 10.3a96 15 0 00110 3.3\" stroke-width=\"1.4\" stroke=\"#fff3c4\"/></g><linearGradient id=\"incSeaBlue\"><stop offset=\"0\" stop-color=\"#8fe3f5\"/><stop offset=\".14\" stop-color=\"#3fa9e0\"/><stop offset=\".5\" stop-color=\"#1e6fb8\"/><stop offset=\".86\" stop-color=\"#2f93d2\"/><stop offset=\"1\" stop-color=\"#b5f0fa\"/></linearGradient><g id=\"incSea\"><path d=\"M8 0c-10 25-10 45 0 70 10 25 10 40 2 65-8 25-10 45-2 65h104c8-20 10-40 2-60-10-28-10-45-2-70 10-25 10-45 0-70z\" fill=\"url(#incSeaBlue)\" opacity=\".86\"/><path d=\"M30 0c-10 30 10 60 0 100-10 40 10 70 0 100M58 0c12 40-10 70 0 110 10 40-8 60 0 90M88 0c-10 40 10 60 0 100-10 40 10 60 0 100\" fill=\"none\" stroke-width=\"3\" stroke=\"#bdf1fb\" opacity=\".55\"/><path d=\"M44 0c-6 40 6 80 0 120-4 30 4 60 0 80M74 0c8 50-8 90 0 130 6 30-4 50 0 70\" fill=\"none\" stroke-width=\"4\" stroke=\"#0f4f92\" opacity=\".4\"/></g><g id=\"incFoam\" fill=\"#e9fcff\"><circle r=\"13\" cy=\"18\" cx=\"8\"/><circle r=\"15\" cy=\"11\" cx=\"28\"/><circle r=\"17\" cy=\"8\" cx=\"52\"/><circle r=\"16\" cy=\"10\" cx=\"78\"/><circle r=\"14\" cy=\"14\" cx=\"100\"/><circle r=\"10\" cy=\"21\" cx=\"114\"/><path d=\"M0 22c14-10 24 8 38-2 14-10 24 10 38 0 14-8 26 10 46 0v12h-122z\" fill=\"#a9e6f5\"/></g><g id=\"incField\" fill=\"none\" stroke=\"#c78bff\"><path d=\"M0-100c-60 30-60 170 0 200m0-200c60 30 60 170 0 200\"/></g><g id=\"incEyes\"><circle r=\"4.8\" fill=\"#fff\" stroke-width=\"1\" stroke=\"#14203a\" cx=\"-5\"/><circle r=\"4.8\" fill=\"#fff\" stroke-width=\"1\" stroke=\"#14203a\" cx=\"5\"/></g><g id=\"incSpark\"><path d=\"M0-46l6 32 24-18-16 25 32 7-31 8 13 22-22-15-6 31-7-31-24 15 17-23-32-7 31-7-14-24 23 17z\" fill=\"#ffc24a\"/><path d=\"M0-25l3.6 17 12.4-9-8 13 17 4-17 4 7 12-11.4-8-3.6 17-4-17-13 8 9-12-17-4 17-4-8-13 12.4 9z\" fill=\"#fff6de\"/></g><linearGradient x2=\"0\" y1=\"0\" y2=\"1\" x1=\"0\" id=\"incDeep\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#000\"/></linearGradient><g id=\"incEarth\"><path d=\"M0 14c120-10 220 8 360-2 160-10 280 12 440 2 160-10 300 10 460-1 160-10 300 9 440-1 90-6 160-2 220 2v346H0z\" fill=\"var(--soil)\"/><path d=\"M0 70c160-18 300 22 480 4 160-16 300 20 480 2 180-18 340 20 520-2 160-18 320 12 440-4v290H0z\" fill=\"var(--soil-2)\"/><path d=\"M0 146l120-18 140 30 160-24 170 30 170-26 170 22 160-28 180 30 170-26 180 24 160-26 140 12v214H0z\" fill=\"#17131c\"/><path d=\"M90 40l16-7 14 6-6 12-18 1zm246 6 22-6 10 9-14 10-16-3zm274-4 14-8 18 7-8 11-18-1zm274 6 20-8 12 8-10 12-20-3zm292-8 18-5 10 9-12 9-15-3zm254 6 15-9 17 8-7 11h-20zm286-6 20-6 11 8-13 11-17-3z\" fill=\"var(--soil-2)\"/><path d=\"M210 104l24-8 14 11-18 12-19-5zm490 6 20-10 20 9-10 13-24-1zm380-8 24-7 12 11-17 11-18-4zm480 6 19-10 19 9-9 13-23-1z\" fill=\"var(--soil)\" opacity=\".7\"/><path d=\"M0 0h1920v360H0z\" fill=\"url(#incDeep)\"/></g>",SONG="TVRoZAAAAAYAAQADAeBNVHJrAAAAMwD/AxRUaGUgRW5kIG9mIHRoZSBXb3JsZAD/UQMIeiQA/1gEDAMkCAD/WQL+AILoAP8vAE1UcmsAAAKKAP8DBk1lbG9keQDAAACQSl6HLIBKABSQSliBXIBKABSQSFiBXIBIABSQRl6HLIBGABSQSliBXIBKABSQT1iBXIBPABSQTV6DTIBNABSQSFiMfIBIAIVkkEZehyyARgAUkEZYgVyARgAUkEVYgVyARQAUkENehTyAQwAUkEZbg0yARgAUkEtYgVyASwAUkEpekFyASgCFZJBIXoU8gEgAFJBPW4NMgE8AFJBNWIFcgE0AFJBPXoU8gE8AggSQTViBXIBNABSQT1iBXIBPABSQUV6HLIBRABSQTViBXIBNABSQSliBXIBKABSQTV6FPIBNAIN0kEpYgVyASgAUkE9ehTyATwAUkE1bhTyATQAUkEteg0yASwAUkEpYgVyASgCCBJBIWIFcgEgAFJBKWIFcgEoAFJBLXosMgEsAizSQSl6HLIBKABSQSliBXIBKABSQSFiBXIBIABSQRl6HLIBGABSQSliBXIBKABSQT1iBXIBPABSQTV6DTIBNABSQSFiMfIBIAIVkkEZehyyARgAUkEZYgVyARgAUkEVYgVyARQAUkENehTyAQwAUkEZbg0yARgAUkEtYgVyASwAUkEpekFyASgCFZJBIXoU8gEgAFJBPW4NMgE8AFJBNWIFcgE0AFJBPXoU8gE8AggSQTViBXIBNABSQT1iBXIBPABSQUV6HLIBRABSQTViBXIBNABSQSliBXIBKABSQTV6FPIBNAIN0kEpYgVyASgAUkE9eg0yATwAUkEtYgVyASwAUkEhbg0yASAAUkEZYgVyARgAUkEVehTyARQCCBJBIWIFcgEgAFJBGWIFcgEYAFJBIXoFcgEgAFJBGWIx8gEYAhWSQRliBXIBGABT/LwBNVHJrAAAG0AD/AwVQaWFubwDBAACROkCBZoE6AAqRPjqBZoE+AAqRQTqBZoFBAAqRRj2BZoFGAAqRQTqBZoFBAAqRPjqBZoE+AAqROkCBZoE6AAqRPjqBZoE+AAqRQTqBZoFBAAqRRj2BZoFGAAqRQTqBZoFBAAqRPjqBZoE+AAqRNUCBZoE1AAqROTqBZoE5AAqRPDqBZoE8AAqRQT2BZoFBAAqRPDqBZoE8AAqROTqBZoE5AAqRNUCBZoE1AAqROTqBZoE5AAqRPDqBZoE8AAqRQT2BZoFBAAqRPDqBZoE8AAqROTqBZoE5AAqRN0CBZoE3AAqROjqBZoE6AAqRPjqBZoE+AAqRQz2BZoFDAAqRPjqBZoE+AAqROjqBZoE6AAqRN0CBZoE3AAqROjqBZoE6AAqRPjqBZoE+AAqRQz2BZoFDAAqRPjqBZoE+AAqROjqBZoE6AAqRMkCBZoEyAAqRNTqBZoE1AAqROTqBZoE5AAqRPj2BZoE+AAqROTqBZoE5AAqRNTqBZoE1AAqRMkCBZoEyAAqRNTqBZoE1AAqROTqBZoE5AAqRPj2BZoE+AAqROTqBZoE5AAqRNTqBZoE1AAqRMECBZoEwAAqRMzqBZoEzAAqRNzqBZoE3AAqRPD2BZoE8AAqRNzqBZoE3AAqRMzqBZoEzAAqRMECBZoEwAAqRMzqBZoEzAAqRNzqBZoE3AAqRPD2BZoE8AAqRNzqBZoE3AAqRMzqBZoEzAAqRMkCBZoEyAAqRNTqBZoE1AAqROTqBZoE5AAqRPj2BZoE+AAqROTqBZoE5AAqRNTqBZoE1AAqRN0CBZoE3AAqROzqBZoE7AAqRPjqBZoE+AAqRQT2BZoFBAAqRPjqBZoE+AAqROzqBZoE7AAqRMECBZoEwAAqRMzqBZoEzAAqRNzqBZoE3AAqRPD2BZoE8AAqRNzqBZoE3AAqRMzqBZoEzAAqRMECBZoEwAAqRMzqBZoEzAAqRNzqBZoE3AAqRPD2BZoE8AAqRNzqBZoE3AAqRMzqBZoEzAAqRM0CBZoEzAAqRNjqBZoE2AAqROjqBZoE6AAqRPz2BZoE/AAqRQjqBZoFCAAqRPzqBZoE/AAqRNUCBZoE1AAqROTqBZoE5AAqRPDqBZoE8AAqRPz2BZoE/AAqRPDqBZoE8AAqROTqBZoE5AAqROkCBZoE6AAqRPjqBZoE+AAqRQTqBZoFBAAqRRj2BZoFGAAqRQTqBZoFBAAqRPjqBZoE+AAqROkCBZoE6AAqRPjqBZoE+AAqRQTqBZoFBAAqRRj2BZoFGAAqRQTqBZoFBAAqRPjqBZoE+AAqRNUCBZoE1AAqROTqBZoE5AAqRPDqBZoE8AAqRQT2BZoFBAAqRPDqBZoE8AAqROTqBZoE5AAqRNUCBZoE1AAqROTqBZoE5AAqRPDqBZoE8AAqRQT2BZoFBAAqRPDqBZoE8AAqROTqBZoE5AAqRN0CBZoE3AAqROjqBZoE6AAqRPjqBZoE+AAqRQz2BZoFDAAqRPjqBZoE+AAqROjqBZoE6AAqRN0CBZoE3AAqROjqBZoE6AAqRPjqBZoE+AAqRQz2BZoFDAAqRPjqBZoE+AAqROjqBZoE6AAqRMkCBZoEyAAqRNTqBZoE1AAqROTqBZoE5AAqRPj2BZoE+AAqROTqBZoE5AAqRNTqBZoE1AAqRMkCBZoEyAAqRNTqBZoE1AAqROTqBZoE5AAqRPj2BZoE+AAqROTqBZoE5AAqRNTqBZoE1AAqRMECBZoEwAAqRMzqBZoEzAAqRNzqBZoE3AAqRPD2BZoE8AAqRNzqBZoE3AAqRMzqBZoEzAAqRMECBZoEwAAqRMzqBZoEzAAqRNzqBZoE3AAqRPD2BZoE8AAqRNzqBZoE3AAqRMzqBZoEzAAqRMkCBZoEyAAqRNTqBZoE1AAqROTqBZoE5AAqRPj2BZoE+AAqROTqBZoE5AAqRNTqBZoE1AAqRN0CBZoE3AAqROzqBZoE7AAqRPjqBZoE+AAqRQT2BZoFBAAqRPjqBZoE+AAqROzqBZoE7AAqRMECBZoEwAAqRMzqBZoEzAAqRNTqBZoE1AAqRNz2BZoE3AAqRMzqBZoEzAAqRMDqBZoEwAAqRNUCBZoE1AAqROTqBZoE5AAqRPDqBZoE8AAqRPz2BZoE/AAqRPDqBZoE8AAqROTqBZoE5AAqROkCBZoE6AAqRPjqBZoE+AAqRQTqBZoFBAAqRRj2BZoFGAAqRQTqBZoFBAAqRPjqBZoE+AAqROkCBZoE6AAqRPjqBZoE+AAqRQTqBZoFBAAqRRj2BZoFGAAqRQTqBZoFBAAqRPjqBZoE+AAr/LwA=";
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
var haze=el.matches('.f-far, .f-far2, [fill="url(#hazeG)"]');
add(tall?'tower':haze?(b[0] < 1000?'far':'far2'):standing?'front':'back',el,b);
});
});
if(front)parts.push(front);
parts.forEach(function(p){p.box[0]=Math.max(-30,p.box[0]);p.box[2]=Math.min(WIDE + 30,p.box[2]);p.box[3]=Math.min(FOOT,p.box[3]);});
return parts;
};
var copy=function(els){
return els.map(function(el){
var c=el.cloneNode(true);
[c].concat(list(c.querySelectorAll('[id]'))).forEach(function(e){e.removeAttribute('id');});
return c;
});
};
var cut=function(part,into,rip,upper){
var b=part.box,y0=b[1],y1=b[3];
if(rip){if(upper)y1=Math.max.apply(null,rip)+ 1;else y0=Math.min.apply(null,rip)- 3;}
var s=picture([b[0],y0,b[2] - b[0],y1 - y0],into),px=function(v){return 'calc(var(--u) * ' + v.toFixed(2)+ 'px)';};
s.setAttribute('class','inc-part');
s.style.cssText='left:' + px(b[0])+ ';top:' + px(y0 - TOP)+ ';width:' + px(b[2] - b[0])+ ';height:' + px(y1 - y0);
if(rip){
var edge=rip.map(function(y,i){return(i /(rip.length - 1)* 100).toFixed(1)+ '% ' +((y -(upper?0:2)- y0)/(y1 - y0)* 100).toFixed(2)+ '%';});
s.style.clipPath='polygon(' +(upper?'100% 0,0 0,':'100% 100%,0 100%,')+ edge.join(',')+ ')';
}
copy(part.els).forEach(function(c){s.appendChild(c);});
return s;
};
var LINES=[
[4.6,2.8,'roo','Is this an incursion?'],
[7.6,2.8,'train','Is this the end of the world?'],
[10.6,2.8,'bus','I still need to work tomorrow, I guess?'],
[14.8,2.3,'magneto','Two Earths, four poles. I can hold this.'],
[17.2,2.4,'bus',{tpBus:'Oi, mate! I\'m made of steel!',tj:'Woi, bos! I\'m made of steel!',tram:'Oi! My flat white is floating!'}],
[19.6,2.2,'shang','Ten rings, one job.'],
[22.3,2,'namor','Imperius Rex!'],
[24.8,2.6,'roo','It\'s working! Nobody sneeze.'],
[28,2.4,'train',{tpTrain:'Mate, why is it coming back?',cr:'Aiya, why is it coming back?',n700:'Ano... why is it coming back?'}],
[30.4,1.9,'magneto','Wrong polarity!'],
[33.2,2.4,'namor','Out of water. Typical Perth summer.'],
[35.9,3,'shang','Nine rings... eight... seven...'],
[39,2.4,'roo','This was not in Adjie\'s base case.'],
[41.6,1.9,'bus','So... no work tomorrow?'],
[43.4,2,'train','This service terminates here. So does everything.'],
[45.8,2.4,'roo','See you in the next universe, mate.']
];
var NOSE={tpBus:0,tj:0,tram:0,tpTrain:563,cr:806,n700:811};
var EYES={tpBus:[11,3],tj:[12,3],tram:[14,3],tpTrain:[549,2],cr:[756,2],n700:[764,4]};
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
var high=div('inc-world inc-high',cam),low=div('inc-world inc-low',cam),flip=div('inc-flip',high),falls=[],dim=[];
city.forEach(function(part){
var b=part.box,h=b[3] - b[1],rip=null,lean=Math.random()< .5?-1:1,turn=rand(26,50),all=[];
if(part.kind==='tower'&&!calm){
rip=[];
for(var i=0,at=b[1] + h * rand(.4,.56),n=6;i <=n;i++)rip.push(at +(i % 2?rand(3,8):rand(-8,-3)));
}
[flip,low].forEach(function(w){
var under=cut(part,w,rip,false),upper=rip?cut(part,w,rip,true):null;
all.push(under);
if(upper)all.push(upper);
if(part.kind !=='back'&&part.kind !=='front')falls.push({top:b[1] + 2,mid:(b[0] + b[2])/ 2,under:under,upper:upper,turn:(w===low?lean:-lean)* turn * rand(.6,1.2),give:rand(.24,.42),late:rand(0,1.1),low:w===low});
});
dim.push({kind:part.kind,top:b[1],all:all});
});
[flip,low].forEach(function(w){picture([0,0,1920,360],div('inc-body',w),'<use href="#incEarth"/>');});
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
var hero=function(name,id){
var h=div('inc-hero',mid),bob=div('inc-bob',h),s=picture([-65,-125,130,205],bob,'<use href="#' + id + '"/>');
s.style.cssText=full;
cast[name]={el:h,hero:true};
return h;
};
var field=div('inc-field',behind),sea=div('inc-sea',behind),rings=[];
for(var i=0;i < 4;i++)picture([-100,-100,200,200],field,'<use href="#incField" stroke-width="' +(3 - i * .5)+ '"/>').setAttribute('preserveAspectRatio','none');
for(i=0;i < 10;i++){rings.push(picture([-104,-20,208,40],mid,'<use href="#incRing"' +(i % 2?'':' transform="scale(1 -1)"')+ '/>'));rings[i].setAttribute('class','inc-ring');}
var magneto=hero('magneto','incMagneto'),shang=hero('shang','incShang'),namor=hero('namor','incNamor');
var flow=div('',div('inc-flow',sea)),foam=picture([-8,-12,136,46],sea,'<use href="#incFoam"/>');
var chips=[];
if(!calm){
for(i=0;i < 60;i++)chips.push(div('inc-chip',mid));
falls.forEach(function(f){if(f.low&&f.upper){f.dust=div('inc-dust',low);f.spark=div('inc-spark',low);picture([-50,-50,100,100],f.spark,'<use href="#incSpark"/>');}});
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
var at=function(t,fn){if(t <=from){if(t > from - 2.5||!fn.brief)fn();}else timers.push(setTimeout(fn,(t - from)* 1000));};
var T=function(x,y,more){return{transform:'translate(' + x.toFixed(1)+ 'px,' + y.toFixed(1)+ 'px)' +(more||'')};};
var O=function(o){return{opacity:o};};
var OUT='cubic-bezier(.2,.7,.3,1)',IN='cubic-bezier(.5,0,.9,.5)',BOTH='cubic-bezier(.45,0,.4,1)';
var lay=function(){
anims.forEach(function(a){a.cancel();});anims=[];
var W=innerWidth,H=innerHeight,u=Math.max(W / WIDE,.42 * H / 490),sees=W / u,tall=(FOOT - TIP)* u;
inc.style.setProperty('--u',u);
var camAt=function(c){return -clamp(c - sees / 2,0,WIDE - sees)* u;},wide=sees > 1500,c1=wide?960:Math.max(613,sees / 2),x1=camAt(c1),x2=wide?x1:camAt(1440);
track(cam,[[45.2,T(x1,0),BOTH],[47.4,T(x2,0)]]);
var touch=H - 2 * tall,meet=H - tall,crush=600 * u;
var path=calm?[[0,-.05 * H]]:[[0,-(tall + 20)- touch],[1,-(tall + 20)- touch,OUT],[13.3,-.27 * H,BOTH],[17.5,-.2 * H],[22.6,-.17 * H,BOTH],[27.4,-.29 * H,BOTH],[33.4,-.17 * H],[35.6,-.15 * H,IN],[TOUCH,0]];
var press=[];
for(var t=TOUCH + .5;!calm&&t <=DARK;t +=.5)press.push([t,crush * Math.pow((t - TOUCH)/(DARK - TOUCH),1.3)]);
var both=path.concat(press);
track(high,both.map(function(k){return [k[0],T(0,touch +(k[1] > 0?.6:1)* k[1]),k[2]];}));
track(mid,both.map(function(k){return [k[0],T(0,meet +(k[1] > 0?.1:.5)* k[1]),k[2]];}));
track(behind,both.map(function(k){return [k[0],T(0,meet +(k[1] > 0?.1:.5)* k[1]),k[2]];}));
var size=old.a / u,start=T(old.e - x1,old.f + FOOT * old.d - H,' scale(' + size.toFixed(4)+ ')');
track(low,(calm?[[0,T(0,0,' scale(1)')]]:[[0,start,BOTH],[2.6,T(0,0,' scale(1)')],[TOUCH,T(0,0,' scale(1)')]]).concat(press.map(function(k){return [k[0],T(0,-.4 * k[1],' scale(1)')];})));
if(calm)track(high,[[1.5,O(0)],[5,O(1)]]);
falls.forEach(function(f){
var reach=2 *(f.top - TIP)* u,down=[[TOUCH,T(0,0)]],over=[[TOUCH,T(0,0,' rotate(0deg)')]],hit=0;
press.forEach(function(k){
var sink=Math.max(0,k[1] - reach)* f.give;
if(sink&&!hit)hit=k[0] - .5;
var p=hit?clamp((k[0] - hit - .5 - f.late)/ 4.5,0,1):0;
down.push([k[0],T(0,sink *(f.upper?.8:1))]);
over.push([k[0],T(f.turn * p * p * .5 * u,sink,' rotate(' +(f.turn * p * p).toFixed(2)+ 'deg)')]);
});
if(calm)return;
track(f.under,down);
if(f.low&&f.upper&&hit){
var spot='left:calc(var(--u) * ' + f.mid + 'px);top:calc(var(--u) * ' +(f.top - TOP)+ 'px)';
f.spark.style.cssText=f.dust.style.cssText=spot;
track(f.spark,[[hit,{opacity:0,transform:'scale(.2) rotate(0deg)'}],[hit + .12,{opacity:1,transform:'scale(1) rotate(12deg)'},'ease-out'],[hit + .8,{opacity:0,transform:'scale(1.5) rotate(30deg)'}]]);
track(f.dust,[[hit + .1,{opacity:0,transform:'scale(.25)'},'ease-out'],[hit + .9,{opacity:.9,transform:'scale(.9)'},'ease-out'],[hit + 4.2,{opacity:0,transform:'scale(1.9)'}]]);
}
if(f.upper){f.upper.style.transformOrigin='50% 100%';track(f.upper,over);}
});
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
var tallH=clamp(H * .2,118,190),wideH=tallH * 130 / 205,step=wide?W * .16:W * .3,X={magneto:W / 2 - step,shang:W / 2,namor:W / 2 + step};
var put=function(el,x,y,w,h){el.style.cssText +=';left:' +(x - w / 2)+ 'px;top:' +(y - h / 2)+ 'px;width:' + w + 'px;height:' + h + 'px';};
put(magneto,X.magneto,-tallH * .06,wideH,tallH);put(shang,X.shang,-tallH * .08,wideH,tallH);put(namor,X.namor,-tallH * .1,wideH,tallH);
var go=function(el,inn,off,a,b,c,d){
if(calm)return track(el,[[a,O(0)],[b,O(1)],[c,O(1)],[d,O(0)]]);
track(el,[[a,T(inn[0],inn[1],' rotate(' + inn[2] + 'deg)'),OUT],[b,T(0,0,' rotate(0deg)')],[c,T(0,0,' rotate(0deg)'),IN],[d,T(off[0],off[1],' rotate(' + off[2] + 'deg)')]]);
};
go(magneto,[-W * .5,-H * .5,-30],[-W * .7,-H * .35,-520],13.3,15,32.2,33.6);
go(shang,[W * .8,H * .1,24],[W * .3,H,400],17.8,19.4,39.3,40.6);
go(namor,[W * .1,H,0],[W * .08,H,160],20.8,22.3,35.5,36.8);
put(field,X.magneto,0,tallH * 3,H * 1.1);
list(field.children).forEach(function(s,i){var w=30 + i * 23;s.style.cssText='top:0;height:100%;left:' +(50 - w / 2)+ '%;width:' + w + '%';});
track(field,calm?[[15,O(0)],[16.6,O(.9)],[30.3,O(.9)],[31.5,O(0)]]:[[15,{opacity:.002,transform:'scaleX(.1)'},OUT],[16.6,{opacity:.9,transform:'scaleX(1)'}],[30.3,{opacity:1,transform:'scaleX(1)'}],[30.5,{opacity:.4,transform:'scaleX(1.1)'}],[30.8,{opacity:.9,transform:'scaleX(.8)'},'ease-out'],[31.5,{opacity:.002,transform:'scaleX(2.2)'}]]);
var seaW=tallH * 1.05,tile=Math.round(seaW * 200 / 120);
put(sea,X.namor,0,seaW,H * 1.3);
sea.style.setProperty('--tile',-tile + 'px');
foam.style.cssText='left:-6%;top:' + -seaW * .22 + 'px;width:112%;height:' + seaW * .38 + 'px';
flow.style.height=H * 1.3 + 2 * tile + 'px';
flow.innerHTML='';
for(var y=0;y < H * 1.3 + tile;y +=tile){
var wave=picture([0,0,120,200],flow,'<use href="#incSea"/>');
wave.setAttribute('preserveAspectRatio','none');
wave.style.cssText='left:0;width:100%;top:' + y + 'px;height:' + tile + 'px';
}
track(sea,calm?[[22.3,O(0)],[23.5,O(1)],[33.4,O(1)],[35,O(0)]]:[[22.2,T(0,H * 1.3),OUT],[24.4,T(0,0)],[33.2,T(0,0),IN],[35.2,T(0,H * 1.4)]]);
rings.forEach(function(r,i){
var k=i >> 1,side=i % 2?1:-1,w=tallH *(1.25 + .36 * k),a=19.4 + i * .13,gone=35.7 +(9 - i)* .37,off=side * tallH *(.5 + .16 * k)*(calm?.7:1);
put(r,X.shang,0,w,w * 40 / 208);
var big=T(0,off,' scale(1)');
track(r,calm?[[a,{opacity:0,transform:big.transform}],[a + 1,{opacity:1,transform:big.transform}],[gone,{opacity:1,transform:big.transform}],[gone + .3,{opacity:0,transform:big.transform}]]:[
[a,{opacity:0,transform:'translate(0px,' +(-tallH * .2)+ 'px) scale(.12)'},OUT],[a + .15,{opacity:1,transform:'translate(0px,' +(-tallH * .2)+ 'px) scale(.12)'},OUT],
[a + 1.5,{opacity:1,transform:big.transform},BOTH],[27.4,{opacity:1,transform:T(0,off * 1.22,' scale(1.12)').transform},BOTH],[34,{opacity:1,transform:T(0,off * .92,' scale(1)').transform}],
[gone,{opacity:1,transform:T(0,off * .86,' scale(1)').transform},'ease-out'],[gone + .3,{opacity:0,transform:T(0,off * .86,' scale(1.35)').transform}]]);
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
track(cast.bus.el,calm?[[0,T(b[1],0)]]:[[0,T(b[0],0,' rotate(0deg)'),OUT],[b[2],T(b[1],0,' rotate(0deg)')],[15.8,T(b[1],0,' rotate(0deg)'),BOTH],[17.2,T(b[1],-30 * u,' rotate(5deg)'),BOTH],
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
chips.forEach(function(c,i){
var early=i < 9,s=early?28 + i * 1.25:rand(TOUCH,48.5),size=rand(4,early?9:17),x=rand(0,W),y=early?-H * .22:rand(-40,40),way=!early&&i % 3===0?-1:1;
c.style.cssText='left:' + x + 'px;top:' + y + 'px;width:' + size + 'px;height:' + size * rand(.5,1.6)+ 'px;background:' + ['#3A3358','#2C4E8E','#FFD28C','#5B6A86','#8A5233'][i % 5];
track(c,[[s,{opacity:0,transform:'translate(0px,0px) rotate(0deg)'}],[s + .1,{opacity:1,transform:'translate(0px,' + 6 * way + 'px) rotate(20deg)'},IN],[s + 1.7,{opacity:1,transform:'translate(' + rand(-90,90)+ 'px,' + way * H * .5 + 'px) rotate(' + rand(200,700)+ 'deg)'}],[s + 1.75,{opacity:0,transform:'translate(0px,' + way * H * .5 + 'px)'}]]);
});
};
var turn=0;
var say=function(who,line,secs){
var a=cast[who],c=a.say||(a.say=div('callout',a.el)),p=c.firstChild||c.appendChild(document.createElement('p'));
p.textContent=typeof line==='string'?line:line[a.kind];
c.classList.remove('on');
a.el.style.zIndex=++turn;
var r=a.el.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
var x=a.hero?r.width / 2:(a.face[0] - a.box[0])/ a.box[2] * a.el.offsetWidth,y=a.hero?r.height * .1:(a.face[1] - a.box[1])/ a.box[3] * a.el.offsetHeight - 8;
if(r.left + x < 0||r.left + x > innerWidth)return;
var left=clamp(r.left + x - w / 2,8,innerWidth - w - 8)- r.left;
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
at(4,function(){hops.remove();inc.classList.add('inc-up');});
at(30.4,function(){inc.classList.add('inc-aside');});
at(36,function(){inc.classList.remove('inc-aside');});
LINES.forEach(function(l){var f=function(){say(l[2],l[3],l[1]);};f.brief=true;at(l[0],f);});
var out=function(p,t){
var set=function(on){return function(){p.all.forEach(function(e){e.classList.toggle('inc-out',on);});};};
at(t,set(true));at(t + .16,set(false));at(t + .5,set(true));
};
dim.filter(function(p){return p.kind==='tower';}).sort(function(a,b){return a.top - b.top;}).forEach(function(p,i){out(p,TOUCH + .3 + i * .48);});
dim.forEach(function(p){if(p.kind !=='tower')out(p,p.kind==='front'?45.4:46.4);});
out({all:[cast.bus.lamp,cast.train.lamp]},47.2);
at(DARK + .1,function(){view.remove();veil.remove();stop.remove();});
at(BACK,function(){
var again=document.createElement('button');
again.type='button';again.className='inc-again';again.textContent='Rebuild the world';
again.addEventListener('click',leave);
inc.appendChild(again);
again.focus({preventScroll:true});
});
};
})();
