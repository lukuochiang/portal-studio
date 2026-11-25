/* 卜 · BU — 进阶术数互动演示与知识入口 */
(function () {
  'use strict';
  var DOORS = ['休','生','伤','杜','景','死','惊','开'];
  var STARS = ['蓬','英','芮','柱','心','任','辅','禽'];
  var GODS = ['值符','腾蛇','太阴','六合','白虎','玄武','九地','九天'];

  function qimenDemo(seed) {
    var r = BU.rng(seed || BU.todayKey() + ':qimen');
    var nums = BU.shuffle([1,2,3,4,5,6,7,8,9], r);
    return { nums: nums, doors: BU.shuffle(DOORS, r), stars: BU.shuffle(STARS, r), gods: BU.shuffle(GODS, r) };
  }
  function qimenHtml(d) {
    var cells = d.nums.map(function (n, i) {
      return '<div class="pillar"><span>' + d.doors[i] + '门 · ' + d.stars[i] + '星</span><b>' + n + '</b><span>' + d.gods[i] + '</span></div>';
    }).join('');
    return '<div class="notice">这是九宫元素的趣味演示，不是真实奇门遁甲排盘。真实排盘需核定节气、局数、符使与时干支。</div>' +
      '<div class="grid-3" style="margin-top:16px">' + cells + '</div>';
  }
  function ziweiStar(seed) {
    var stars = ['紫微','天机','太阳','武曲','天同','廉贞','天府','太阴','贪狼','巨门','天相','天梁','七杀','破军'];
    return BU.pick(stars, BU.rng(seed || BU.todayKey() + ':ziwei'));
  }
  function dailyHexagram(seed) {
    var r = BU.rng(seed || BU.todayKey() + ':hex');
    var n = 1 + Math.floor(r() * 64);
    return { no: n, name: (window.BU_HEXAGRAMS || [])[n - 1] };
  }
  window.BU_ADVANCED = { qimenDemo: qimenDemo, qimenHtml: qimenHtml, ziweiStar: ziweiStar, dailyHexagram: dailyHexagram };
})();
