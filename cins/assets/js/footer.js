(function () {
  'use strict';

  var markup = [
    '<footer class="site-footer">',
    '  <div class="wrap footer-inner">',
    '    <div class="footer-main">',
    '      <div class="footer-brand">',
    '        <span class="footer-logo">CINS</span>',
    '        <p class="footer-desc"><span class="footer-desc-en">CINS · Consultant Insurance</span><span>专业保险顾问 · 全方位保障规划</span></p>',
    '      </div>',
    '      <div class="footer-statement">',
    '        <ul class="footer-principles">',
    '          <li><svg class="principle-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="3.2"/><path d="M5.5 20c.6-3.6 3.1-5.6 6.5-5.6s5.9 2 6.5 5.6"/></svg>独立</li>',
    '          <li><svg class="principle-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M9 7V5h6v2M3 12h18"/></svg>专业</li>',
    '          <li><svg class="principle-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M7 19h10M5 8h14"/><path d="m7 8-3 6h6L7 8Zm10 0-3 6h6l-3-6Z"/></svg>中立</li>',
    '          <li><svg class="principle-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.1-2.7 7.3-7 8.5-4.3-1.2-7-4.4-7-8.5V6l7-3Z"/><path d="m8.7 12 2.4 2.4 4.2-4.7"/></svg>可信赖</li>',
    '        </ul>',
    '        <p class="footer-tagline">CINS — Your Protection, Our Commitment.</p>',
    '      </div>',
    '    </div>',
    '    <div class="footer-bottom">',
    '      <div class="footer-meta">',
    '        <p>© <span data-year>2026</span> CINS. All Rights Reserved.</p>',
    '        <span>CONSULTANT + INSURANCE</span>',
    '      </div>',
    '      <p class="disclaimer">免责声明：网站内容仅用于保险知识分享与咨询交流，具体保险责任、保障范围及理赔条件以保险合同和保险公司正式条款为准。</p>',
    '    </div>',
    '  </div>',
    '</footer>'
  ].join('\n');

  var mounts = document.querySelectorAll('[data-site-footer]');
  for (var i = 0; i < mounts.length; i++) {
    mounts[i].innerHTML = markup;
    var year = mounts[i].querySelector('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());
  }
})();
