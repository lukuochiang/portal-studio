/* 甜屿 CAKE — 全站统一配置与内容数据，修改这里即可更新所有页面 */
window.CAKE_SITE = {
  name: '甜屿 CAKE',
  domain: 'cake.fs.kg',
  slogan: 'A Little Island of Sweetness',
  email: null,
  phone: null,
  wechat: {
    displayId: 'TianyuCake_Demo',
    qrImage: 'assets/images/wechat-qr.svg',
    note: '添加时请备注产品名称或「甜屿咨询」，方便我确认需求。'
  },
  service: {
    hours: '每日 10:00 – 20:00（如遇外出制作，请微信留言）',
    leadTime: '普通甜品建议提前 2–3 天预约；生日蛋糕与定制款建议提前 5–7 天。',
    delivery: '具体配送范围与费用请微信咨询确认。',
    pickup: '支持预约自提，地点与时间通过微信沟通。'
  }
};

window.CAKE_CATEGORIES = [
  { key: 'all', label: '全部作品' },
  { key: 'birthday', label: '生日蛋糕' },
  { key: 'cream', label: '奶油蛋糕' },
  { key: 'mousse', label: '慕斯与甜品' },
  { key: 'bread', label: '面包与烘焙' },
  { key: 'seasonal', label: '节日限定' },
  { key: 'custom', label: '定制作品' }
];

window.CAKE_PRODUCTS = [
  {
    id: 'birthday-cake', name: '莓果生日蛋糕', en: 'Berry Celebration Cake', cat: 'birthday', catLabel: '生日蛋糕',
    cover: 'assets/images/cake-berry.svg', gallery: ['assets/images/cake-slice.svg', 'assets/images/cake-detail.svg'],
    price: '¥ 288 起', sizes: ['4 寸', '6 寸', '8 寸'],
    desc: '松软的香草海绵胚，夹层是新鲜莓果与轻奶油。适合生日与纪念日，整体风格简洁，可按需求调整装饰。',
    detail: '香草海绵胚搭配当季莓果与淡奶油，层次轻盈。装饰以简洁为主，可根据场合调整水果与奶油的比例。',
    flavors: '香草 / 混合莓果 / 轻奶油', lead: '建议提前 5–7 天预约',
    allergen: '含鸡蛋、牛奶、小麦；莓果类随季节调整。'
  },
  {
    id: 'cream-cake', name: '香草奶油蛋糕', en: 'Vanilla Cream Cake', cat: 'cream', catLabel: '奶油蛋糕',
    cover: 'assets/images/cake-cream.svg', gallery: ['assets/images/cake-slice.svg'],
    price: '¥ 198 起', sizes: ['4 寸', '6 寸'],
    desc: '以香草籽奶油为主角，口感轻盈不厚重。适合作为下午茶或小型聚会的甜点。',
    detail: '选用香草籽融入淡奶油，打发到适合入口的轻盈状态，搭配柔软海绵胚。',
    flavors: '香草籽 / 淡奶油 / 海绵胚', lead: '建议提前 3–5 天预约',
    allergen: '含鸡蛋、牛奶、小麦。'
  },
  {
    id: 'mousse-dessert', name: '可可慕斯杯', en: 'Cocoa Mousse Cup', cat: 'mousse', catLabel: '慕斯与甜品',
    cover: 'assets/images/mousse-cocoa.svg', gallery: ['assets/images/dessert-cup.svg'],
    price: '¥ 38 / 杯', sizes: ['单杯', '6 杯装'],
    desc: '黑巧克力与淡奶油打成口感绵密的慕斯，底部配一层可可碎。冷藏后风味更佳。',
    detail: '黑巧克力与淡奶油充分融合，加入少量可可碎增加层次。冷藏后食用风味更佳。',
    flavors: '黑巧克力 / 可可碎 / 淡奶油', lead: '建议提前 2–3 天预约',
    allergen: '含牛奶、鸡蛋、大豆制品。'
  },
  {
    id: 'bread-bakery', name: '海盐奶香吐司', en: 'Sea Salt Milk Toast', cat: 'bread', catLabel: '面包与烘焙',
    cover: 'assets/images/bread-toast.svg', gallery: ['assets/images/bread-roll.svg'],
    price: '¥ 48 / 条', sizes: ['450g 吐司'],
    desc: '慢揉出膜的山形吐司，加入少量海盐提味。适合早餐与手作三明治。',
    detail: '面团慢揉至完全阶段，加入少量海盐平衡甜味，发酵到位后烘烤至山形定型。',
    flavors: '牛奶 / 海盐 / 小麦', lead: '建议提前 2 天预约',
    allergen: '含小麦、牛奶。'
  },
  {
    id: 'seasonal-limited', name: '桂花秋梨限定蛋糕', en: 'Osmanthus Autumn Cake', cat: 'seasonal', catLabel: '节日限定',
    cover: 'assets/images/cake-seasonal.svg', gallery: ['assets/images/cake-slice.svg'],
    price: '¥ 258 起', sizes: ['5 寸', '6 寸'],
    desc: '以桂花与秋梨为主角的季节限定款，口味清爽。供应时间随原料季节调整。',
    detail: '桂花香气与秋梨的清甜结合，奶油用量克制，突出原料本身的风味。',
    flavors: '桂花 / 秋梨 / 轻奶油', lead: '建议提前 5 天预约',
    allergen: '含鸡蛋、牛奶、小麦。'
  },
  {
    id: 'custom-work', name: '定制主题蛋糕', en: 'Custom Theme Cake', cat: 'custom', catLabel: '定制作品',
    cover: 'assets/images/cake-custom.svg', gallery: ['assets/images/cake-detail.svg'],
    price: '按方案报价', sizes: ['按需求沟通'],
    desc: '根据主题、人数与口味偏好沟通设计。请通过微信提供日期、尺寸与大致想法。',
    detail: '定制从沟通开始：确认日期、人数、主题方向与口味偏好后，再给出合适的方案。',
    flavors: '按需求沟通', lead: '建议提前 7 天以上预约',
    allergen: '根据实际配方提供，定制前微信沟通。'
  }
];

window.CAKE_POSTS = [
  {
    id: 'first-batch', title: '第一批小甜点，终于摆好了', date: '2026-11-18', cat: '日常',
    cover: 'assets/images/journal-first.svg',
    excerpt: '把工作台擦干净，把第一批杯子摆整齐。甜屿从一个安静的念头，变成了可以闻见黄油香的地方。',
    body: [
      '第一批做的是可可慕斯杯和几款小蛋糕。量不大，更像是一次认真确认：从称重、打发到冷藏，每一步都自己过一遍。',
      '没有急着做很多口味。先把基础款做好，是甜屿给自己的第一条规矩。'
    ]
  },
  {
    id: 'strawberry-season', title: '草莓季，蛋糕里留一点酸甜', date: '2026-11-12', cat: '新品',
    cover: 'assets/images/journal-strawberry.svg',
    excerpt: '当季草莓成熟的时候，甜度不需要太满。留一点果酸，奶油才有地方呼吸。',
    body: [
      '草莓蛋糕最容易做过头：奶油太厚，果香就被盖住了。这一季的调整很简单——奶油打得更轻，草莓切得更大块。',
      '不是复杂的配方，只是把顺序和比例重新确认了一遍。'
    ]
  },
  {
    id: 'weekend-baking', title: '周末烘焙：吐司出炉的三个瞬间', date: '2026-11-05', cat: '制作',
    cover: 'assets/images/journal-baking.svg',
    excerpt: '吐司最迷人的时候，是还在烤箱里慢慢长高的那二十分钟。',
    body: [
      '第一个瞬间是面团终于揉出薄膜，表面变得光滑；第二个是发酵到两倍高，轻按会慢慢回弹；第三个是出炉后山形定型，边缘带上一点点焦糖色。',
      '做面包需要等，等待本身也是制作的一部分。'
    ]
  },
  {
    id: 'custom-notes', title: '一份定制蛋糕，从一张纸条开始', date: '2026-10-28', cat: '定制',
    cover: 'assets/images/journal-custom.svg',
    excerpt: '客户写下的关键词、日期和一句想说的话，往往比参考图更重要。',
    body: [
      '定制沟通时，我会先把信息记在同一张纸上：主题、人数、口味偏好、要不要写卡片。',
      '参考图可以带来方向，但真正决定成品的，是这些看起来很小的事实。'
    ]
  }
];

window.CAKE_SWEETNESS_NOTES = [
  '今天想把奶油打得更轻一点，让水果的味道先说话。',
  '吐司出炉后要等它完全冷却再切，等待也是配方的一部分。',
  '草莓季总是短，能多做一次就多做一次。',
  '定制蛋糕里最打动我的，是客户写在纸条上的那句话。',
  '桂花和秋梨适合慢慢处理，急不得。',
  '基础款做到稳定，比一次做十款新口味更让人安心。',
  '把工作台收拾干净，明天又能重新开始。'
];
