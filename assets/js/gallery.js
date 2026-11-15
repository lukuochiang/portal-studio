/* Leo's World — lightbox and dialogs */
window.LeoUI = (function () {
  'use strict';

  var active = null;
  var lightboxItems = [];
  var lightboxIndex = 0;

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function lock(yes) {
    document.body.style.overflow = yes ? 'hidden' : '';
  }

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
    root.setAttribute('aria-label', 'Image preview');
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML =
      '<button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Previous image">‹</button>' +
      '<div class="lightbox__inner">' +
        '<img class="lightbox__image" alt="">' +
        '<div class="lightbox__caption"></div>' +
        '<button class="lightbox__close" type="button" aria-label="Close preview">×</button>' +
      '</div>' +
      '<button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Next image">›</button>';
    document.body.appendChild(root);

    root.addEventListener('click', function (e) {
      if (e.target === root) close();
    });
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
        '<button class="modal__close" type="button" aria-label="Close">×</button>' +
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
    var gallery = Array.isArray(item.gallery) && item.gallery.length
      ? item.gallery : [item.cover];
    var html =
      '<h2 class="modal__title">' + esc(item.title) + '</h2>' +
      '<div class="modal__meta">' + esc(item.date) + ' · ' + esc(item.category) + '</div>' +
      (item.description ? '<p class="modal__text">' + esc(item.description) + '</p>' : '') +
      (item.process
        ? '<h3 class="modal__section-title">Making process</h3><p class="modal__text">' + esc(item.process) + '</p>'
        : '') +
      '<h3 class="modal__section-title">Pictures (' + gallery.length + ')</h3>' +
      '<div class="modal__gallery">' +
        gallery.map(function (src, i) {
          return '<button type="button" data-index="' + i + '" aria-label="Open picture ' + (i + 1) + '">' +
                 '<img src="' + esc(src) + '" alt="' + esc(item.title) + ' picture ' + (i + 1) + '" loading="lazy">' +
                 '</button>';
        }).join('') +
      '</div>';
    openModal(html);
    Array.prototype.forEach.call(
      document.querySelectorAll('#modal .modal__gallery button'),
      function (btn) {
        btn.addEventListener('click', function () {
          openLightbox(gallery.map(function (src, i) {
            return { src: src, caption: item.title + ' · ' + (i + 1) };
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
          '<div>这段视频还是 DEMO 占位。<br>公开视频请先裁切、遮挡并移除元数据后再加入。</div>' +
          '<small>Add a processed, privacy-checked video to <code>data/moments.json</code></small>' +
        '</div></div>';
    var html =
      '<h2 class="modal__title">' + esc(item.title) + '</h2>' +
      '<div class="modal__meta">' + esc(item.date) + ' · ' + esc(item.category) + '</div>' +
      (item.description ? '<p class="modal__text">' + esc(item.description) + '</p>' : '') +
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
    openLightbox: openLightbox,
    openModal: openModal,
    openCreation: openCreation,
    openMoment: openMoment,
    close: close,
    esc: esc
  };
})();
