/* CAKE. 甜屿 — 渲染与交互，零依赖 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function stars(n) { return '★'.repeat(n) + '☆'.repeat(Math.max(0, 5 - n)); }

  var SITE = window.CAKE_SITE || {};
  var CATS = window.CAKE_CATS || [];
  var DATA = (window.CAKE_DATA || []).slice();
  var catMap = {};
  CATS.forEach(function (c) { catMap[c.key] = c; });

  var state = { search: '', cat: 'all', sort: 'new' };

  /* ---------- shared chrome ---------- */
  $('year').textContent = new Date().getFullYear();
  var host = window.location.hostname || SITE.domain || 'cake.fs.kg';
  $('footerHost').textContent = host;
  var mail = SITE.email || 'lukc@v.cd';
  ['mailLink', 'footerMail'].forEach(function (id) {
    var a = $(id); if (a) a.href = 'mailto:' + mail;
  });

  var menu = $('menuToggle'), nav = $('nav');
  menu.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '收起菜单' : '展开菜单');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('is-open');
      menu.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- stats ---------- */
  $('statTotal').textContent = DATA.length;
  $('statCats').textContent = CATS.length;
  $('statTop').textContent = DATA.filter(function (d) { return d.rating === 5; }).length;

  /* ---------- filters ---------- */
  function chip(value, text, current) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (value === current ? ' is-active' : '');
    b.textContent = text;
    b.dataset.value = value;
    b.addEventListener('click', function () {
      state.cat = value;
      Array.prototype.forEach.call(b.parentNode.querySelectorAll('.chip'), function (c) {
        c.classList.toggle('is-active', c === b);
      });
      render();
    });
    return b;
  }
  var box = $('catFilters');
  box.appendChild(chip('all', '全部口味', state.cat));
  CATS.forEach(function (c) { box.appendChild(chip(c.key, c.label, state.cat)); });

  $('search').addEventListener('input', function (e) { state.search = e.target.value; render(); });
  $('sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
  $('reset').addEventListener('click', function () {
    state = { search: '', cat: 'all', sort: 'new' };
    $('search').value = '';
    $('sort').value = 'new';
    Array.prototype.forEach.call(document.querySelectorAll('.chip'), function (c) {
      c.classList.toggle('is-active', c.dataset.value === 'all');
    });
    render();
  });

  /* ---------- render ---------- */
  function visible() {
    var q = state.search.trim().toLowerCase();
    var list = DATA.filter(function (d) {
      if (state.cat !== 'all' && d.category !== state.cat) return false;
      if (!q) return true;
      var cat = catMap[d.category] || {};
      return [d.id, d.name, d.en, d.desc, d.detail, d.taste, d.mood,
        d.pairing, cat.label, (d.tags || []).join(' ')].join(' ').toLowerCase().indexOf(q) >= 0;
    });
    if (state.sort === 'rating') {
      list.sort(function (a, b) { return b.rating - a.rating || String(b.date).localeCompare(a.date); });
    } else if (state.sort === 'name') {
      list.sort(function (a, b) { return String(a.name).localeCompare(String(b.name), 'zh-CN'); });
    } else if (state.sort === 'old') {
      list.sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
    } else {
      list.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    }
    return list;
  }

  function cardHtml(d) {
    var cat = catMap[d.category] || { label: d.category };
    var tags = (d.tags || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
    return '<article class="cake-card" tabindex="0" role="button" data-id="' + esc(d.id) +
      '" aria-label="查看 ' + esc(d.name) + ' 详情">' +
      '<div class="card-top"><span class="card-emoji" aria-hidden="true">' + esc(d.emoji) + '</span>' +
      '<span class="card-cat">' + esc(cat.label) + '</span></div>' +
      '<h3>' + esc(d.name) + '</h3>' +
      '<p class="card-en">' + esc(d.en) + '</p>' +
      '<p class="card-desc">' + esc(d.desc) + '</p>' +
      '<div class="card-meta"><span class="card-rating" aria-label="评分 ' + d.rating + ' 星">' +
      esc(stars(d.rating)) + '</span><span class="card-date">' + esc(d.date) + '</span></div>' +
      (tags ? '<div class="card-tags">' + tags + '</div>' : '') +
      '</article>';
  }

  function render() {
    var list = visible();
    $('resultCount').textContent = list.length + ' / ' + DATA.length + ' 条甜点记录';
    $('cakeList').innerHTML = list.map(cardHtml).join('');
    $('empty').hidden = list.length > 0;
  }
  render();

  /* ---------- detail modal ---------- */
  var modal = $('modal'), modalBody = $('modalBody'), lastFocus = null;

  function fact(label, value) {
    return '<div class="modal-fact"><dt>' + esc(label) + '</dt><dd>' + esc(value || '—') + '</dd></div>';
  }
  function openModal(d) {
    var cat = catMap[d.category] || { label: d.category };
    modalBody.innerHTML =
      '<div class="modal-top">' +
        '<span class="modal-emoji" aria-hidden="true">' + esc(d.emoji) + '</span>' +
        '<div><p class="modal-id">' + esc(d.id) + ' · ' + esc(cat.label) + '</p>' +
        '<h2 class="modal-title" id="modalTitle">' + esc(d.name) + '</h2>' +
        '<p class="modal-en">' + esc(d.en) + '</p></div></div>' +
      '<p class="modal-desc">' + esc(d.desc) + '</p>' +
      '<p class="modal-detail">' + esc(d.detail) + '</p>' +
      '<dl class="modal-facts">' +
        fact('口感', d.taste) + fact('适合什么时候', d.mood) +
        fact('搭配', d.pairing) + fact('记录于', d.date) +
      '</dl>' +
      '<div class="modal-tip"><b>小贴士</b><span>' + esc(d.tip || '—') + '</span></div>' +
      '<div class="modal-rating" aria-label="评分 ' + d.rating + ' 星">' + esc(stars(d.rating)) + '</div>';
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    $('modalClose').focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    modalBody.innerHTML = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $('cakeList').addEventListener('click', function (e) {
    var card = e.target.closest('.cake-card');
    if (!card) return;
    var d = DATA.filter(function (x) { return x.id === card.dataset.id; })[0];
    if (d) openModal(d);
  });
  $('cakeList').addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var card = e.target.closest('.cake-card');
    if (!card) return;
    e.preventDefault();
    var d = DATA.filter(function (x) { return x.id === card.dataset.id; })[0];
    if (d) openModal(d);
  });
  $('modalClose').addEventListener('click', closeModal);
  modal.querySelector('[data-close]').addEventListener('click', closeModal);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  /* ---------- today's treat ---------- */
  var lastPick = null;
  $('surpriseBtn').addEventListener('click', function () {
    var pool = DATA.filter(function (d) { return d.id !== lastPick; });
    var pick = pool[Math.floor(Math.random() * pool.length)] || DATA[0];
    if (!pick) return;
    lastPick = pick.id;
    $('surpriseCard').innerHTML =
      '<div class="surprise-pick"><div class="pick-emoji" aria-hidden="true">' + esc(pick.emoji) + '</div>' +
      '<h3>' + esc(pick.name) + '</h3><p class="pick-en">' + esc(pick.en) + '</p>' +
      '<p class="pick-taste">' + esc(pick.taste) + ' · ' + esc(stars(pick.rating)) + '</p></div>';
  });
})();
