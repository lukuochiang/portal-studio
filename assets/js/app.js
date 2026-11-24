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

  /* ---------- 联系订购：微信咨询 ---------- */
  var wechat = { id: SITE.wechatId || '', qr: url(SITE.wechatQr) };

  $$('[data-order-cta]').forEach(function (holder) {
    holder.innerHTML = '<section class="section order-section section-border">' +
      '<div class="container order-grid">' +
        '<div class="order-copy reveal">' +
          '<p class="eyebrow">WeChat Order</p>' +
          '<h2 class="section-title">微信咨询，<br>慢慢聊清楚。</h2>' +
          '<p class="lead">通过微信人工沟通与接单。喜欢的布置、场合与配色都可以慢慢聊，我们一起把灵感变成现实。</p>' +
          '<button class="btn btn-accent btn-lg" type="button" data-wechat-open>' +
            '<svg class="wechat-link-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 14.5 14.5 9.5M8 12l-1.8 1.8a3.2 3.2 0 0 0 4.5 4.5L12.5 16.5M16 12l1.8-1.8a3.2 3.2 0 0 0-4.5-4.5L11.5 7.5"/></svg>' +
            '扫码添加微信' +
          '</button>' +
        '</div>' +
        '<button class="order-qr reveal" type="button" data-wechat-open aria-label="查看微信二维码">' +
          '<img src="' + esc(wechat.qr) + '" alt="微信二维码" width="260" height="260">' +
        '</button>' +
      '</div>' +
    '</section>';
  });

  function addFooterWechat() {
    var footer = $('.site-footer');
    if (!footer) return;
    var contact = $$('.footer-col', footer).filter(function (c) {
      var h = c.querySelector('h4');
      return h && h.textContent.trim().toLowerCase() === 'contact';
    })[0];
    if (!contact) {
      contact = document.createElement('div');
      contact.className = 'footer-col';
      contact.innerHTML = '<h4>Contact</h4><ul></ul>';
      var main = $('.footer-main', footer);
      if (!main) return;
      main.appendChild(contact);
    }
    var list = contact.querySelector('ul');
    if (!list || list.querySelector('[data-wechat-open]')) return;
    var li = document.createElement('li');
    li.innerHTML = '<button class="footer-wechat" type="button" data-wechat-open>微信咨询与订购</button>';
    list.appendChild(li);
  }
  addFooterWechat();

  var NAV_ICONS = {
    '首页': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.8 12 3.5l9 7.3M5.6 9.6V20h12.8V9.6M9.7 20v-6.2h4.6V20"/></svg>',
    '灵感分类': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.4"/></svg>',
    '庆祝场景': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="18" height="11.5" rx="2"/><path d="M3 13h18M12 9v11.5M12 9S9 9 7.5 7.5 7 4 9 4s3 5 3 5M12 9s3 0 4.5-1.5S17 4 15 4s-3 5-3 5"/></svg>',
    '关于 Bloom': '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8h.01"/></svg>'
  };
  var ORDER_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.5a3 3 0 0 1-3 3H8.5L4 20.5V6.5a3 3 0 0 1 3-3h10.5a3 3 0 0 1 3 3z"/></svg>';

  function addNavOrder() {
    var label = '<button class="nav-order" type="button" data-wechat-open>' + ORDER_ICON + '咨询订购</button>';
    ['.nav', '.mobile-nav'].forEach(function (sel) {
      var nav = $(sel);
      if (nav && !nav.querySelector('[data-wechat-open]')) nav.insertAdjacentHTML('beforeend', label);
    });
    $$('.nav a, .mobile-nav a').forEach(function (a) {
      if (a.querySelector('svg')) return;
      var icon = NAV_ICONS[a.textContent.trim()];
      if (icon) a.insertAdjacentHTML('afterbegin', icon);
    });
  }
  addNavOrder();

  var modal = document.createElement('div');
  modal.className = 'wechat-modal';
  modal.hidden = true;
  modal.innerHTML = '<div class="wechat-backdrop" data-wechat-close></div>' +
    '<div class="wechat-dialog" role="dialog" aria-modal="true" aria-labelledby="wechat-title">' +
      '<button class="wechat-close" type="button" data-wechat-close aria-label="关闭弹框">×</button>' +
      '<p class="eyebrow">WeChat Consult</p>' +
      '<h2 id="wechat-title">微信咨询</h2>' +
      '<p class="wechat-desc">请用微信扫描下方二维码添加好友，聊聊你喜欢的场景、配色与布置想法。</p>' +
      '<div class="wechat-qr"><img src="' + esc(wechat.qr) + '" alt="微信二维码" width="220" height="220"></div>' +
      '<div class="wechat-id"><div><span>微信号</span><strong>' + esc(wechat.id) + '</strong></div><button type="button" data-wechat-copy>复制</button></div>' +
      '<p class="wechat-tip">添加时请备注「微信咨询」，方便我确认需求。</p>' +
      '<button class="btn btn-accent wechat-ok" type="button" data-wechat-close>好的</button>' +
    '</div>';
  document.body.appendChild(modal);

  var lastFocused = null;
  function openWechat() {
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('is-locked');
    modal.querySelector('.wechat-close').focus();
  }
  function closeWechat() {
    modal.hidden = true;
    document.body.classList.remove('is-locked');
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  function copyWechat(btn) {
    var text = wechat.id;
    function done() {
      btn.textContent = '已复制';
      setTimeout(function () { btn.textContent = '复制'; }, 1800);
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      var settled = false;
      function finish(fn) { if (settled) return; settled = true; fn(); }
      var timer = setTimeout(function () { finish(fallback); }, 800);
      navigator.clipboard.writeText(text).then(
        function () { clearTimeout(timer); finish(done); },
        function () { clearTimeout(timer); finish(fallback); }
      );
    } else {
      fallback();
    }
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-wechat-open]')) { e.preventDefault(); openWechat(); return; }
    if (e.target.closest('[data-wechat-close]')) { closeWechat(); return; }
    var copyBtn = e.target.closest('[data-wechat-copy]');
    if (copyBtn) copyWechat(copyBtn);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeWechat();
  });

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
