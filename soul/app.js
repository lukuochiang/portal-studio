(function () {
  'use strict';

  var EMAIL = 'lukc@v.cd';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var DETAILS = {
    about: {
      title: 'ABOUT ME',
      text: '一个喜欢把复杂问题拆成简单界面的开发者。相信好的产品不该喧哗，它只需要刚好懂你。平时写代码、画界面、折腾小工具，偶尔写点东西记录过程。'
    },
    projects: {
      title: 'PROJECTS',
      text: '这里陈列着一些认真做过的小项目：有的为了解决自己的麻烦，有的只是好奇心的产物。每个项目都有它自己的故事，也都有可以继续打磨的地方。'
    },
    skills: {
      title: 'SKILLS',
      text: '前端是我的主场，也乐于往后端和部署那一侧多走几步。熟练使用 HTML / CSS / JavaScript，了解 Vue、React 与 TypeScript，重视可访问性、性能与细节。'
    },
    contact: {
      title: 'CONTACT',
      text: '有新点子、合作邀请，或者只是想打个招呼，都可以发邮件给我。通常会在一两天内回复——除非我正在调试某个诡异的 CSS 问题。'
    }
  };

  var modal = document.getElementById('detailModal');
  var modalTitle = document.getElementById('modalTitle');
  var modalText = document.getElementById('modalText');
  var toast = document.getElementById('toast');
  var toastTimer = null;
  var lastFocused = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }

  function copyText(text, message) {
    function fallback() {
      var field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      try { document.execCommand('copy'); showToast(message); }
      catch (e) { showToast('复制失败，请手动复制'); }
      document.body.removeChild(field);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(message); }).catch(fallback);
    } else {
      fallback();
    }
  }

  function openDetail(key) {
    var data = DETAILS[key];
    if (!data || !modal) return;
    lastFocused = document.activeElement;
    modalTitle.textContent = data.title;
    modalText.textContent = data.text;
    modal.hidden = false;
    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  document.querySelectorAll('[data-detail]').forEach(function (trigger) {
    trigger.addEventListener('click', function () { openDetail(trigger.dataset.detail); });
    if (trigger.tagName !== 'BUTTON') {
      trigger.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openDetail(trigger.dataset.detail);
        }
      });
    }
  });

  if (modal) {
    modal.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', closeDetail);
    });
    var modalCard = modal.querySelector('.modal-card');
    modal.addEventListener('keydown', function (event) {
      if (event.key !== 'Tab' || !modalCard) return;
      var focusables = modalCard.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeDetail();
  });

  var cards = document.getElementById('cards');
  document.querySelectorAll('[data-focus]').forEach(function (link) {
    link.addEventListener('click', function () {
      var key = link.getAttribute('data-focus');
      var targetCard = cards && cards.querySelector('.fcard[data-detail="' + key + '"]');
      if (targetCard) {
        targetCard.classList.remove('is-active');
        void targetCard.offsetWidth;
        targetCard.classList.add('is-active');
        window.setTimeout(function () { targetCard.classList.remove('is-active'); }, 900);
      }
      if (cards) {
        try { cards.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' }); }
        catch (e) { cards.scrollIntoView(); }
      }
    });
  });

  var copyEmail = document.getElementById('copyEmail');
  if (copyEmail) copyEmail.addEventListener('click', function () { copyText(EMAIL, '邮箱已复制'); });

  var codeWindow = document.querySelector('[data-copy-code]');
  if (codeWindow) {
    codeWindow.addEventListener('click', function () {
      var body = codeWindow.querySelector('.code-body');
      copyText(body ? body.innerText : '', '代码已复制');
    });
    codeWindow.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        codeWindow.click();
      }
    });
  }

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    document.querySelectorAll('.fcard, .code-window').forEach(function (el, index) {
      el.classList.add('reveal');
      el.style.transitionDelay = (index % 4) * 60 + 'ms';
      observer.observe(el);
    });
  }

  var countdown = document.getElementById('countdown');
  var flipHours = document.getElementById('flipHours');
  var flipMins = document.getElementById('flipMins');
  var flipSecs = document.getElementById('flipSecs');
  var cdAxis = document.getElementById('cdAxis');
  var WEEK_SHORT = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  var axisKey = '';

  function pad2(n) { return ('0' + n).slice(-2); }

  function setFlip(el, value) {
    if (!el) return;
    var top = el.querySelector('.flip-card__half--top span');
    var bottom = el.querySelector('.flip-card__half--bottom span');
    if (el.getAttribute('data-value') === value) {
      if (top && top.textContent !== value) {
        top.textContent = value;
        bottom.textContent = value;
      }
      return;
    }
    var oldValue = el.getAttribute('data-value') || value;
    el.setAttribute('data-value', value);
    var flipTop = el.querySelector('.flip-card__flip--top');
    var flipBottom = el.querySelector('.flip-card__flip--bottom');
    top.textContent = value;
    bottom.textContent = value;
    if (reduceMotion) return;
    flipTop.querySelector('span').textContent = oldValue;
    flipBottom.querySelector('span').textContent = value;
    flipTop.style.animation = 'none';
    flipBottom.style.animation = 'none';
    void flipTop.offsetWidth;
    flipTop.style.animation = 'flipDown .2s ease-in forwards';
    flipBottom.style.animation = 'flipUp .2s ease-out .2s forwards';
  }

  function renderWeek(now) {
    if (!cdAxis) return;
    var key = now.getFullYear() + '-' + now.getMonth() + '-' + now.getDate();
    if (key === axisKey) return;
    axisKey = key;
    var offset = now.getDay() === 0 ? 6 : now.getDay() - 1;
    var monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
    cdAxis.textContent = '';
    for (var i = 0; i < 7; i++) {
      var d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      var cell = document.createElement('div');
      cell.className = 'cd-cell';
      if (i === offset) cell.className += ' is-today';
      var week = document.createElement('span');
      week.className = 'cd-week';
      week.textContent = WEEK_SHORT[i];
      var date = document.createElement('span');
      date.className = 'cd-date';
      date.textContent = String(d.getDate());
      cell.appendChild(week);
      cell.appendChild(date);
      cdAxis.appendChild(cell);
    }
  }

  function updateClock() {
    var now = new Date();
    var hh = pad2(now.getHours());
    var mm = pad2(now.getMinutes());
    var ss = pad2(now.getSeconds());
    setFlip(flipHours, hh);
    setFlip(flipMins, mm);
    setFlip(flipSecs, ss);
    if (countdown) {
      countdown.setAttribute('aria-label', '当前时间 ' + hh + ':' + mm + ':' + ss);
    }
    renderWeek(now);
  }

  if (flipSecs) {
    var firstNow = new Date();
    flipHours.setAttribute('data-value', pad2(firstNow.getHours()));
    flipMins.setAttribute('data-value', pad2(firstNow.getMinutes()));
    flipSecs.setAttribute('data-value', pad2(firstNow.getSeconds()));
    updateClock();
    window.setInterval(updateClock, 1000);
  }

  var THEME_ICONS = {
    system: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/>',
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    dark: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>'
  };
  var THEME_LABELS = { system: '跟随系统', light: '日间模式', dark: '夜间模式' };
  var themeOrder = ['system', 'light', 'dark'];
  var themeToggle = document.getElementById('themeToggle');
  var themeChoice = 'system';
  try { themeChoice = localStorage.getItem('soul.theme') || 'system'; } catch (e) {}
  if (themeOrder.indexOf(themeChoice) < 0) themeChoice = 'system';

  function currentMode() {
    if (themeChoice !== 'system') return themeChoice;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme() {
    var mode = currentMode();
    var root = document.documentElement;
    root.setAttribute('data-theme', mode);
    root.setAttribute('data-theme-choice', themeChoice);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#0d1320' : '#e9eef6');
    if (themeToggle) {
      var icon = themeToggle.querySelector('svg');
      if (icon) icon.innerHTML = THEME_ICONS[themeChoice];
      var label = THEME_LABELS[themeChoice];
      if (themeChoice === 'system') label += '（当前：' + (mode === 'dark' ? '深色' : '浅色') + '）';
      themeToggle.setAttribute('aria-label', '主题：' + label + '，点击切换');
      themeToggle.title = '主题：' + label + '，点击切换';
    }
  }

  applyTheme();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      themeChoice = themeOrder[(themeOrder.indexOf(themeChoice) + 1) % themeOrder.length];
      try { localStorage.setItem('soul.theme', themeChoice); } catch (e) {}
      applyTheme();
      showToast('已切换到' + THEME_LABELS[themeChoice]);
    });
  }

  var schemeQuery = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
  if (schemeQuery) {
    var onSchemeChange = function () { if (themeChoice === 'system') applyTheme(); };
    if (schemeQuery.addEventListener) schemeQuery.addEventListener('change', onSchemeChange);
    else if (schemeQuery.addListener) schemeQuery.addListener(onSchemeChange);
  }
})();
