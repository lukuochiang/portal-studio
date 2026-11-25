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
  function analyze(answers) {
    var score = 0, notes = [];
    QUESTIONS.forEach(function (q, i) {
      var v = Number(answers[q[0]] || 0);
      score += [10,5,0][v];
      if (v === 2) notes.push(q[1] + '：建议优先调整。');
      else if (v === 1) notes.push(q[1] + '：可以继续观察。');
    });
    var level = score >= 40 ? '整体较舒适' : score >= 25 ? '有调整空间' : '先处理基础问题';
    return { score: score, level: level, notes: notes };
  }
  function resultHtml(r) {
    var res = BU_AI.interpret({ title: '阳宅环境观察结果', facts: ['观察评分：' + r.score + '/50', '整体：' + r.level], tags: ['风水'],
      reading: r.notes.length ? r.notes : ['当前观察项表现良好，继续维持采光、通风与动线。'],
      caution: '这是基于常见居住舒适度的现代观察清单，不是八宅/玄空的实地排盘，不构成风水定论。' });
    return BU_AI.render(res) + '<div class="actions" style="margin-top:16px"><button class="btn small soft" type="button" data-fengshui-save>保存到本地</button></div>';
  }
  window.BU_FENGSHUI = { QUESTIONS: QUESTIONS, analyze: analyze, resultHtml: resultHtml };
})();
