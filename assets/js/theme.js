/* Leo's World — three-state theme: system / day / night */
window.LeoTheme = (function () {
  'use strict';

  var KEY = 'leo.theme';
  var MODES = ['auto', 'light', 'dark'];
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var mode = 'auto';

  try {
    var saved = window.localStorage.getItem(KEY);
    if (MODES.indexOf(saved) >= 0) mode = saved;
  } catch (e) { /* storage disabled: fall back to system */ }

  function apply() {
    var root = document.documentElement;
    var dark = mode === 'dark' || (mode === 'auto' && media.matches);
    root.setAttribute('data-mode', mode);
    root.setAttribute('data-dark', dark ? '1' : '0');
    root.style.colorScheme = dark ? 'dark' : 'light';

    var label = document.getElementById('themeLabel');
    if (label && window.LeoI18n) label.textContent = window.LeoI18n.t('theme.short.' + mode);
    var btn = document.getElementById('themeBtn');
    if (btn && window.LeoI18n) btn.setAttribute('aria-label', window.LeoI18n.t('theme.' + mode));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#141B25' : '#FFFDF8');
  }

  function cycle() {
    mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
    try { window.localStorage.setItem(KEY, mode); } catch (e) { /* ignore */ }
    apply();
  }

  function init() {
    var btn = document.getElementById('themeBtn');
    if (btn) btn.addEventListener('click', cycle);
    if (media.addEventListener) media.addEventListener('change', apply);
    else if (media.addListener) media.addListener(apply);
    apply();
  }

  return { init: init, apply: apply, cycle: cycle, current: function () { return mode; } };
})();
