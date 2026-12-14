(function () {
  'use strict';

  var navItems = [
    { key: 'home', label: '首页', icon: '<path d="M4 10.5 12 4l8 6.5V20H4v-9.5Z"/><path d="M9.5 20v-6h5v6"/>' },
    { key: 'services', label: '服务', icon: '<rect x="4" y="4" width="6" height="6" rx="1.2"/><rect x="14" y="4" width="6" height="6" rx="1.2"/><rect x="4" y="14" width="6" height="6" rx="1.2"/><rect x="14" y="14" width="6" height="6" rx="1.2"/>' },
    { key: 'planning', label: '规划', icon: '<circle cx="12" cy="12" r="8"/><path d="m15 9-2.2 4.8L8 16l2.2-4.8L15 9Z"/>' },
    { key: 'insights', label: '资讯', icon: '<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>' },
    { key: 'about', label: '关于', icon: '<circle cx="12" cy="8" r="3.2"/><path d="M5 20c.7-3.6 3.3-5.5 7-5.5s6.3 1.9 7 5.5"/>' },
    { key: 'contact', label: '联系', icon: '<path d="M4 5h16v10a2 2 0 0 1-2 2H9l-5 4V5Z"/><path d="M8 10h8M8 13h5"/>' }
  ];

  function buildHeader(page) {
    var isIndex = page === 'index';
    var brandHref = isIndex ? '#home' : './index.html';
    var hrefs = isIndex
      ? ['#home', '#services', '#planning', '#insights', '#about', '#contact']
      : ['./index.html#home', './index.html#services', './index.html#planning', './insights.html', './index.html#about', './index.html#contact'];

    var navLinks = navItems.map(function (item, i) {
      var attrs = ' href="' + hrefs[i] + '"';
      if (isIndex) attrs += ' data-nav="' + item.key + '"';
      if (!isIndex && item.key === 'insights') attrs += ' aria-current="page"';
      return '<a' + attrs + '><svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">' + item.icon + '</svg>' + item.label + '</a>';
    }).join('');

    var actions = isIndex ? '<a class="btn btn-gold btn-sm" href="#contact" data-consult>预约咨询</a>' : '';

    return [
      '<header class="site-header" id="siteHeader">',
      '  <div class="wrap header-inner">',
      '    <a class="brand" href="' + brandHref + '" aria-label="CINS 首页">',
      '      <img class="brand-mark" src="./assets/images/cins-logo.svg" alt="" width="38" height="38">',
      '      <span class="brand-word">CINS</span>',
      '      <span class="brand-sub">Insurance Consultant</span>',
      '    </a>',
      '    <nav class="nav" id="nav" aria-label="主导航">',
      navLinks,
      '    </nav>',
      '    <div class="header-actions">',
      actions,
      '      <button class="menu-btn" id="menuToggle" type="button" aria-label="展开菜单" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>',
      '    </div>',
      '  </div>',
      '</header>'
    ].join('\n');
  }

  var mounts = document.querySelectorAll('[data-site-header]');
  for (var i = 0; i < mounts.length; i++) {
    mounts[i].innerHTML = buildHeader(mounts[i].getAttribute('data-page'));
  }
})();
