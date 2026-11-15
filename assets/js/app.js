/* Leo's World — navigation, motion and page rendering */
(function () {
  'use strict';

  var esc = LeoUI.esc;
  var page = document.body.dataset.page || 'home';

  function formatDate(value) {
    return String(value || '').replace(/-/g, '.');
  }

  function label(value) {
    return String(value || '').replace(/-/g, ' ').replace(/\b\w/g, function (c) {
      return c.toUpperCase();
    });
  }

  function byDateDesc(a, b) {
    return String(b.date).localeCompare(String(a.date));
  }

  /* ---------- chrome ---------- */

  function setupNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('siteNav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    var name = page === 'home' ? 'index.html' : page + '.html';
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      if (a.getAttribute('href') === name) a.setAttribute('aria-current', 'page');
    });
  }

  function setupTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;
    function update() { btn.classList.toggle('is-on', window.scrollY > 420); }
    window.addEventListener('scroll', update, { passive: true });
    update();
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function observeReveals() {
    var nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(nodes, function (n) { n.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: .05 });
    Array.prototype.forEach.call(nodes, function (n) { io.observe(n); });
  }

  function showError(container, err) {
    container.innerHTML = '<div class="load-error"><strong>作品暂时无法显示</strong>' +
      esc(LeoData.failMessage(err)) + '</div>';
  }

  /* ---------- cards ---------- */

  function workCard(item) {
    return '<article class="work-card reveal">' +
      '<button class="work-card__media" type="button" data-lightbox="' + esc(item.id) +
        '" aria-label="Preview ' + esc(item.title) + '">' +
        '<img src="' + esc(item.cover) + '" alt="' + esc(item.title) + '" loading="lazy">' +
      '</button>' +
      '<div class="work-card__body">' +
        '<h3 class="work-card__title">' + esc(item.title) + '</h3>' +
        '<div class="work-card__meta"><span>' + esc(formatDate(item.date)) + '</span>' +
          '<span class="dot"></span><span>' + esc(label(item.category)) + '</span></div>' +
        (item.description ? '<p class="work-card__desc">' + esc(item.description) + '</p>' : '') +
      '</div></article>';
  }

  function bindLightbox(container, getItems) {
    container.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-lightbox]');
      if (!btn) return;
      var items = getItems();
      var index = -1;
      for (var i = 0; i < items.length; i++) {
        if (items[i].id === btn.getAttribute('data-lightbox')) { index = i; break; }
      }
      if (index < 0) return;
      LeoUI.openLightbox(items.map(function (it) {
        return { src: it.cover, caption: it.title };
      }), index);
    });
  }

  function creationCard(item) {
    var count = Array.isArray(item.gallery) ? item.gallery.length : 1;
    return '<article class="creation-card reveal">' +
      '<button class="creation-card__media" type="button" data-creation="' + esc(item.id) +
        '" aria-label="Open ' + esc(item.title) + '">' +
        '<img src="' + esc(item.cover) + '" alt="' + esc(item.title) + '" loading="lazy">' +
      '</button>' +
      '<div class="creation-card__body">' +
        '<h3>' + esc(item.title) + '</h3>' +
        '<div class="work-card__meta"><span>' + esc(formatDate(item.date)) + '</span>' +
          '<span class="dot"></span><span>' + esc(label(item.category)) + '</span></div>' +
        (item.description ? '<p>' + esc(item.description) + '</p>' : '') +
        '<span class="creation-card__count">' + count + (count === 1 ? ' picture' : ' pictures') + '</span>' +
      '</div></article>';
  }

  function momentCard(item) {
    return '<article class="moment-card reveal">' +
      '<div class="moment-card__media">' +
        '<img src="' + esc(item.cover) + '" alt="' + esc(item.title) + '" loading="lazy">' +
        '<span class="play-badge" aria-hidden="true">▶</span>' +
        '<button class="moment-card__media-button" type="button" data-moment="' + esc(item.id) +
          '" aria-label="Play ' + esc(item.title) + '"></button>' +
      '</div>' +
      '<div class="moment-card__body">' +
        '<h3>' + esc(item.title) + '</h3>' +
        '<div class="work-card__meta"><span>' + esc(formatDate(item.date)) + '</span>' +
          '<span class="dot"></span><span>' + esc(label(item.category)) + '</span></div>' +
        (item.description ? '<p>' + esc(item.description) + '</p>' : '') +
      '</div></article>';
  }

  /* ---------- pages ---------- */

  function renderHome() {
    var featured = document.getElementById('featuredGrid');
    var latest = document.getElementById('latestGrid');
    if (!featured || !latest) return;

    Promise.all([LeoData.load('artwork'), LeoData.load('creations'), LeoData.load('moments')])
      .then(function (data) {
        var art = data[0].items;
        var creations = data[1].items;
        var moments = data[2].items;
        var picks = art.filter(function (x) { return x.featured; }).slice(0, 3);
        if (!picks.length) picks = art.slice(0, 3);
        var recent = art.concat(creations, moments).sort(byDateDesc).slice(0, 4);

        featured.innerHTML = picks.map(workCard).join('') ||
          '<div class="empty-state">暂无精选作品</div>';
        latest.innerHTML = recent.map(workCard).join('') ||
          '<div class="empty-state">暂无最新作品</div>';
        bindLightbox(featured, function () { return picks; });
        bindLightbox(latest, function () { return recent; });
        observeReveals();
      })
      .catch(function (err) {
        showError(featured, err);
        showError(latest, err);
      });
  }

  function renderArtwork() {
    var grid = document.getElementById('artworkGrid');
    var chips = document.getElementById('categoryFilters');
    var year = document.getElementById('yearFilter');
    var count = document.getElementById('artworkCount');
    if (!grid) return;

    var state = { category: 'all', year: 'all' };
    var all = [];

    function draw() {
      var items = all.filter(function (x) {
        return (state.category === 'all' || x.category === state.category) &&
               (state.year === 'all' || String(x.date).indexOf(state.year) === 0);
      }).sort(byDateDesc);
      grid.innerHTML = items.map(workCard).join('') ||
        '<div class="empty-state"><strong>没有符合条件的作品</strong>换一个筛选试试看。</div>';
      count.textContent = items.length + ' / ' + all.length + ' works';
      bindLightbox(grid, function () { return items; });
      observeReveals();
    }

    LeoData.load('artwork').then(function (data) {
      all = data.items;
      var categories = [];
      all.forEach(function (x) { if (categories.indexOf(x.category) < 0) categories.push(x.category); });
      if (chips) {
        chips.innerHTML = ['all'].concat(categories).map(function (c) {
          return '<button class="chip' + (c === 'all' ? ' is-active' : '') +
            '" type="button" data-category="' + esc(c) + '" aria-pressed="' + (c === 'all') + '">' +
            (c === 'all' ? 'All works' : esc(label(c))) + '</button>';
        }).join('');
        chips.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-category]');
          if (!btn) return;
          state.category = btn.getAttribute('data-category');
          Array.prototype.forEach.call(chips.querySelectorAll('.chip'), function (b) {
            var on = b === btn;
            b.classList.toggle('is-active', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
          draw();
        });
      }
      if (year) {
        var years = [];
        all.forEach(function (x) {
          var y = String(x.date).slice(0, 4);
          if (years.indexOf(y) < 0) years.push(y);
        });
        years.sort().reverse();
        year.innerHTML = '<option value="all">All years</option>' + years.map(function (y) {
          return '<option value="' + esc(y) + '">' + esc(y) + '</option>';
        }).join('');
        year.addEventListener('change', function () { state.year = year.value; draw(); });
      }
      draw();
    }).catch(function (err) { showError(grid, err); });
  }

  function renderCreations() {
    var grid = document.getElementById('creationsGrid');
    var chips = document.getElementById('creationFilters');
    var count = document.getElementById('creationCount');
    if (!grid) return;

    var query = new URLSearchParams(window.location.search).get('category');
    var state = { category: query || 'all' };
    var all = [];
    var visible = [];

    function draw() {
      visible = all.filter(function (x) {
        return state.category === 'all' || x.category === state.category;
      }).sort(byDateDesc);
      grid.innerHTML = visible.map(creationCard).join('') ||
        '<div class="empty-state"><strong>没有符合条件的作品</strong>换一个筛选试试看。</div>';
      if (count) count.textContent = visible.length + ' / ' + all.length + ' creations';
      observeReveals();
    }

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-creation]');
      if (!btn) return;
      for (var i = 0; i < visible.length; i++) {
        if (visible[i].id === btn.getAttribute('data-creation')) {
          LeoUI.openCreation(visible[i]);
          return;
        }
      }
    });

    LeoData.load('creations').then(function (data) {
      all = data.items;
      var categories = [];
      all.forEach(function (x) { if (categories.indexOf(x.category) < 0) categories.push(x.category); });
      if (state.category !== 'all' && categories.indexOf(state.category) < 0) state.category = 'all';
      if (chips) {
        chips.innerHTML = ['all'].concat(categories).map(function (c) {
          var on = c === state.category;
          return '<button class="chip' + (on ? ' is-active' : '') +
            '" type="button" data-category="' + esc(c) + '" aria-pressed="' + on + '">' +
            (c === 'all' ? 'All creations' : esc(label(c))) + '</button>';
        }).join('');
        chips.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-category]');
          if (!btn) return;
          state.category = btn.getAttribute('data-category');
          Array.prototype.forEach.call(chips.querySelectorAll('.chip'), function (b) {
            var on = b === btn;
            b.classList.toggle('is-active', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
          draw();
        });
      }
      draw();
    }).catch(function (err) { showError(grid, err); });
  }

  function renderMoments() {
    var grid = document.getElementById('momentsGrid');
    if (!grid) return;
    LeoData.load('moments').then(function (data) {
      var items = data.items.slice().sort(byDateDesc);
      grid.innerHTML = items.map(momentCard).join('') ||
        '<div class="empty-state">暂无成长瞬间</div>';
      grid.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-moment]');
        if (!btn) return;
        for (var i = 0; i < items.length; i++) {
          if (items[i].id === btn.getAttribute('data-moment')) {
            LeoUI.openMoment(items[i]);
            return;
          }
        }
      });
      observeReveals();
    }).catch(function (err) { showError(grid, err); });
  }

  setupNav();
  setupTop();
  if (page === 'home') renderHome();
  else if (page === 'artwork') renderArtwork();
  else if (page === 'creations') renderCreations();
  else if (page === 'moments') renderMoments();
  else observeReveals();
})();
