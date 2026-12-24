/* A drawing is one picture to the browser: move one light in it and all of it is painted again, every frame. So the
   things that move are dealt out onto thin sheets of their own, in the same order, and the city between them is
   painted once. The markup stays one whole picture for readers without a script, and for search engines. */
var layers = (function () {
  // Whole parts that travel or turn, and small bits that move inside a part that stands still.
  var MOVES = '.drift, .traffic, .ride, .fly, .hop, .plane, .bus, .train, .roo, .roo-wire, .virus, .stroll, .haul, .spin';
  var BITS = '.blink, .jet, .swan, .pulse, .ask, .rec, .charge, .hop, .flame-glow, .slew, .show, .chase, .sign, .wave', JOINTS = ', .spin, .rY, .wY';
  var list = function (x) { return [].slice.call(x); };
  // Does this element, or a drawing it reuses, hold any of these?
  var holds = function (el, sel, deep) {
    if (el.matches(sel) || el.querySelector(sel)) return true;
    return deep !== 3 && list(el.querySelectorAll('use')).concat(el.matches('use') ? el : []).some(function (u) {
      var t = document.getElementById((u.getAttribute('href') || '').slice(1));
      return t && holds(t, sel, (deep || 0) + 1);
    });
  };
  // Lift a bit out with empty copies of the groups around it, so it keeps its place, its size and its paint.
  var lift = function (el, root) {
    var out = el, up = [];
    for (var p = el.parentNode; p !== root; p = p.parentNode) up.push(p);
    up.forEach(function (g) { g = g.cloneNode(false); g.removeAttribute('id'); g.appendChild(out); out = g; });
    return out;
  };
  // A <use> can't move by itself without repainting what is around it: one that holds a moving part becomes a copy of it.
  var unpack = function (svg) {
    list(svg.querySelectorAll('use')).forEach(function (u) {
      if (u.closest('defs, symbol') || !holds(u, BITS + JOINTS)) return;
      var g = document.createElementNS(svg.namespaceURI, 'g'), t = document.getElementById(u.getAttribute('href').slice(1)).cloneNode(true);
      list(u.attributes).forEach(function (a) { if (a.name !== 'href') g.setAttribute(a.name, a.value); });
      t.removeAttribute('id');
      g.appendChild(t);
      u.parentNode.replaceChild(g, u);
    });
    // The originals are never painted, and an animation nobody paints runs on the main thread, 60 times a second.
    list(svg.querySelectorAll('defs')).forEach(function (d) { d.style.setProperty('--play', 'paused'); });
  };
  var deal = function (svg) {
    unpack(svg);
    var last = svg, moving = null, bits = [];
    var sheet = function (on) {
      var s = svg.cloneNode(false);
      s.removeAttribute('role'); s.removeAttribute('aria-label'); s.setAttribute('aria-hidden', 'true');
      last.parentNode.insertBefore(s, last.nextSibling);
      last = s; moving = on;
      return s;
    };
    list(svg.children).forEach(function (el) {
      if (el.matches('defs, title')) return;
      var on = el.matches(MOVES) || !!(!el.querySelector('.f-white, .f-grey, .s-wire') && el.querySelector('.spin'));
      if (moving === null) moving = on;
      if (on !== moving) { sheet(on); if (on) { bits.forEach(function (b) { last.appendChild(b); }); bits = []; } }
      if (last !== svg) last.appendChild(el);
      if (!on) list(el.querySelectorAll(BITS)).concat(el).forEach(function (b) {
        if (!b.matches(BITS) || b.parentNode.closest('defs, symbol, ' + BITS)) return;
        bits.push(lift(b, last));
      });
    });
    if (bits.length) { if (!moving) sheet(true); bits.forEach(function (b) { last.appendChild(b); }); }
  };
  deal.unpack = unpack;
  return deal;
})();
