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
    return '<article class="tarot-card' + (item.reversed ? ' reversed' : '') + '">' +
      '<span class="pos">' + BU.esc(item.position) + '</span>' +
      '<span class="roman">' + BU.esc(c.code) + '</span>' +
      '<span class="glyph">' + BU.esc(c.glyph) + '</span>' +
      '<span class="name">' + BU.esc(c.name) + '</span>' +
      '<span class="orientation">' + (item.reversed ? '逆位' : '正位') + '</span>' +
      '<span class="sr-only">' + BU.esc(item.meaning) + '</span>' +
      '</article>';
  }
  function resultHtml(items, question) {
    var facts = items.map(function (i) { return i.position + '：' + i.card.name + '（' + (i.reversed ? '逆位' : '正位') + '）'; });
    var reading = items.map(function (i, idx) { return i.position + '看到' + i.card.name + '，' + i.meaning; });
    var res = BU_AI.interpret({
      title: question ? '关于「' + question + '」的塔罗提示' : '塔罗提示',
      facts: facts, tags: ['塔罗'], reading: reading,
      caution: '牌面为本站原创文字卡，牌义为原创现代解读；塔罗适合反思与提问，不替代现实判断。'
    });
    return '<div class="tarot-stage">' + items.map(cardHtml).join('') + '</div>' +
      '<div class="divider"></div>' + BU_AI.render(res) +
      '<div class="actions" style="margin-top:16px"><button class="btn small soft" type="button" data-tarot-save>保存到本地</button></div>';
  }
  window.BU_TAROT = { deck: deck, draw: draw, daily: daily, resultHtml: resultHtml };
})();
