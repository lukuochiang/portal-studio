/* cake.fs.kg — 甜屿数据。新增甜点：复制一条对象，改字段即可，无需构建。 */
window.CAKE_SITE = {
  name: 'CAKE.',
  cnName: '甜屿',
  domain: 'cake.fs.kg',
  title: '甜屿 · 甜点与小确幸',
  description: 'cake.fs.kg 甜屿：记录甜点、小确幸和一点点开心。A Little Taste of Happiness.',
  slogan: 'A Little Taste of Happiness.',
  email: 'lukc@v.cd'
};

window.CAKE_CATS = [
  { key: 'cake',   label: '蛋糕', note: '松软与奶油的日常仪式' },
  { key: 'cookie', label: '饼干', note: '一口一个的小小心动' },
  { key: 'drink',  label: '饮品', note: '甜度和温度刚刚好' },
  { key: 'candy',  label: '糖果', note: '口袋里的快乐储备' },
  { key: 'bread',  label: '面包', note: '碳水带来的踏实感' }
];

window.CAKE_DATA = [
  {
    id: 'C-012', name: '草莓奶油蛋糕', en: 'Strawberry Shortcake', emoji: '🍰',
    category: 'cake', rating: 5,
    desc: '海绵蛋糕、淡奶油和新鲜草莓，最简单的组合最不容易出错。',
    detail: '蛋糕胚烤得稍干一点，抹上打发到八分的淡奶油，再把草莓切成片铺满表面。奶油要少，草莓要多，入口先是果香，然后是奶香，最后剩下一点甜。',
    taste: '轻盈 · 微酸 · 奶香', mood: '周末下午', pairing: '伯爵红茶',
    tip: '草莓洗净后一定要用厨房纸吸干水分，否则奶油很快会化。',
    tags: ['草莓', '奶油', '经典'], date: '2026-11-15'
  },
  {
    id: 'C-011', name: '可可熔岩蛋糕', en: 'Chocolate Lava Cake', emoji: '🍫',
    category: 'cake', rating: 5,
    desc: '外壳松软，中间是流出来的热巧克力，勺子挖下去的那一刻最开心。',
    detail: '黑巧克力和黄油隔水融化，拌入鸡蛋与糖，筛入少量面粉，倒进模具烤八分钟。时间一定要掐准，多一分钟就变成普通布朗尼了。',
    taste: '浓郁 · 微苦 · 温热', mood: '下雨的晚上', pairing: '热牛奶',
    tip: '出炉后静置一分钟再脱模，中心会保持流心状态。',
    tags: ['可可', '巧克力', '热甜点'], date: '2026-11-08'
  },
  {
    id: 'C-010', name: '黄油曲奇', en: 'Butter Cookies', emoji: '🍪',
    category: 'cookie', rating: 4,
    desc: '一咬就碎，满嘴黄油香，配一杯热茶刚刚好。',
    detail: '黄油室温软化后打发到发白，分次加入蛋液，再拌入低筋面粉。挤成花形烘烤，边缘微微上色就可以出炉。放凉后会更酥。',
    taste: '酥脆 · 奶香 · 微甜', mood: '追剧时', pairing: '热可可',
    tip: '面团挤不动说明黄油太硬，回温五分钟再挤。',
    tags: ['黄油', '酥脆', '手作'], date: '2026-10-29'
  },
  {
    id: 'C-009', name: '草莓牛奶', en: 'Strawberry Milk', emoji: '🥛',
    category: 'drink', rating: 4,
    desc: '粉红色的牛奶，看着就让人心情变好。',
    detail: '草莓压成果泥，加一点蜂蜜，倒入冰牛奶搅匀。不需要任何机器，一杯温柔的粉色饮料两分钟就能完成。',
    taste: '清甜 · 奶香 · 冰凉', mood: '午后犯困', pairing: '本身就是搭档',
    tip: '用冷冻草莓直接打，不用加冰，味道不会被稀释。',
    tags: ['草莓', '牛奶', '免开火'], date: '2026-10-22'
  },
  {
    id: 'C-008', name: '海盐奶盖拿铁', en: 'Sea Salt Latte', emoji: '☕',
    category: 'drink', rating: 4,
    desc: '上面一层咸咸的奶盖，下面是很苦的咖啡，两种味道撞在一起很惊喜。',
    detail: '淡奶油加一小撮海盐和糖，打到浓稠但仍能流动的状态，轻轻倒在冰拿铁上。喝的时候不要搅，让奶盖和咖啡慢慢混在一起。',
    taste: '微咸 · 醇苦 · 顺滑', mood: '需要清醒时', pairing: '一块曲奇',
    tip: '盐只要一小撮，多了就变成盐水了。',
    tags: ['咖啡', '海盐', '奶盖'], date: '2026-10-14'
  },
  {
    id: 'C-007', name: '蔓越莓司康', en: 'Cranberry Scone', emoji: '🥐',
    category: 'bread', rating: 4,
    desc: '外皮酥、里面松，抹一点果酱就是一顿很体面的早餐。',
    detail: '冷黄油切进面粉里搓成粗砂状，加入牛奶和蔓越莓干轻轻揉成团，压扁切块，刷一层蛋液烘烤。趁热吃最好，冷了可以回烤三分钟。',
    taste: '酥松 · 微酸 · 麦香', mood: '周末早晨', pairing: '草莓果酱',
    tip: '不要过度揉面，看到干粉刚好消失就停手。',
    tags: ['司康', '早餐', '果干'], date: '2026-10-03'
  },
  {
    id: 'C-006', name: '棉花糖', en: 'Marshmallow', emoji: '🍥',
    category: 'candy', rating: 3,
    desc: '轻得像没重量，放进热可可里慢慢化开，甜得毫无防备。',
    detail: '吉利丁融化后与糖水打到蓬松，倒入模具撒上糖粉，静置四小时就能切块。自己做的好处是可以把甜度调到刚刚好。',
    taste: '蓬松 · 清甜 · 柔软', mood: '冬天', pairing: '热可可',
    tip: '切块时刀上沾一点糖粉，不会粘。',
    tags: ['棉花糖', '热可可', '手作'], date: '2026-09-25'
  },
  {
    id: 'C-005', name: '巴斯克芝士蛋糕', en: 'Basque Cheesecake', emoji: '🧀',
    category: 'cake', rating: 5,
    desc: '表面烤到焦黑，里面却是半熟的芝士糊，丑得很有个性。',
    detail: '奶油芝士、糖、鸡蛋和淡奶油打到顺滑，过筛后倒进铺了油纸的模具，高温烤到表面焦黑。冷藏一夜后再吃，中心会变成绵密的半熟状态。',
    taste: '焦香 · 浓郁 · 绵密', mood: '朋友来家里', pairing: '黑咖啡',
    tip: '一定要冷藏过夜，刚出炉时中心还是液态的。',
    tags: ['芝士', '焦香', '免装饰'], date: '2026-09-18'
  },
  {
    id: 'C-004', name: '巧克力脆脆棒', en: 'Chocolate Crisp', emoji: '🍫',
    category: 'candy', rating: 3,
    desc: '咬下去咔嚓一声，是那种很解压的小零食。',
    detail: '融化的可可脂包裹膨化米和少量可可粉，摊平冷却后掰成不规则的小块。不需要精确称量，凭手感就能做。',
    taste: '酥脆 · 可可 · 轻甜', mood: '加班间隙', pairing: '冰水',
    tip: '摊得薄一点更容易掰断，吃起来也更脆。',
    tags: ['巧克力', '酥脆', '解压'], date: '2026-09-06'
  },
  {
    id: 'C-003', name: '蜂蜜厚多士', en: 'Honey Toast', emoji: '🍞',
    category: 'bread', rating: 4,
    desc: '吐司挖空、切成小块、烤到金黄，淋上蜂蜜，甜得很扎实。',
    detail: '厚吐司切出方格但不要切断底层，刷上黄油和蜂蜜，放进烤箱烤到表面焦糖化。中间可以加一球冰淇淋，冷热交替很好吃。',
    taste: '焦糖 · 松软 · 温暖', mood: '放假第一天', pairing: '香草冰淇淋',
    tip: '蜂蜜刷两层，一层进肉里，一层留在表面焦化。',
    tags: ['吐司', '蜂蜜', '烤箱'], date: '2026-08-28'
  },
  {
    id: 'C-002', name: '抹茶红豆大福', en: 'Matcha Red Bean Daifuku', emoji: '🍡',
    category: 'candy', rating: 4,
    desc: '软糯的外皮包着微苦的抹茶馅和甜红豆，一口一个刚好。',
    detail: '糯米粉加水蒸熟，揉成光滑外皮，包入抹茶奶油和蜜红豆。表面撒一点熟糕粉防粘，冷藏后口感更 Q。',
    taste: '软糯 · 微苦 · 回甘', mood: '看剧时', pairing: '煎茶',
    tip: '手上有糕粉就不容易粘，包的时候尽量收口朝下。',
    tags: ['抹茶', '红豆', '糯米'], date: '2026-08-16'
  },
  {
    id: 'C-001', name: '焦糖布丁', en: 'Caramel Pudding', emoji: '🍮',
    category: 'cake', rating: 5,
    desc: '敲开焦糖壳的瞬间，布丁晃了一下，甜得很有仪式感。',
    detail: '鸡蛋、牛奶和糖按简单比例混合过筛，隔水蒸到刚刚凝固。焦糖熬到琥珀色后倒在表面，冷藏后敲开就能吃。',
    taste: '滑嫩 · 焦香 · 清甜', mood: '不用设闹钟的早上', pairing: '什么都不配',
    tip: '蒸的时候盖保鲜膜或盘子，避免水蒸气滴出蜂窝。',
    tags: ['布丁', '焦糖', '冷藏'], date: '2026-08-02'
  }
];
