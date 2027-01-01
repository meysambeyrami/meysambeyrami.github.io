/* Progressive enhancement only. Nothing here hides content: the pages read
   fine without it. Two jobs:
   1. the reading-progress line and the current section in the rail;
   2. the three-act electrical story in the left column (profile page), driven
      by scroll position, with a still, assembled version under reduced motion. */
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var ease = function (t) { return 1 - Math.pow(1 - t, 3); };

  /* ---------------- story engine ---------------- */
  function engine(step) {
    var parts = [].slice.call(step.querySelectorAll('[data-t0]')).map(function (el) {
      return {
        el: el,
        t0: parseFloat(el.getAttribute('data-t0')),
        t1: parseFloat(el.getAttribute('data-t1')),
        dx: parseFloat(el.getAttribute('data-dx') || 0),
        dy: parseFloat(el.getAttribute('data-dy') || 0),
        sc: parseFloat(el.getAttribute('data-sc') || 1),
        draw: el.classList.contains('s-draw')
      };
    });
    return function (t) {
      parts.forEach(function (p) {
        var e = clamp((t - p.t0) / Math.max(0.001, p.t1 - p.t0), 0, 1);
        var k = 1 - ease(e);
        if (p.draw) {
          p.el.style.strokeDasharray = '1';
          p.el.style.strokeDashoffset = String(k);
        } else {
          p.el.style.opacity = String(e);
        }
        if (p.dx || p.dy || p.sc !== 1) {
          p.el.style.transform = 'translate(' + (p.dx * k).toFixed(2) + 'px,' + (p.dy * k).toFixed(2) +
            'px) scale(' + (1 + (p.sc - 1) * k).toFixed(3) + ')';
        }
      });
      step.classList.toggle('is-live', t > 0.66);
    };
  }

  var panel = document.querySelector('[data-story]');
  var steps = panel ? [].slice.call(panel.querySelectorAll('.story-step')) : [];
  var engines = steps.map(engine);
  var hero = document.querySelector('.hero');

  /* the drawing follows the scroll through a short spring, so it glides
     instead of snapping to every wheel tick */
  var cur = { i: 0, t: 0 }, target = 0, raf = null;

  function tick() {
    raf = null;
    var d = target - cur.t;
    if (Math.abs(d) < 0.0015) {
      cur.t = target;
      if (engines[cur.i]) engines[cur.i](cur.t);
      return;
    }
    cur.t += d * 0.16;
    if (engines[cur.i]) engines[cur.i](cur.t);
    raf = requestAnimationFrame(tick);
  }

  function paintStory() {
    if (!panel || !panel.offsetParent) return;
    var start = hero ? hero.offsetTop + hero.offsetHeight : 0;
    var end = doc.scrollHeight - window.innerHeight;
    var p = clamp((window.scrollY - start) / Math.max(1, end - start), 0, 1);
    var i = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
    var t;
    if (i === 0) t = clamp(0.12 + p / 0.34 * 1.15, 0, 1);
    else if (i === 1) t = clamp((p - 0.34) / 0.33 * 1.15, 0, 1);
    else t = clamp((p - 0.67) / 0.33 * 1.15, 0, 1);
    steps.forEach(function (s, j) { s.classList.toggle('is-on', j === i); });
    if (reduce) { engines[i](1); return; }
    if (i !== cur.i) { cur.i = i; cur.t = 0; }
    target = t;
    if (raf === null) raf = requestAnimationFrame(tick);
  }

  /* stills that sit between sections on narrow screens */
  [].slice.call(document.querySelectorAll('[data-inline]')).forEach(function (fig) {
    var run = engine(fig);
    if (reduce || !('IntersectionObserver' in window)) { run(1); return; }
    run(0);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.disconnect();
        var t0 = null;
        (function frame(now) {
          if (t0 === null) t0 = now;
          var u = clamp((now - t0) / 1100, 0, 1);
          run(u);
          if (u < 1) requestAnimationFrame(frame);
        })(t0 = performance.now());
      });
    }, { threshold: 0.25 });
    io.observe(fig);
  });

  /* ---------------- progress line and section highlight ---------------- */
  var bar = document.getElementById('progress-bar');
  var toc = document.querySelector('.rail-toc') || document.querySelector('.rail-sections');
  var links = toc ? [].slice.call(toc.querySelectorAll('a')) : [];
  var pairs = links.map(function (a) {
    return { a: a, el: document.getElementById(a.getAttribute('href').slice(1)) };
  }).filter(function (p) { return p.el; });
  var ticking = false;

  function paint() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    if (bar) {
      var max = doc.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? Math.min(1, Math.max(0, y / max)) * 100 : 0).toFixed(2) + '%';
    }
    if (pairs.length) {
      var line = y + Math.min(220, window.innerHeight * 0.3);
      var current = null;
      pairs.forEach(function (p) {
        if (p.el.getBoundingClientRect().top + y <= line) current = p;
      });
      links.forEach(function (a) { a.classList.remove('is-active'); });
      if (current) current.a.classList.add('is-active');
    }
    paintStory();
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  paint();
})();
