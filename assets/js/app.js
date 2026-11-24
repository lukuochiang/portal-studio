/* Bloom — 统一交互层 */
(function () {
  'use strict';
  var SITE = window.BLOOM_SITE || {};
  var CATS = window.BLOOM_CATEGORIES || [];
  var OCCS = window.BLOOM_OCCASIONS || [];
  var IDEAS = window.BLOOM_IDEAS || [];

  function base() { return window.BLOOM_BASE || ''; }
  function url(p) {
    if (!p) return '#';
    if (/^(https?:|mailto:|#|\/|data:)/.test(p)) return p;
    return base() + p;
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function catOf(id) { return CATS.filter(function (c) { return c.id === id; })[0]; }
  function occOf(id) { return OCCS.filter(function (o) { return o.id === id; })[0]; }
  function ideaHref(id) { return url('inspiration/' + id + '/'); }
  function catHref(id) { return url('inspiration/?category=' + encodeURIComponent(id)); }
  function occHref(id) { return url('occasions/?occasion=' + encodeURIComponent(id)); }

  /* ---------- 卡片模板 ---------- */
  function catCard(c) {
    return '<a class="cat-card reveal" href="' + catHref(c.id) + '">' +
      '<div class="cat-card-img"><img src="' + url(c.image) + '" alt="' + esc(c.zh) + '布置插画" loading="lazy"></div>' +
      '<div class="cat-card-body"><h3 class="cat-card-name">' + esc(c.name) + '</h3>' +
      '<span class="cat-card-zh">' + esc(c.zh) + '</span>' +
      '<p class="cat-card-desc">' + esc(c.desc) + '</p></div></a>';
  }
  function occasionCard(o) {
    return '<a class="occasion occasion-' + (o.tone || 'blush') + ' reveal" href="' + occHref(o.id) + '">' +
      '<div class="occasion-img"><img src="' + url(o.image) + '" alt="' + esc(o.zh) + '场景插画" loading="lazy"></div>' +
      '<div class="occasion-body"><h3 class="occasion-name">' + esc(o.name) + '</h3>' +
      '<span class="occasion-zh">' + esc(o.zh) + '</span></div></a>';
  }
  function ideaCard(i) {
    var cat = catOf(i.category);
    var occ = occOf(i.occasion);
    return '<a class="idea-card reveal" href="' + ideaHref(i.id) + '">' +
      '<div class="idea-card-img"><img src="' + url(i.image) + '" alt="' + esc(i.title) + '布置示意" loading="lazy"></div>' +
      '<div class="idea-card-body"><h3 class="idea-card-title">' + esc(i.title) + '</h3>' +
      '<p class="idea-card-en">' + esc(i.en) + '</p>' +
      '<p class="idea-card-intro">' + esc(i.intro) + '</p>' +
      '<div class="idea-card-foot"><span class="badge badge-' + i.tone + '">' + esc(cat ? cat.zh : i.category) + '</span>' +
      '<span class="tag">' + esc(occ ? occ.zh : i.occasion) + '</span></div></div></a>';
  }

  /* ---------- 首页内容渲染 ---------- */
  var catGrid = $('[data-cat-grid]');
  if (catGrid) catGrid.innerHTML = CATS.map(catCard).join('');
  var occGrid = $('[data-occ-grid]');
  if (occGrid) occGrid.innerHTML = OCCS.map(occasionCard).join('');
  var featuredGrid = $('[data-featured-grid]');
  if (featuredGrid) featuredGrid.innerHTML = IDEAS.filter(function (i) { return i.featured; }).slice(0, 3).map(ideaCard).join('');

  /* ---------- 列表页：搜索 + 筛选 ---------- */
  var listGrid = $('[data-idea-grid]');
  if (listGrid) {
    var search = $('[data-search]');
    var chipBox = $('[data-filters]');
    var occBox = $('[data-occ-filters]');
    var countEl = $('[data-result-count]');
    var params = new URLSearchParams(location.search);
    var activeCat = params.get('category') || 'all';
    var activeOcc = params.get('occasion') || 'all';
    var keyword = '';

    if (chipBox) {
      chipBox.innerHTML = '<button class="chip' + (activeCat === 'all' ? ' is-active' : '') + '" type="button" data-cat="all">全部</button>' +
        CATS.map(function (c) {
          return '<button class="chip' + (activeCat === c.id ? ' is-active' : '') + '" type="button" data-cat="' + c.id + '">' + esc(c.zh) + '</button>';
        }).join('');
    }
    if (occBox) {
      occBox.innerHTML = '<button class="chip' + (activeOcc === 'all' ? ' is-active' : '') + '" type="button" data-occ="all">全部场景</button>' +
        OCCS.map(function (o) {
          return '<button class="chip' + (activeOcc === o.id ? ' is-active' : '') + '" type="button" data-occ="' + o.id + '">' + esc(o.zh) + '</button>';
        }).join('');
    }

    function render() {
      var list = IDEAS.filter(function (i) {
        if (activeCat !== 'all' && i.category !== activeCat) return false;
        if (activeOcc !== 'all' && i.occasion !== activeOcc) return false;
        if (!keyword) return true;
        var cat = catOf(i.category), occ = occOf(i.occasion);
        var hay = [i.title, i.en, i.intro, i.styling, cat && cat.zh, occ && occ.zh].concat(i.tags || []).join(' ').toLowerCase();
        return hay.indexOf(keyword) > -1;
      });
      listGrid.innerHTML = list.length
        ? list.map(ideaCard).join('')
        : '<div class="empty">暂时没有匹配的灵感。换个分类或关键词试试。</div>';
      if (countEl) countEl.textContent = list.length + ' 条灵感';
      if (chipBox) $$('.chip', chipBox).forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-cat') === activeCat); });
      if (occBox) $$('.chip', occBox).forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-occ') === activeOcc); });
      observeReveal(listGrid);
    }
    if (chipBox) chipBox.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat]'); if (!b) return;
      activeCat = b.getAttribute('data-cat'); render();
    });
    if (occBox) occBox.addEventListener('click', function (e) {
      var b = e.target.closest('[data-occ]'); if (!b) return;
      activeOcc = b.getAttribute('data-occ'); render();
    });
    if (search) search.addEventListener('input', function () { keyword = search.value.trim().toLowerCase(); render(); });
    render();
  }

  /* ---------- 详情页相关推荐 ---------- */
  var relatedBox = $('[data-related]');
  if (relatedBox) {
    var id = relatedBox.getAttribute('data-current');
    var current = IDEAS.filter(function (i) { return i.id === id; })[0];
    if (current) {
      var related = IDEAS.filter(function (i) {
        return i.id !== id && (i.category === current.category || i.occasion === current.occasion);
      }).slice(0, 3);
      relatedBox.innerHTML = related.length
        ? related.map(ideaCard).join('')
        : '<p class="text-muted">暂无相关灵感。</p>';
      $$('[data-related-lower]').forEach(function (box) {
        box.innerHTML = related.length ? related.map(ideaCard).join('') : '';
      });
    }
  }

  /* ---------- 移动菜单 ---------- */
  var menuBtn = $('[data-menu-toggle]');
  var mobileNav = $('[data-mobile-nav]');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', mobileNav.classList.contains('is-open') ? 'true' : 'false');
    });
  }

  /* ---------- 滚动淡入 ---------- */
  function observeReveal(root) {
    var nodes = $$('.reveal', root || document).filter(function (n) { return !n.classList.contains('in'); });
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
    nodes.forEach(function (n) { io.observe(n); });
  }
  observeReveal(document);
})();
