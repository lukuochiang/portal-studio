/* Leo's World — lightbox and dialogs */
window.LeoUI = (function () {
  'use strict';

  var active = null;
  var lightboxItems = [];
  var lightboxIndex = 0;
  var L = LeoI18n.localized;
  var t = LeoI18n.t;

  var CATS = {
    'paper-craft': ['Paper Craft', '纸艺'], 'building': ['Building', '积木模型'],
    'diy': ['DIY', '手工 DIY'], 'collage': ['Collage', '拼贴'], 'clay': ['Clay', '黏土'],
    'dance': ['Dance', '舞蹈'], 'talent': ['Talent', '才艺'],
    'activity': ['Activity', '活动'], 'memory': ['Memory', '纪念'],
    'painting': ['Painting', '绘画'], 'watercolor': ['Watercolor', '水彩'],
    'oil-pastel': ['Oil Pastel', '油画棒'], 'colored-pencil': ['Colored Pencil', '彩铅'],
    'doodle': ['Doodle', '涂鸦'], 'mixed': ['Mixed', '综合材料'], 'drawing': ['Drawing', '素描']
  };

  function catLabel(value) {
    var pair = CATS[value];
    return pair ? pair[LeoI18n.lang() === 'cn' ? 1 : 0] : String(value || '');
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function lock(yes) { document.body.style.overflow = yes ? 'hidden' : ''; }

  function close() {
    if (!active) return;
    active.classList.remove('is-open');
    active.setAttribute('aria-hidden', 'true');
    var video = active.querySelector('video');
    if (video) { video.pause(); video.removeAttribute('src'); video.load(); }
    active = null;
    lock(false);
  }

  function show(node) {
    close();
    active = node;
    node.classList.add('is-open');
    node.setAttribute('aria-hidden', 'false');
    lock(true);
    var focusable = node.querySelector('button, video');
    if (focusable) focusable.focus();
  }

  function makeLightbox() {
    if (document.getElementById('lightbox')) return document.getElementById('lightbox');
    var root = document.createElement('div');
    root.id = 'lightbox';
    root.className = 'lightbox';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML =
      '<button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="' + esc(t('modal.prev')) + '">‹</button>' +
      '<div class="lightbox__inner">' +
        '<img class="lightbox__image" alt="">' +
        '<div class="lightbox__caption"></div>' +
        '<button class="lightbox__close" type="button" aria-label="' + esc(t('modal.close')) + '">×</button>' +
      '</div>' +
      '<button class="lightbox__nav lightbox__nav--next" type="button" aria-label="' + esc(t('modal.next')) + '">›</button>';
    document.body.appendChild(root);
    root.setAttribute('aria-label', t('modal.preview'));

    root.addEventListener('click', function (e) { if (e.target === root) close(); });
    root.querySelector('.lightbox__close').addEventListener('click', close);
    root.querySelector('.lightbox__nav--prev').addEventListener('click', function () { step(-1); });
    root.querySelector('.lightbox__nav--next').addEventListener('click', function () { step(1); });
    return root;
  }

  function renderLightbox() {
    var root = document.getElementById('lightbox');
    var item = lightboxItems[lightboxIndex];
    if (!item || !root) return;
    var img = root.querySelector('.lightbox__image');
    img.src = item.src;
    img.alt = item.caption || 'Work image';
    root.querySelector('.lightbox__caption').innerHTML =
      '<span>' + esc(item.caption || '') + '</span><span>' +
      (lightboxIndex + 1) + ' / ' + lightboxItems.length + '</span>';
    var many = lightboxItems.length > 1;
    root.querySelector('.lightbox__nav--prev').hidden = !many;
    root.querySelector('.lightbox__nav--next').hidden = !many;
  }

  function step(delta) {
    if (lightboxItems.length < 2) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  }

  function openLightbox(items, index) {
    if (!items || !items.length) return;
    var root = makeLightbox();
    lightboxItems = items;
    lightboxIndex = index || 0;
    renderLightbox();
    show(root);
  }

  function makeModal() {
    if (document.getElementById('modal')) return document.getElementById('modal');
    var root = document.createElement('div');
    root.id = 'modal';
    root.className = 'modal';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML =
      '<div class="modal__panel">' +
        '<button class="modal__close" type="button" aria-label="' + esc(t('modal.close')) + '">×</button>' +
        '<div class="modal__content"></div>' +
      '</div>';
    document.body.appendChild(root);
    root.addEventListener('click', function (e) { if (e.target === root) close(); });
    root.querySelector('.modal__close').addEventListener('click', close);
    return root;
  }

  function openModal(html) {
    var root = makeModal();
    root.querySelector('.modal__content').innerHTML = html;
    var panel = root.querySelector('.modal__panel');
    panel.scrollTop = 0;
    show(root);
  }

  function openCreation(item) {
    var gallery = Array.isArray(item.gallery) && item.gallery.length ? item.gallery : [item.cover];
    var title = esc(L(item.title));
    var desc = L(item.description);
    var process = L(item.process);
    var html =
      '<h2 class="modal__title">' + title + '</h2>' +
      '<div class="modal__meta">' + esc(String(item.date).replace(/-/g, '.')) + ' · ' +
        esc(catLabel(item.category)) + '</div>' +
      (desc ? '<p class="modal__text">' + esc(desc) + '</p>' : '') +
      (process
        ? '<h3 class="modal__section-title">' + esc(t('modal.process')) + '</h3>' +
          '<p class="modal__text">' + esc(process) + '</p>'
        : '') +
      '<h3 class="modal__section-title">' + esc(t('modal.pictures')) + ' (' + gallery.length + ')</h3>' +
      '<div class="modal__gallery">' +
        gallery.map(function (src, i) {
          return '<button type="button" data-index="' + i + '" aria-label="' +
                 esc(t('modal.preview')) + ' ' + (i + 1) + '">' +
                 '<img src="' + esc(src) + '" alt="' + title + ' ' + (i + 1) + '" loading="lazy">' +
                 '</button>';
        }).join('') +
      '</div>';
    openModal(html);
    Array.prototype.forEach.call(
      document.querySelectorAll('#modal .modal__gallery button'),
      function (btn) {
        btn.addEventListener('click', function () {
          openLightbox(gallery.map(function (src, i) {
            return { src: src, caption: L(item.title) + ' · ' + (i + 1) };
          }), Number(btn.dataset.index));
        });
      }
    );
  }

  function openMoment(item) {
    var hasVideo = typeof item.video === 'string' && /\.(mp4|webm|ogg)(\?|$)/i.test(item.video);
    var body = hasVideo
      ? '<div class="video-frame"><video controls playsinline preload="metadata" src="' + esc(item.video) + '"></video></div>'
      : '<div class="video-frame"><div class="video-placeholder">' +
          '<div>' + esc(t('video.demo')) + '</div>' +
          '<small>' + esc(t('video.hint')) + '</small>' +
        '</div></div>';
    var desc = L(item.description);
    var html =
      '<h2 class="modal__title">' + esc(L(item.title)) + '</h2>' +
      '<div class="modal__meta">' + esc(String(item.date).replace(/-/g, '.')) + ' · ' +
        esc(catLabel(item.category)) + '</div>' +
      (desc ? '<p class="modal__text">' + esc(desc) + '</p>' : '') +
      body;
    openModal(html);
  }

  document.addEventListener('keydown', function (e) {
    if (!active) return;
    if (e.key === 'Escape') close();
    else if (active.id === 'lightbox' && e.key === 'ArrowLeft') step(-1);
    else if (active.id === 'lightbox' && e.key === 'ArrowRight') step(1);
  });

  return {
    openLightbox: openLightbox, openModal: openModal,
    openCreation: openCreation, openMoment: openMoment,
    close: close, esc: esc
  };
})();
