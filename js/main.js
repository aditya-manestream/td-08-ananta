/* Ananta House, a Manestream demo site. Plain script; build.mjs only copies files.
   Signature moments: the time-of-day greeting, hero tabs, the "Every Morning Looks Different" sky,
   the pinned image stack, the navy map with pins, the line-drawn building with floors 02/03,
   and the pinned horizontal "02 Floor" scroll. */
(function () {
  'use strict';
  var d = document, w = window;
  var RM = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var G = w.gsap, ST = w.ScrollTrigger, Split = w.SplitText;
  if (G && ST) G.registerPlugin(ST); if (G && Split) G.registerPlugin(Split);
  var motion = !!(G && ST) && !RM;

  /* ---------- smooth scroll + anchors ---------- */
  var lenis = null;
  if (w.Lenis && !RM) {
    lenis = new w.Lenis({ lerp: 0.09 });
    if (G && ST) { lenis.on('scroll', ST.update); G.ticker.add(function (t) { lenis.raf(t * 1000); }); G.ticker.lagSmoothing(0); }
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id === '#') { e.preventDefault(); return; }
      var t = $(id); if (!t) return; e.preventDefault();
      if (lenis) lenis.scrollTo(t, { offset: -56, duration: 1.4 }); else t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
    });
  });
  var onScroll = [];
  var tick = function () { onScroll.forEach(function (f) { f(); }); };
  if (lenis) lenis.on('scroll', tick); else w.addEventListener('scroll', tick, { passive: true });
  w.addEventListener('resize', tick);
  function prog(el, a, b) { var r = el.getBoundingClientRect(), vh = w.innerHeight; a = a == null ? vh : a; b = b == null ? -r.height : b; return clamp((a - r.top) / (a - b || 1), 0, 1); }

  /* ---------- 1. greeting by time of day ---------- */
  var hr = new Date().getHours(), greet = hr < 12 ? 'Good Morning' : hr < 18 ? 'Good Afternoon' : 'Good Evening';
  $$('.js-greet').forEach(function (g) { g.textContent = greet; });
  var intro = $('.intro');
  if (intro) {
    if (lenis) lenis.stop();
    var done = function () { intro.remove(); if (lenis) lenis.start(); heroIn(); };
    if (motion) {
      var tl = G.timeline({ onComplete: done });
      tl.from('.intro__hi', { opacity: 0, y: 30, filter: 'blur(10px)', duration: 1.1, ease: 'power3.out' })
        .to('.intro__hi', { opacity: 0, y: -20, duration: 0.6, ease: 'power2.in' }, '+=0.9')
        .to(intro, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, '-=0.2');
    } else setTimeout(done, RM ? 600 : 1400);
  }
  function heroIn() {
    if (!motion) return;
    G.from('.hero__tabs button', { yPercent: 40, opacity: 0, stagger: 0.08, duration: 1.2, ease: 'expo.out' });
    G.from('.hero__title', { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', delay: 0.2 });
    G.from('.hero__cards > *', { y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out', delay: 0.3 });
  }

  /* ---------- 2. hero tabs: Building / View / Location ---------- */
  var tabs = $$('.hero__tabs button'), imgs = $$('.js-heroimg'), auto = null;
  function setTab(name) {
    tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.tab === name)); });
    imgs.forEach(function (i) { i.classList.toggle('is-on', i.dataset.tab === name); });
  }
  setTab('building');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () { clearInterval(auto); setTab(t.dataset.tab); });
    t.addEventListener('mouseenter', function () { if (w.matchMedia('(hover: hover)').matches) { clearInterval(auto); setTab(t.dataset.tab); } });
  });
  if (!RM) { var ti = 0; auto = setInterval(function () { ti = (ti + 1) % tabs.length; setTab(tabs[ti].dataset.tab); }, 5000); }

  /* ---------- 3. nav + mobile nav: active section ---------- */
  var navA = $$('.nav__links a, .mnav a');
  onScroll.push(function () {
    var cur = null;
    ['#building', '#view', '#location', '#floors', '#gallery'].forEach(function (id) { var s = $(id); if (s && s.getBoundingClientRect().top < w.innerHeight * 0.5) cur = id; });
    if ($('#contact').getBoundingClientRect().top < w.innerHeight * 0.5) cur = null;
    navA.forEach(function (a) { a.classList.toggle('is-on', a.getAttribute('href') === cur); });
  });

  /* ---------- 4. Every Morning Looks Different: the sky runs from dawn to night ---------- */
  var sky = $('.js-sky'), view = $('.morning__view'), hourEl = $('.js-hour'), ampm = $('.js-ampm'), winG = $('.js-wins');
  var KEYS = [ // hour, top colour, bottom colour
    [6, [138, 160, 196], [246, 196, 160]], [8, [143, 182, 220], [241, 220, 190]], [12, [110, 160, 214], [210, 228, 240]],
    [16, [120, 160, 205], [240, 214, 170]], [18, [80, 90, 150], [244, 150, 100]], [19.5, [40, 40, 90], [190, 90, 90]], [21, [12, 16, 40], [40, 36, 70]]];
  function mix(a, b, t) { return 'rgb(' + a.map(function (v, i) { return Math.round(lerp(v, b[i], t)); }).join(',') + ')'; }
  if (winG) { // windows in the skyline
    for (var k = 0; k < 140; k++) { var r = d.createElementNS('http://www.w3.org/2000/svg', 'rect'); var x = 20 + Math.random() * 1160, y = 230 + Math.random() * 160;
      r.setAttribute('x', x.toFixed(0)); r.setAttribute('y', y.toFixed(0)); r.setAttribute('width', 6); r.setAttribute('height', 9); r.setAttribute('data-t', (18 + Math.random() * 2.5).toFixed(2)); r.style.opacity = 0; winG.appendChild(r); }
  }
  var wins = winG ? $$('rect', winG) : [];
  function drawSky(p) {
    var h = lerp(6, 21, p), i = 0; while (i < KEYS.length - 2 && KEYS[i + 1][0] < h) i++;
    var a = KEYS[i], b = KEYS[i + 1], t = clamp((h - a[0]) / (b[0] - a[0]), 0, 1);
    sky.style.background = 'linear-gradient(' + mix(a[1], b[1], t) + ',' + mix(a[2], b[2], t) + ')';
    var hh = Math.floor(h), mm = Math.floor((h - hh) * 60 / 15) * 15, h12 = ((hh + 11) % 12) + 1;
    hourEl.textContent = h12 + ':' + (mm < 10 ? '0' : '') + mm; ampm.textContent = hh < 12 ? 'AM' : 'PM';
    wins.forEach(function (r2) { r2.style.opacity = h > +r2.getAttribute('data-t') ? 1 : 0; });
  }
  if (sky && view) { drawSky(0); onScroll.push(function () { drawSky(RM ? 0.15 : prog(view, 56, -(view.offsetHeight - w.innerHeight))); }); }

  /* ---------- 5. counters ---------- */
  $$('.js-count').forEach(function (el) {
    var to = +el.dataset.to, plain = el.dataset.plain, ran = false;
    var fmt = function (v) { return plain ? String(Math.round(v)) : Math.round(v).toLocaleString('en-IN'); };
    if (!('IntersectionObserver' in w) || RM) return;
    el.textContent = fmt(plain ? to - 60 : 0);
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting || ran) return; ran = true; if (io) io.disconnect();
      var from = plain ? to - 60 : 0, t0 = performance.now();
      (function f(t) { var q = clamp((t - t0) / 1800, 0, 1); el.textContent = fmt(lerp(from, to, 1 - Math.pow(1 - q, 4))); if (q < 1) requestAnimationFrame(f); })(t0); }); }, { threshold: 0.5 }); io.observe(el);
  });

  /* ---------- 6. pinned image stack with giant titles ---------- */
  var items = $$('.stack__item'), sList = $$('.stack__list li');
  if (motion && items.length) {
    G.set(items.slice(1), { yPercent: 100 });
    var stl = G.timeline({ scrollTrigger: { trigger: '.stack__pin', start: 'top top', end: '+=' + (items.length - 1) * 100 + '%', pin: true, scrub: 0.6,
      onUpdate: function (s) { var i = Math.round(s.progress * (items.length - 1)); sList.forEach(function (l, j) { l.classList.toggle('is-on', i === j); }); } } });
    items.slice(1).forEach(function (it, i) {
      stl.to(it, { yPercent: 0, ease: 'none' }, i).to(items[i], { scale: 0.92, ease: 'none' }, i)
         .from($('figcaption', it), { yPercent: 60, opacity: 0, ease: 'power2.out', duration: 0.6 }, i + 0.4);
    });
    G.from('.stack__huge', { xPercent: 8, ease: 'none', scrollTrigger: { trigger: '.stack__huge', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  /* ---------- 7. map: list and pins drive each other, the map pans ---------- */
  var mapG = $('.js-mapg'), mapBtns = $$('.map__list button'), pins = $$('.pin');
  function setPin(i) {
    mapBtns.forEach(function (b) { b.classList.toggle('is-on', +b.dataset.pin === i); });
    pins.forEach(function (p) { p.classList.toggle('is-on', +p.dataset.pin === i); });
    var m = /translate\(([\d.]+) ([\d.]+)\)/.exec(pins[i].getAttribute('transform'));
    if (m && mapG) mapG.style.transform = 'translate(' + (500 - +m[1]) * 0.5 + 'px,' + (350 - +m[2]) * 0.5 + 'px)';
  }
  mapBtns.forEach(function (b) { b.addEventListener('click', function () { setPin(+b.dataset.pin); }); b.addEventListener('mouseenter', function () { setPin(+b.dataset.pin); }); });
  pins.forEach(function (p) { p.addEventListener('click', function () { setPin(+p.dataset.pin); }); });

  /* ---------- 8. split headings (parade, floors) ---------- */
  if (motion && Split) {
    $$('.js-split').forEach(function (h) {
      var sp = new Split(h, { type: 'chars,lines', linesClass: 'ln' });
      $$('.ln', h).forEach(function (l) { l.style.overflow = 'hidden'; });
      G.from(sp.chars, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.018, scrollTrigger: { trigger: h, start: 'top 80%' } });
    });
    G.fromTo('.parade__img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.parade', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  /* ---------- 9. story paragraph lights up word by word ---------- */
  var story = $('.js-words');
  if (story) {
    story.innerHTML = story.textContent.trim().split(/\s+/).map(function (x) { return '<span class="w">' + x + '</span>'; }).join(' ');
    var ws = $$('.w', story);
    onScroll.push(function () { var p = prog(story, w.innerHeight * 0.85, w.innerHeight * 0.3 - story.offsetHeight); ws.forEach(function (s, i) { s.classList.toggle('on', i / ws.length < p); }); });
  }

  /* ---------- 10. line-drawn building, floors 02 and 03 coloured ---------- */
  var iso = $('.js-iso');
  if (iso) {
    var NS = 'http://www.w3.org/2000/svg', W = 230, D = 150, FH = 30, FL = 15;
    var P = function (x, y, z) { return (270 + (x - y) * 0.866).toFixed(1) + ',' + (470 + (x + y) * 0.5 * 0.9 - z).toFixed(1); };
    var poly = function (pts, cls) { var p = d.createElementNS(NS, 'polygon'); p.setAttribute('points', pts.join(' ')); if (cls) p.setAttribute('class', cls); return p; };
    for (var f = 0; f < FL; f++) {
      var z0 = f * FH, z1 = z0 + FH, g = d.createElementNS(NS, 'g'), fl = f + 1;
      g.setAttribute('class', 'fl' + (fl === 2 || fl === 3 ? ' fl--' + fl : '')); g.dataset.floor = fl;
      g.appendChild(poly([P(0, D, z0), P(W, D, z0), P(W, D, z1), P(0, D, z1)]));      // front-left face
      g.appendChild(poly([P(W, D, z0), P(W, 0, z0), P(W, 0, z1), P(W, D, z1)]));      // front-right face
      for (var m2 = 1; m2 < 8; m2++) { var l = d.createElementNS(NS, 'polyline'); l.setAttribute('points', [P(W * m2 / 8, D, z0), P(W * m2 / 8, D, z1)].join(' ')); g.appendChild(l); }
      for (var m3 = 1; m3 < 5; m3++) { var l2 = d.createElementNS(NS, 'polyline'); l2.setAttribute('points', [P(W, D * m3 / 5, z0), P(W, D * m3 / 5, z1)].join(' ')); g.appendChild(l2); }
      iso.appendChild(g);
    }
    iso.appendChild(poly([P(0, 0, FL * FH), P(W, 0, FL * FH), P(W, D, FL * FH), P(0, D, FL * FH)]));
    var lines = $$('polygon, polyline', iso);
    if (motion) {
      lines.forEach(function (l3) { l3.setAttribute('pathLength', 1); l3.style.strokeDasharray = 1; l3.style.strokeDashoffset = 1; });
      G.to(lines, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.004, scrollTrigger: { trigger: '.iso', start: 'top 70%' } });
    }
    $$('.icard').forEach(function (c) {
      c.addEventListener('mouseenter', function () { var n = +c.dataset.floor; $$('.fl--2, .fl--3', iso).forEach(function (g2) { g2.classList.toggle('dim', n && +g2.dataset.floor !== n); }); });
      c.addEventListener('mouseleave', function () { $$('.fl', iso).forEach(function (g2) { g2.classList.remove('dim'); }); });
    });
  }

  /* ---------- 11. floor cards: tabs and thumbnail lightbox ---------- */
  $$('.spec').forEach(function (sp) {
    var bs = $$('.spec__tabs button', sp), ps = $$('.spec__pane', sp);
    bs.forEach(function (b) { b.addEventListener('click', function () { bs.forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); ps.forEach(function (p) { p.hidden = p.dataset.p !== b.dataset.t; }); }); });
    $$('.spec__thumbs i', sp).forEach(function (t) {
      t.tabIndex = 0; t.setAttribute('role', 'button'); t.setAttribute('aria-label', 'Enlarge photo');
      var open = function () { var lb = d.createElement('div'); lb.className = 'lightbox'; lb.innerHTML = '<i class="ph" style="' + t.getAttribute('style') + '"></i>'; d.body.appendChild(lb);
        if (motion) G.from(lb.firstChild, { scale: 0.85, opacity: 0, duration: 0.6, ease: 'expo.out' });
        var close = function () { lb.remove(); d.removeEventListener('keydown', esc); }; var esc = function (e) { if (e.key === 'Escape') close(); };
        lb.addEventListener('click', close); d.addEventListener('keydown', esc); };
      t.addEventListener('click', open); t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
  });

  /* ---------- 12. pinned horizontal "02 Floor" with floating photos ---------- */
  if (motion && w.matchMedia('(min-width: 901px)').matches) {
    $$('.hscroll').forEach(function (h) {
      var tr = $('.hscroll__track', h);
      var dist = function () { return Math.max(0, tr.scrollWidth - w.innerWidth); };
      var tw = G.to(tr, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: h, start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 0.5, invalidateOnRefresh: true } });
      $$('.hscroll__ph', h).forEach(function (ph, i) { G.fromTo(ph, { y: (i % 2 ? -1 : 1) * 80 }, { y: (i % 2 ? 1 : -1) * 80, ease: 'none', scrollTrigger: { trigger: ph, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } }); });
    });
  }

  /* ---------- 13. gallery scales in, closing word rises ---------- */
  if (motion) {
    $$('.g').forEach(function (g) { G.fromTo(g, { scale: 0.72, opacity: 0.4 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: g, start: 'top bottom', end: 'top 45%', scrub: true } }); });
    G.from('.closing__word', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.closing', start: 'top 80%', end: 'bottom bottom', scrub: true } });
  }

  /* ---------- 14. contact form: demo site, nothing is sent ---------- */
  var form = $('.foot__form');
  if (form) form.addEventListener('submit', function (e) { e.preventDefault(); $('.foot__note', form).textContent = 'This is a demo site, so nothing was sent.'; });

  tick();
})();
