(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var site = window.CINS_SITE || {};
  var services = window.CINS_SERVICES || {};
  var articles = window.CINS_ARTICLES || {};
  var categories = window.CINS_INSIGHT_CATEGORIES || [];

  /* 联系信息 */
  var phoneRevealed = false;

  function maskPhone(phone) {
    var digits = String(phone || '').replace(/\D/g, '');
    return digits.length === 11 ? digits.slice(0, 3) + '****' + digits.slice(-4) : String(phone || '');
  }
  function displayedPhone() {
    return phoneRevealed ? site.phone : maskPhone(site.phone);
  }
  function updatePhoneDisplays() {
    $$('[data-phone-text]').forEach(function (node) { node.textContent = displayedPhone(); });
    var source = $(phoneRevealed ? '#phoneIconOff' : '#phoneIconOn');
    $$('.phone-toggle').forEach(function (button) {
      button.setAttribute('aria-pressed', String(phoneRevealed));
      button.setAttribute('aria-label', phoneRevealed ? '隐藏完整电话号码' : '显示完整电话号码');
      if (source) {
        var icon = source.cloneNode(true);
        icon.removeAttribute('id');
        icon.classList.remove('icon-source');
        button.replaceChildren(icon);
      }
    });
  }
  function makePhoneToggle() {
    var button = $('#phoneToggle').cloneNode(true);
    button.removeAttribute('id');
    return button;
  }
  function setPhone(phone) {
    var link = $('#phoneLink');
    link.setAttribute('href', 'tel:' + String(phone).replace(/[^\d+]/g, ''));
    link.setAttribute('aria-label', '拨打电话 ' + phone);
    $('#phoneValue').hidden = false;
    link.hidden = false;
    $('#phonePending').hidden = true;
    updatePhoneDisplays();
  }
  function setHours(hours) {
    $$('[data-contact-hours]').forEach(function (node) { node.textContent = hours; });
  }
  document.addEventListener('click', function (e) {
    var button = e.target.closest('.phone-toggle');
    if (!button) return;
    phoneRevealed = !phoneRevealed;
    updatePhoneDisplays();
  });
  if (site.phone) setPhone(site.phone);
  if (site.hours) setHours(site.hours);

  /* 顶部状态与当前区域 */
  var header = document.getElementById('siteHeader');
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 12); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var navLinks = $$('.nav a[data-nav]');
  var observed = ['home', 'services', 'planning', 'insights', 'about', 'contact']
    .map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.dataset.nav === entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    observed.forEach(function (section) { navObserver.observe(section); });
  }

  /* 移动端菜单 */
  var menuToggle = $('#menuToggle');
  var navEl = $('#nav');
  function closeMenu() {
    navEl.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '展开菜单');
  }
  menuToggle.addEventListener('click', function () {
    var open = navEl.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '收起菜单' : '展开菜单');
  });
  navLinks.forEach(function (link) { link.addEventListener('click', closeMenu); });
  document.addEventListener('click', function (e) {
    if (!navEl.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
  });

  /* 弹窗 */
  var modal = $('#modal');
  var modalTitle = $('#modalTitle');
  var modalKicker = $('#modalKicker');
  var modalBody = $('#modalBody');
  var modalFoot = $('#modalFoot');
  var lastFocused = null;
  var closeTimer = null;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function addParagraphs(target, paragraphs) {
    (paragraphs || []).forEach(function (text) { target.appendChild(el('p', null, text)); });
  }
  var iconPhone = '<svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h3l1.3 3.6-2 1.4a11.5 11.5 0 0 0 5.2 5.2l1.4-2 3.6 1.3v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 5 5.7a2 2 0 0 1 2-2.2Z"/></svg>';
  var iconClock = '<svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3.2 2"/></svg>';

  function defaultFooter(target) {
    var button = el('button', 'btn btn-navy btn-sm', '知道了');
    button.type = 'button';
    button.setAttribute('data-close-modal', '');
    target.appendChild(button);
  }
  function openModal(kicker, title, builder, footerBuilder) {
    if (closeTimer) { window.clearTimeout(closeTimer); closeTimer = null; }
    if (modal.hidden) lastFocused = document.activeElement;
    modal.classList.remove('is-closing');
    modalKicker.textContent = kicker || '';
    modalTitle.textContent = title || '';
    modalBody.replaceChildren();
    builder(modalBody);
    modalFoot.replaceChildren();
    (footerBuilder || defaultFooter)(modalFoot);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    $('.modal-close').focus();
  }
  function closeModal() {
    if (modal.hidden || modal.classList.contains('is-closing')) return;
    modal.classList.add('is-closing');
    var finish = function () {
      modal.hidden = true;
      modal.classList.remove('is-closing');
      document.body.classList.remove('modal-open');
      if (lastFocused && document.contains(lastFocused) && lastFocused.focus) lastFocused.focus();
      lastFocused = null;
    };
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }
    closeTimer = window.setTimeout(function () { closeTimer = null; finish(); }, 200);
  }
  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-close-modal]')) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (!modal.hidden && e.key === 'Tab') {
      var focusables = $$('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])', $('.modal-panel'))
        .filter(function (node) { return !node.hidden && node.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      return;
    }
    if (e.key !== 'Escape') return;
    if (!modal.hidden) closeModal();
    else closeMenu();
  });

  /* 服务详情 */
  $$('[data-service]').forEach(function (card) {
    card.addEventListener('click', function () {
      var data = services[card.dataset.service];
      if (!data) return;
      openModal(data.label, data.no + ' / ' + data.title, function (body) {
        body.appendChild(el('p', null, data.intro));
        if (data.points && data.points.length) {
          var list = el('ul');
          data.points.forEach(function (point) { list.appendChild(el('li', null, point)); });
          body.appendChild(list);
        }
        if (data.note) body.appendChild(el('p', 'modal-note', data.note));
      });
    });
  });

  /* 文章分类与详情 */
  var filterWrap = $('#insightFilters');
  var articleNodes = $$('.article');
  var featuredNodes = [];
  var seenCategory = {};
  articleNodes.forEach(function (node) {
    var category = node.dataset.category;
    if (!seenCategory[category]) {
      seenCategory[category] = true;
      featuredNodes.push(node);
    }
  });
  function setHomeInsights(key) {
    var count = 0;
    articleNodes.forEach(function (node) {
      var visible = key === 'all'
        ? featuredNodes.indexOf(node) !== -1
        : node.dataset.category === key;
      node.hidden = !visible;
      if (visible) {
        node.classList.add('is-visible');
        count++;
      }
    });
    $('#insightEmpty').hidden = count > 0;
    $('#insightMore').hidden = count < 5;
  }
  categories.forEach(function (cat, index) {
    var btn = el('button', 'filter-btn' + (index === 0 ? ' is-active' : ''));
    if (cat.icon) btn.innerHTML = cat.icon;
    btn.appendChild(el('span', null, cat.label));
    btn.type = 'button';
    btn.dataset.category = cat.key;
    btn.setAttribute('aria-pressed', String(index === 0));
    filterWrap.appendChild(btn);
  });
  filterWrap.addEventListener('click', function (e) {
    var btn = e.target.closest('.filter-btn');
    if (!btn) return;
    var key = btn.dataset.category;
    $$('.filter-btn', filterWrap).forEach(function (item) {
      var active = item === btn;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    setHomeInsights(key);
  });
  setHomeInsights('all');

  articleNodes.forEach(function (node) {
    node.addEventListener('click', function () {
      var data = articles[node.dataset.article];
      if (!data) return;
      var label = categories.find(function (c) { return c.key === data.category; });
      openModal(label ? label.label : 'INSIGHTS', data.title, function (body) {
        addParagraphs(body, data.paragraphs);
        if (data.note) body.appendChild(el('p', 'modal-note', data.note));
      });
    });
  });

  /* 二维码放大：复用页面已有真实二维码，不生成或占位 */
  function qrSource(img) {
    var target = img || $('#qrOpen img');
    return target ? (target.dataset.zoomSrc || target.getAttribute('src') || '') : '';
  }
  function openQrDialog(options) {
    if (!options.source) return;
    openModal(options.kicker, options.title, function (body) {
      var big = el('img', 'modal-qr');
      big.src = options.source;
      big.alt = options.alt;
      body.appendChild(big);
      body.appendChild(el('p', null, options.note));
    });
  }
  function openQrModal() {
    var img = $('#qrOpen img');
    openQrDialog({
      source: qrSource(img),
      kicker: 'WECHAT',
      title: '微信咨询',
      alt: '微信咨询二维码，扫码添加顾问',
      note: '扫码添加顾问，进行一对一沟通。请在添加时说明咨询主题，便于提前准备。'
    });
  }
  function openCommunityQrModal() {
    var img = $('#communityQrOpen img');
    openQrDialog({
      source: qrSource(img),
      kicker: 'CINS COMMUNITY',
      title: '加入 CINS 社群',
      alt: 'CINS 保险与保障交流群二维码，扫码加入',
      note: '扫码加入「CINS｜保险与保障交流群」。如二维码已失效，请通过页面中的电话或“预约一对一咨询”联系顾问获取最新二维码。'
    });
  }
  $('#qrOpen').addEventListener('click', openQrModal);
  $('#communityQrOpen').addEventListener('click', openCommunityQrModal);

  /* 预约一对一咨询 */
  function buildConsultationBody(body) {
    body.appendChild(el('p', 'consult-lead', '无论是家庭保障规划、保单检视，还是理赔相关问题，都可以先与顾问沟通，了解适合自己的服务方式。'));

    var channels = el('div', 'consult-channels');
    var wechat = el('div', 'consult-channel');
    wechat.appendChild(el('h3', null, '微信咨询'));
    wechat.appendChild(el('p', null, '添加顾问微信，提前说明咨询需求。'));
    if (qrSource()) {
      var qr = el('img', 'consult-qr');
      qr.src = $('#qrOpen img').getAttribute('src');
      qr.alt = '微信咨询二维码，点击查看大图';
      qr.width = 112;
      qr.height = 112;
      qr.addEventListener('click', openQrModal);
      wechat.appendChild(qr);
    } else {
      wechat.appendChild(el('p', 'consult-missing', '微信二维码尚未配置，请通过电话联系。'));
    }

    var phone = el('div', 'consult-channel');
    phone.appendChild(el('h3', null, '电话咨询'));
    phone.appendChild(el('p', null, '适合希望直接沟通保障规划、保单检视或理赔问题的情形。'));
    if (site.phone) {
      var phoneRow = el('div', 'consult-phone-row');
      var phoneLink = el('a', 'consult-phone');
      phoneLink.href = 'tel:' + String(site.phone).replace(/[^\d+]/g, '');
      phoneLink.setAttribute('aria-label', '拨打电话 ' + site.phone);
      phoneLink.innerHTML = iconPhone;
      var phoneNumber = el('span', null, displayedPhone());
      phoneNumber.setAttribute('data-phone-text', '');
      phoneLink.appendChild(phoneNumber);
      phoneRow.appendChild(phoneLink);
      phoneRow.appendChild(makePhoneToggle());
      phone.appendChild(phoneRow);
      updatePhoneDisplays();
    } else {
      phone.appendChild(el('p', 'consult-missing', '电话尚未配置，请通过微信咨询。'));
    }

    channels.appendChild(wechat);
    channels.appendChild(phone);
    body.appendChild(channels);

    var meta = el('p', 'consult-meta');
    meta.innerHTML = iconClock;
    meta.appendChild(el('span', null, '服务时间：' + (site.hours || '待补充')));
    body.appendChild(meta);
    body.appendChild(el('p', 'modal-note consult-note', '咨询主要提供保障信息梳理与规划建议，具体保险产品及相关服务以实际授权和业务范围为准。'));
  }

  function buildConsultationFooter(foot) {
    if (site.phone) {
      var call = el('a', 'btn btn-gold btn-sm', '拨打电话');
      call.href = 'tel:' + String(site.phone).replace(/[^\d+]/g, '');
      call.setAttribute('aria-label', '拨打电话 ' + site.phone);
      foot.appendChild(call);
    }
    if (qrSource()) {
      var wechat = el('button', 'btn btn-outline-brand btn-sm', '微信咨询');
      wechat.type = 'button';
      wechat.setAttribute('aria-label', '查看微信咨询二维码');
      wechat.addEventListener('click', openQrModal);
      foot.appendChild(wechat);
    } else {
      foot.appendChild(el('span', 'consult-foot-note', '微信二维码尚未配置，请通过电话联系。'));
    }
  }

  function openConsultationModal() {
    openModal('CONSULTATION', '预约一对一咨询', buildConsultationBody, buildConsultationFooter);
  }
  $$('[data-consult]').filter(function (node) { return node.tagName === 'BUTTON'; }).forEach(function (btn) {
    btn.addEventListener('click', openConsultationModal);
  });

  /* 浮动快捷入口 */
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

  var themeLabels = { light: '日间模式', dark: '夜间模式' };
  function normalizeTheme(value) {
    return ['auto', 'light', 'dark'].indexOf(value) !== -1 ? value : 'auto';
  }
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
    var button = $('[data-quick="theme"]');
    if (button) {
      var label = themeLabels[resolved];
      button.setAttribute('aria-label', '当前主题：' + label + '，点击切换');
      button.setAttribute('title', label);
      button.setAttribute('data-label', label);
    }
  }
  function nextTheme(pref) {
    return resolveTheme(pref) === 'dark' ? 'light' : 'dark';
  }
  function handleInstall() {
    if (installPrompt) {
      installPrompt.prompt();
      installPrompt.userChoice.then(function () { installPrompt = null; });
      return;
    }
    openModal('ADD TO DESKTOP', '添加到桌面', function (body) {
      body.appendChild(el('p', null, '请在浏览器菜单中选择“添加到主屏幕”或“安装应用”，即可把 CINS 放到桌面，之后可像普通应用一样打开。'));
      body.appendChild(el('p', 'modal-note', 'iPhone / iPad：点击底部分享按钮 → 添加到主屏幕。Chrome / Edge：点击右上角菜单 → 安装应用或添加到桌面。'));
    });
  }
  function runQuickAction(action) {
    if (action === 'consult') openConsultationModal();
    else if (action === 'community') openCommunityQrModal();
    else if (action === 'insights') window.open('./insights.html', '_blank', 'noopener,noreferrer');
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
  applyTheme(currentThemePreference());
  if (window.matchMedia) {
    var systemThemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    var onSystemThemeChange = function () {
      if (currentThemePreference() === 'auto') applyTheme('auto');
    };
    if (systemThemeQuery.addEventListener) systemThemeQuery.addEventListener('change', onSystemThemeChange);
    else if (systemThemeQuery.addListener) systemThemeQuery.addListener(onSystemThemeChange);
  }
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  /* 滚动淡入 */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    $$('.reveal').forEach(function (node) { revealObserver.observe(node); });
  } else {
    $$('.reveal').forEach(function (node) { node.classList.add('is-visible'); });
  }

  /* 预留后台接口：HTTP 环境下按 CINS_SITE.cmsEndpoint 拉取 JSON 并浅覆盖内容 */
  if (site.cmsEndpoint && /^https?:$/.test(location.protocol)) {
    fetch(site.cmsEndpoint, { cache: 'no-store' })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (payload) { if (payload) applyContent(payload); })
      .catch(function () { /* 无后台时保留内置内容 */ });
  }

  function applyContent(payload) {
    if (payload.site) {
      if (payload.site.phone) {
        site.phone = payload.site.phone;
        setPhone(site.phone);
      }
      if (payload.site.hours) {
        site.hours = payload.site.hours;
        setHours(site.hours);
      }
    }
    if (payload.services) {
      Object.keys(payload.services).forEach(function (id) {
        var patch = payload.services[id];
        if (!services[id]) services[id] = {};
        Object.keys(patch).forEach(function (key) { services[id][key] = patch[key]; });
        var card = $('[data-service="' + id + '"]');
        if (card && patch.title) $('.service-title', card).textContent = patch.title;
        if (card && patch.excerpt) $('.service-desc', card).textContent = patch.excerpt;
      });
    }
    if (payload.articles) {
      Object.keys(payload.articles).forEach(function (id) {
        var patch = payload.articles[id];
        if (!articles[id]) articles[id] = {};
        Object.keys(patch).forEach(function (key) { articles[id][key] = patch[key]; });
        var node = $('[data-article="' + id + '"]');
        if (!node) return;
        if (patch.title) $('.article-main strong', node).textContent = patch.title;
        if (patch.excerpt) $('.article-excerpt', node).textContent = patch.excerpt;
        if (patch.categoryLabel) $('.article-cat', node).textContent = patch.categoryLabel;
      });
    }
  }
})();
