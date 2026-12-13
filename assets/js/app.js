(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var site = window.CINS_SITE || {};
  var services = window.CINS_SERVICES || {};
  var articles = window.CINS_ARTICLES || {};
  var categories = window.CINS_INSIGHT_CATEGORIES || [];

  /* 年份与联系信息 */
  $('#year').textContent = String(new Date().getFullYear());

  if (site.phone) {
    var digits = String(site.phone).replace(/[^\d+]/g, '');
    var phoneLink = $('#phoneLink');
    $('#phoneText').textContent = site.phone;
    phoneLink.setAttribute('href', 'tel:' + digits);
    phoneLink.hidden = false;
    $('#phonePending').hidden = true;
  }
  if (site.hours) {
    $$('[data-contact-hours]').forEach(function (el) { el.textContent = site.hours; });
  }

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
  var lastFocused = null;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function addParagraphs(target, paragraphs) {
    (paragraphs || []).forEach(function (text) { target.appendChild(el('p', null, text)); });
  }
  function iconItem(markup, text) {
    var li = el('li', 'with-icon');
    li.innerHTML = markup;
    li.appendChild(el('span', null, text));
    return li;
  }
  var iconWechat = '<svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14a3 3 0 0 1-3 3H9l-4 3v-4.5A3 3 0 0 1 4 13V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6z"/><path d="M8 10h8M8 13h5"/></svg>';
  var iconPhone = '<svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h3l1.5 4-2 1.5a12 12 0 0 0 6 6L16 12.5l4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4 5a2 2 0 0 1 2-2z"/></svg>';
  var iconClock = '<svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>';
  function openModal(kicker, title, builder) {
    lastFocused = document.activeElement;
    modalKicker.textContent = kicker || '';
    modalTitle.textContent = title || '';
    modalBody.replaceChildren();
    builder(modalBody);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    $('.modal-close').focus();
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  $$('[data-close-modal]').forEach(function (btn) { btn.addEventListener('click', closeModal); });
  document.addEventListener('keydown', function (e) {
    if (!modal.hidden && e.key === 'Tab') {
      var focusables = $$('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])', $('.modal-panel'));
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
    $$('.filter-btn', filterWrap).forEach(function (item) {
      var active = item === btn;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    var key = btn.dataset.category;
    var count = 0;
    articleNodes.forEach(function (node) {
      var visible = key === 'all' || node.dataset.category === key;
      node.hidden = !visible;
      if (visible) {
        node.classList.add('is-visible');
        count++;
      }
    });
    $('#insightEmpty').hidden = count > 0;
  });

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

  /* 二维码放大 */
  $('#qrOpen').addEventListener('click', function () {
    var img = $('#qrOpen img');
    openModal('WECHAT', '微信咨询', function (body) {
      var big = el('img', 'modal-qr');
      big.src = img.dataset.zoomSrc || img.getAttribute('src');
      big.alt = '微信咨询二维码，扫码添加顾问';
      body.appendChild(big);
      body.appendChild(el('p', null, '扫码添加顾问，或通过页面中的电话联系。请在添加时说明咨询主题，便于提前准备。'));
    });
  });

  /* 咨询方式 */
  $$('[data-consult]').filter(function (node) { return node.tagName === 'BUTTON'; }).forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal('CONSULTATION', '预约专业咨询', function (body) {
        body.appendChild(el('p', null, 'CINS 采用一对一咨询方式。你可以先通过微信说明想讨论的问题，我们会根据情况确认沟通时间。'));
        var list = el('ul');
        list.appendChild(iconItem(iconWechat, '微信：扫描页面二维码添加顾问'));
        if (site.phone) {
          var item = iconItem(iconPhone, '电话：');
          var link = el('a', null, site.phone);
          link.href = 'tel:' + String(site.phone).replace(/[^\d+]/g, '');
          item.appendChild(link);
          list.appendChild(item);
        } else {
          list.appendChild(iconItem(iconPhone, '电话：待补充'));
        }
        list.appendChild(iconItem(iconClock, '服务时间：' + (site.hours || '待补充')));
        body.appendChild(list);
        body.appendChild(el('p', 'modal-note', '咨询仅提供信息梳理与规划建议，不构成产品推荐或收益承诺。'));
      });
    });
  });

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
        var link = $('#phoneLink');
        $('#phoneText').textContent = payload.site.phone;
        link.href = 'tel:' + String(payload.site.phone).replace(/[^\d+]/g, '');
        link.hidden = false;
        $('#phonePending').hidden = true;
      }
      if (payload.site.hours) {
        $$('[data-contact-hours]').forEach(function (n) { n.textContent = payload.site.hours; });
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
