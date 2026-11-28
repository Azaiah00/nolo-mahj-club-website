/* The Nolo Mahj Club — interactions & scroll motion */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var motion = hasGsap && !reduce;
  if (!motion) document.documentElement.classList.add('no-motion');

  /* ---------- Explorer tiles (built before render) ---------- */
  var EXPLORER = [
    ['d1', '1 Dot', 'Dots (also called circles) run 1 to 9, four of each. This is the biggest one in the set.'],
    ['d5', '5 Dot', 'Count the circles to read a Dot. Simple, right? Bams and Craks are next.'],
    ['b1', '1 Bam', 'Surprise: the 1 Bam is usually a bird, not a bamboo stick. Players call it the bird bam.'],
    ['b6', '6 Bam', 'Bams (bamboo) run 1 to 9. Their partner dragon is the Green Dragon.'],
    ['c1', '1 Crak', 'Craks show a Chinese numeral above the character for ten thousand. The small number helps.'],
    ['c7', '7 Crak', 'Craks run 1 to 9, four of each. Their partner dragon is the Red Dragon.'],
    ['wE', 'East Wind', 'Four Winds: North, East, West and South. East is also the dealer, who starts with 14 tiles.'],
    ['red', 'Red Dragon', 'Dragons come in red, green and white. Red goes with Craks.'],
    ['green', 'Green Dragon', 'Goes with Bams. The character is linked with prosperity.'],
    ['soap', 'Soap', 'The White Dragon goes with Dots and doubles as a zero, like in the 2026 hands.'],
    ['f', 'Flower', 'Eight Flowers per set. On this site, every Flower wears the Tennessee iris.'],
    ['j', 'Joker', 'Eight wild tiles. Use them in groups of three or more, never in a pair or as a single.']
  ];
  var grid = $('#flip-grid');
  if (grid) {
    grid.innerHTML = EXPLORER.map(function (t) {
      return '<button class="flip" type="button" aria-pressed="false" aria-label="' + t[1] + ' tile. Tap to learn about it.">' +
        '<span class="flip-inner"><span class="flip-face"><span class="tile" data-tile="' + t[0] + '"></span></span>' +
        '<span class="flip-face flip-back"><b>' + t[1] + '</b><span>' + t[2] + '</span></span></span></button>';
    }).join('');
    grid.insertAdjacentHTML('afterend', '<p class="flip-hint">Tap any tile to flip it. Tap again to flip it back.</p>');
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('.flip'); if (!b) return;
      var on = b.classList.toggle('is-flipped');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* ---------- Wall ---------- */
  var wall = $('#wall');
  if (wall) { var w = ''; for (var i = 0; i < 18; i++) w += '<span class="tile" data-tile="back"></span>'; wall.innerHTML = w; }

  /* ---------- Events ---------- */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function parse(d) { var p = d.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var BADGE = { free: ['badge badge--free', 'Free'], tickets: ['badge', 'Tickets'], soon: ['badge badge--soon', 'Coming soon'] };
  function icon(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var list = $('#event-list'), pastList = $('#past-list');
  if (list && window.NOLO_EVENTS) {
    var upcoming = [], past = (window.NOLO_PAST || []).slice();
    window.NOLO_EVENTS.forEach(function (ev) {
      if (ev.date && ev.weekly) {
        var d = parse(ev.date), end = ev.until ? parse(ev.until) : null;
        while (d < today) d.setDate(d.getDate() + 7);
        if (end && d > end) return;
        ev = Object.assign({}, ev, { date: d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') });
      }
      if (ev.date && parse(ev.date) < today) past.unshift({ date: ev.date, title: ev.title, place: ev.venue });
      else upcoming.push(ev);
    });
    list.innerHTML = upcoming.map(function (ev) {
      var dateBlock;
      if (ev.date) {
        var d = parse(ev.date);
        dateBlock = '<div class="event-date"><small>' + MONTHS[d.getMonth()] + '</small><b>' + d.getDate() + '</b><em>' + DAYS[d.getDay()] + '</em></div>';
      } else {
        dateBlock = '<div class="event-date is-tbd"><small>' + esc(ev.dateTop || '') + '</small><b>' + esc(ev.dateLabel || 'Soon') + '</b></div>';
      }
      var b = BADGE[ev.badge] || BADGE.tickets;
      var cta = ev.cta.type === 'link'
        ? '<a class="btn btn--sm btn--ghost" href="' + esc(ev.cta.href) + '" target="_blank" rel="noopener">' + esc(ev.cta.label) + '</a>'
        : '<a class="btn btn--sm" href="#book" data-pkg="' + esc(ev.cta.pkg) + '">' + esc(ev.cta.label) + '</a>';
      return '<article class="event" data-reveal>' + dateBlock +
        '<div><span class="' + b[0] + '">' + b[1] + '</span><h3>' + esc(ev.title) + '</h3>' +
        '<div class="event-info"><span>' + icon('i-pin') + esc(ev.venue) + '</span><span>' + icon('i-clock') + esc(ev.time) + '</span><span>' + icon('i-sparkle') + esc(ev.price) + '</span>' +
        (ev.recurring ? '<span>' + icon('i-calendar') + esc(ev.recurring) + '</span>' : '') + '</div>' +
        '<p>' + esc(ev.blurb) + '</p></div>' + cta + '</article>';
    }).join('');
    if (pastList) pastList.innerHTML = past.slice(0, 5).map(function (p) {
      var d = parse(p.date);
      return '<li><time datetime="' + p.date + '">' + MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear() + '</time><b>' + esc(p.title) + '</b><span>' + esc(p.place) + '</span></li>';
    }).join('');
  }

  /* ---------- Render every tile on the page ---------- */
  window.NoloTiles.renderAll();

  /* ---------- Booking prefill ---------- */
  var select = $('#f-exp');
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-pkg]'); if (!a || !select) return;
    var v = a.getAttribute('data-pkg');
    Array.prototype.forEach.call(select.options, function (o) { if (o.value === v || o.text === v) select.value = o.value; });
    select.classList.add('is-prefilled');
    setTimeout(function () { var n = $('#f-name'); if (n && window.innerWidth > 900) n.focus({ preventScroll: true }); }, 700);
  });

  /* ---------- Header & mobile menu ---------- */
  var header = $('.site-header'), toggle = $('.menu-toggle'), mobileBar = $('#mobile-bar');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 30);
    if (mobileBar) {
      var book = $('#book').getBoundingClientRect();
      var inBook = book.top < window.innerHeight && book.bottom > 0;
      mobileBar.classList.toggle('is-visible', y > window.innerHeight * 0.6 && !inBook);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toggle.addEventListener('click', function () {
    var open = document.body.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('.nav-links a').forEach(function (a) { a.addEventListener('click', function () { document.body.classList.remove('menu-open'); toggle.setAttribute('aria-expanded', 'false'); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) toggle.click(); });

  // active nav link
  var links = $$('.nav-links a[href^="#"]:not(.btn)');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['experiences', 'corporate', 'events', 'learn', 'about', 'faq'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- Quiz ---------- */
  var RESULTS = {
    lesson: ['b1', 'Beginner Mahjong Lesson', 'Grab a seat at our next public lesson. Three hours, all materials, and you will leave playing real hands. Bring a friend and learn together.', 'Beginner Lesson'],
    party: ['red', 'Private Mahj Party', 'Kendria brings the whole table to you: sets, racks, mats and cards. A lesson plus guided play, built around your crew.', 'Private Mahj Party'],
    kids: ['d2', 'Mamas & Minis', 'A playful family night using Mini Mahjer, the kid-friendly version of the game. Perfect for ages 6 and up.', 'Mamas & Minis'],
    celebrate: ['j', 'Celebration', 'Birthdays, showers and bachelorettes: a themed mahj party your guests will talk about for months.', 'Celebration'],
    team: ['wE', 'Corporate & Team Mahj', 'Team building, holiday parties, client nights or a friendly office tournament. We bring everything, teach from zero and scale tables to your headcount.', 'Corporate & Team'],
    cause: ['green', 'Mahj for a Cause', 'Turn game night into a fundraiser. We run the play, help line up a venue and sponsors, and you raise the money.', 'Mahj for a Cause']
  };
  var quiz = $('#quiz');
  if (quiz) {
    var answers = [], steps = $$('.quiz-step', quiz), bars = $$('.quiz-progress i', quiz), result = $('.quiz-result', quiz);
    function show(n) {
      steps.forEach(function (s, i) { s.classList.toggle('is-active', i === n); });
      bars.forEach(function (b, i) { b.classList.toggle('on', i <= n); });
      result.classList.toggle('is-active', n === 3);
    }
    function pick() {
      var a0 = answers[0], a1 = answers[1], a2 = answers[2];
      if (a1 === 'cause') return 'cause';
      if (a0 === 'team') return 'team';
      if (a0 === 'kids') return 'kids';
      if (a1 === 'celebrate') return 'celebrate';
      if (a2 === 'office') return 'team';
      if (a0 === 'crew' || a2 === 'home') return 'party';
      return 'lesson';
    }
    quiz.addEventListener('click', function (e) {
      var opt = e.target.closest('.quiz-opt'); if (!opt) return;
      var step = +opt.closest('.quiz-step').dataset.step;
      answers[step] = opt.dataset.v;
      if (step < 2) { show(step + 1); return; }
      var r = RESULTS[pick()], t = $('#quiz-tile');
      t.dataset.tile = r[0]; t.removeAttribute('data-rendered'); window.NoloTiles.renderAll(result);
      $('#quiz-name').textContent = r[1]; $('#quiz-why').textContent = r[2];
      $('#quiz-book').setAttribute('data-pkg', r[3]);
      show(3);
      if (motion) gsap.fromTo(t, { rotationY: 90, y: -10 }, { rotationY: 0, y: 0, duration: .7, ease: 'back.out(2)' });
    });
    $('#quiz-restart').addEventListener('click', function () { answers = []; show(0); });
  }

  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  if (!motion) return;

  /* =========================================================
     Scroll motion (GSAP + ScrollTrigger)
     ========================================================= */
  gsap.registerPlugin(ScrollTrigger);

  // Hero intro
  var intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro.from('.hero h1 .line > span', { yPercent: 110, duration: 1, stagger: .12 })
    .from('[data-hero]', { y: 24, opacity: 0, duration: .8, stagger: .1 }, '-=.6')
    .from('.hero-mat', { scale: .85, rotation: -12, opacity: 0, duration: 1.1, ease: 'expo.out' }, 0.1)
    .from('.hero-badge', { scale: .6, rotation: -40, opacity: 0, duration: 1.2, ease: 'back.out(1.4)' }, 0.35)
    .from('.rack-tiles .tile', { y: -260, rotation: function () { return gsap.utils.random(-50, 50); }, opacity: 0, duration: .9, stagger: .05, ease: 'bounce.out' }, 0.55)
    .from('.rack-base, .rack-lip', { y: 30, opacity: 0, duration: .6, stagger: .08 }, 0.5)
    .from('.scatter', { scale: 0, rotation: function () { return gsap.utils.random(-90, 90); }, duration: .8, stagger: .08, ease: 'back.out(2)' }, 0.9)
    .from('.hero-note', { y: 20, opacity: 0, duration: .6 }, 1.4);

  // Hero parallax as you scroll away
  $$('.scatter').forEach(function (el) {
    var f = +el.dataset.float || 6;
    gsap.to(el, { yPercent: f * 14, rotation: f * 2.5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  });
  gsap.to('.hero-badge', { rotation: 30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.rack-tiles .tile', { y: function (i) { return -(i % 2 ? 10 : 22); }, ease: 'none', stagger: .02, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Generic reveals
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%', once: true,
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: .9, stagger: .1, ease: 'power3.out', overwrite: true }); }
  });

  // Stat counters
  $$('[data-count]').forEach(function (el) {
    var end = +el.dataset.count, o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: function () {
      gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: function () { el.textContent = Math.round(o.v); } });
    } });
    el.textContent = '0';
  });

  // Lesson steps progress line + step highlight
  gsap.to('.lesson-track .progress-line', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.lesson-steps', start: 'top 65%', end: 'bottom 60%', scrub: true } });
  $$('[data-step-item]').forEach(function (li) {
    gsap.from(li, { opacity: .25, x: 18, duration: .6, scrollTrigger: { trigger: li, start: 'top 72%', toggleActions: 'play none none reverse' } });
  });

  // The wall builds
  gsap.from('#wall .tile', {
    y: -80, opacity: 0, rotation: function () { return gsap.utils.random(-25, 25); }, stagger: { each: .05, from: 'start' }, ease: 'power2.out',
    scrollTrigger: { trigger: '.wall-card', start: 'top 80%', end: 'top 25%', scrub: 1 }
  });
  gsap.from('#wall-hand .tile', {
    rotationY: 90, opacity: 0, stagger: .06, duration: .5, ease: 'back.out(2)',
    scrollTrigger: { trigger: '#wall-hand', start: 'top 85%', toggleActions: 'play none none reverse' }
  });

  // Tile explorer deal-in
  gsap.from('#flip-grid .flip', {
    y: 60, rotation: function () { return gsap.utils.random(-14, 14); }, opacity: 0, stagger: { each: .05, from: 'random' }, duration: .8, ease: 'back.out(1.6)',
    scrollTrigger: { trigger: '#flip-grid', start: 'top 85%', once: true }
  });

  // Story timeline line
  gsap.to('.timeline .tl-line', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 80%', end: 'bottom 55%', scrub: true } });

  // Experience tile wiggle on enter
  gsap.from('.exp-top .tile', { rotation: -30, y: -20, opacity: 0, stagger: .08, duration: .8, ease: 'back.out(2)', scrollTrigger: { trigger: '.exp-grid', start: 'top 80%', once: true } });

  // Corporate scoreboard bars fill in
  gsap.from('.sb-bar i', { scaleX: 0, duration: 1.2, stagger: .15, ease: 'power3.out', scrollTrigger: { trigger: '.scoreboard', start: 'top 75%', once: true } });
  gsap.from('.sb-hand .tile', { y: -40, opacity: 0, rotation: function () { return gsap.utils.random(-30, 30); }, stagger: .06, duration: .7, ease: 'back.out(2)', scrollTrigger: { trigger: '.sb-hand', start: 'top 90%', once: true } });
  gsap.from('.corp-card .tile', { rotation: -25, y: -16, opacity: 0, stagger: .1, duration: .8, ease: 'back.out(2)', scrollTrigger: { trigger: '.corp-formats', start: 'top 82%', once: true } });

  // Floating tiles near About photo
  gsap.to('.about-float--a', { y: -40, rotation: 22, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.to('.about-float--b', { y: 40, rotation: -24, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.cause-card .tile', { y: -60, rotation: 60, opacity: 0, duration: 1, ease: 'bounce.out', scrollTrigger: { trigger: '.cause-card', start: 'top 80%', once: true } });

  /* ---------- The Charleston ---------- */
  var table = $('.table');
  if (table) {
    var seats = ['s', 'e', 'n', 'w'];
    var ANG = { s: 0, e: -90, n: 180, w: 90 };
    var groups = {}; seats.forEach(function (s) { groups[s] = $('.pass--' + s, table); });
    var caps = $$('.ch-cap'), dots = $$('.ch-dots i');
    var HANDS = [['wW', 'd9', 'c4'], ['b3', 'b7', 'soap'], ['c9', 'd6', 'wS'], ['j', 'red', 'b5'], ['f', 'd2', 'c2']];
    var shownHand = 0;
    function setHand(i) {
      if (i === shownHand) return; shownHand = i;
      $$('.tile', groups.s).forEach(function (t, k) { t.dataset.tile = HANDS[i][k]; t.removeAttribute('data-rendered'); });
      window.NoloTiles.renderAll(groups.s);
    }
    var PASSES = [
      { s: 'e', e: 'n', n: 'w', w: 's' },   // right
      { s: 'n', n: 's', e: 'w', w: 'e' },   // across
      { s: 'w', w: 'n', n: 'e', e: 's' },   // left
      { s: 'n', n: 's' }                    // courtesy
    ];
    function center(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    function delta(from, to, axis) {
      var a = center(groups[from]), b = center(groups[to]);
      var gx = gsap.getProperty(groups[from], 'x'), gy = gsap.getProperty(groups[from], 'y');
      return axis === 'x' ? b.x - a.x + gx : b.y - a.y + gy;
    }
    function rot(from, to) { var d = ANG[to] - ANG[from]; if (d > 180) d -= 360; if (d < -180) d += 360; return d; }

    function buildTl(tl) {
      PASSES.forEach(function (p, i) {
        var label = 'p' + i;
        tl.addLabel(label);
        if (i > 0) {
          tl.to(caps[i - 1], { opacity: 0, y: -12, duration: .25 }, label);
          tl.fromTo(caps[i], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .25 }, label + '+=.2');
        }
        Object.keys(p).forEach(function (from) {
          var to = p[from];
          tl.to(groups[from], {
            x: function () { return delta(from, to, 'x'); },
            y: function () { return delta(from, to, 'y'); },
            rotation: rot(from, to), duration: 1, ease: 'power2.inOut'
          }, label + '+=.35');
        });
        tl.set(seats.map(function (s) { return groups[s]; }), { x: 0, y: 0, rotation: 0 }, label + '+=1.4');
        tl.to({}, { duration: .45 });
      });
      return tl;
    }
    function onProg(tl) {
      var t = tl.time(), idx = 0;
      for (var i = 0; i < PASSES.length; i++) if (t >= tl.labels['p' + i] + 1.4) idx = i + 1;
      setHand(Math.min(idx, HANDS.length - 1));
      var capIdx = 0; for (var j = 0; j < PASSES.length; j++) if (t >= tl.labels['p' + j]) capIdx = j;
      dots.forEach(function (d, k) { d.classList.toggle('on', k <= capIdx); });
    }

    var mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', function () {
      var tl = gsap.timeline({
        scrollTrigger: { trigger: '.ch-pin', start: 'top top', end: '+=2600', pin: true, scrub: .6, invalidateOnRefresh: true },
        onUpdate: function () { onProg(tl); }
      });
      buildTl(tl);
      return function () { gsap.set(seats.map(function (s) { return groups[s]; }), { clearProps: 'all' }); caps.forEach(function (c, i) { gsap.set(c, { clearProps: 'all' }); }); setHand(0); };
    });
    mm.add('(max-width: 900px)', function () {
      var tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1, onUpdate: function () { onProg(tl); }, onRepeat: function () { gsap.set(caps, { opacity: 0 }); gsap.set(caps[0], { opacity: 1, y: 0 }); } });
      buildTl(tl);
      ScrollTrigger.create({ trigger: '.table', start: 'top 85%', end: 'bottom 10%', onToggle: function (self) { self.isActive ? tl.play() : tl.pause(); } });
      return function () { tl.kill(); gsap.set(seats.map(function (s) { return groups[s]; }), { clearProps: 'all' }); };
    });
  }

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
