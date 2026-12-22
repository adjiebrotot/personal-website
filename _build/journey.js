/* The about pages' script, the same in both languages: things rise as they come in, the train or the bus rides with
   the reader, the line map keeps count, and the flight to Perth follows the scroll. */
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var all = function (q, el) { return [].slice.call((el || document).querySelectorAll(q)); };
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  var watch = function (els, opt, fn) {
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { fn(el, true); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { fn(e.target, e.isIntersecting, io); }); }, opt);
    els.forEach(function (el) { io.observe(el); });
  };
  watch(all('.rise'), { rootMargin: '0px 0px -12% 0px' }, function (el, on, io) {
    if (on) { el.classList.add('in'); if (io) io.unobserve(el); }
  });

  /* Only what is on screen moves, and a view is dealt into sheets (layers.js) shortly before it is first seen. */
  var map = document.getElementById('map');
  if (!still) layers.unpack(map.querySelector('svg') || map);
  if (!still) watch(all('.view > svg'), { rootMargin: '600px' }, function (svg, on, io) {
    if (on) { layers(svg); if (io) io.unobserve(svg); }
  });
  watch(all('.view').concat(map, all('.hero')), { rootMargin: '80px' }, function (el, on) { el.classList.toggle('live', on); });

  /* What the reader rides crosses each view while they scroll past it: a train in at the left and out at the right, or
     the other way for a .back one. data-len is its length, in the drawing's units. */
  var rides = all('.ride').map(function (g) {
    return { g: g, view: g.closest('.view, .end'), len: +g.dataset.len || 580, back: g.matches('.back'), tall: g.ownerSVGElement.viewBox.baseVal.height };
  });
  function ride(r) {
    var b = r.view.getBoundingClientRect(), end = r.view.classList.contains('end');
    if (b.bottom < -60 || b.top > innerHeight + 60) return;
    var half = innerWidth / 2 / (b.height / r.tall), way = 2 * half + r.len + 20;
    var p = still ? .5 : end ? clamp((innerHeight - b.top) / (b.height + 90)) * .62 : clamp((innerHeight - b.top) / (innerHeight + b.height));
    var x = r.back ? 810 + half - way * p : 800 - half - r.len + way * p;
    return function () { r.g.style.transform = 'translateX(' + x.toFixed(1) + 'px)'; };
  }

  /* The line map: --at runs 0 to 1, one quarter for each leg. The train pulls in as a stop reaches the top of the
     screen (where its link lands); the name lights up a little sooner, once the stop is what the reader is looking at. */
  var line = document.querySelector('.line'), links = all('a', line), stops = all('.stop'), shown = -1;
  function where() {
    var n = stops.length - 1, at = 0, now = 0, tops = stops.map(function (s) { return s.getBoundingClientRect().top; });
    tops.forEach(function (t, i) {
      if (t < innerHeight * .45) now = i;
      if (t < 80) at = i < n ? i + clamp((80 - t) / (tops[i + 1] - t)) : n;
    });
    return function () {
      line.style.setProperty('--at', (at / n).toFixed(4));
      if (now !== shown) links.forEach(function (a, i) {
        a.classList.toggle('been', i <= now);
        if (i === now) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
      });
      shown = now;
    };
  }

  /* Jakarta to Perth: the plane flies as far as the reader has scrolled, and a heart waits at the other end. */
  var route = map.querySelector('.route-on'), jet = map.querySelector('.jet-on'), len = route.getTotalLength(), flown = -1;
  route.style.strokeDasharray = len + ' ' + len;
  function fly() {
    var b = map.getBoundingClientRect(), p = still ? 1 : clamp((innerHeight * .8 - b.top) / (innerHeight * .75));
    if (p === flown) return;
    flown = p;
    var e = p < .5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p), at = len * e;
    var a = route.getPointAtLength(Math.max(0, at - 1)), z = route.getPointAtLength(Math.min(len, at + 1)), c = route.getPointAtLength(at);
    return function () {
      jet.setAttribute('transform', 'translate(' + c.x.toFixed(1) + ' ' + c.y.toFixed(1) + ') rotate(' + (Math.atan2(z.y - a.y, z.x - a.x) * 180 / Math.PI).toFixed(1) + ')');
      route.style.strokeDashoffset = (len - at).toFixed(1);
      map.classList.toggle('landed', p > .97);
    };
  }

  var queued = false;
  // Everything is measured first and moved after, so the page is laid out once a frame at most.
  function update() { queued = false; rides.map(ride).concat(where(), fly()).forEach(function (go) { if (go) go(); }); }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('load', queue);
  update();
})();
