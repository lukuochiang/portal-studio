/* 卜 · BU — 姻缘趣味测算 */
(function () {
  'use strict';
  var ZODIAC = ['鼠','牛','虎','兔','龙','蛇','马','羊','猴','鸡','狗','猪'];
  var SANHE = [['鼠','龙','猴'],['牛','蛇','鸡'],['虎','马','狗'],['兔','羊','猪']];
  var LIUHE = [['鼠','牛'],['虎','猪'],['兔','狗'],['龙','鸡'],['蛇','猴'],['马','羊']];
  var CHONG = [['鼠','马'],['牛','羊'],['虎','猴'],['兔','鸡'],['龙','狗'],['蛇','猪']];
  var HAI = [['鼠','羊'],['牛','马'],['虎','蛇'],['兔','龙'],['猴','猪'],['狗','鸡']];
  var ZODIAC_EL = { 鼠:'水', 牛:'土', 虎:'木', 兔:'木', 龙:'土', 蛇:'火', 马:'火', 羊:'土', 猴:'金', 鸡:'金', 狗:'土', 猪:'水' };
  var EL_REL = { 木:{生:'火',克:'土',被生:'水',被克:'金'}, 火:{生:'土',克:'金',被生:'木',被克:'水'}, 土:{生:'金',克:'水',被生:'火',被克:'木'}, 金:{生:'水',克:'木',被生:'土',被克:'火'}, 水:{生:'木',克:'火',被生:'金',被克:'土'} };
  function elementRelation(a, b) {
    if (a === b) return '同气';
    if (EL_REL[a].生 === b) return '我生';
    if (EL_REL[a].被生 === b) return '生我';
    if (EL_REL[a].克 === b) return '我克';
    return '克我';
  }

  function zodiac(year) { return ZODIAC[((year - 4) % 12 + 12) % 12]; }
  function pairResult(a, b) {
    var score = 62;
    var notes = [];
    function has(group) { return group.indexOf(a) > -1 && group.indexOf(b) > -1; }
    if (a === b) { score += 8; notes.push('同生肖：相处节奏接近，也容易一起固执。'); }
    SANHE.forEach(function (g) { if (has(g)) { score += 16; notes.push('三合关系：传统上被视为较协调的组合。'); } });
    LIUHE.forEach(function (g) { if (has(g)) { score += 14; notes.push('六合关系：传统上重视彼此互补。'); } });
    CHONG.forEach(function (g) { if (has(g)) { score -= 14; notes.push('相冲关系：差异可能需要更多沟通。'); } });
    HAI.forEach(function (g) { if (has(g)) { score -= 10; notes.push('相害关系：提醒留意误解与边界。'); } });
    var ea = ZODIAC_EL[a], eb = ZODIAC_EL[b], el = elementRelation(ea, eb);
    notes.push('生肖五行：' + a + '（' + ea + '）与' + b + '（' + eb + '）为' + el + '关系，可作为第二种观察视角。');
    score = Math.max(20, Math.min(96, score));
    var label = score >= 80 ? '相处氛围较顺' : score >= 62 ? '需要共同经营' : '差异感较明显';
    return { score: score, label: label, notes: notes, ea: ea, eb: eb, el: el };
  }
  function sign(input) {
    var seed = BU.todayKey() + ':' + (input.question || '') + ':' + (input.topic || '姻缘');
    var r = BU.rng(seed);
    return BU.pick(BU_YINYUAN_SIGNS, r);
  }
  function baziRelation(a, b) {
    var pa = BU_BAZI.calculate(a), pb = BU_BAZI.calculate(b);
    var da = pa.dayMaster, db = pb.dayMaster;
    var ea = { 甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水' }[da];
    var eb = { 甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水' }[db];
    var rel = { 木:{生:'火',克:'土',被生:'水',被克:'金'}, 火:{生:'土',克:'金',被生:'木',被克:'水'}, 土:{生:'金',克:'水',被生:'火',被克:'木'}, 金:{生:'水',克:'木',被生:'土',被克:'火'}, 水:{生:'木',克:'火',被生:'金',被克:'土'} }[ea];
    var type = ea === eb ? '同气' : rel.生 === eb ? '我生' : rel.被生 === eb ? '生我' : rel.克 === eb ? '我克' : '克我';
    return { a: da + '（' + ea + '）', b: db + '（' + eb + '）', type: type };
  }
  function resultHtml(data) {
    var facts = data.facts || [];
    var res = BU_AI.interpret({
      title: data.title || '姻缘趣味结果', module: 'yinyuan', facts: facts, tags: ['姻缘'],
      sections: data.sections || [],
      reading: (data.reading && data.reading.length) ? data.reading : ['未命中本站规则中的特殊组合，可从日常相处与沟通方式观察。'],
      questions: data.questions || [],
      caution: '结果仅作传统文化娱乐与自我探索，不构成婚姻结论，也不判断感情忠诚。'
    });
    return BU_AI.render(res) + '<div class="actions" style="margin-top:16px"><button class="btn small soft" type="button" data-yinyuan-save>保存到本地</button></div>';
  }
  window.BU_YINYUAN = { zodiac: zodiac, pairResult: pairResult, sign: sign, baziRelation: baziRelation, resultHtml: resultHtml };
})();
