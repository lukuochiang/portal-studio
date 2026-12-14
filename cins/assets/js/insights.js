(function () {
  'use strict';

  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  var site = window.CINS_SITE || {};
  var categories = window.CINS_INSIGHT_CATEGORIES || [];
  var articles = window.CINS_ARTICLES || {};

  function categoryLabel(key) {
    var found = categories.filter(function (cat) { return cat.key === key; })[0];
    return found ? found.label : 'INSIGHTS';
  }
  function excerpt(data) {
    var text = (data.paragraphs && data.paragraphs[0]) || '';
    return text.length > 62 ? text.slice(0, 62) + '…' : text;
  }
  function searchBlob(data) {
    return [data.title, categoryLabel(data.category), excerpt(data), (data.paragraphs || []).join(' '), data.note || '']
      .join(' ').toLowerCase();
  }

  var list = $('#insightList');
  var filterWrap = $('#insightFilters');
  var empty = $('#insightEmpty');
  var count = $('#insightCount');
  var search = $('#insightSearch');
  var clear = $('#searchClear');
  var form = $('#searchForm');
  var modal = $('#modal');
  var modalKicker = $('#modalKicker');
  var modalTitle = $('#modalTitle');
  var modalBody = $('#modalBody');
  var lastFocused = null;

  var params = new URLSearchParams(location.search);
  var activeCategory = params.get('category') || 'all';
  var query = params.get('q') || '';
  if (!categories.some(function (cat) { return cat.key === activeCategory; })) activeCategory = 'all';
  search.value = query;

  function buildFilters() {
    categories.forEach(function (cat) {
      var btn = el('button', 'filter-btn' + (cat.key === activeCategory ? ' is-active' : ''));
      if (cat.icon) btn.innerHTML = cat.icon;
      btn.appendChild(el('span', null, cat.label));
      btn.type = 'button';
      btn.dataset.category = cat.key;
      btn.setAttribute('aria-pressed', String(cat.key === activeCategory));
      filterWrap.appendChild(btn);
    });
  }

  function render() {
    var keyword = query.trim().toLowerCase();
    var keys = Object.keys(articles);
    var visible = keys.filter(function (id) {
      var data = articles[id];
      var categoryMatch = activeCategory === 'all' || data.category === activeCategory;
      return categoryMatch && (!keyword || searchBlob(data).indexOf(keyword) !== -1);
    });

    list.replaceChildren();
    visible.forEach(function (id) {
      var data = articles[id];
      var btn = el('button', 'article reveal is-visible');
      btn.type = 'button';
      btn.dataset.article = id;
      btn.dataset.category = data.category;
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.appendChild(el('span', 'article-cat', categoryLabel(data.category)));
      var main = el('span', 'article-main');
      main.appendChild(el('strong', null, data.title));
      main.appendChild(el('span', 'article-excerpt', excerpt(data)));
      btn.appendChild(main);
      btn.appendChild(el('span', 'article-arrow', '↗'));
      list.appendChild(btn);
    });

    empty.hidden = visible.length > 0;
    count.textContent = '共 ' + visible.length + ' 篇内容';
    clear.hidden = !keyword;
    var next = new URL(location.href);
    if (keyword) next.searchParams.set('q', query.trim()); else next.searchParams.delete('q');
    if (activeCategory !== 'all') next.searchParams.set('category', activeCategory); else next.searchParams.delete('category');
    history.replaceState(null, '', next.pathname + (next.search || '') + next.hash);
  }

  function openArticle(id) {
    var data = articles[id];
    if (!data) return;
    lastFocused = document.activeElement;
    modalKicker.textContent = categoryLabel(data.category);
    modalTitle.textContent = data.title;
    modalBody.replaceChildren();
    (data.paragraphs || []).forEach(function (text) { modalBody.appendChild(el('p', null, text)); });
    if (data.note) modalBody.appendChild(el('p', 'modal-note', data.note));
    modal.hidden = false;
    document.body.classList.add('modal-open');
    $('.modal-close', modal).focus();
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocused && document.contains(lastFocused) && lastFocused.focus) lastFocused.focus();
    lastFocused = null;
  }

  filterWrap.addEventListener('click', function (e) {
    var btn = e.target.closest('.filter-btn');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    query = '';
    search.value = '';
    $$('.filter-btn', filterWrap).forEach(function (item) {
      var active = item === btn;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    render();
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); query = search.value; render(); });
  search.addEventListener('input', function () { query = search.value; render(); });
  clear.addEventListener('click', function () {
    search.value = '';
    query = '';
    render();
    search.focus();
  });
  list.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-article]');
    if (btn) openArticle(btn.dataset.article);
  });
  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-close-modal]')) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key !== 'Tab') return;
    var focusables = $$('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])', $('.modal-panel', modal));
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  var menuToggle = $('#menuToggle');
  var nav = $('#nav');
  menuToggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '收起菜单' : '展开菜单');
  });

  var themeLabels = { light: '日间模式', dark: '夜间模式' };
  function normalizeTheme(value) { return ['auto', 'light', 'dark'].indexOf(value) !== -1 ? value : 'auto'; }
  function resolveTheme(pref) {
    return pref === 'dark' || (pref === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  function currentThemePreference() {
    var stored = null;
    try { stored = localStorage.getItem('cins-theme'); } catch (e) {}
    return normalizeTheme(stored || document.documentElement.getAttribute('data-theme-preference'));
  }
  function applyTheme(pref) {
    pref = normalizeTheme(pref);
    var resolved = resolveTheme(pref);
    document.documentElement.setAttribute('data-theme-preference', pref);
    document.documentElement.setAttribute('data-theme', resolved);
    try { localStorage.setItem('cins-theme', pref); } catch (e) {}
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#12171C' : '#FF5F16');
    var quickTheme = $('[data-quick="theme"]');
    if (quickTheme) {
      var label = themeLabels[resolved];
      quickTheme.setAttribute('aria-label', '当前主题：' + label + '，点击切换');
      quickTheme.setAttribute('title', label);
      quickTheme.setAttribute('data-label', label);
    }
  }
  function nextTheme(pref) { return resolveTheme(pref) === 'dark' ? 'light' : 'dark'; }
  applyTheme(currentThemePreference());
  if (window.matchMedia) {
    var systemThemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    var onSystemThemeChange = function () {
      if (currentThemePreference() === 'auto') applyTheme('auto');
    };
    if (systemThemeQuery.addEventListener) systemThemeQuery.addEventListener('change', onSystemThemeChange);
    else if (systemThemeQuery.addListener) systemThemeQuery.addListener(onSystemThemeChange);
  }

  function showModal(kicker, title, builder) {
    lastFocused = document.activeElement;
    modalKicker.textContent = kicker;
    modalTitle.textContent = title;
    modalBody.replaceChildren();
    builder(modalBody);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    $('.modal-close', modal).focus();
  }
  function displayPhone() {
    var digits = String(site.phone || '').replace(/\D/g, '');
    return digits.length === 11 ? digits.slice(0, 3) + '****' + digits.slice(-4) : (site.phone || '');
  }
  function openConsultModal() {
    showModal('CONSULTATION', '预约一对一咨询', function (body) {
      body.appendChild(el('p', 'consult-lead', '无论是家庭保障规划、保单检视，还是理赔相关问题，都可以先与顾问沟通，了解适合自己的服务方式。'));
      var channels = el('div', 'consult-channels');
      var wechat = el('div', 'consult-channel');
      wechat.appendChild(el('h3', null, '微信咨询'));
      wechat.appendChild(el('p', null, '添加顾问微信，提前说明咨询需求。'));
      var qr = el('img', 'consult-qr');
      qr.src = './assets/images/wechat-qr.png';
      qr.alt = '微信咨询二维码，扫码添加顾问';
      wechat.appendChild(qr);
      var phone = el('div', 'consult-channel');
      phone.appendChild(el('h3', null, '电话咨询'));
      phone.appendChild(el('p', null, '适合希望直接沟通保障规划、保单检视或理赔问题的情形。'));
      if (site.phone) {
        var link = el('a', 'consult-phone');
        link.href = 'tel:' + String(site.phone).replace(/[^\d+]/g, '');
        link.setAttribute('aria-label', '拨打电话 ' + site.phone);
        link.appendChild(el('span', null, displayPhone()));
        phone.appendChild(link);
      }
      channels.appendChild(wechat);
      channels.appendChild(phone);
      body.appendChild(channels);
      body.appendChild(el('p', 'modal-note consult-note', '咨询主要提供保障信息梳理与规划建议，具体保险产品及相关服务以实际授权和业务范围为准。'));
    });
  }
  function openCommunityModal() {
    showModal('CINS COMMUNITY', '加入 CINS 社群', function (body) {
      var img = el('img', 'modal-qr');
      img.src = site.communityQrLarge || './assets/images/wechat-community-qr-large.png';
      img.alt = 'CINS 保险与保障交流群二维码，扫码加入';
      body.appendChild(img);
      body.appendChild(el('p', null, '扫码加入「' + (site.communityName || 'CINS｜保险与保障交流群') + '」。如二维码已失效，请返回首页联系区或通过预约咨询获取最新二维码。'));
    });
  }
  function handleInstall() {
    if (installPrompt) {
      installPrompt.prompt();
      installPrompt.userChoice.then(function () { installPrompt = null; });
      return;
    }
    showModal('ADD TO DESKTOP', '添加到桌面', function (body) {
      body.appendChild(el('p', null, '请在浏览器菜单中选择“添加到主屏幕”或“安装应用”，即可把 CINS 放到桌面，之后可像普通应用一样打开。'));
      body.appendChild(el('p', 'modal-note', 'iPhone / iPad：点击底部分享按钮 → 添加到主屏幕。Chrome / Edge：点击右上角菜单 → 安装应用或添加到桌面。'));
    });
  }

  var installPrompt = null;
  var topAction = $('[data-quick="top"]');
  function syncTopAction() {
    if (topAction) topAction.hidden = window.scrollY <= 120;
  }
  syncTopAction();
  window.addEventListener('scroll', syncTopAction, { passive: true });

  var quickBrand = $('#quickBrand');
  var quickRail = $('#quickRail');
  function applyQuickRail(collapsed) {
    if (!quickBrand || !quickRail) return;
    quickRail.hidden = collapsed;
    quickBrand.setAttribute('aria-expanded', String(!collapsed));
    quickBrand.setAttribute('aria-label', collapsed ? '展开快捷入口' : '折叠快捷入口');
  }
  var storedRail = null;
  try { storedRail = localStorage.getItem('cins-quick-rail'); } catch (e) {}
  applyQuickRail(storedRail === 'collapsed');
  if (quickBrand && quickRail) {
    quickBrand.addEventListener('click', function () {
      var collapsed = !quickRail.hidden;
      applyQuickRail(collapsed);
      try { localStorage.setItem('cins-quick-rail', collapsed ? 'collapsed' : 'expanded'); } catch (e) {}
    });
  }

  function runQuickAction(action) {
    if (action === 'home') window.location.href = './index.html';
    else if (action === 'consult') openConsultModal();
    else if (action === 'community') openCommunityModal();
    else if (action === 'install') handleInstall();
    else if (action === 'theme') applyTheme(nextTheme(currentThemePreference()));
    else if (action === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
    else if (action === 'reload') window.location.reload();
  }
  $$('[data-quick]').forEach(function (button) {
    button.addEventListener('click', function () {
      runQuickAction(button.getAttribute('data-quick'));
    });
  });
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    installPrompt = e;
  });

  buildFilters();
  render();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
