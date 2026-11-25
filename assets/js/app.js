/* 卜 · BU — 页面交互入口 */
(function () {
  'use strict';
  var $ = BU.$, $$ = BU.$$;
  function page() { return document.body.getAttribute('data-page') || ''; }

  function initHome() {
    var daily = BU_TAROT.daily()[0];
    var box = $('[data-daily-tarot]');
    if (box) box.innerHTML = '<span class="tag">每日一牌</span>　' + BU.esc(daily.card.name) + ' · ' + (daily.reversed ? '逆位' : '正位') + '<br><span class="muted">' + BU.esc(daily.meaning) + '</span>';
    var hex = BU_ADVANCED.dailyHexagram();
    var hbox = $('[data-daily-hex]');
    if (hbox) hbox.textContent = hex.no + ' · ' + hex.name;
  }

  function initTarot() {
    var form = $('[data-tarot-form]');
    if (!form) return;
    var out = $('[data-tarot-result]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var question = $('[data-question]').value.trim();
      var spread = $('[data-spread]').value;
      var items = BU_TAROT.draw(spread, question);
      out.innerHTML = BU_TAROT.resultHtml(items, question);
      out._payload = { items: items.map(function (i) { return { p:i.position, c:i.card.name, r:i.reversed }; }), question: question };
    });
    document.addEventListener('click', function (e) {
      if (!e.target.matches('[data-tarot-save]')) return;
      BU.addRecord('塔罗', '塔罗牌阵', out._payload || {});
      BU.toast('已保存到本地记录');
    });
    var dbox = $('[data-tarot-daily]');
    if (dbox) dbox.innerHTML = BU_TAROT.resultHtml(BU_TAROT.daily(), '每日一牌');
  }

  function initBazi() {
    var form = $('[data-bazi-form]');
    if (!form) return;
    var defaults = { year: 1990, month: 6, day: 15, hour: 12, offset: 8 };
    Object.keys(defaults).forEach(function (k) { var el = $('[data-bazi-' + k + ']'); if (el && !el.value) el.value = defaults[k]; });
    var out = $('[data-bazi-result]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      try {
        var input = {};
        Object.keys(defaults).forEach(function (k) { input[k] = $('[data-bazi-' + k + ']').value; });
        var r = BU_BAZI.calculate(input);
        out.innerHTML = BU_BAZI.resultHtml(r);
        out._payload = { pillars: r.pillars, dayMaster: r.dayMaster, input: input };
      } catch (err) { out.innerHTML = '<div class="notice">' + BU.esc(err.message) + '</div>'; }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.matches('[data-bazi-save]')) return;
      BU.addRecord('八字', '八字基础排盘', out._payload || {});
      BU.toast('已保存到本地记录');
    });
  }

  function initYinyuan() {
    var zodiacForm = $('[data-zodiac-form]');
    var out = $('[data-yinyuan-result]');
    if (zodiacForm && out) {
      zodiacForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var a = Number($('[data-year-a]').value), b = Number($('[data-year-b]').value);
        if (!a || !b || a < 1900 || b < 1900) { out.innerHTML = '<div class="notice">请输入 1900 年以后的出生年份。</div>'; return; }
        var za = BU_YINYUAN.zodiac(a), zb = BU_YINYUAN.zodiac(b), r = BU_YINYUAN.pairResult(za, zb);
        out.innerHTML = '<div class="result"><h3>' + za + ' × ' + zb + '　' + r.score + ' 分</h3><p>' + BU.esc(r.label) + '</p><ul>' + r.notes.map(function (n) { return '<li>' + BU.esc(n) + '</li>'; }).join('') + '</ul></div>' + BU_YINYUAN.resultHtml({ title:'生肖配对趣味结果', facts:[za + ' 与 ' + zb, r.label], reading:r.notes });
        out._payload = { a:a, b:b, za:za, zb:zb, score:r.score };
      });
    }
    var signBox = $('[data-yinyuan-sign]');
    if (signBox) {
      signBox.innerHTML = '<div class="card"><h3>今日姻缘签</h3><p>' + BU.esc(BU_YINYUAN.sign({ question: BU.todayKey() })) + '</p></div>';
    }
    var baziForm = $('[data-yinyuan-bazi-form]');
    if (baziForm && out) {
      baziForm.addEventListener('submit', function (e) {
        e.preventDefault();
        function val(prefix) { return { year:$('[data-'+prefix+'-y]').value, month:$('[data-'+prefix+'-m]').value, day:$('[data-'+prefix+'-d]').value, hour:$('[data-'+prefix+'-h]').value, offset:8 }; }
        try {
          var rel = BU_YINYUAN.baziRelation(val('a'), val('b'));
          out.innerHTML = BU_YINYUAN.resultHtml({ title:'八字日主关系趣味结果', facts:[rel.a + ' / ' + rel.b, '关系：' + rel.type], reading:['日主关系只是相处风格的入口，不能推导婚姻结论。'] });
          out._payload = rel;
        } catch (err) { out.innerHTML = '<div class="notice">' + BU.esc(err.message) + '</div>'; }
      });
    }
    document.addEventListener('click', function (e) {
      if (!e.target.matches('[data-yinyuan-save]')) return;
      BU.addRecord('姻缘', '姻缘趣味结果', out._payload || {}); BU.toast('已保存到本地记录');
    });
  }

  function initLiuyu() {
    var out = $('[data-liuyu-result]');
    var draw = $('[data-liuyu-draw]');
    var manualForm = $('[data-liuyu-manual]');
    function show(r) { out.innerHTML = BU_LIYU.resultHtml(r); out._payload = { ben:r.ben, bian:r.bian, values:r.values, moving:r.moving }; }
    if (draw) draw.addEventListener('click', function () { show(BU_LIYU.cast()); });
    if (manualForm) manualForm.addEventListener('submit', function (e) {
      e.preventDefault();
      try { show(BU_LIYU.manual($('[data-liuyu-values]').value.split(/[\s,，]+/))); }
      catch (err) { out.innerHTML = '<div class="notice">' + BU.esc(err.message) + '</div>'; }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.matches('[data-liuyu-save]')) return;
      BU.addRecord('六爻', '六爻起卦', out._payload || {}); BU.toast('已保存到本地记录');
    });
    var daily = $('[data-liuyu-daily]');
    if (daily) daily.textContent = (function () { var r = BU_LIYU.cast(BU.todayKey() + ':liuyu'); return r.ben.no + ' ' + r.ben.name + ' · 动爻 ' + (r.moving.join('、') || '无'); })();
  }

  function initFengshui() {
    var form = $('[data-fengshui-form]');
    var out = $('[data-fengshui-result]');
    if (!form || !out) return;
    var submit = $('button[type=submit]', form);
    var anchor = submit && submit.parentElement && submit.parentElement.parentElement === form ? submit.parentElement : submit;
    BU_FENGSHUI.QUESTIONS.forEach(function (q, idx) {
      var wrap = document.createElement('div');
      wrap.className = 'field full';
      wrap.innerHTML = '<label>' + (idx + 1) + '. ' + BU.esc(q[1]) + '</label><select data-fs="' + q[0] + '">' + q[2].map(function (o, i) { return '<option value="' + i + '">' + BU.esc(o) + '</option>'; }).join('') + '</select>';
      form.insertBefore(wrap, anchor);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var answers = {};
      BU.$$('[data-fs]', form).forEach(function (el) { answers[el.getAttribute('data-fs')] = el.value; });
      var r = BU_FENGSHUI.analyze(answers);
      out.innerHTML = BU_FENGSHUI.resultHtml(r); out._payload = r;
    });
    document.addEventListener('click', function (e) {
      if (!e.target.matches('[data-fengshui-save]')) return;
      BU.addRecord('风水', '阳宅观察', out._payload || {}); BU.toast('已保存到本地记录');
    });
  }

  function initAdvanced() {
    var q = $('[data-qimen-demo]');
    if (q) q.innerHTML = BU_ADVANCED.qimenHtml(BU_ADVANCED.qimenDemo());
    var z = $('[data-ziwei-star]');
    if (z) z.textContent = BU_ADVANCED.ziweiStar(BU.todayKey());
    var h = $('[data-advanced-hex]');
    if (h) { var d = BU_ADVANCED.dailyHexagram(); h.textContent = d.no + ' · ' + d.name; }
  }

  function initKnowledge() {
    var list = $('[data-knowledge-list]');
    if (!list) return;
    var all = window.BU_KNOWLEDGE || [];
    function render(cat) {
      var items = cat === '全部' ? all : all.filter(function (a) { return a.cat === cat; });
      list.innerHTML = items.map(function (a) {
        return '<article class="article"><h3>' + BU.esc(a.title) + '</h3><div class="meta-row"><span class="tag">' + BU.esc(a.cat) + '</span></div><p>' + BU.esc(a.summary) + '</p><details><summary>展开阅读</summary>' + (a.body||[]).map(function (p) { return '<p>' + BU.esc(p) + '</p>'; }).join('') + '<p class="source-note">来源：' + BU.esc(a.source) + '</p></details></article>';
      }).join('');
    }
    var cats = ['全部'].concat(all.map(function (a) { return a.cat; }).filter(function (v, i, arr) { return arr.indexOf(v) === i; }));
    var bar = $('[data-knowledge-filter]');
    if (bar) {
      bar.innerHTML = cats.map(function (c, i) { return '<button class="chip' + (i === 0 ? ' active' : '') + '" type="button" data-cat="' + BU.esc(c) + '">' + BU.esc(c) + '</button>'; }).join('');
      bar.addEventListener('click', function (e) {
        if (!e.target.matches('[data-cat]')) return;
        BU.$$('.chip', bar).forEach(function (b) { b.classList.remove('active'); });
        e.target.classList.add('active'); render(e.target.getAttribute('data-cat'));
      });
    }
    var search = $('[data-knowledge-search]');
    if (search) search.addEventListener('input', function () {
      var q = search.value.trim();
      var items = all.filter(function (a) { return !q || (a.title + a.summary + a.body.join('')).indexOf(q) > -1; });
      list.innerHTML = items.map(function (a) { return '<article class="article"><h3>' + BU.esc(a.title) + '</h3><p>' + BU.esc(a.summary) + '</p><p class="source-note">' + BU.esc(a.source) + '</p></article>'; }).join('');
    });
    render('全部');
  }

  function initRecords() {
    var box = $('[data-records]');
    if (!box) return;
    var list = BU.store.get('records', []);
    box.innerHTML = list.length ? list.map(function (r) {
      return '<article class="article"><div class="meta-row"><span class="tag">' + BU.esc(r.type) + '</span><span>' + new Date(r.at).toLocaleString() + '</span></div><h3>' + BU.esc(r.title) + '</h3><p>' + BU.esc(JSON.stringify(r.payload).slice(0, 180)) + '</p></article>';
    }).join('') : '<p class="muted">暂无本地记录。点击各功能里的“保存到本地”后会出现在这里。</p>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var p = page();
    if (p === 'home') initHome();
    if (p === 'tarot') initTarot();
    if (p === 'bazi') initBazi();
    if (p === 'yinyuan') initYinyuan();
    if (p === 'liuyu') initLiuyu();
    if (p === 'fengshui') initFengshui();
    if (p === 'advanced') initAdvanced();
    if (p === 'knowledge') initKnowledge();
    if (p === 'records') initRecords();
  });
})();
