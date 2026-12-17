/* 甜屿里 SWEET ISLE — 零构建共享交互：移动菜单、微信咨询弹窗、分类筛选、复制微信号 */
(function () {
  'use strict';

  var SITE = window.CAKE_SITE || {};
  var BASE = window.CAKE_BASE || '';

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- 路径：页面按所在深度设置 BASE，保证 file:// 与子目录部署均可 ---------- */
  function url(path) {
    if (/^(https?:|mailto:|#|\/)/.test(path)) return path;
    return BASE + path;
  }

  /* ---------- 页脚年份 ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- 导航高亮 ---------- */
  (function () {
    // 把 URL 的 pathname 归一化为「页面目录」，如 /products/birthday-cake/ -> /products/birthday-cake
    function dirOf(pathname) {
      var p = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '');
      return p || '/';
    }
    var here = dirOf(location.pathname);
    $$('.nav a, .mobile-nav a').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#') return;
      var target = dirOf(new URL(href, location.href).pathname);
      if (target === here) { a.classList.add('is-active'); return; }
      // 首页链接不参与父目录匹配，避免子目录部署时站点根被误判为父栏目
      var isHome = /^(?:\.\.\/)*index\.html$/.test(href);
      var parent = here.replace(/\/[^\/]+$/, '') || '/';
      if (!isHome && parent !== '/' && parent === target) a.classList.add('is-active');
    });
  })();

  /* ---------- 移动菜单 ---------- */
  var menuBtn = $('[data-menu-toggle]'), mobileNav = $('[data-mobile-nav]');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    $$('a', mobileNav).forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 微信咨询弹窗 ---------- */
  var modal = $('[data-wechat-modal]');
  var modalContext = $('[data-wechat-context]');
  var lastFocus = null;

  function noteFor(product) {
    return product ? '添加微信时请备注：' + product : '添加时请备注产品名称或「甜屿里咨询」，方便我确认需求。';
  }

  function openWechat(product) {
    if (!modal) return;
    lastFocus = document.activeElement;
    if (modalContext) modalContext.textContent = noteFor(product);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = $('[data-wechat-close]', modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeWechat() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $$('[data-wechat]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openWechat(btn.getAttribute('data-product') || '');
    });
  });

  if (modal) {
    var closeBtn = $('[data-wechat-close]', modal);
    var okBtn = $('[data-wechat-ok]', modal);
    var backdrop = $('[data-wechat-backdrop]', modal);
    if (closeBtn) closeBtn.addEventListener('click', closeWechat);
    if (okBtn) okBtn.addEventListener('click', closeWechat);
    if (backdrop) backdrop.addEventListener('click', closeWechat);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeWechat();
    });
  }

  /* ---------- 复制微信号 ---------- */
  $$('[data-copy-wechat]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = SITE.wechat && SITE.wechat.displayId;
      if (!id) return;
      function done() {
        var old = btn.textContent;
        btn.textContent = '已复制';
        setTimeout(function () { btn.textContent = old; }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(id).then(done).catch(function () { fallback(id, done); });
      } else {
        fallback(id, done);
      }
    });
  });

  function fallback(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); cb(); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ---------- 分类筛选（产品列表 / 日记） ---------- */
  $$('[data-filter-group]').forEach(function (group) {
    var key = group.getAttribute('data-filter-group');
    var items = $$('[data-filter-item]', group.parentNode);
    $$('[data-filter-btn]', group).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-filter-btn');
        $$('[data-filter-btn]', group).forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        items.forEach(function (item) {
          var match = value === 'all' || item.getAttribute('data-filter-item') === value;
          item.hidden = !match;
        });
        var countEl = $('[data-filter-count]', group.parentNode);
        if (countEl) {
          var visible = items.filter(function (i) { return !i.hidden; }).length;
          countEl.textContent = key === 'product' ? visible + ' 款作品' : visible + ' 篇文章';
        }
      });
    });

    var initial = new URLSearchParams(location.search).get(key === 'product' ? 'category' : 'tag');
    if (initial) {
      var target = $$('[data-filter-btn]', group).filter(function (b) { return b.getAttribute('data-filter-btn') === initial; })[0];
      if (target) target.click();
    }
  });

  /* ---------- 图片路径：按 BASE 修正 data-src ---------- */
  $$('img[data-asset]').forEach(function (img) {
    img.src = url(img.getAttribute('data-asset'));
    if (img.getAttribute('alt') === null) img.alt = '';
  });

  /* ---------- 注入微信号与二维码（统一配置） ---------- */
  $$('[data-wechat-id]').forEach(function (el) { el.textContent = SITE.wechat.displayId || ''; });
  $$('img[data-wechat-qr]').forEach(function (img) { img.src = url(SITE.wechat.qrImage); });

  /* ---------- 全屏浮动杯子蛋糕：随机位置/大小/速度，密度适中 ---------- */
  (function () {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (document.querySelector('.cupcake-layer')) return;
    var layer = document.createElement('div');
    layer.className = 'cupcake-layer';
    var count = window.innerWidth < 760 ? 5 : 9;
    for (var i = 0; i < count; i++) {
      var el = document.createElement('div');
      el.className = 'cupcake';
      var size = 28 + Math.random() * 36;
      el.style.left = (4 + Math.random() * 92) + '%';
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.opacity = (0.18 + Math.random() * 0.28).toFixed(2);
      el.style.animationDuration = (26 + Math.random() * 26).toFixed(1) + 's';
      el.style.animationDelay = (-Math.random() * 40).toFixed(1) + 's';
      var img = document.createElement('img');
      img.src = url('assets/images/icons/cupcake.svg');
      img.alt = '';
      el.appendChild(img);
      layer.appendChild(el);
    }
    document.body.appendChild(layer);
  })();

  /* ---------- 滚动淡入：尊重 prefers-reduced-motion，不支持则保持可见 ---------- */
  (function () {
    if (!('IntersectionObserver' in window) || !window.matchMedia) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var targets = $$('.section > .container, .article, .daily-card');
    if (!targets.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
    targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  })();

  /* ---------- 回到顶部：滚动超过一屏后出现 ---------- */
  (function () {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', '回到顶部');
    btn.title = '回到顶部';
    document.body.appendChild(btn);

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function sync() {
      btn.classList.toggle('is-visible', window.pageYOffset > Math.min(window.innerHeight, 600));
    }
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  })();

  /* ---------- 移动端底部导航：首页 / 面包 / 蛋糕 / 咖啡 / 我的 ---------- */
  (function () {
    if (document.querySelector('.mobile-bottom-nav')) return;
    var items = [
      { key: 'home', label: '首页', href: 'index.html', icon: '<path d="M3 10.8 12 3.5l9 7.3"/><path d="M5.6 9.6V20h12.8V9.6"/><path d="M9.6 20v-6.2h4.8V20"/>' },
      { key: 'bread', label: '面包', href: 'products/index.html?category=bread', icon: '<path d="M4 16.6c0-3.2 2.2-5.6 5.2-5.6s5.2 2.4 5.2 5.6"/><path d="M10.4 16.6c0-3.2 2.2-5.6 5.2-5.6s5.2 2.4 5.2 5.6"/><path d="M3 16.6h18v3H3z"/>' },
      { key: 'cake', label: '蛋糕', href: 'products/index.html?category=birthday', icon: '<path d="M4 20h16v-8H4z"/><path d="M4 14.2c2 1.6 4 1.6 6 0s4-1.6 6 0 4 1.6 4 0"/><path d="M12 12V7.4"/><circle cx="12" cy="5.2" r="1.6"/>' },
      { key: 'coffee', label: '咖啡', href: 'sweetness/index.html', icon: '<path d="M4.2 8.4h12.4v5.8a4.8 4.8 0 0 1-4.8 4.8H9a4.8 4.8 0 0 1-4.8-4.8z"/><path d="M16.6 9.6h1.8a2.6 2.6 0 0 1 0 5.2h-1.8"/><path d="M7.4 3.4v2.8M11.4 3.4v2.8"/>' },
      { key: 'me', label: '我的', href: 'about/index.html', icon: '<circle cx="12" cy="8.2" r="3.4"/><path d="M5.2 20c0-3.6 3-6.2 6.8-6.2s6.8 2.6 6.8 6.2"/>' }
    ];
    function normPath(p) { return p.replace(/index\.html$/, '').replace(/\/+$/, '') || '/'; }
    var here = normPath(location.pathname);
    var matched = '';
    items.forEach(function (it) {
      var u = new URL(url(it.href), location.href);
      if (normPath(u.pathname) === here && (!u.search || u.search === location.search)) matched = it.key;
    });
    if (!matched && /\/products(\/|$)/.test(here)) matched = /bread/i.test(here) ? 'bread' : 'cake';

    var nav = document.createElement('nav');
    nav.className = 'mobile-bottom-nav';
    nav.setAttribute('aria-label', '底部导航');
    nav.innerHTML = items.map(function (it) {
      return '<a href="' + url(it.href) + '" data-nav-key="' + it.key + '"' + (matched === it.key ? ' class="is-active"' : '') + '>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true">' + it.icon + '</svg><span>' + it.label + '</span></a>';
    }).join('');
    document.body.appendChild(nav);
  })();

  /* ---------- 今日甜度：按日期固定推荐，可临时换一款 ---------- */
  (function () {
    var nameEl = $('[data-daily-name]');
    var products = window.CAKE_PRODUCTS || [];
    var notes = window.CAKE_SWEETNESS_NOTES || [];
    if (!nameEl || !products.length) return;

    var index = 0;
    var shuffled = false;

    function dateKey() {
      var d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function setText(sel, text) {
      var el = $(sel);
      if (el) el.textContent = text;
    }

    function render() {
      var p = products[index];
      setText('[data-daily-cat]', p.catLabel || '甜点');
      setText('[data-daily-name]', p.name);
      setText('[data-daily-en]', p.en || '');
      setText('[data-daily-desc]', p.detail || p.desc || '');
      setText('[data-daily-price]', p.price || '');
      setText('[data-daily-lead]', p.lead || '');
      var img = $('[data-daily-image]');
      if (img) { img.src = url(p.cover); img.alt = p.name; }
      var wechatBtn = $('[data-daily-wechat]');
      if (wechatBtn) wechatBtn.setAttribute('data-product', p.name);
      setText('[data-daily-note]', notes.length ? notes[index % notes.length] : '按预约制作，慢慢把每一份做好。');
      setText('[data-daily-date]', dateKey());
      setText('[data-daily-hint]', shuffled ? '已临时换一款；刷新页面会回到今日推荐。' : '今日推荐按日期固定，换一款可临时浏览其他作品。');
    }

    index = Number(dateKey().replace(/-/g, '')) % products.length;
    render();

    var shuffle = $('[data-daily-shuffle]');
    if (shuffle) {
      shuffle.addEventListener('click', function () {
        shuffled = true;
        index = (index + 1 + Math.floor(Math.random() * (products.length - 1))) % products.length;
        render();
      });
    }
  })();
})();
