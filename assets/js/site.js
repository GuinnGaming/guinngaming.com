/* GuinnGaming site interactions (Dec 2026): hero switcher, trailer lightbox, waitlist form.
   No cookies, no storage, no analytics, no third-party requests. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Hero switcher ---------- */
  var GAMES = {
    'crewkeep': {
      name: 'Crewkeep', chip: 'Closed testing · Coming soon to Google Play', dot: 'var(--sun)',
      h1: 'Defend the<br><span class="hl">Keep.</span>',
      lede: 'Build towers, crew your kingdom and fight beside your defenses as the ruler. <strong>Crewkeep: Tower Defense</strong> is in closed testing now.',
      trailer: 'crewkeep', cta: null, href: 'crewkeep/', explore: 'Explore Crewkeep →',
      meta: ['Free to play', 'Android', 'Closed testing now'],
      icon: 'crewkeep/img/icon.webp', art: 'portrait',
      shots: ['crewkeep/img/shot-rescue.webp', 'crewkeep/img/shot-towers.webp']
    },
    'wrath-of-gnome': {
      name: 'Wrath of Gnome', chip: 'Closed testing · Coming soon to Google Play', dot: 'var(--sun)',
      h1: 'Stay off<br><span class="hl">the grass.</span>',
      lede: 'One angry garden gnome, garden tools gone wild, and a horde that wants the last lawn on the street. <strong>Wrath of Gnome: Horde Survivor</strong> is in closed testing now.',
      trailer: 'wrath-of-gnome', cta: null, href: 'wrath-of-gnome/', explore: 'Explore Wrath of Gnome →',
      meta: ['Free to play', 'Android', 'Closed testing now'],
      icon: 'wrath-of-gnome/img/icon.webp', art: 'portrait',
      shots: ['wrath-of-gnome/img/shot-horde.webp', 'wrath-of-gnome/img/shot-weapons.webp']
    },
    'void-chomp': {
      name: 'Void Chomp', chip: 'Out now on Google Play', dot: 'var(--lime)',
      h1: 'Feed the<br><span class="hl">Void.</span>',
      lede: 'Steer a hungry little void, chomp every snack in sight and grow bigger with every bite. <strong>Void Chomp</strong> is free on Google Play now.',
      trailer: 'void-chomp', cta: { href: 'https://play.google.com/store/apps/details?id=com.guinngaming.voidchomp', label: 'Download now' },
      href: 'void-chomp/', explore: 'Explore Void Chomp →',
      meta: ['Free to play', 'Android', 'Every level beatable without paying'],
      icon: 'assets/img/void-chomp-icon.webp', art: 'portrait',
      shots: ['void-chomp/img/shot-chomp.webp', 'void-chomp/img/shot-menu.webp']
    },
    'dent-collector': {
      name: 'Dent Collector', chip: 'Out now on Google Play', dot: 'var(--sky)',
      h1: 'Blast the<br><span class="hl">Slime.</span>',
      lede: 'Pilot the Lucky Dent with Captain Dash and his scrappy crew. Blast waves of space slime across a 100-level campaign. <strong>Dent Collector</strong> is free on Google Play now.',
      trailer: 'dent-collector', cta: { href: 'https://play.google.com/store/apps/details?id=com.guinngaming.spaceshooter', label: 'Download now' },
      href: 'dent-collector/', explore: 'Explore Dent Collector →',
      meta: ['Free to play', 'Android', '100-level campaign'],
      icon: 'assets/img/dent-collector-icon.webp', art: 'land',
      shots: ['dent-collector/img/shot-battle.webp', 'dent-collector/img/shot-fly.webp']
    },
    'squishy': {
      name: 'Squishy', chip: 'Out now on Google Play', dot: 'var(--pink)',
      h1: 'Squish.<br><span class="hl">Match. Pop.</span>',
      lede: 'Meet Squishy, a bouncy little belly full of snacks. Slosh the treats around, match three or more and chain combos. <strong>Squishy: Match Three Puzzle</strong> is free on Google Play now.',
      trailer: 'squishy', cta: { href: 'https://play.google.com/store/apps/details?id=com.guinngaming.squishy', label: 'Download now' },
      href: 'squishy/', explore: 'Explore Squishy →',
      meta: ['Free to play', 'Android', 'Match-3 puzzle'],
      icon: 'squishy/img/icon.webp', art: 'portrait',
      shots: ['squishy/img/shot-pop.webp', 'squishy/img/shot-poke.webp']
    },
    'glurbchop': {
      name: 'Glurbchop', chip: 'Coming soon to Google Play', dot: 'var(--violet2)',
      h1: 'Chop the<br><span class="hl">Fruit.</span>',
      lede: 'A crew of very dramatic alien fruit runs a market stall, and something sharp is coming for the produce. <strong>Glurbchop: Alien Fruit Slicer</strong> is coming soon.',
      trailer: null, cta: null,
      href: 'glurbchop/', explore: 'Take a peek →',
      meta: ['Free to play', 'Android', 'Ages 13+'],
      icon: 'glurbchop/img/icon.webp', art: 'wide',
      shots: ['glurbchop/img/feature.webp']
    },
    'wreckapult': {
      name: 'Wreckapult', chip: 'In Development', dot: 'var(--violet2)',
      h1: 'Aim.<br><span class="hl">Launch. Wreck.</span>',
      lede: 'Aim, launch and smash through fortified worlds with upgradeable ammo and workshop gear. <strong>Wreckapult</strong> is in development.',
      trailer: null, cta: null,
      href: 'wreckapult/', explore: 'Take a peek →',
      meta: ['Free to play', 'Android', 'In development'],
      icon: 'wreckapult/img/icon.webp', art: 'wide',
      shots: ['wreckapult/img/feature.webp']
    }
  };
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
  var heroIn = document.getElementById('hero-in');
  var rails = Array.prototype.slice.call(document.querySelectorAll('.hero-rail .rail[data-game]'));
  var current = 'crewkeep';

  function renderHero(key) {
    var g = GAMES[key];
    if (!g || !heroIn) return;
    current = key;
    var chip = document.getElementById('hero-chip');
    chip.innerHTML = '<span class="dot"></span>';
    chip.appendChild(document.createTextNode(g.chip));
    chip.querySelector('.dot').style.background = g.dot;
    document.getElementById('hero-h').innerHTML = g.h1;
    document.getElementById('hero-lede').innerHTML = g.lede;
    var cta = '';
    if (g.trailer) cta += '<button type="button" class="btn btn-lime btn-lg" data-trailer="' + g.trailer + '">' + PLAY + '<span>Watch trailer</span></button>';
    else cta += '<a class="btn btn-lime btn-lg" href="' + g.href + '">' + g.explore + '</a>';
    if (g.cta) cta += '<a class="btn btn-white" href="' + g.cta.href + '" rel="noopener">' + g.cta.label + ' on Google Play</a>';
    if (g.trailer) cta += '<a class="btn btn-ghost" id="hero-explore" href="' + g.href + '">' + g.explore + '</a>';
    document.getElementById('hero-cta').innerHTML = cta;
    document.getElementById('hero-meta').innerHTML = g.meta.map(function (m) { return '<li>' + m + '</li>'; }).join('');
    var art = document.getElementById('hero-art');
    art.className = 'hero-art art-' + g.art;
    var html = '<img class="icon-big" src="' + g.icon + '" width="512" height="512" alt="">';
    if (g.art === 'wide') {
      html += '<div class="wide-shot"><img src="' + g.shots[0] + '" width="1024" height="500" alt=""></div>';
    } else {
      var cls = g.art === 'land' ? ' ph land' : ' ph';
      html += '<div class="' + cls.trim() + ' p1"><img src="' + g.shots[0] + '" alt=""></div>';
      html += '<div class="' + cls.trim() + ' p2"><img src="' + g.shots[1] + '" alt=""></div>';
    }
    art.innerHTML = html;
    rails.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-game') === key ? 'true' : 'false'); });
  }

  function selectGame(key) {
    if (key === current) return;
    if (reduce || !heroIn.animate) { renderHero(key); return; }
    heroIn.classList.add('is-swapping');
    window.setTimeout(function () {
      renderHero(key);
      heroIn.classList.remove('is-swapping');
      heroIn.classList.add('is-swapped');
      window.setTimeout(function () { heroIn.classList.remove('is-swapped'); }, 420);
    }, 180);
  }

  rails.forEach(function (b, i) {
    b.addEventListener('click', function () { selectGame(b.getAttribute('data-game')); });
    b.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = rails[(i + d + rails.length) % rails.length];
      n.focus();
      selectGame(n.getAttribute('data-game'));
    });
  });

  /* ---------- Trailer lightbox ---------- */
  var TRAILERS = {
    'crewkeep': { title: 'Crewkeep: Tower Defense trailer', src: 'crewkeep/video/crewkeep-trailer.mp4', poster: 'crewkeep/video/crewkeep-poster.webp', orient: 'portrait', href: 'crewkeep/', name: 'Crewkeep' },
    'wrath-of-gnome': { title: 'Wrath of Gnome: Horde Survivor trailer', src: 'wrath-of-gnome/video/just-a-decoration.mp4', poster: 'wrath-of-gnome/video/just-a-decoration-poster.webp', orient: 'land', href: 'wrath-of-gnome/', name: 'Wrath of Gnome' },
    'void-chomp': { title: 'Void Chomp trailer', src: 'void-chomp/video/void-chomp-trailer.mp4', poster: 'void-chomp/video/void-chomp-poster.webp', orient: 'portrait', href: 'void-chomp/', name: 'Void Chomp' },
    'dent-collector': { title: 'Dent Collector trailer', src: 'dent-collector/video/dent-collector-trailer.mp4', poster: 'dent-collector/video/dent-collector-poster.webp', orient: 'land', href: 'dent-collector/', name: 'Dent Collector' },
    'squishy': { title: 'Squishy: Match Three Puzzle trailer', src: 'squishy/video/squishy-trailer.mp4', poster: 'squishy/video/squishy-poster.webp', orient: 'portrait', href: 'squishy/', name: 'Squishy' }
  };
  var modal = document.getElementById('trailer-modal');
  var opener = null;
  function openTrailer(key, from) {
    var t = TRAILERS[key];
    if (!t || !modal) return;
    var v = document.getElementById('tmodal-video');
    var frame = document.getElementById('tmodal-frame');
    opener = from || null;
    document.getElementById('tmodal-title').textContent = t.title;
    frame.className = 'tmodal-video ' + t.orient;
    modal.className = 'tmodal ' + t.orient;
    v.setAttribute('poster', t.poster);
    v.setAttribute('aria-label', t.title);
    v.preload = 'auto';
    v.src = t.src;
    var link = document.getElementById('tmodal-link');
    link.href = t.href;
    link.textContent = 'Explore ' + t.name + ' →';
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    document.documentElement.classList.add('modal-open');
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
    document.getElementById('tmodal-close').focus();
  }
  function closeTrailer() {
    if (!modal) return;
    var v = document.getElementById('tmodal-video');
    v.pause();
    v.removeAttribute('src');
    v.removeAttribute('poster');
    v.preload = 'none';
    v.load();
    document.documentElement.classList.remove('modal-open');
    if (opener && document.contains(opener)) opener.focus();
    opener = null;
  }
  if (modal) {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-trailer]');
      if (!b) return;
      e.preventDefault();
      openTrailer(b.getAttribute('data-trailer'), b);
    });
    document.getElementById('tmodal-close').addEventListener('click', function () { modal.close ? modal.close() : (modal.removeAttribute('open'), closeTrailer()); });
    modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
    modal.addEventListener('close', closeTrailer);
    modal.addEventListener('cancel', function () { /* Esc: close event handles cleanup */ });
  }

  /* ---------- Waitlist form (mailto + copy fallback) ---------- */
  var form = document.getElementById('waitlist-form');
  if (form) {
    var err = document.getElementById('wl-err');
    var done = document.getElementById('wl-done');
    var showErr = function (msg, focusEl) {
      err.textContent = msg; err.hidden = false;
      if (focusEl) focusEl.focus();
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      err.hidden = true;
      var games = Array.prototype.slice.call(form.querySelectorAll('input[name="games"]:checked')).map(function (c) { return c.value; });
      var emailEl = form.querySelector('input[name="email"]');
      var email = emailEl.value.trim();
      var note = form.querySelector('textarea[name="note"]').value.trim();
      if (!games.length) { showErr('Please pick at least one game.', form.querySelector('input[name="games"]')); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr('Please enter a valid email address.', emailEl); return; }
      var subject = 'GuinnGaming closed testing & launch list';
      var body = 'Hi GuinnGaming,\n\nPlease add me to your closed testing & launch list.\n\nGoogle Play email: ' + email + '\nGames:\n' +
        games.map(function (g) { return '- ' + g; }).join('\n') + (note ? '\n\nNote: ' + note : '') + '\n';
      var mailto = 'mailto:GuinnGaming87@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var plain = 'To: GuinnGaming87@gmail.com\nSubject: ' + subject + '\n\n' + body;
      done.innerHTML = '<b>Almost done! Send us your request.</b>' +
        '<p>Your email app should have opened with your request filled in. Press send there and you are on the list.</p>' +
        '<p>If nothing opened, copy the request and email it to <a href="mailto:GuinnGaming87@gmail.com">GuinnGaming87@gmail.com</a>.</p>' +
        '<div class="wl-actions"><button type="button" class="btn btn-lime btn-sm" id="wl-copy">Copy request</button><a class="btn btn-ghost btn-sm" id="wl-mail" href="' + mailto.replace(/"/g, '%22') + '">Open email app again</a></div>' +
        '<p class="wl-copy-status" id="wl-copy-status" role="status"></p>' +
        '<p class="wl-optin-note">Want to test Crewkeep right away? The closed-testing opt-in link turns on once Google finishes reviewing the app: <a href="https://play.google.com/apps/testing/com.crewkeep.towerdefense" target="_blank" rel="noopener">play.google.com/apps/testing/com.crewkeep.towerdefense</a></p>';
      done.hidden = false;
      done.focus();
      document.getElementById('wl-copy').addEventListener('click', function () {
        var st = document.getElementById('wl-copy-status');
        var ok = function () { st.textContent = 'Copied. Paste it into an email to GuinnGaming87@gmail.com.'; };
        var fallback = function () {
          var ta = document.createElement('textarea');
          ta.value = plain; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select();
          var good = false;
          try { good = document.execCommand('copy'); } catch (x) {}
          document.body.removeChild(ta);
          if (good) ok(); else st.textContent = 'Copy failed. Please email GuinnGaming87@gmail.com directly.';
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(plain).then(ok, fallback); else fallback();
      });
      try { window.location.href = mailto; } catch (x) {}
    });
  }
})();
