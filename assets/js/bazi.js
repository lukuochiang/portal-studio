/* 卜 · BU — 八字基础排盘（重写实现，规则明确） */
(function () {
  'use strict';
  var GAN = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
  var ZHI = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
  var GAN_WUXING = ['木','木','火','火','土','土','金','金','水','水'];
  var ZHI_WUXING = ['水','土','木','木','土','火','火','土','金','金','土','水'];
  var TERM_C = [5.4055,20.12,3.87,18.73,5.63,20.646,4.81,20.1,5.52,21.04,5.678,21.37,7.108,22.83,7.5,23.13,7.646,23.042,8.318,23.438,7.438,22.36,7.18,21.94];
  var TERM_NAMES = ['小寒','大寒','立春','雨水','惊蛰','春分','清明','谷雨','立夏','小满','芒种','夏至','小暑','大暑','立秋','处暑','白露','秋分','寒露','霜降','立冬','小雪','大雪','冬至'];
  var MONTH_BRANCH_TERMS = [[0,1],[2,2],[4,3],[6,4],[8,5],[10,6],[12,7],[14,8],[16,9],[18,10],[20,11],[22,0]];
  var WUXING_REL = { 木:{生:'火',克:'土',被生:'水',被克:'金'}, 火:{生:'土',克:'金',被生:'木',被克:'水'}, 土:{生:'金',克:'水',被生:'火',被克:'木'}, 金:{生:'水',克:'木',被生:'土',被克:'火'}, 水:{生:'木',克:'火',被生:'金',被克:'土'} };

  function jdn(y, m, d) {
    var a = Math.floor((14 - m) / 12);
    var yy = y + 4800 - a;
    var mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }
  function termDay(year, idx) {
    var y = year % 100;
    return Math.floor(y * 0.2422 + TERM_C[idx]) - Math.floor((y - 1) / 4);
  }
  function termDate(year, idx) {
    var m = idx < 2 ? 1 : Math.floor((idx - 2) / 2) + 2;
    var d = termDay(year, idx);
    if (idx >= 2 && d > new Date(year, m, 0).getDate()) { m += 1; d -= new Date(year, m - 1, 0).getDate(); }
    return { y: year, m: m, d: d };
  }
  function before(a, b) { return a.y < b.y || (a.y === b.y && (a.m < b.m || (a.m === b.m && a.d < b.d))); }
  function dayIndex(y, m, d) { return ((jdn(y, m, d) + 49) % 60 + 60) % 60; }
  function ganzhi(idx) { return GAN[idx % 10] + ZHI[idx % 12]; }
  function hourBranch(hour) {
    if (hour >= 23 || hour < 1) return 0;
    return Math.floor((hour + 1) / 2);
  }

  function calculate(input) {
    var year = Number(input.year), month = Number(input.month), day = Number(input.day), hour = Number(input.hour);
    var offset = Number(input.offset == null ? 8 : input.offset);
    if (!year || !month || !day || year < 1900 || year > 2099) throw new Error('请填写 1900–2099 年之间的公历日期。');
    if (hour < 0 || hour > 23) throw new Error('小时应为 0–23。');

    var birth = { y: year, m: month, d: day };
    var lichun = termDate(year, 2);
    var baziYear = before(birth, lichun) ? year - 1 : year;
    var yearIdx = ((baziYear - 4) % 60 + 60) % 60;

    var monthBranch = 0;
    for (var i = 0; i < MONTH_BRANCH_TERMS.length; i++) {
      var td = termDate(year, MONTH_BRANCH_TERMS[i][0]);
      if (!before(birth, td)) monthBranch = MONTH_BRANCH_TERMS[i][1];
    }
    if (before(birth, termDate(year, 0))) monthBranch = 0;
    var yearStem = yearIdx % 10;
    var monthStem = ((yearStem % 5) * 2 + 2 + (monthBranch - 2 + 12) % 12) % 10;
    var monthIdx = -1;
    for (var j = 0; j < 60; j++) { if (j % 10 === monthStem && j % 12 === monthBranch) { monthIdx = j; break; } }

    var dayDate = day;
    if (hour >= 23) {
      var next = new Date(Date.UTC(year, month - 1, day + 1));
      dayDate = next.getUTCDate();
    }
    var dayIdx = dayIndex(hour >= 23 ? new Date(Date.UTC(year, month - 1, dayDate)).getUTCFullYear() : year,
                          hour >= 23 ? new Date(Date.UTC(year, month - 1, dayDate)).getUTCMonth() + 1 : month,
                          dayDate);
    var hourIdx = hourBranch(hour);
    var hourStem = ((dayIdx % 10) % 5 * 2 + hourIdx) % 10;
    var hourPillarIdx = -1;
    for (var k = 0; k < 60; k++) { if (k % 10 === hourStem && k % 12 === hourIdx) { hourPillarIdx = k; break; } }

    var pillars = [ganzhi(yearIdx), ganzhi(monthIdx), ganzhi(dayIdx), ganzhi(hourPillarIdx)];
    var stems = pillars.map(function (p) { return p[0]; });
    var branches = pillars.map(function (p) { return p[1]; });

    var wuxingCount = { 木:0, 火:0, 土:0, 金:0, 水:0 };
    stems.forEach(function (s, idx) { wuxingCount[GAN_WUXING[GAN.indexOf(s)]]++; wuxingCount[ZHI_WUXING[ZHI.indexOf(branches[idx])]]++; });

    var dayMaster = stems[2];
    var tenGods = {};
    ['年','月','时'].forEach(function (label, idx) {
      var s = idx === 2 ? stems[3] : stems[idx];
      tenGods[label] = tenGod(dayMaster, s);
    });

    return {
      pillars: pillars, labels: ['年柱','月柱','日柱','时柱'],
      stems: stems, branches: branches, dayMaster: dayMaster,
      wuxing: wuxingCount, tenGods: tenGods,
      rules: ['公历输入，默认 UTC+8；时区偏移可手动调整。', '年柱以立春为界；月柱以十二节为界。', '日柱按儒略日公式；23:00 后按子初换日。', '节气按 1900–2099 常用经验公式计算到日，临界日请复核。'],
      offset: offset
    };
  }
  function tenGod(day, other) {
    var dEl = GAN_WUXING[GAN.indexOf(day)], oEl = GAN_WUXING[GAN.indexOf(other)];
    var dYang = GAN.indexOf(day) % 2 === 0, oYang = GAN.indexOf(other) % 2 === 0;
    var rel = WUXING_REL[dEl];
    if (dEl === oEl) return dYang === oYang ? '比肩' : '劫财';
    if (rel.生 === oEl) return dYang === oYang ? '食神' : '伤官';
    if (rel.被生 === oEl) return dYang === oYang ? '偏印' : '正印';
    if (rel.克 === oEl) return dYang === oYang ? '偏财' : '正财';
    return dYang === oYang ? '七杀' : '正官';
  }
  function resultHtml(r) {
    var wu = Object.keys(r.wuxing).map(function (k) { return k + ' ' + r.wuxing[k]; }).join(' · ');
    var dayEl = GAN_WUXING[GAN.indexOf(r.dayMaster)];
    var monthBranch = r.branches[1], monthEl = ZHI_WUXING[ZHI.indexOf(monthBranch)];
    var rel = WUXING_REL[dayEl], ling;
    if (monthEl === dayEl) ling = '同气';
    else if (rel.被生 === monthEl) ling = '月令生日主（得生倾向）';
    else if (rel.生 === monthEl) ling = '日主生月令（泄的倾向）';
    else if (rel.克 === monthEl) ling = '日主克月令（耗的倾向）';
    else ling = '月令克日主（制的倾向）';
    var sorted = Object.keys(r.wuxing).sort(function (a, b) { return r.wuxing[b] - r.wuxing[a]; });
    var yang = r.stems.filter(function (s) { return GAN.indexOf(s) % 2 === 0; }).length;
    var group = { 比肩:'比劫', 劫财:'比劫', 食神:'食伤', 伤官:'食伤', 正印:'印', 偏印:'印', 正财:'财', 偏财:'财', 正官:'官杀', 七杀:'官杀' };
    var posNote = { 年:'年柱偏向早期环境与家族背景', 月:'月柱偏向社会阶段与家庭主场', 时:'时柱偏向后期方向与个人产出' };
    var godLines = ['年', '月', '时'].map(function (label) {
      var i = label === '时' ? 3 : (label === '年' ? 0 : 1);
      return posNote[label] + '：' + r.pillars[i] + '，天干 ' + r.stems[i] + '，十神为' + r.tenGods[label] + '（' + (group[r.tenGods[label]] || '关系标签') + '）。观察这一层在现实中如何出现。';
    });
    var sections = [
      { title: '结构速览', items: [
        '日主 ' + r.dayMaster + '（' + dayEl + '），月支 ' + monthBranch + '（' + monthEl + '）：' + ling + '。这是简化标记，不等于完整旺衰判断。',
        '五行分布：' + wu + '。相对偏多的是' + sorted[0] + '，偏少的是' + sorted[sorted.length - 1] + '；计数只反映八个字的分布。',
        '天干阴阳：阳干 ' + yang + '、阴干 ' + (4 - yang) + '。可作为表达节奏的符号，不做性格定型。'
      ] },
      { title: '十神落位', items: godLines },
      { title: '怎么读这组关系', items: [
        '先带一个具体问题再看：十神是关系标签，脱离问题就只剩术语。',
        '优先看组合：年月时三层是否指向同一类倾向，还是彼此拉扯。',
        '把符号放回现实：用可观察的事件验证，而不是用事件迁就符号。'
      ] }
    ];
    var questions = [
      '月令这一层，和真实的成长环境是否对得上？',
      '三个十神里，哪个最像你常用的应对方式？',
      '偏少的五行，是否正好是你想补的生活面向？'
    ];
    var facts = ['四柱：' + r.pillars.join(' '), '日主：' + r.dayMaster + '（' + dayEl + '）', '月令：' + monthBranch + '（' + monthEl + '，' + ling + '）', '五行：' + wu, '十神：' + Object.keys(r.tenGods).map(function (k) { return k + '干' + r.tenGods[k]; }).join('、')];
    var res = BU_AI.interpret({ title: '八字基础排盘结果', module: 'bazi', facts: facts, tags: ['八字', '五行', '十神', '月令'], sections: sections, questions: questions, caution: '基础版未包含大运、流年、藏干、通根与完整旺衰；月令标记为简化口径，不用于确定人生结论。' });
    return '<div class="result-grid">' + r.pillars.map(function (p, i) { return '<div class="pillar"><span>' + r.labels[i] + '</span><b>' + p + '</b></div>'; }).join('') + '</div>' +
      '<p><b>日主：</b>' + r.dayMaster + '　<b>五行：</b>' + wu + '</p>' +
      '<p><b>十神：</b>' + Object.keys(r.tenGods).map(function (k) { return k + '干 ' + r.tenGods[k]; }).join('　') + '</p>' +
      '<details><summary>排盘规则与限制</summary><ul>' + r.rules.map(function (x) { return '<li>' + BU.esc(x) + '</li>'; }).join('') + '</ul></details>' +
      BU_AI.render(res) +
      '<div class="actions" style="margin-top:16px"><button class="btn small soft" type="button" data-bazi-save>保存到本地</button></div>';
  }
  window.BU_BAZI = { calculate: calculate, resultHtml: resultHtml };
})();
