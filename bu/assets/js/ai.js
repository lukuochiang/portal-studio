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
  function perspectiveHtml(module, id) {
    var cfg = (window.BU_PERSPECTIVES || {})[module];
    if (!cfg) return '';
    var v = cfg.views.filter(function (x) { return x.id === id; })[0] || cfg.views[0];
    return '<div class="perspective-view"><h4>' + BU.esc(v.name) + '</h4><ul>' + list(v.items) + '</ul><p class="muted">' + BU.esc(v.question) + '</p></div>';
  }
  function perspectivePanel(module) {
    var cfg = (window.BU_PERSPECTIVES || {})[module];
    if (!cfg) return '';
    return '<div class="perspective"><b>' + BU.esc(cfg.label) + '</b><div class="perspective-tabs">' + cfg.views.map(function (v, i) {
      return '<button class="chip' + (i === 0 ? ' active' : '') + '" type="button" data-perspective="' + v.id + '" data-module="' + module + '">' + BU.esc(v.name) + '</button>';
    }).join('') + '</div><div data-perspective-panel>' + perspectiveHtml(module, cfg.views[0].id) + '</div></div>';
  }
  function interpret(input) {
    var facts = input.facts || [];
    var tags = input.tags || [];
    var articles = articlesFor(tags);
    return {
      label: BU_AI_LABELS.local,
      title: input.title || '本地解读',
      module: input.module || '',
      facts: facts,
      sections: input.sections || [],
      reading: input.reading || [],
      questions: input.questions || [],
      sources: articles.map(function (a) { return { title: a.title, note: a.source }; }),
      caution: input.caution || BU_SITE.disclaimer
    };
  }
  function list(items, cls) {
    return '<ul' + (cls ? ' class="' + cls + '"' : '') + '>' + (items || []).map(function (i) { return '<li>' + BU.esc(i) + '</li>'; }).join('') + '</ul>';
  }
  function render(result) {
    if (!result) return '';
    var html = '<div class="result"><div class="meta-row"><span class="tag">' + BU.esc(result.label) + '</span><span>' + BU.esc(result.title) + '</span></div>' +
      '<h3>' + BU.esc(result.title) + '</h3>' +
      '<p><b>' + BU.esc(BU_AI_LABELS.fact) + '：</b>' + BU.esc((result.facts || []).join('；')) + '</p>';
    if (result.sections && result.sections.length) {
      result.sections.forEach(function (s) {
        html += '<div class="reading-section"><h4>' + BU.esc(s.title) + '</h4>' + list(s.items) + '</div>';
      });
    } else if (result.reading && result.reading.length) {
      html += '<p><b>' + BU.esc(BU_AI_LABELS.reading) + '：</b>' + BU.esc(result.reading.join(' ')) + '</p>';
    }
    if (result.questions && result.questions.length) {
      html += '<div class="reading-questions"><b>可带回的问题</b>' + list(result.questions) + '</div>';
    }
    if (result.module) html += perspectivePanel(result.module);
    html += '<p><b>' + BU.esc(BU_AI_LABELS.source) + '：</b>' + (result.sources || []).map(function (s) { return BU.esc(s.title) + '（' + BU.esc(s.note) + '）'; }).join('；') + '</p>' +
      '<div class="notice"><b>' + BU.esc(BU_AI_LABELS.caution) + '：</b>' + BU.esc(result.caution) + '</div></div>';
    return html;
  }
  window.BU_AI = { interpret: interpret, render: render, articlesFor: articlesFor, perspectiveHtml: perspectiveHtml };
})();
