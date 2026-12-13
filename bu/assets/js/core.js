/* 卜 · BU — 通用工具、本地存储与页面壳 */
(function () {
  'use strict';
  var BASE = window.BU_BASE || '';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function hash(str) {
    var h = 2166136261;
    str = String(str || '');
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function rng(seed) {
    var s = hash(seed) || 1;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >> 17;
      s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  }
  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function pick(arr, r) { return arr[Math.floor(r() * arr.length)]; }
  function shuffle(arr, r) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  var store = {
    get: function (key, fallback) {
      try {
        var raw = localStorage.getItem('bu:' + key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem('bu:' + key, JSON.stringify(value)); return true; } catch (e) { return false; }
    },
    remove: function (key) {
      try { localStorage.removeItem('bu:' + key); } catch (e) {}
    },
    clearAll: function () {
      try {
        Object.keys(localStorage).filter(function (k) { return k.indexOf('bu:') === 0; }).forEach(function (k) { localStorage.removeItem(k); });
      } catch (e) {}
    }
  };
  function addRecord(type, title, payload) {
    var list = store.get('records', []);
    list.unshift({ type: type, title: title, payload: payload, at: Date.now() });
    list = list.slice(0, 40);
    store.set('records', list);
    return list;
  }
  function toast(msg) {
    var el = $('#toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.classList.remove('show'); }, 1800);
  }

  var NAV = [
    ['首页', 'index.html', 'home'], ['八字', 'bazi/', 'bazi'], ['姻缘', 'yinyuan/', 'bond'], ['风水', 'fengshui/', 'space'],
    ['塔罗', 'tarot/', 'tarot'], ['六爻', 'liuyu/', 'hex'], ['进阶', 'advanced/', 'deep'], ['知识', 'knowledge/', 'book']
  ];
  var ICONS = {
    home: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 7 8 2.5 13.5 7v6h-11z"/><path d="M6.5 13V9h3v4"/></svg>',
    bazi: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4v8M6.3 4v8M9.7 4v8M13 4v8"/></svg>',
    bond: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="6.1" cy="8" r="3.2"/><circle cx="9.9" cy="8" r="3.2"/></svg>',
    space: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><path d="m10.2 5.8-1.3 3.1-3.1 1.3 1.3-3.1z"/></svg>',
    tarot: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="4" width="7" height="9" rx="1"/><rect x="6.5" y="3" width="7" height="9" rx="1"/><path d="M10 6v3M8.5 7.5h3"/></svg>',
    hex: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3.8h10M3 6.2h10M3 8.6h4M9.2 8.6H13M3 11h10M3 13.4h10"/></svg>',
    deep: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.2 9.5 6.5 13.8 8 9.5 9.5 8 13.8 6.5 9.5 2.2 8 6.5 6.5z"/></svg>',
    book: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 3.5h4a2 2 0 0 1 1.5.7 2 2 0 0 1 1.5-.7h4v9h-4a2 2 0 0 0-1.5.7 2 2 0 0 0-1.5-.7h-4z"/><path d="M8 4.2v9"/></svg>'
  };
  function navItems() {
    return NAV.map(function (n) {
      return '<a href="' + BASE + n[1] + '">' + (ICONS[n[2]] || '') + '<span>' + n[0] + '</span></a>';
    }).join('');
  }
  function headerHtml() {
    return '<header class="site-header"><div class="container header-inner">' +
      '<a class="brand" href="' + BASE + 'index.html"><span class="brand-mark">卜</span><span class="brand-text"><span class="brand-name">卜</span><span class="brand-en">BU</span></span></a>' +
      '<nav class="nav">' + navItems() + '</nav>' +
      '<button class="menu-btn" type="button" data-menu aria-label="打开菜单">☰</button>' +
      '<div class="mobile-nav" data-mobile-nav>' + navItems() + '</div>' +
      '</div></header>';
  }
  function footerHtml() {
    return '<footer class="site-footer"><div class="container"><div class="footer-inner">' +
      '<div class="footer-brand-block"><div class="brand-mark">卜</div><p class="footer-note">' + esc(BU_SITE.slogan) + ' ' + esc(BU_SITE.description) + '</p></div>' +
      '<div class="footer-col"><h3>站点</h3><p class="footer-note"><a href="' + BASE + 'about/index.html">关于与免责声明</a><br><a href="' + BASE + 'knowledge/index.html">知识库</a><br><a href="' + BASE + 'knowledge/sources.html">资料来源</a></p></div>' +
      '<div class="footer-col"><div class="footer-col-head"><h3>本地记录</h3><button class="btn small soft" type="button" data-clear-local>清除本地记录</button></div><p class="footer-note">默认不保存个人测算信息。收藏与记录仅存于当前浏览器。</p></div>' +
      '</div><div class="footer-bottom"><span>© <span data-year></span> 卜 · BU</span><span>' + esc(BU_SITE.disclaimer) + '</span></div></div></footer>';
  }
  function initShell() {
    var shell = $('[data-shell]');
    if (!shell) return;
    shell.insertAdjacentHTML('afterbegin', headerHtml());
    shell.insertAdjacentHTML('beforeend', footerHtml());
    var btn = $('[data-menu]');
    var nav = $('[data-mobile-nav]');
    if (btn && nav) btn.addEventListener('click', function () { nav.classList.toggle('open'); });
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    var clear = $('[data-clear-local]');
    if (clear) clear.addEventListener('click', function () {
      if (confirm('确定清除本站保存在本地的所有记录与收藏吗？')) { store.clearAll(); toast('本地记录已清除'); }
    });
    var path = location.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '') || 'index.html';
    $$('.nav a, .mobile-nav a').forEach(function (a) {
      var href = a.getAttribute('href').replace(/^\.\//, '');
      var norm = href.replace(/index\.html$/, '').replace(/\/$/, '') || 'index.html';
      if (path === norm || (norm !== 'index.html' && path.indexOf(norm) === 0)) a.style.color = 'var(--gold-deep)';
    });
  }

  window.BU = {
    BASE: BASE, $: $, $$: $$, esc: esc, hash: hash, rng: rng, todayKey: todayKey, pick: pick, shuffle: shuffle,
    store: store, addRecord: addRecord, toast: toast, initShell: initShell
  };
  document.addEventListener('DOMContentLoaded', initShell);
})();
