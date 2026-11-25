/* 卜 · BU — 塔罗：每日一牌、单张、三张牌阵 */
(function () {
  'use strict';
  function deck() {
    var cards = [];
    (window.BU_TAROT_MAJOR || []).forEach(function (m) {
      cards.push({ id: 'major-' + m[0], name: m[1], code: m[0], glyph: '✦', arcana: '大阿卡纳', upright: m[2], reversed: m[3] });
    });
    (window.BU_TAROT_SUITS || []).forEach(function (s) {
      (window.BU_TAROT_RANKS || []).forEach(function (rank, i) {
        cards.push({
          id: s.key + '-' + (i + 1), name: s.name + rank, code: rank, glyph: s.glyph,
          arcana: '小阿卡纳', element: s.element,
          upright: s.name + rank + '：' + s.element + '元素偏向行动与表达。',
          reversed: s.name + rank + '（逆位）：' + s.element + '元素需要调整节奏与表达方式。'
        });
      });
    });
    return cards;
  }
  function spreadPositions(spread) {
    if (spread === 'three') return ['过去', '现在', '建议'];
    if (spread === 'two') return ['你的状态', '关系走向'];
    if (spread === 'four') return ['目标', '阻碍', '资源', '下一步'];
    return ['今日提示'];
  }
  function draw(spread, question, seed) {
    var r = seed ? BU.rng(seed) : BU.rng(Date.now() + ':' + Math.random() + ':' + (question || ''));
    var cards = BU.shuffle(deck(), r);
    var positions = spreadPositions(spread);
    return positions.map(function (pos, i) {
      var card = cards[i];
      var rev = r() < .36;
      return { position: pos, card: card, reversed: rev, meaning: rev ? card.reversed : card.upright };
    });
  }
  function daily() {
    return draw('single', 'daily:' + BU.todayKey(), BU.todayKey() + ':tarot');
  }
  function cardHtml(item, index) {
    var c = item.card;
    if (!c) return '';
    return '<article class="tarot-card' + (item.reversed ? ' reversed' : '') + '" title="点击翻看牌义">' +
      '<div class="tarot-inner">' +
        '<div class="tarot-face tarot-front">' +
          '<span class="pos">' + BU.esc(item.position) + '</span>' +
          '<span class="roman">' + BU.esc(c.code) + '</span>' +
          '<span class="glyph">' + BU.esc(c.glyph) + '</span>' +
          '<span class="name">' + BU.esc(c.name) + '</span>' +
          '<span class="orientation">' + (item.reversed ? '逆位' : '正位') + '</span>' +
          '<span class="flip-hint">点击翻牌</span>' +
        '</div>' +
        '<div class="tarot-face tarot-back">' +
          '<span class="pos">' + BU.esc(item.position) + ' · 牌义</span>' +
          '<h4>' + BU.esc(c.name) + '</h4>' +
          '<p>' + BU.esc(item.meaning) + '</p>' +
          '<small>点击返回牌面</small>' +
        '</div>' +
      '</div>' +
      '</article>';
  }
  function resultHtml(items, question) {
    var FOCUS = {
      '今日提示': '今天最值得留意的一个面向', '你的状态': '你此刻可观察到的状态',
      '关系走向': '互动中正在形成的方向', '过去': '已经发生并留下影响的部分',
      '现在': '当下可以直接看到的事实', '建议': '可以马上尝试的调整',
      '目标': '你真正想抵达的方向', '阻碍': '卡住进程的假设或条件',
      '资源': '已经可用但未充分使用的方式', '下一步': '最小可执行的一步'
    };
    var ACTION = {
      '火': '先定一个可执行动作，把推动力转成具体步骤。',
      '水': '给感受命名，再用一句话告诉可信任的人。',
      '风': '把判断依据写下来，区分事实与推测。',
      '土': '盘点现有资源与限制，为下一步安排具体时间。'
    };
    var counts = { 火:0, 水:0, 风:0, 土:0, 大阿卡纳:0 };
    items.forEach(function (i) { counts[i.card.element || '大阿卡纳']++; });
    var dominant = ['火','水','风','土'].sort(function (a, b) { return counts[b] - counts[a]; })[0];
    var reversed = items.filter(function (i) { return i.reversed; }).length;
    var details = items.map(function (i) {
      return i.position + '（' + (FOCUS[i.position] || '这一位置') + '）：' + i.card.name + '（' + (i.reversed ? '逆位' : '正位') + '）指向「' + i.meaning + '」。' +
        (i.reversed ? '逆位把重点转向内部节奏或延迟，先看是什么在拖住它。' : '正位偏向显现与顺畅，先看它已经在哪里发生。');
    });
    var structure = counts['大阿卡纳'] >= Math.ceil(items.length / 2)
      ? '大阿卡纳占 ' + counts['大阿卡纳'] + ' 张，议题更偏阶段性主题，不必急着落到日常细节。'
      : '元素分布：火 ' + counts['火'] + '、水 ' + counts['水'] + '、风 ' + counts['风'] + '、土 ' + counts['土'] + '；偏向' + dominant + '，可作为主题线索，不是吉凶判断。';
    var sections = [
      { title: '牌面结构', items: [
        structure,
        '逆位 ' + reversed + ' / ' + items.length + '。逆位提示内化、延迟或需要调整，不等于坏结果。',
        '牌位不是命运剧本，而是提问的切入口：同一组牌在不同问题下读法不同。'
      ] },
      { title: '逐位解读', items: details },
      { title: '把牌带回现实', items: [
        ACTION[dominant] || '先写一个能验证的小动作，再决定要不要深入。',
        '把「牌说了什么」改写成「我打算观察什么」，解读才有用。',
        '若问题还没变，隔天再抽一次；若问题已变，应重新提问而不是沿用旧牌。'
      ] }
    ];
    var questions = [
      '这张牌里，哪一句最像你正在经历的状态？',
      '逆位提示的延迟，是否有现实中的对应条件？',
      '今天最小的一步行动是什么？'
    ];
    var facts = items.map(function (i) { return i.position + '：' + i.card.name + '（' + (i.reversed ? '逆位' : '正位') + '）'; });
    facts.push('元素偏向：' + dominant + '；逆位 ' + reversed + ' 张');
    var res = BU_AI.interpret({
      title: question ? '关于「' + question + '」的塔罗提示' : '塔罗提示',
      module: 'tarot', facts: facts, tags: ['塔罗'], sections: sections, questions: questions,
      caution: '牌面为本站原创文字卡，牌义为原创现代解读；塔罗适合反思与提问，不替代现实判断。'
    });
    return '<div class="tarot-stage">' + items.map(cardHtml).join('') + '</div>' +
      '<div class="divider"></div>' + BU_AI.render(res) +
      '<div class="actions" style="margin-top:16px"><button class="btn small soft" type="button" data-tarot-save>保存到本地</button></div>';
  }
  window.BU_TAROT = { deck: deck, draw: draw, daily: daily, resultHtml: resultHtml };
})();
