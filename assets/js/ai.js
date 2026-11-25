/* 卜 · BU — 无 Key 降级解读引擎 */
(function () {
  'use strict';
  function articlesFor(tags) {
    var all = window.BU_KNOWLEDGE || [];
    if (!tags || !tags.length) return all.slice(0, 2);
    var hits = all.filter(function (a) {
      return tags.some(function (t) { return (a.cat || '').indexOf(t) > -1 || (a.title || '').indexOf(t) > -1 || (a.body || []).join('').indexOf(t) > -1; });
    });
    return (hits.length ? hits : all).slice(0, 3);
  }
  function interpret(input) {
    var facts = input.facts || [];
    var tags = input.tags || [];
    var articles = articlesFor(tags);
    var lines = input.reading || [];
    return {
      label: BU_AI_LABELS.local,
      title: input.title || '本地解读',
      facts: facts,
      sources: articles.map(function (a) { return { title: a.title, note: a.source }; }),
      reading: lines,
      caution: input.caution || BU_SITE.disclaimer
    };
  }
  function render(result) {
    if (!result) return '';
    return '<div class="result"><div class="meta-row"><span class="tag">' + BU.esc(result.label) + '</span><span>' + BU.esc(result.title) + '</span></div>' +
      '<h3>' + BU.esc(result.title) + '</h3>' +
      '<p><b>' + BU_AI_LABELS.fact + '：</b>' + BU.esc(result.facts.join('；')) + '</p>' +
      '<p><b>' + BU_AI_LABELS.reading + '：</b>' + BU.esc(result.reading.join(' ')) + '</p>' +
      '<p><b>' + BU_AI_LABELS.source + '：</b>' + result.sources.map(function (s) { return BU.esc(s.title) + '（' + BU.esc(s.note) + '）'; }).join('；') + '</p>' +
      '<div class="notice"><b>' + BU.esc(BU_AI_LABELS.caution) + '：</b>' + BU.esc(result.caution) + '</div></div>';
  }
  window.BU_AI = { interpret: interpret, render: render, articlesFor: articlesFor };
})();
