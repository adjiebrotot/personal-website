/* The incursion: another universe comes down on this one, three heroes try to stop it, and they can't.

   A homepage egg, set to "The End of the World" (the-end-of-the-world.mid, played here note by note). Nothing of it is on
   the page: index.html fetches this one file, assets/incursion.js, on the first press of the button. python3 _build/core.py
   makes that file from this one, incursion.css, art/heroes.svg and the song. Edit those, never the copy.

   How it moves: the page's own city is dealt into parts, once for each world: the towers one by one (each in two pieces,
   for when it breaks) and what stands behind and in front of them. Every part is its own small picture, painted once. After that
   only transform and opacity change, in animations that all share one clock (seconds of the song), so the crash costs a
   phone no more than a scroll. Nothing measures or paints per frame.

   incursion(page): page.wrap is the scene, page.button the one that was pressed, page.sound an AudioContext or null,
   page.night() turns the lights on, page.hold(on) hushes the page's own callouts. page.from starts it that many seconds
   in (for looking at one moment while working on it). */
var incursion = (function () {
  var CSS = '@css', ART = '@art', SONG = '@song';
  var NS = 'http://www.w3.org/2000/svg';
  // Seconds of the song: they touch, all is dark, the way back shows.
  var TOUCH = 40, DARK = 51, BACK = 52.8, END = 54;
  // A drawing's frame is 1920 by 490 units, its foot at y 600; the highest thing in it is the tip of Wisma 46, at 108.
  var WIDE = 1920, FOOT = 600, TOP = 110, TIP = 108;

  var list = function (x) { return [].slice.call(x); };
  var rand = function (lo, hi) { return lo + Math.random() * (hi - lo); };
  var clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
  var div = function (cls, into) { var d = document.createElement('div'); d.className = cls; if (into) into.appendChild(d); return d; };
  var picture = function (box, into, inner) {
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', box.join(' '));
    if (inner) s.innerHTML = inner;
    if (into) into.appendChild(s);
    return s;
  };

  /* ── The song ─────────────────────────────────────────────────────── */
  // The notes of a MIDI file: [start, length, pitch, loudness, channel], in seconds. One tempo, which is all this song has.
  var notes = function (file) {
    var b = atob(file), at = 14, out = [], beat = .5, div = b.charCodeAt(12) << 8 | b.charCodeAt(13);
    var byte = function () { return b.charCodeAt(at++); };
    var count = function () { var v = 0, c; do { c = byte(); v = v << 7 | c & 127; } while (c > 127); return v; };
    while (at < b.length) {
      at += 4;
      var size = byte() * 16777216 + (byte() << 16) + (byte() << 8) + byte(), end = at + size, tick = 0, state = 0, on = {};
      while (at < end) {
        tick += count();
        if (b.charCodeAt(at) > 127) state = byte();
        var kind = state >> 4;
        if (state === 255) {
          var type = byte(), len = count();
          if (type === 81) beat = (b.charCodeAt(at) << 16 | b.charCodeAt(at + 1) << 8 | b.charCodeAt(at + 2)) / 1e6;
          at += len;
        } else if (state >= 240) at += count();
        else {
          var p = byte(), v = kind === 12 || kind === 13 ? 0 : byte();
          if (kind === 9 && v) on[p] = [tick, 0, p, v, state & 15];
          else if ((kind === 8 || kind === 9) && on[p]) { on[p][1] = tick - on[p][0]; out.push(on[p]); on[p] = null; }
        }
      }
      at = end;
    }
    return out.map(function (n) { return [n[0] / div * beat, n[1] / div * beat, n[2], n[3] / 127, n[4]]; });
  };
  // An old electric piano in an empty room: one soft voice a note, and an echo.
  var play = function (ctx, from) {
    var out = ctx.createGain(), soft = ctx.createBiquadFilter(), echo = ctx.createDelay(1), back = ctx.createGain();
    var wave = ctx.createPeriodicWave(new Float32Array([0, 0, 0, 0, 0, 0]), new Float32Array([0, 1, .34, .16, .05, .03]));
    var zero = ctx.currentTime + .06 - from;
    soft.type = 'lowpass'; soft.frequency.value = 3200;
    echo.delayTime.value = .31; back.gain.value = .26; out.gain.value = .5;
    soft.connect(out); soft.connect(echo); echo.connect(back); back.connect(echo); back.connect(out); out.connect(ctx.destination);
    notes(SONG).forEach(function (n) {
      var t = zero + n[0], ring = n[1] + (n[4] ? .5 : 1.1), loud = n[3] * n[3] * (n[4] ? .3 : .52);
      if (n[0] < from) return;
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.setPeriodicWave(wave); o.frequency.value = 440 * Math.pow(2, (n[2] - 69) / 12);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud, t + .012); g.gain.exponentialRampToValueAtTime(loud * .4, t + .4); g.gain.exponentialRampToValueAtTime(.0004, t + ring);
      o.connect(g); g.connect(soft); o.start(t); o.stop(t + ring + .02);
    });
    return function () {
      out.gain.setValueAtTime(out.gain.value, ctx.currentTime); out.gain.linearRampToValueAtTime(0, ctx.currentTime + .4);
      setTimeout(function () { ctx.close(); }, 500);
    };
  };

  /* ── The city, in parts ───────────────────────────────────────────── */
  // What the page has dealt onto sheets (layers.js) comes back in its own order: the vehicles left out, and the small
  // lights and jets that were lifted off their towers too.
  var LEFT = 'defs, title, .plane, .bus, .train, .roo, .roo-wire', LIFTED = '.blink, .jet, .swan, .flame-glow';
  var survey = function (wrap) {
    var sheets = list(wrap.querySelectorAll('.scene')), dealt = sheets.length > 1, parts = [], front = null, last;
    var add = function (kind, el, b) {
      var p = kind === 'front' ? front : last && last.kind === kind && kind !== 'tower' ? last : null;
      if (!p) { p = { kind: kind, els: [], box: [1e4, 1e4, -1e4, -1e4] }; if (kind === 'front') front = p; else { parts.push(p); last = p; } }
      p.els.push(el);
      p.box = [Math.min(p.box[0], b[0]), Math.min(p.box[1], b[1]), Math.max(p.box[2], b[2]), Math.max(p.box[3], b[3])];
    };
    var standing = false;
    sheets.forEach(function (svg) {
      var m = svg.getScreenCTM();
      list(svg.children).forEach(function (el) {
        if (el.matches(LEFT) || dealt && !el.querySelector('.spin') && (el.matches(LIFTED) || el.querySelector(LIFTED))) return;
        var r = el.getBoundingClientRect();
        var b = [(r.left - m.e) / m.a - 2, (r.top - m.f) / m.d - 2, (r.right - m.e) / m.a + 2, (r.bottom - m.f) / m.d + 2];
        var tall = el.tagName === 'g' && b[3] - b[1] > 120 && b[1] < 345 && (b[3] > 465 && b[3] < 495 || el.querySelector('.spin'));
        if (tall) standing = true;
        // The towers in the haze, one part for each city; behind the first tower stays behind, the rest goes in front.
        var haze = el.matches('.f-far, .f-far2, [fill="url(#hazeG)"]');
        add(tall ? 'tower' : haze ? (b[0] < 1000 ? 'far' : 'far2') : standing ? 'front' : 'back', el, b);
      });
    });
    if (front) parts.push(front);
    parts.forEach(function (p) { p.box[0] = Math.max(-30, p.box[0]); p.box[2] = Math.min(WIDE + 30, p.box[2]); p.box[3] = Math.min(FOOT, p.box[3]); });
    return parts;
  };
  var copy = function (els) {
    return els.map(function (el) {
      var c = el.cloneNode(true);
      [c].concat(list(c.querySelectorAll('[id]'))).forEach(function (e) { e.removeAttribute('id'); });
      return c;
    });
  };
  // One part of the city as its own picture, in its place. rip is where it breaks: a row of heights, left to right.
  var cut = function (part, into, rip, upper) {
    var b = part.box, y0 = b[1], y1 = b[3];
    if (rip) { if (upper) y1 = Math.max.apply(null, rip) + 1; else y0 = Math.min.apply(null, rip) - 3; }
    var s = picture([b[0], y0, b[2] - b[0], y1 - y0], into), px = function (v) { return 'calc(var(--u) * ' + v.toFixed(2) + 'px)'; };
    s.setAttribute('class', 'inc-part');
    s.style.cssText = 'left:' + px(b[0]) + ';top:' + px(y0 - TOP) + ';width:' + px(b[2] - b[0]) + ';height:' + px(y1 - y0);
    if (rip) {
      // The lower piece reaches a little up behind the upper one, so the break doesn't show before it breaks.
      var edge = rip.map(function (y, i) { return (i / (rip.length - 1) * 100).toFixed(1) + '% ' + ((y - (upper ? 0 : 2) - y0) / (y1 - y0) * 100).toFixed(2) + '%'; });
      s.style.clipPath = 'polygon(' + (upper ? '100% 0,0 0,' : '100% 100%,0 100%,') + edge.join(',') + ')';
    }
    copy(part.els).forEach(function (c) { s.appendChild(c); });
    return s;
  };

  /* ── Who says what ────────────────────────────────────────────────── */
  // [second, for how long, who, line]. A line can differ with the vehicle that happens to be on the page.
  var LINES = [
    [4.6, 2.8, 'roo', 'Is this an incursion?'],
    [7.6, 2.8, 'train', 'Is this the end of the world?'],
    [10.6, 2.8, 'bus', 'I still need to work tomorrow, I guess?'],
    [14.8, 2.3, 'magneto', 'Two Earths, four poles. I can hold this.'],
    [17.2, 2.4, 'bus', { tpBus: 'Oi, mate! I\'m made of steel!', tj: 'Woi, bos! I\'m made of steel!', tram: 'Oi! My flat white is floating!' }],
    [19.6, 2.2, 'shang', 'Ten rings, one job.'],
    [22.3, 2, 'namor', 'Imperius Rex!'],
    [24.8, 2.6, 'roo', 'It\'s working! Nobody sneeze.'],
    [28, 2.4, 'train', { tpTrain: 'Mate, why is it coming back?', cr: 'Aiya, why is it coming back?', n700: 'Ano... why is it coming back?' }],
    [30.4, 1.9, 'magneto', 'Wrong polarity!'],
    [33.2, 2.4, 'namor', 'Out of water. Typical Perth summer.'],
    [35.9, 3, 'shang', 'Nine rings... eight... seven...'],
    [39, 2.4, 'roo', 'This was not in Adjie\'s base case.'],
    [41.6, 1.9, 'bus', 'So... no work tomorrow?'],
    [43.4, 2, 'train', 'This service terminates here. So does everything.'],
    [45.8, 2.4, 'roo', 'See you in the next universe, mate.']
  ];
  // Where a vehicle's nose is, and its eyes, on each one's own drawing.
  var NOSE = { tpBus: 0, tj: 0, tram: 0, tpTrain: 563, cr: 806, n700: 811 };
  var EYES = { tpBus: [11, 3], tj: [12, 3], tram: [14, 3], tpTrain: [549, 2], cr: [756, 2], n700: [764, 4] };

  return function (page) {
    var root = document.documentElement, wrap = page.wrap, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var from = page.from || 0, timers = [], anims = [], hush = null, over = false;
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    /* Everything is measured on the page as it stands, before it goes. */
    page.hold(true);
    page.night();
    var city = survey(wrap), old = wrap.querySelector('.scene').getScreenCTM();
    var where = function (sel) { var e = document.querySelector(sel); return (e.getBoundingClientRect().left - old.e) / old.a; };
    var shown = function (sel) { return document.querySelector(sel + ' .kind:not([display])'); };
    var shift = function (sel) { var t = getComputedStyle(document.querySelector(sel)).transform; return t && t !== 'none' ? new DOMMatrix(t).e : 0; };
    var seen = [-old.e / old.a, (innerWidth - old.e) / old.a];

    var inc = div('inc');
    inc.setAttribute('role', 'dialog'); inc.setAttribute('aria-modal', 'true'); inc.setAttribute('aria-label', 'Incursion: another universe comes down on Jakarta and Perth');
    inc.innerHTML = '<svg width="0" height="0" aria-hidden="true"><defs>' + ART + '</defs></svg>';
    var veil = div('inc-veil', inc), view = div('inc-view', inc), behind = div('inc-mid', view), cam = div('inc-cam', view), mid = div('inc-mid', view);
    [veil, view].forEach(function (e) { e.setAttribute('aria-hidden', 'true'); });
    var rift = div('inc-rift', behind);

    /* Two worlds: the same parts twice, one hung upside down. The towers of a pair fall opposite ways, through each other. */
    var high = div('inc-world inc-high', cam), low = div('inc-world inc-low', cam), flip = div('inc-flip', high), falls = [], dim = [];
    city.forEach(function (part) {
      var b = part.box, h = b[3] - b[1], rip = null, lean = Math.random() < .5 ? -1 : 1, turn = rand(26, 50), all = [];
      if (part.kind === 'tower' && !calm) {
        rip = [];
        for (var i = 0, at = b[1] + h * rand(.4, .56), n = 6; i <= n; i++) rip.push(at + (i % 2 ? rand(3, 8) : rand(-8, -3)));
      }
      [flip, low].forEach(function (w) {
        var under = cut(part, w, rip, false), upper = rip ? cut(part, w, rip, true) : null;
        all.push(under);
        if (upper) all.push(upper);
        if (part.kind !== 'back' && part.kind !== 'front') falls.push({ top: b[1] + 2, mid: (b[0] + b[2]) / 2, under: under, upper: upper, turn: (w === low ? lean : -lean) * turn * rand(.6, 1.2), give: rand(.24, .42), late: rand(0, 1.1), low: w === low });
      });
      dim.push({ kind: part.kind, top: b[1], all: all });
    });
    [flip, low].forEach(function (w) { picture([0, 0, 1920, 360], div('inc-body', w), '<use href="#incEarth"/>'); });

    /* The kangaroo, the bus and the train (whichever are on the page) stop where they can see it, and look up. */
    var cast = {};
    var actor = function (name, box, x, y) {
      var a = div('inc-part inc-' + name, low);
      a.style.cssText = 'left:0;top:calc(var(--u) * ' + (y + box[1] - TOP) + 'px);width:calc(var(--u) * ' + box[2] + 'px);height:calc(var(--u) * ' + box[3] + 'px)';
      cast[name] = { el: a, box: box, x: x };
      return a;
    };
    var full = 'position:absolute;inset:0;width:100%;height:100%';
    ['bus', 'train'].forEach(function (name) {
      var kind = shown('.' + name), k = kind.getAttribute('data-k'), b = kind.getBBox(), box = [b.x - 6, -20, b.width + 12, b.height + b.y + 24], e = EYES[k];
      var a = actor(name, box, shift('.' + name), name === 'bus' ? 480 : 515), s = picture(box, a), c = copy([kind])[0];
      c.setAttribute('class', '');
      s.style.cssText = full;
      s.appendChild(c);
      var eyes = picture(box, a, '<g transform="translate(' + e + ')"><use href="#incEyes"/><g class="inc-look"><circle cx="-5" r="2.300" fill="#14203A"/><circle cx="5" r="2.300" fill="#14203A"/></g></g>');
      eyes.style.cssText = full;
      cast[name].kind = k; cast[name].nose = NOSE[k]; cast[name].eyes = eyes; cast[name].face = e; cast[name].lamp = s;
    });
    var roo = actor('roo', [-30, -58, 70, 62], (seen[0] + seen[1]) / 2, 482), hops = picture([-30, -58, 70, 62], roo, '<use href="#rooHop" class="f-copper"/>');
    var sits = picture([-30, -58, 70, 62], roo, '<g class="f-copper"><use href="#rT"/><use href="#rB"/><use href="#rN" transform="rotate(-38 18 -33.5)"/><use href="#rK"/><use href="#rF"/><g class="seam"><use href="#rA"/><use href="#rH"/></g></g>');
    hops.style.cssText = sits.style.cssText = full;
    var rooAt = where('.roo-fur') + 30;
    cast.roo.x = rooAt > seen[0] && rooAt < seen[1] ? rooAt : seen[0] - 40;
    cast.roo.face = [20, -46];

    /* The three. Each hangs in a box of its own round the line where the worlds would meet. */
    var hero = function (name, id) {
      var h = div('inc-hero', mid), bob = div('inc-bob', h), s = picture([-65, -125, 130, 205], bob, '<use href="#' + id + '"/>');
      s.style.cssText = full;
      cast[name] = { el: h, hero: true };
      return h;
    };
    var field = div('inc-field', behind), sea = div('inc-sea', behind), rings = [];
    for (var i = 0; i < 4; i++) picture([-100, -100, 200, 200], field, '<use href="#incField" stroke-width="' + (3 - i * .5) + '"/>').setAttribute('preserveAspectRatio', 'none');
    for (i = 0; i < 10; i++) { rings.push(picture([-104, -20, 208, 40], mid, '<use href="#incRing"' + (i % 2 ? '' : ' transform="scale(1 -1)"') + '/>')); rings[i].setAttribute('class', 'inc-ring'); }
    var magneto = hero('magneto', 'incMagneto'), shang = hero('shang', 'incShang'), namor = hero('namor', 'incNamor');
    var flow = div('', div('inc-flow', sea)), foam = picture([-8, -12, 136, 46], sea, '<use href="#incFoam"/>');

    var chips = [];
    if (!calm) {
      for (i = 0; i < 60; i++) chips.push(div('inc-chip', mid));
      falls.forEach(function (f) { if (f.low && f.upper) { f.dust = div('inc-dust', low); f.spark = div('inc-spark', low); picture([-50, -50, 100, 100], f.spark, '<use href="#incSpark"/>'); } });
    }

    var stop = document.createElement('button');
    stop.type = 'button'; stop.className = 'theme-btn inc-stop';
    stop.setAttribute('aria-label', 'Stop the incursion'); stop.title = 'Stop the incursion';
    stop.innerHTML = '<svg style="position:static" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    inc.appendChild(stop);
    var black = div('inc-black', inc);

    /* ── The clock ── */
    var zero = 0;
    var now = function () { return (document.timeline.currentTime - zero) / 1000; };
    // One animation: [second of the song, frame, easing towards the next]. Before and after it, the thing stays as it is there.
    var track = function (el, keys) {
      if (!keys[1]) keys = [keys[0], [keys[0][0] + 1, keys[0][1]]];
      var t0 = keys[0][0], long = keys[keys.length - 1][0] - t0;
      var a = el.animate(keys.map(function (k) {
        var o = { offset: (k[0] - t0) / long, easing: k[2] || 'linear' };
        for (var p in k[1]) o[p] = k[1][p];
        return o;
      }), { duration: long * 1000, fill: 'both' });
      a.startTime = zero + t0 * 1000;
      anims.push(a);
    };
    var at = function (t, fn) { if (t <= from) { if (t > from - 2.5 || !fn.brief) fn(); } else timers.push(setTimeout(fn, (t - from) * 1000)); };
    var T = function (x, y, more) { return { transform: 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)' + (more || '') }; };
    var O = function (o) { return { opacity: o }; };
    var OUT = 'cubic-bezier(.2,.7,.3,1)', IN = 'cubic-bezier(.5,0,.9,.5)', BOTH = 'cubic-bezier(.45,0,.4,1)';

    /* Where everything is at every second, for this window. Turning a phone runs it again and the clock carries on. */
    var lay = function () {
      anims.forEach(function (a) { a.cancel(); }); anims = [];
      var W = innerWidth, H = innerHeight, u = Math.max(W / WIDE, .42 * H / 490), sees = W / u, tall = (FOOT - TIP) * u;
      inc.style.setProperty('--u', u);
      // A narrow window looks at the middle of Jakarta and the wind farm, then at Perth for the end.
      var camAt = function (c) { return -clamp(c - sees / 2, 0, WIDE - sees) * u; }, wide = sees > 1500, c1 = wide ? 960 : Math.max(613, sees / 2), x1 = camAt(c1), x2 = wide ? x1 : camAt(1440);
      track(cam, [[45.2, T(x1, 0), BOTH], [47.4, T(x2, 0)]]);

      /* The two worlds. close(t) is how far past touching they are, in pixels: under 0 there is still sky between them. */
      var touch = H - 2 * tall, meet = H - tall, crush = 600 * u;
      var path = calm ? [[0, -.05 * H]] : [[0, -(tall + 20) - touch], [1, -(tall + 20) - touch, OUT], [13.3, -.27 * H, BOTH], [17.5, -.2 * H], [22.6, -.17 * H, BOTH], [27.4, -.29 * H, BOTH], [33.4, -.17 * H], [35.6, -.15 * H, IN], [TOUCH, 0]];
      var press = [];
      for (var t = TOUCH + .5; !calm && t <= DARK; t += .5) press.push([t, crush * Math.pow((t - TOUCH) / (DARK - TOUCH), 1.3)]);
      var both = path.concat(press);
      track(high, both.map(function (k) { return [k[0], T(0, touch + (k[1] > 0 ? .6 : 1) * k[1]), k[2]]; }));
      track(mid, both.map(function (k) { return [k[0], T(0, meet + (k[1] > 0 ? .1 : .5) * k[1]), k[2]]; }));
      track(behind, both.map(function (k) { return [k[0], T(0, meet + (k[1] > 0 ? .1 : .5) * k[1]), k[2]]; }));
      // Ours starts exactly where the page had it, comes to the foot of the window, and is pushed up at the end.
      var size = old.a / u, start = T(old.e - x1, old.f + FOOT * old.d - H, ' scale(' + size.toFixed(4) + ')');
      track(low, (calm ? [[0, T(0, 0, ' scale(1)')]] : [[0, start, BOTH], [2.6, T(0, 0, ' scale(1)')], [TOUCH, T(0, 0, ' scale(1)')]]).concat(press.map(function (k) { return [k[0], T(0, -.4 * k[1], ' scale(1)')]; })));
      if (calm) track(high, [[1.5, O(0)], [5, O(1)]]);

      /* A tower gives way once its double leans on it: both are driven into the ground, but less than they are pushed, so they
         go through each other, and then the top half topples. Where they hit there are sparks, and dust after. */
      falls.forEach(function (f) {
        var reach = 2 * (f.top - TIP) * u, down = [[TOUCH, T(0, 0)]], over = [[TOUCH, T(0, 0, ' rotate(0deg)')]], hit = 0;
        press.forEach(function (k) {
          var sink = Math.max(0, k[1] - reach) * f.give;
          if (sink && !hit) hit = k[0] - .5;
          var p = hit ? clamp((k[0] - hit - .5 - f.late) / 4.5, 0, 1) : 0;
          down.push([k[0], T(0, sink * (f.upper ? .8 : 1))]);
          over.push([k[0], T(f.turn * p * p * .5 * u, sink, ' rotate(' + (f.turn * p * p).toFixed(2) + 'deg)')]);
        });
        if (calm) return;
        track(f.under, down);
        if (f.low && f.upper && hit) {
          var spot = 'left:calc(var(--u) * ' + f.mid + 'px);top:calc(var(--u) * ' + (f.top - TOP) + 'px)';
          f.spark.style.cssText = f.dust.style.cssText = spot;
          track(f.spark, [[hit, { opacity: 0, transform: 'scale(.2) rotate(0deg)' }], [hit + .12, { opacity: 1, transform: 'scale(1) rotate(12deg)' }, 'ease-out'], [hit + .8, { opacity: 0, transform: 'scale(1.5) rotate(30deg)' }]]);
          track(f.dust, [[hit + .1, { opacity: 0, transform: 'scale(.25)' }, 'ease-out'], [hit + .9, { opacity: .9, transform: 'scale(.9)' }, 'ease-out'], [hit + 4.2, { opacity: 0, transform: 'scale(1.9)' }]]);
        }
        if (f.upper) { f.upper.style.transformOrigin = '50% 100%'; track(f.upper, over); }
      });

      /* The ground shakes when the heroes let go, and all through the crash. */
      if (!calm) {
        var quake = [[0, T(0, 0)], [27, T(0, 0)]];
        for (t = 27.4; t < DARK; t += .11) {
          var by = t < TOUCH - 1 ? 1.4 : Math.min(9, 2.5 + (t - TOUCH) * .8);
          quake.push([t, T(rand(-by, by), rand(-by, by))]);
        }
        quake.push([DARK, T(0, 0)]);
        track(view, quake);
      }
      track(veil, [[1, O(0)], [13, O(.42)], [22.6, O(.5)], [27.4, O(.26)], [33, O(.6)], [TOUCH, O(1)]]);
      track(rift, [[36, O(0)], [TOUCH + .4, O(1)], [47, O(.75)]]);
      track(black, [[49, O(0), 'ease-in'], [DARK, O(1)]]);

      /* The heroes: tall is one of them, standing. */
      var tallH = clamp(H * .2, 118, 190), wideH = tallH * 130 / 205, step = wide ? W * .16 : W * .3, X = { magneto: W / 2 - step, shang: W / 2, namor: W / 2 + step };
      var put = function (el, x, y, w, h) { el.style.cssText += ';left:' + (x - w / 2) + 'px;top:' + (y - h / 2) + 'px;width:' + w + 'px;height:' + h + 'px'; };
      put(magneto, X.magneto, -tallH * .06, wideH, tallH); put(shang, X.shang, -tallH * .08, wideH, tallH); put(namor, X.namor, -tallH * .1, wideH, tallH);
      var go = function (el, inn, off, a, b, c, d) {
        if (calm) return track(el, [[a, O(0)], [b, O(1)], [c, O(1)], [d, O(0)]]);
        track(el, [[a, T(inn[0], inn[1], ' rotate(' + inn[2] + 'deg)'), OUT], [b, T(0, 0, ' rotate(0deg)')], [c, T(0, 0, ' rotate(0deg)'), IN], [d, T(off[0], off[1], ' rotate(' + off[2] + 'deg)')]]);
      };
      go(magneto, [-W * .5, -H * .5, -30], [-W * .7, -H * .35, -520], 13.3, 15, 32.2, 33.6);
      go(shang, [W * .8, H * .1, 24], [W * .3, H, 400], 17.8, 19.4, 39.3, 40.6);
      go(namor, [W * .1, H, 0], [W * .08, H, 160], 20.8, 22.3, 35.5, 36.8);

      // Magneto's: lines from pole to pole, until they snap. They reach behind both skylines.
      put(field, X.magneto, 0, tallH * 3, H * 1.1);
      list(field.children).forEach(function (s, i) { var w = 30 + i * 23; s.style.cssText = 'top:0;height:100%;left:' + (50 - w / 2) + '%;width:' + w + '%'; });
      // (Never quite 0: a loop inside something at opacity 0 falls back to the main thread.)
      track(field, calm ? [[15, O(0)], [16.6, O(.9)], [30.3, O(.9)], [31.5, O(0)]] : [[15, { opacity: .002, transform: 'scaleX(.1)' }, OUT], [16.6, { opacity: .9, transform: 'scaleX(1)' }], [30.3, { opacity: 1, transform: 'scaleX(1)' }], [30.5, { opacity: .4, transform: 'scaleX(1.1)' }], [30.8, { opacity: .9, transform: 'scaleX(.8)' }, 'ease-out'], [31.5, { opacity: .002, transform: 'scaleX(2.2)' }]]);

      // Namor's: the sea, up out of the ground behind the city and into the other one.
      var seaW = tallH * 1.05, tile = Math.round(seaW * 200 / 120);
      put(sea, X.namor, 0, seaW, H * 1.3);
      sea.style.setProperty('--tile', -tile + 'px');
      foam.style.cssText = 'left:-6%;top:' + -seaW * .22 + 'px;width:112%;height:' + seaW * .38 + 'px';
      flow.style.height = H * 1.3 + 2 * tile + 'px';
      flow.innerHTML = '';
      for (var y = 0; y < H * 1.3 + tile; y += tile) {
        var wave = picture([0, 0, 120, 200], flow, '<use href="#incSea"/>');
        wave.setAttribute('preserveAspectRatio', 'none');
        wave.style.cssText = 'left:0;width:100%;top:' + y + 'px;height:' + tile + 'px';
      }
      track(sea, calm ? [[22.3, O(0)], [23.5, O(1)], [33.4, O(1)], [35, O(0)]] : [[22.2, T(0, H * 1.3), OUT], [24.4, T(0, 0)], [33.2, T(0, 0), IN], [35.2, T(0, H * 1.4)]]);

      // Shang-Chi's: ten rings, off his arms and out into two walls, then gone one at a time.
      rings.forEach(function (r, i) {
        var k = i >> 1, side = i % 2 ? 1 : -1, w = tallH * (1.25 + .36 * k), a = 19.4 + i * .13, gone = 35.7 + (9 - i) * .37, off = side * tallH * (.5 + .16 * k) * (calm ? .7 : 1);
        put(r, X.shang, 0, w, w * 40 / 208);
        var big = T(0, off, ' scale(1)');
        track(r, calm ? [[a, { opacity: 0, transform: big.transform }], [a + 1, { opacity: 1, transform: big.transform }], [gone, { opacity: 1, transform: big.transform }], [gone + .3, { opacity: 0, transform: big.transform }]] : [
          [a, { opacity: 0, transform: 'translate(0px,' + (-tallH * .2) + 'px) scale(.12)' }, OUT], [a + .15, { opacity: 1, transform: 'translate(0px,' + (-tallH * .2) + 'px) scale(.12)' }, OUT],
          [a + 1.5, { opacity: 1, transform: big.transform }, BOTH], [27.4, { opacity: 1, transform: T(0, off * 1.22, ' scale(1.12)').transform }, BOTH], [34, { opacity: 1, transform: T(0, off * .92, ' scale(1)').transform }],
          [gone, { opacity: 1, transform: T(0, off * .86, ' scale(1)').transform }, 'ease-out'], [gone + .3, { opacity: 0, transform: T(0, off * .86, ' scale(1.35)').transform }]]);
      });

      /* The audience. They pull up at a mark where the window can see them; one that is off the picture drives in. */
      var half = sees / 2, near = clamp(half / 283, 1, 2.2);
      var park = function (a, dir, mark) {
        var nose = a.x + a.nose, room = (mark - nose) * dir, inside = Math.abs(nose - c1) < half - 40 && room < 0 && room > -160;
        if (room > 900 || room < 0 && !inside) nose = c1 - dir * (half + 60);
        else if (inside) mark = nose + dir * 40;
        var x0 = (nose - a.nose + a.box[0]) * u, x = (mark - a.nose + a.box[0]) * u, stops = clamp(Math.abs(mark - nose) / 200, 1.4, 3.6);
        a.stops = stops;
        return [x0, x, stops];
      };
      var b = park(cast.bus, -1, c1 - 180 * near), tr = park(cast.train, 1, c1 + 190 * near);
      // The bus is steel: while Magneto pulls, it hangs in the air.
      track(cast.bus.el, calm ? [[0, T(b[1], 0)]] : [[0, T(b[0], 0, ' rotate(0deg)'), OUT], [b[2], T(b[1], 0, ' rotate(0deg)')], [15.8, T(b[1], 0, ' rotate(0deg)'), BOTH], [17.2, T(b[1], -30 * u, ' rotate(5deg)'), BOTH],
        [20, T(b[1], -24 * u, ' rotate(-4deg)'), BOTH], [23.5, T(b[1], -32 * u, ' rotate(4deg)'), BOTH], [27, T(b[1], -25 * u, ' rotate(-3deg)'), BOTH], [30.4, T(b[1], -30 * u, ' rotate(3deg)'), IN], [30.9, T(b[1], 0, ' rotate(0deg)'), 'ease-out'], [31.1, T(b[1], -5 * u, ' rotate(0deg)'), 'ease-in'], [31.3, T(b[1], 0, ' rotate(0deg)')]]);
      track(cast.train.el, calm ? [[0, T(tr[1], 0)]] : [[0, T(tr[0], 0), OUT], [tr[2], T(tr[1], 0)]]);
      ['bus', 'train'].forEach(function (n) {
        var a = cast[n], s = a.stops, e = a.face;
        a.eyes.style.transformOrigin = (e[0] - a.box[0]) / a.box[2] * 100 + '% ' + (e[1] - a.box[1]) / a.box[3] * 100 + '%';
        track(a.eyes, calm ? [[0, O(1)]] : [[s, { transform: 'scale(0)' }, 'cubic-bezier(.3,1.6,.5,1)'], [s + .35, { transform: 'scale(1)' }]]);
      });
      var r0 = (cast.roo.x - 30) * u, r1 = (c1 + 20 - 30) * u, land = calm ? 0 : clamp(Math.ceil(Math.abs(r1 - r0) / u / 95 / .6) * .6, 1.2, 3.6);
      cast.roo.back = r1 < r0;
      hops.style.transform = r1 < r0 ? 'scaleX(-1)' : '';
      track(roo, calm ? [[0, T(r1, 0)]] : [[0, T(r0, 0)], [land, T(r1, 0)]]);
      track(hops, [[land - .01, O(calm ? 0 : 1)], [land, O(0)]]);
      track(sits, [[land - .01, O(calm ? 1 : 0)], [land, O(1)]]);

      /* What comes off. Bits fall from the other world as soon as it is close, and from both once they touch. */
      chips.forEach(function (c, i) {
        var early = i < 9, s = early ? 28 + i * 1.25 : rand(TOUCH, 48.5), size = rand(4, early ? 9 : 17), x = rand(0, W), y = early ? -H * .22 : rand(-40, 40), way = !early && i % 3 === 0 ? -1 : 1;
        c.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + size + 'px;height:' + size * rand(.5, 1.6) + 'px;background:' + ['#3A3358', '#2C4E8E', '#FFD28C', '#5B6A86', '#8A5233'][i % 5];
        track(c, [[s, { opacity: 0, transform: 'translate(0px,0px) rotate(0deg)' }], [s + .1, { opacity: 1, transform: 'translate(0px,' + 6 * way + 'px) rotate(20deg)' }, IN], [s + 1.7, { opacity: 1, transform: 'translate(' + rand(-90, 90) + 'px,' + way * H * .5 + 'px) rotate(' + rand(200, 700) + 'deg)' }], [s + 1.75, { opacity: 0, transform: 'translate(0px,' + way * H * .5 + 'px)' }]]);
      });
    };

    /* Speech: one bubble a speaker, measured when it opens. Whoever talks is standing (or floating) still. */
    var turn = 0;
    var say = function (who, line, secs) {
      var a = cast[who], c = a.say || (a.say = div('callout', a.el)), p = c.firstChild || c.appendChild(document.createElement('p'));
      p.textContent = typeof line === 'string' ? line : line[a.kind];
      c.classList.remove('on');
      // Whoever speaks last stands in front.
      a.el.style.zIndex = ++turn;
      var r = a.el.getBoundingClientRect(), w = p.offsetWidth, h = p.offsetHeight;
      var x = a.hero ? r.width / 2 : (a.face[0] - a.box[0]) / a.box[2] * a.el.offsetWidth, y = a.hero ? r.height * .1 : (a.face[1] - a.box[1]) / a.box[3] * a.el.offsetHeight - 8;
      if (r.left + x < 0 || r.left + x > innerWidth) return;
      var left = clamp(r.left + x - w / 2, 8, innerWidth - w - 8) - r.left;
      p.style.setProperty('--tail', clamp(x - left, 14, w - 14) + 'px');
      c.style.transform = 'translate(' + left + 'px,' + (y - h - 8) + 'px)';
      p.getBoundingClientRect();
      c.classList.add('on');
      timers.push(setTimeout(function () { c.classList.remove('on'); }, secs * 1000));
    };

    /* ── The end, one way or the other ── */
    var rest = list(document.body.children);
    var turned = 0, resized = function () { clearTimeout(turned); turned = setTimeout(lay, 200); };
    var keys = function (e) { if (e.key === 'Escape') leave(); };
    // Back to the page. The black (or, when it was stopped, the scene) fades over the city lighting up again.
    var leave = function () {
      if (over) return;
      over = true;
      timers.forEach(clearTimeout);
      clearTimeout(turned); removeEventListener('resize', resized); removeEventListener('keydown', keys);
      if (hush) hush();
      rest.forEach(function (e) { e.inert = false; });
      root.classList.remove('inc-on', 'inc-gone'); root.classList.add('inc-back');
      page.hold(false);
      inc.style.pointerEvents = 'none';
      inc.animate([{ opacity: 1 }, { opacity: 0 }], { duration: calm ? 300 : 1300, easing: 'ease-in-out', fill: 'both' });
      page.button.focus({ preventScroll: true });
      setTimeout(function () { inc.remove(); }, 1350);
      setTimeout(function () { root.classList.remove('inc-back'); style.remove(); }, 2100);
    };
    stop.addEventListener('click', leave);
    addEventListener('keydown', keys);
    addEventListener('resize', resized);

    document.body.appendChild(inc);
    rest.forEach(function (e) { e.inert = true; });
    root.classList.add('inc-on');
    scrollTo(0, 0);
    stop.focus({ preventScroll: true });
    zero = document.timeline.currentTime - from * 1000;
    if (page.sound) try { hush = play(page.sound, from); } catch (e) { hush = null; }
    lay();

    at(.8, function () { root.classList.add('inc-gone'); });
    // They look up once they have stopped, and at each other when it starts to go wrong. The hop is over by then.
    at(4, function () { hops.remove(); inc.classList.add('inc-up'); });
    at(30.4, function () { inc.classList.add('inc-aside'); });
    at(36, function () { inc.classList.remove('inc-aside'); });
    LINES.forEach(function (l) { var f = function () { say(l[2], l[3], l[1]); }; f.brief = true; at(l[0], f); });
    /* The lights: tower by tower from the tallest, a flicker and out, both worlds at once; then the streets, then the haze. */
    var out = function (p, t) {
      var set = function (on) { return function () { p.all.forEach(function (e) { e.classList.toggle('inc-out', on); }); }; };
      at(t, set(true)); at(t + .16, set(false)); at(t + .5, set(true));
    };
    dim.filter(function (p) { return p.kind === 'tower'; }).sort(function (a, b) { return a.top - b.top; }).forEach(function (p, i) { out(p, TOUCH + .3 + i * .48); });
    dim.forEach(function (p) { if (p.kind !== 'tower') out(p, p.kind === 'front' ? 45.4 : 46.4); });
    out({ all: [cast.bus.lamp, cast.train.lamp] }, 47.2);
    // Pitch black. Everything goes but the one way back.
    at(DARK + .1, function () { view.remove(); veil.remove(); stop.remove(); });
    at(BACK, function () {
      var again = document.createElement('button');
      again.type = 'button'; again.className = 'inc-again'; again.textContent = 'Rebuild the world';
      again.addEventListener('click', leave);
      inc.appendChild(again);
      again.focus({ preventScroll: true });
    });
  };
})();
