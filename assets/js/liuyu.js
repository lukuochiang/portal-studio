/* 卜 · BU — 六爻铜钱起卦（重写实现） */
(function () {
  'use strict';
  var HEX_BY_NAMES = {
    '乾-乾':1,'坤-坤':2,'震-坎':3,'坎-艮':4,'乾-坎':5,'坎-乾':6,'坎-坤':7,'坤-坎':8,
    '乾-巽':9,'兑-乾':10,'乾-坤':11,'坤-乾':12,'离-乾':13,'乾-离':14,'艮-坤':15,'坤-震':16,
    '震-兑':17,'巽-艮':18,'兑-坤':19,'坤-巽':20,'震-离':21,'离-艮':22,'坤-艮':23,'震-坤':24,
    '震-乾':25,'乾-艮':26,'震-艮':27,'巽-兑':28,'坎-坎':29,'离-离':30,'艮-兑':31,'巽-震':32,
    '艮-乾':33,'乾-震':34,'坤-离':35,'离-坤':36,'离-巽':37,'兑-离':38,'艮-坎':39,'坎-震':40,
    '兑-艮':41,'震-巽':42,'乾-兑':43,'巽-乾':44,'坤-兑':45,'巽-坤':46,'坎-兑':47,'巽-坎':48,
    '离-兑':49,'巽-离':50,'震-震':51,'艮-艮':52,'艮-巽':53,'兑-震':54,'离-震':55,'艮-离':56,
    '巽-巽':57,'兑-兑':58,'坎-巽':59,'兑-坎':60,'兑-巽':61,'艮-震':62,'离-坎':63,'坎-离':64
  };
  function bitsToKey(bits) { return bits.join(''); }
  function trigram(bits) { return (window.BU_TRIGRAMS || {})[bitsToKey(bits)] || { name:'?', symbol:'', element:'' }; }
  function hexInfo(lowerBits, upperBits) {
    var key = trigram(lowerBits).name + '-' + trigram(upperBits).name;
    var n = HEX_BY_NAMES[key] || 1;
    return { no: n, name: (window.BU_HEXAGRAMS || [])[n - 1] || '未收录' };
  }
  function lineName(v) { return ({6:'老阴',7:'少阳',8:'少阴',9:'老阳'})[v]; }
  function toss(r) {
    var a = r() < .5 ? 2 : 3, b = r() < .5 ? 2 : 3, c = r() < .5 ? 2 : 3;
    return a + b + c;
  }
  function cast(seed) {
    var r = seed ? BU.rng(seed) : BU.rng(Date.now() + ':' + Math.random());
    var values = [];
    for (var i = 0; i < 6; i++) values.push(toss(r));
    return build(values);
  }
  function manual(values) {
    values = values.map(Number);
    if (values.length !== 6 || values.some(function (v) { return [6,7,8,9].indexOf(v) < 0; })) throw new Error('每爻请输入 6、7、8 或 9。');
    return build(values);
  }
  function build(values) {
    var lower = [], upper = [], changedLower = [], changedUpper = [];
    values.forEach(function (v, i) {
      var yang = v === 7 || v === 9;
      var moving = v === 6 || v === 9;
      lower.push(i < 3 ? (yang ? 1 : 0) : null);
      upper.push(i >= 3 ? (yang ? 1 : 0) : null);
      changedLower.push(i < 3 ? (moving ? (yang ? 0 : 1) : (yang ? 1 : 0)) : null);
      changedUpper.push(i >= 3 ? (moving ? (yang ? 0 : 1) : (yang ? 1 : 0)) : null);
    });
    lower = lower.filter(function (x) { return x !== null; });
    upper = upper.filter(function (x) { return x !== null; });
    changedLower = changedLower.filter(function (x) { return x !== null; });
    changedUpper = changedUpper.filter(function (x) { return x !== null; });
    var ben = hexInfo(lower, upper), bian = hexInfo(changedLower, changedUpper);
    var moving = values.map(function (v, i) { return (v === 6 || v === 9) ? (i + 1) : null; }).filter(Boolean);
    return { values: values, lower: lower, upper: upper, ben: ben, bian: bian, moving: moving,
      lowerTrigram: trigram(lower), upperTrigram: trigram(upper) };
  }
  function linesHtml(r) {
    return r.values.slice().reverse().map(function (v, i) {
      var idx = r.values.length - i;
      var yang = v === 7 || v === 9;
      var moving = v === 6 || v === 9;
      return '<div class="hex-line ' + (yang ? 'yang' : 'yin') + (moving ? ' moving' : '') + '" title="第' + idx + '爻 ' + lineName(v) + '"><i></i><i></i></div>';
    }).join('');
  }
  function resultHtml(r) {
    var facts = ['本卦：' + r.ben.no + ' ' + r.ben.name, '上卦：' + r.upperTrigram.name + '，下卦：' + r.lowerTrigram.name,
      '动爻：' + (r.moving.length ? r.moving.join('、') : '无'), '变卦：' + r.bian.no + ' ' + r.bian.name];
    var reading = ['六爻自下而上排布，动爻代表变化的重点。', '本卦看当下结构，变卦看变化后的倾向；两者应结合问题一起读。'];
    var res = BU_AI.interpret({ title: '六爻起卦结果', facts: facts, tags: ['六爻'], reading: reading,
      caution: '本站只展示规则计算结果与原创现代解读，不展示未经核验的卦辞、爻辞原文。' });
    return '<div class="grid-2"><div><h3>本卦 · ' + BU.esc(r.ben.name) + '</h3><div class="hex-lines">' + linesHtml(r) + '</div></div>' +
      '<div><div class="kv"><dt>下卦</dt><dd>' + BU.esc(r.lowerTrigram.name) + '</dd><dt>上卦</dt><dd>' + BU.esc(r.upperTrigram.name) + '</dd><dt>动爻</dt><dd>' + BU.esc(r.moving.join('、') || '无') + '</dd><dt>变卦</dt><dd>' + BU.esc(r.bian.name) + '</dd></div></div></div>' + BU_AI.render(res) +
      '<div class="actions" style="margin-top:16px"><button class="btn small soft" type="button" data-liuyu-save>保存到本地</button></div>';
  }
  window.BU_LIYU = { cast: cast, manual: manual, resultHtml: resultHtml };
})();
