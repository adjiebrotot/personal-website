/* Day and night, by the round button: the sun goes down behind the city, the colours change, the moon comes up and the
   lights go on one after another. And back. The styles are at the sky and at .lit in core.css; this only says when.
   turn(night): the sky at once to its night, for the incursion. */
var turn = (function (toDay, toNight) {
  var root = document.documentElement, btn = document.getElementById('themeBtn'), timer = 0, want;
  var shown = function () { return root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); };
  // The button says what a press will do, as on the blog and the tools.
  var label = function () { btn.title = want === 'dark' ? toDay : toNight; btn.setAttribute('aria-label', btn.title); };
  var stop = function () { clearTimeout(timer); timer = 0; root.classList.remove('dusk'); };
  var paint = function () { stop(); root.setAttribute('data-theme', want); };
  var fade = function () { if (document.startViewTransition) document.startViewTransition(paint).ready.catch(function () {}); else paint(); };
  want = shown(); label();
  btn.addEventListener('click', function () {
    want = want === 'dark' ? 'light' : 'dark';
    label();
    try { localStorage.setItem('www-theme', want); } catch (e) {}
    // Shared with the blog and the tools, so they open the same way.
    if (/(^|\.)adjiebrotots\.com$/.test(location.hostname)) {
      document.cookie = 'abt-theme=' + want + '; max-age=31536000; path=/; SameSite=Lax; domain=adjiebrotots.com' + (location.protocol === 'https:' ? '; Secure' : '');
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return paint();
    // Pressed again on the way down: it comes back up.
    if (timer && want === shown()) return stop();
    [].forEach.call(document.querySelectorAll('.lit'), function (l, i) { l.style.setProperty('--n', i * 7 % 10); });
    // Nobody waits for a sun that is scrolled away.
    if (document.querySelector('.sky').getBoundingClientRect().bottom < 200) return fade();
    root.classList.add('dusk');
    timer = setTimeout(fade, 1000);
  });
  return function () { want = 'dark'; paint(); label(); };
})(document.getElementById('themeBtn').dataset.day, document.getElementById('themeBtn').dataset.night);
