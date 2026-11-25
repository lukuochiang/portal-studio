/* 卜 · BU — 页面交互入口 */
(function () {
  'use strict';
  var $ = BU.$, $$ = BU.$$;
  function page() { return document.body.getAttribute('data-page') || ''; }

  function collect(key, ids) {
    var list = BU.store.get(key, []);
    ids.forEach(function (id) { if (list.indexOf(id) < 0) list.push(id); });
    BU.store.set(key, list);
    return list;
  }
  function badgeList() { return BU.store.get('badges', []); }
  function award(id) {
    var list = badgeList();
    if (list.indexOf(id) > -1) return false;
    var def = (window.BU_BADGES || []).filter(function (b) { return b.id === id; })[0];
    if (!def) return false;
    list.push(id);
    BU.store.set('badges', list);
    BU.toast('解锁卜册印章 · ' + def.name);
    return true;
  }
  function checkinList() { return BU.store.get('checkins', []); }
  function dayDiff(a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000); }
  function streakDays() {
    var list = checkinList().slice().sort();
    if (!list.length) return 0;
    if (dayDiff(list[list.length - 1], BU.todayKey()) > 1) return 0;
    var n = 1;
    for (var i = list.length - 1; i > 0; i--) {
      if (dayDiff(list[i - 1], list[i]) === 1) n++; else break;
    }
    return n;
  }
  function doCheckin() {
    var k = BU.todayKey(), list = checkinList();
    if (list.indexOf(k) > -1) return false;
    list.push(k);
    BU.store.set('checkins', list);
    award('daily');
    if (streakDays() >= 7) award('daily7');
    return true;
  }
  function renderBadges() {
    $$('[data-badge-progress], [data-badge-wall]').forEach(function (box) {
      var owned = badgeList(), all = window.BU_BADGES || [];
      box.innerHTML = '<div class="badge-grid">' + all.map(function (b) {
        var on = owned.indexOf(b.id) > -1;
        return '<div class="badge' + (on ? ' owned' : '') + '" title="' + BU.esc(b.desc) + '"><span>' + BU.esc(on ? b.glyph : '·') + '</span><small>' + BU.esc(on ? b.name : '未解锁') + '</small></div>';
      }).join('') + '</div>' + (box.hasAttribute('data-badge-progress') ? '<p class="muted" style="margin-top:12px">已收集 ' + owned.length + ' / ' + all.length + ' 枚印章</p>' : '');
    });
  }
  function fortune(seed) {
    var r = BU.rng(seed || (BU.todayKey() + ':fortune'));
    return BU.pick(window.BU_FORTUNES || [], r);
  }
  function fortuneHtml(f) {
    return '<div class="fortune-card reveal"><span class="level">' + BU.esc(f.level) + '</span><h3>' + BU.esc(f.title) + '</h3><p>' + BU.esc(f.text) + '</p><p class="muted">' + BU.esc(f.advice) + '</p><span class="tag">' + BU.esc(f.tag) + '</span></div>';
  }

  document.addEventListener('click', function (e) {
    var card = e.target.closest('.tarot-card');
    if (card) { card.classList.toggle('flipped'); return; }
    var btn = e.target.closest('[data-perspective]');
    if (!btn) return;
    var wrap = btn.closest('.perspective');
    if (!wrap) return;
    $$('[data-perspective]', wrap).forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    var panel = $('[data-perspective-panel]', wrap);
    if (panel) panel.innerHTML = BU_AI.perspectiveHtml(btn.getAttribute('data-module'), btn.getAttribute('data-perspective'));
  });

  function initHome() {
    var daily = BU_TAROT.daily()[0];
    var box = $('[data-daily-tarot]');
    if (box) box.innerHTML = '<span class="tag">每日一牌</span>　' + BU.esc(daily.card.name) + ' · ' + (daily.reversed ? '逆位' : '正位') + '<br><span class="muted">' + BU.esc(daily.meaning) + '</span>';
    var hex = BU_ADVANCED.dailyHexagram();
    var hbox = $('[data-daily-hex]');
    if (hbox) hbox.textContent = hex.no + ' · ' + hex.name;

    var check = $('[data-checkin]');
    if (check) {
      var streak = $('[data-streak]');
      function paintCheckin() {
        var done = checkinList().indexOf(BU.todayKey()) > -1;
        if (streak) streak.textContent = '已连续签到 ' + streakDays() + ' 天';
        check.textContent = done ? '今日已签到' : '今日签到';
        check.disabled = done;
      }
      paintCheckin();
      check.addEventListener('click', function () {
        if (doCheckin()) { paintCheckin(); renderBadges(); BU.toast('签到成功'); }
      });
    }
    var fbox = $('[data-fortune-result]');
    if (fbox) {
      fbox.innerHTML = fortuneHtml(fortune());
      var dailyBtn = $('[data-fortune-draw]');
      var randomBtn = $('[data-fortune-random]');
      if (dailyBtn) dailyBtn.addEventListener('click', function () { fbox.innerHTML = fortuneHtml(fortune()); });
      if (randomBtn) randomBtn.addEventListener('click', function () { fbox.innerHTML = fortuneHtml(fortune(Date.now() + ':' + Math.random())); });
    }
    renderBadges();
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
      collect('tarotSeen', items.map(function (i) { return i.card.id; }));
      award('tarot');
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
        award('bazi');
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
        var hint = r.el === '同气' ? '同气强调节奏相近，也容易一起忽略盲点；可以定期引入不同视角。'
          : (r.el === '我生' || r.el === '生我') ? '相生组合适合明确分工：谁给支持、谁接住支持，避免单向付出。'
          : '相克组合更需要先把边界和期待说清，减少靠猜测相处。';
        out.innerHTML = '<div class="result"><h3>' + za + ' × ' + zb + '　' + r.score + ' 分</h3><p>' + BU.esc(r.label) + '</p></div>' + BU_YINYUAN.resultHtml({
          title: '生肖配对趣味结果',
          facts: [za + ' × ' + zb, '得分 ' + r.score + '（规则命中）', '生肖五行：' + r.ea + ' / ' + r.eb + '，' + r.el],
          tags: ['姻缘'],
          sections: [
            { title: '组合信号', items: r.notes.concat(['得分只反映以上规则是否命中，不是关系质量评分。']) },
            { title: '相处提示', items: [hint, '把「合不合」换成「哪些行为让我舒服或不舒服」，讨论会更具体。', '共同兴趣可以作起点，但现实条件与意愿仍需单独确认。'] },
            { title: '边界', items: ['生肖关系不判断忠诚、婚姻结果或任何现实事实。', '若已进入真实关系，沟通记录比任何符号都更有参考价值。'] }
          ],
          questions: ['你们最常卡住的是事实、感受还是期待？', '哪一件小事让关系更轻松？', '有没有把「生肖不合」当成不沟通的理由？']
        });
        out._payload = { a:a, b:b, za:za, zb:zb, score:r.score };
        award('yinyuan');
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
          var ea = (rel.a.match(/（(.+?)）/) || [,''])[1], eb = (rel.b.match(/（(.+?)）/) || [,''])[1];
          var yangA = ['甲','丙','戊','庚','壬'].indexOf(rel.a.charAt(0)) > -1 ? '阳' : '阴';
          var yangB = ['甲','丙','戊','庚','壬'].indexOf(rel.b.charAt(0)) > -1 ? '阳' : '阴';
          var TRAIT = { 木:'偏向成长与空间，重视被尊重的节奏', 火:'偏向表达与回应，重视被看见的感觉', 土:'偏向稳定与承诺，重视可预期的安排', 金:'偏向边界与规则，重视清晰的责任', 水:'偏向流动与感受，重视允许变化的空间' };
          out.innerHTML = BU_YINYUAN.resultHtml({
            title: '八字日主关系趣味结果',
            facts: [rel.a + ' / ' + rel.b, '五行关系：' + rel.type, '阴阳：' + yangA + ' / ' + yangB],
            sections: [
              { title: '日主五行', items: [
                '甲方日主 ' + rel.a + '，乙方日主 ' + rel.b + '，五行关系为' + rel.type + '。',
                '阴阳配对为' + yangA + ' / ' + yangB + '：同阴阳偏向节奏相近，异阴阳偏向表达互补。这只是符号层面的观察。'
              ] },
              { title: '风格线索', items: [
                '甲方（' + ea + '）：' + (TRAIT[ea] || '可观察其偏好') + '。',
                '乙方（' + eb + '）：' + (TRAIT[eb] || '可观察其偏好') + '。',
                rel.type === '同气' ? '同气组合容易理解彼此，也可能同时忽略同一类盲点。'
                  : rel.type === '我生' || rel.type === '生我' ? '相生组合适合把支持说清楚，避免一方长期单向付出。'
                  : '相克组合更需要明确边界，把差异变成可讨论的议题。'
              ] },
              { title: '观察建议', items: ['先看彼此如何谈钱、谈时间、谈边界，再回头看符号。', '把日主当作提问入口，而不是给对方贴标签。', '真实关系由选择和行为构成，不由两组天干决定。'] }
            ],
            questions: ['你们对「稳定」的理解一致吗？', '谁在承担没说出口的支持？', '哪类差异最需要被正面讨论？']
          });
          out._payload = rel;
          award('yinyuan');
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
    function show(r) { out.innerHTML = BU_LIYU.resultHtml(r); out._payload = { ben:r.ben, bian:r.bian, values:r.values, moving:r.moving }; collect('hexSeen', [String(r.ben.no), String(r.bian.no)]); award('liuyu'); }
    if (draw) draw.addEventListener('click', function () {
      var r = BU_LIYU.cast();
      draw.disabled = true;
      out.innerHTML = '<div class="coin-stage"><span class="coin">卜</span><span class="coin">卜</span><span class="coin">卜</span><p>三枚铜钱起卦中…</p></div>';
      setTimeout(function () { show(r); draw.disabled = false; }, 720);
    });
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
      out.innerHTML = BU_FENGSHUI.resultHtml(r); out._payload = r; award('fengshui');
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

  function initQuiz() {
    var stage = $('[data-quiz-stage]');
    if (!stage) return;
    var scoreBox = $('[data-quiz-score]');
    var best = Number(BU.store.get('quizBest', 0)) || 0;
    var state = null;
    function paintBest() { if (scoreBox) scoreBox.textContent = '最佳 ' + best + ' / 5'; }
    function paint() {
      if (!state) {
        stage.innerHTML = '<p class="section-desc">从题库随机抽 5 题，答对越多越懂本站规则。</p><button class="btn small" type="button" data-quiz-start>开始答题</button>';
        return;
      }
      if (state.i >= state.questions.length) {
        var perfect = state.score === state.questions.length;
        if (perfect) award('quiz');
        if (state.score > best) { best = state.score; BU.store.set('quizBest', best); }
        paintBest();
        stage.innerHTML = '<div class="quiz-done"><h3>答对 ' + state.score + ' / ' + state.questions.length + '</h3><p class="muted">' + (perfect ? '全部答对，明理印章已解锁。' : '再试一轮，题目顺序会重新洗牌。') + '</p><button class="btn small" type="button" data-quiz-retry>再来一次</button></div>';
        return;
      }
      var q = state.questions[state.i];
      stage.innerHTML = '<div class="quiz-q"><span class="tag">第 ' + (state.i + 1) + ' / ' + state.questions.length + ' 题</span><h3>' + BU.esc(q.q) + '</h3><div class="quiz-options">' + q.options.map(function (o, i) { return '<button class="quiz-option" type="button" data-opt="' + i + '">' + BU.esc(o) + '</button>'; }).join('') + '</div><div class="quiz-feedback" data-quiz-feedback></div></div>';
    }
    stage.addEventListener('click', function (e) {
      if (e.target.matches('[data-quiz-start], [data-quiz-retry]')) {
        state = { questions: BU.shuffle(window.BU_QUIZ || [], BU.rng(Date.now() + ':' + Math.random())).slice(0, 5), i: 0, score: 0, locked: false };
        paint(); return;
      }
      if (e.target.matches('[data-quiz-next]')) { state.i++; state.locked = false; paint(); return; }
      var btn = e.target.closest('[data-opt]');
      if (!btn || state.locked) return;
      var idx = Number(btn.getAttribute('data-opt')), q = state.questions[state.i], ok = idx === q.answer;
      state.locked = true;
      if (ok) state.score++;
      $$('[data-opt]', stage).forEach(function (b, i) { b.classList.add(i === q.answer ? 'correct' : (i === idx ? 'wrong' : 'quiet')); });
      $('[data-quiz-feedback]', stage).innerHTML = '<p>' + (ok ? '答对了。' : '差一点。') + BU.esc(q.why) + '</p><button class="btn small" type="button" data-quiz-next>下一题</button>';
    });
    paintBest();
    paint();
  }

  function initKnowledge() {
    var list = $('[data-knowledge-list]');
    if (!list) return;
    list.addEventListener('toggle', function (e) { if (e.target.tagName === 'DETAILS' && e.target.open) award('reader'); }, true);
    initQuiz();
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
    var wall = $('[data-badge-wall]');
    if (wall) {
      var streak = $('[data-record-streak]');
      if (streak) streak.textContent = '连续签到 ' + streakDays() + ' 天';
      renderBadges();
    }
    var col = $('[data-collection]');
    if (col) {
      var seenTarot = BU.store.get('tarotSeen', []), seenHex = BU.store.get('hexSeen', []);
      var deck = BU_TAROT ? BU_TAROT.deck() : [];
      var hexNames = window.BU_HEXAGRAMS || [];
      function row(name, seen, total, names) {
        var pct = Math.round(seen.length / Math.max(total, 1) * 100);
        return '<div class="collection-row"><div class="meta-row"><b>' + BU.esc(name) + '</b><span>' + seen.length + ' / ' + total + '</span></div>' +
          '<div class="collection-bar"><i style="width:' + pct + '%"></i></div>' +
          '<p class="collection-names">' + (names.length ? BU.esc(names.slice(0, 12).join('、')) + (names.length > 12 ? ' 等' : '') : '还没有收集，去抽牌或起卦吧。') + '</p></div>';
      }
      col.innerHTML = row('塔罗牌册', seenTarot, deck.length, seenTarot.map(function (id) {
        var c = deck.filter(function (x) { return x.id === id; })[0];
        return c ? c.name : id;
      })) + row('六爻卦册', seenHex, hexNames.length, seenHex.map(function (n) { return hexNames[Number(n) - 1] || n; }));
    }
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
