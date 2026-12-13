/* 卜 · BU — 阳宅环境观察清单 */
(function () {
  'use strict';
  var QUESTIONS = [
    ['light', '主要房间白天是否有自然光？', ['充足且柔和', '有但不稳定', '几乎没有']],
    ['air', '房间是否能形成基本对流？', ['可以', '部分可以', '几乎不能']],
    ['bed', '床头是否有稳定依靠且不压窗？', ['是', '一般', '否']],
    ['flow', '入户到主要活动区动线是否顺畅？', ['顺畅', '略挤', '经常绕行']],
    ['wet', '卫生间/厨房湿气与异味是否处理良好？', ['处理良好', '一般', '明显问题']]
  ];
  var ADVICE = {
    light: { 2:'先增加主要房间的自然光；无法改窗时，用浅色墙面与局部照明补足。', 1:'记录一天里光线变化的时段，找出真正需要补光的时间。', 0:'保持现有采光，同时留意眩光与过曝。' },
    air: { 2:'检查是否至少能形成一条对流路径，必要时用风扇辅助。', 1:'观察哪些时段空气不流动，先解决最常使用的时间。', 0:'维持现有通风路径，定期清理进风口。' },
    bed: { 2:'让床头靠实墙、避开窗下与门冲，优先保证睡眠质量。', 1:'检查床头是否稳定，调整床与窗边的距离。', 0:'保持现状，换季时再复核一次。' },
    flow: { 2:'把常走的路径画出来，移走迫使绕行的家具。', 1:'观察早晚高峰哪里最容易堵，先做局部调整。', 0:'动线顺畅，注意后续不要堆物占道。' },
    wet: { 2:'先排查渗漏与排水，再处理异味；湿气问题优先于装饰。', 1:'加强排风与干燥习惯，留意霉味是否反复出现。', 0:'维持现有清洁与排风频率。' }
  };
  var LAYER = { light:'基础层', air:'基础层', wet:'基础层', flow:'动线层', bed:'细节层' };

  function analyze(answers) {
    var score = 0, details = [], notes = [];
    QUESTIONS.forEach(function (q) {
      var v = Number(answers[q[0]] || 0);
      score += [10, 5, 0][v];
      details.push({ key: q[0], question: q[1], answer: q[2][v], value: v, layer: LAYER[q[0]], advice: ADVICE[q[0]][v] });
      if (v === 2) notes.push(q[1] + '：建议优先调整。');
      else if (v === 1) notes.push(q[1] + '：可以继续观察。');
    });
    var priorities = details.filter(function (d) { return d.value > 0; }).sort(function (a, b) { return b.value - a.value; });
    var strengths = details.filter(function (d) { return d.value === 0; });
    var level = score >= 40 ? '整体较舒适' : score >= 25 ? '有调整空间' : '先处理基础问题';
    return { score: score, level: level, notes: notes, details: details, priorities: priorities, strengths: strengths };
  }

  function resultHtml(r) {
    var layerStatus = ['基础层', '动线层', '细节层'].map(function (layer) {
      var items = r.details.filter(function (d) { return d.layer === layer; });
      var weak = items.filter(function (d) { return d.value === 2; }).length;
      return layer + '：' + items.length + ' 项，其中需要优先处理 ' + weak + ' 项。';
    });
    var priorityItems = r.priorities.length ? r.priorities.slice(0, 4).map(function (d) {
      return '[' + d.layer + '] ' + d.question + '（' + d.answer + '）：' + d.advice;
    }) : ['当前五项均表现良好，维持现状并定期复核即可。'];
    var strengthItems = r.strengths.length ? r.strengths.map(function (d) { return d.question + '：' + d.advice; }) : ['暂无全优项，先从上面列出的优先级开始。'];
    var sections = [
      { title: '观察概况', items: [
        '观察评分：' + r.score + '/50，整体判断为「' + r.level + '」。评分只反映这五项的自评。',
        '分层结果：' + layerStatus.join(' ') ,
        '顺序原则：基础层（采光、通风、湿气）先于动线层，动线层先于细节层。'
      ] },
      { title: '优先处理', items: priorityItems },
      { title: '维持与复核', items: strengthItems.concat([
        '每完成一项调整，观察一到两周，再决定是否继续。',
        '不要同时改太多变量，否则很难判断哪一项真正有效。'
      ]) },
      { title: '怎么使用这份清单', items: [
        '这是现代居住舒适度观察，不是八宅或玄空的实地排盘。',
        '先记录事实（几点有光、哪里绕行、是否有霉味），再谈解释。',
        '把无法改变的结构条件单独列出，把精力放在可调整的部分。'
      ] }
    ];
    var questions = [
      '三项基础层里，哪一项最影响你的日常状态？',
      '有没有一项调整是这周就能完成的？',
      '你记录的「问题」是事实，还是对空间的猜测？'
    ];
    var facts = ['观察评分：' + r.score + '/50', '整体：' + r.level, '优先项：' + (r.priorities.length ? r.priorities.slice(0, 3).map(function (d) { return d.key; }).join('、') : '无')];
    var res = BU_AI.interpret({ title: '阳宅环境观察结果', module: 'fengshui', facts: facts, tags: ['风水'], sections: sections, questions: questions,
      caution: '这是基于常见居住舒适度的现代观察清单，不是八宅/玄空的实地排盘，不构成风水定论。' });
    return BU_AI.render(res) + '<div class="actions" style="margin-top:16px"><button class="btn small soft" type="button" data-fengshui-save>保存到本地</button></div>';
  }
  window.BU_FENGSHUI = { QUESTIONS: QUESTIONS, analyze: analyze, resultHtml: resultHtml };
})();
