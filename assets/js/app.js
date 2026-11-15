/* Leo's World — navigation, motion and page rendering */
(function () {
  'use strict';

  var esc = LeoUI.esc;
  var t = LeoI18n.t;
  var L = LeoI18n.localized;
  var isCn = function () { return LeoI18n.lang() === 'cn'; };
  var page = document.body.dataset.page || 'home';

  var CATS = {
    'painting': ['Painting', '绘画'], 'watercolor': ['Watercolor', '水彩'],
    'oil-pastel': ['Oil Pastel', '油画棒'], 'colored-pencil': ['Colored Pencil', '彩铅'],
    'doodle': ['Doodle', '涂鸦'], 'mixed': ['Mixed', '综合材料'], 'drawing': ['Drawing', '素描'],
    'paper-craft': ['Paper Craft', '纸艺'], 'building': ['Building', '积木模型'],
    'diy': ['DIY', '手工 DIY'], 'collage': ['Collage', '拼贴'], 'clay': ['Clay', '黏土'],
    'dance': ['Dance', '舞蹈'], 'talent': ['Talent', '才艺'],
    'activity': ['Activity', '活动'], 'memory': ['Memory', '纪念']
  };

  function catLabel(value) {
    var pair = CATS[value];
    return pair ? pair[isCn() ? 1 : 0] : String(value || '');
  }

  function formatDate(value) {
    return String(value || '').replace(/-/g, '.');
  }

  function byDateDesc(a, b) {
    return String(b.date).localeCompare(String(a.date));
  }

  /* ---------- chrome ---------- */

  function setupNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('siteNav');
    if (toggle) {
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
    }

    var name = page === 'home' ? 'index.html' : page + '.html';
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      if (a.getAttribute('href') === LeoI18n.lang() + '/' + name) {
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  function setupTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;
    function update() { btn.classList.toggle('is-on', window.scrollY > 420); }
    window.addEventListener('scroll', update, { passive: true });
    update();
    btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  function observeReveals() {
    var nodes = document.querySelectorAll('.reveal:not(.is-visible)');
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
    Array.prototype.forEach.call(nodes, function (n) {
      /* paint first-screen content immediately — no waiting for JSON or IO */
      var r = n.getBoundingClientRect();
      if (r.top < window.innerHeight - 20 && r.bottom > 0) {
        n.classList.add('is-visible');
      } else {
        io.observe(n);
      }
    });
  }

  function showError(container, err) {
    container.innerHTML = '<div class="load-error"><strong>' + esc(t('error.title')) + '</strong>' +
      esc(LeoData.failMessage(err)) + '</div>';
  }

  /* ---------- cards ---------- */

  function workCard(item) {
    var title = esc(L(item.title));
    var desc = L(item.description);
    return '<article class="work-card reveal">' +
      '<button class="work-card__media" type="button" data-lightbox="' + esc(item.id) +
        '" aria-label="' + t('modal.preview') + ': ' + title + '">' +
        '<img src="' + esc(item.cover) + '" alt="' + title + '" loading="lazy">' +
      '</button>' +
      '<div class="work-card__body">' +
        '<h3 class="work-card__title">' + title + '</h3>' +
        '<div class="work-card__meta"><span>' + esc(formatDate(item.date)) + '</span>' +
          '<span class="dot"></span><span>' + esc(catLabel(item.category)) + '</span></div>' +
        (desc ? '<p class="work-card__desc">' + esc(desc) + '</p>' : '') +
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
        return { src: it.cover, caption: L(it.title) };
      }), index);
    });
  }

  function creationCard(item) {
    var title = esc(L(item.title));
    var desc = L(item.description);
    var count = Array.isArray(item.gallery) ? item.gallery.length : 1;
    return '<article class="creation-card reveal">' +
      '<button class="creation-card__media" type="button" data-creation="' + esc(item.id) +
        '" aria-label="' + t('modal.open') + ': ' + title + '">' +
        '<img src="' + esc(item.cover) + '" alt="' + title + '" loading="lazy">' +
      '</button>' +
      '<div class="creation-card__body">' +
        '<h3>' + title + '</h3>' +
        '<div class="work-card__meta"><span>' + esc(formatDate(item.date)) + '</span>' +
          '<span class="dot"></span><span>' + esc(catLabel(item.category)) + '</span></div>' +
        (desc ? '<p>' + esc(desc) + '</p>' : '') +
        '<span class="creation-card__count">' + count + ' ' +
          esc(t(count === 1 ? 'modal.picture' : 'modal.pictures2')) + '</span>' +
      '</div></article>';
  }

  function momentCard(item) {
    var title = esc(L(item.title));
    var desc = L(item.description);
    return '<article class="moment-card reveal">' +
      '<div class="moment-card__media">' +
        '<img src="' + esc(item.cover) + '" alt="' + title + '" loading="lazy">' +
        '<span class="play-badge" aria-hidden="true">▶</span>' +
        '<button class="moment-card__media-button" type="button" data-moment="' + esc(item.id) +
          '" aria-label="' + t('modal.open') + ': ' + title + '"></button>' +
      '</div>' +
      '<div class="moment-card__body">' +
        '<h3>' + title + '</h3>' +
        '<div class="work-card__meta"><span>' + esc(formatDate(item.date)) + '</span>' +
          '<span class="dot"></span><span>' + esc(catLabel(item.category)) + '</span></div>' +
        (desc ? '<p>' + esc(desc) + '</p>' : '') +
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
          '<div class="empty-state">' + esc(t('empty.featured')) + '</div>';
        latest.innerHTML = recent.map(workCard).join('') ||
          '<div class="empty-state">' + esc(t('empty.latest')) + '</div>';
        bindLightbox(featured, function () { return picks; });
        bindLightbox(latest, function () { return recent; });
        observeReveals();
      })
      .catch(function (err) { showError(featured, err); showError(latest, err); });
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
        '<div class="empty-state"><strong>' + esc(t('filter.emptyTitle')) + '</strong>' +
        esc(t('filter.empty')) + '</div>';
      count.textContent = items.length + ' / ' + all.length + ' ' + esc(t('filter.countWorks'));
      bindLightbox(grid, function () { return items; });
      observeReveals();
    }

    LeoData.load('artwork').then(function (data) {
      all = data.items;
      var categories = [];
      all.forEach(function (x) { if (categories.indexOf(x.category) < 0) categories.push(x.category); });
      chips.innerHTML = ['all'].concat(categories).map(function (c) {
        return '<button class="chip' + (c === 'all' ? ' is-active' : '') +
          '" type="button" data-category="' + esc(c) + '" aria-pressed="' + (c === 'all') + '">' +
          esc(c === 'all' ? t('filter.allWorks') : catLabel(c)) + '</button>';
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

      var years = [];
      all.forEach(function (x) {
        var y = String(x.date).slice(0, 4);
        if (years.indexOf(y) < 0) years.push(y);
      });
      years.sort().reverse();
      year.innerHTML = '<option value="all">' + esc(t('filter.allYears')) + '</option>' +
        years.map(function (y) {
          return '<option value="' + esc(y) + '">' + esc(y) + '</option>';
        }).join('');
      year.addEventListener('change', function () { state.year = year.value; draw(); });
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
        '<div class="empty-state"><strong>' + esc(t('filter.emptyTitle')) + '</strong>' +
        esc(t('filter.empty')) + '</div>';
      count.textContent = visible.length + ' / ' + all.length + ' ' + esc(t('filter.countCreations'));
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
      chips.innerHTML = ['all'].concat(categories).map(function (c) {
        var on = c === state.category;
        return '<button class="chip' + (on ? ' is-active' : '') + '" type="button" data-category="' +
          esc(c) + '" aria-pressed="' + on + '">' +
          esc(c === 'all' ? t('filter.allCreations') : catLabel(c)) + '</button>';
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
      draw();
    }).catch(function (err) { showError(grid, err); });
  }

  function renderMoments() {
    var grid = document.getElementById('momentsGrid');
    if (!grid) return;
    LeoData.load('moments').then(function (data) {
      var items = data.items.slice().sort(byDateDesc);
      grid.innerHTML = items.map(momentCard).join('') ||
        '<div class="empty-state">' + esc(t('empty.moments')) + '</div>';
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

  LeoI18n.apply();
  LeoTheme.init();
  setupNav();
  setupTop();
  observeReveals();
  if (page === 'home') renderHome();
  else if (page === 'artwork') renderArtwork();
  else if (page === 'creations') renderCreations();
  else if (page === 'moments') renderMoments();
  else observeReveals();
})();
