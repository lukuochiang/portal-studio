/* Bloom — bloom.fs.kg · 本地静态数据 */
window.BLOOM_SITE = {
  name: 'Bloom',
  domain: 'bloom.fs.kg',
  url: 'https://bloom.fs.kg',
  theme: 'Bloom — Make Every Moment Bloom.',
  tagline: '让每个值得庆祝的时刻，绽放光彩。',
  description: 'Bloom 是一个庆祝时刻与美好布置灵感网站。从气球装饰出发，扩展到花束、礼物、派对布置与节日灵感，让每个值得庆祝的时刻都拥有值得珍藏的美好布置。',
  email: 'hello@bloom.fs.kg',
  wechatId: 'Bloom_Order',
  wechatQr: 'assets/images/wechat-qr.svg',
  year: 2026
};

window.BLOOM_CATEGORIES = [
  { id: 'balloons', name: 'Balloons', zh: '气球装饰', desc: '从单色气球花束到整面气球拱门，让轻盈的色彩成为庆祝的第一眼印象。', image: 'assets/images/cat-balloons.svg', tone: 'blush', tags: ['气球', '拱门', '花束'] },
  { id: 'flowers', name: 'Flowers', zh: '花束与花艺', desc: '时令鲜花与自然配色，把植物的气息带进每一个值得记住的日子。', image: 'assets/images/cat-flowers.svg', tone: 'sage', tags: ['鲜花', '花艺', '自然'] },
  { id: 'gifts', name: 'Gifts', zh: '礼物灵感', desc: '包装、丝带与小小心意，让礼物本身就是一份可以被收藏的惊喜。', image: 'assets/images/cat-gifts.svg', tone: 'apricot', tags: ['礼物', '包装', '心意'] },
  { id: 'party', name: 'Party Styling', zh: '派对布置', desc: '桌面、灯光与细节陈设，把寻常空间变成一场有质感的庆祝。', image: 'assets/images/cat-party.svg', tone: 'lilac', tags: ['派对', '桌面', '布置'] },
  { id: 'holidays', name: 'Holidays', zh: '节日灵感', desc: '四季流转里的节日仪式感，用一点布置点亮日常的期待。', image: 'assets/images/cat-holidays.svg', tone: 'sky', tags: ['节日', '季节', '仪式感'] }
];

window.BLOOM_OCCASIONS = [
  { id: 'birthday', name: 'Birthday', zh: '生日', desc: '为寿星准备一场刚刚好的惊喜，从气球到甜点桌的用心布置。', image: 'assets/images/occ-birthday.svg', tone: 'blush' },
  { id: 'anniversary', name: 'Anniversary', zh: '纪念日', desc: '用花与烛光记录一起走过的日子，让心意被好好看见。', image: 'assets/images/occ-anniversary.svg', tone: 'lilac' },
  { id: 'graduation', name: 'Graduation', zh: '毕业', desc: '为新的起点留一张合影，轻快的配色里带着一点点郑重。', image: 'assets/images/occ-graduation.svg', tone: 'sky' },
  { id: 'holiday', name: 'Holiday', zh: '节日', desc: '把节日的期待放进家里，让每一个节气都有值得记住的样子。', image: 'assets/images/occ-holiday.svg', tone: 'sage' },
  { id: 'just-because', name: 'Just Because', zh: '日常惊喜', desc: '不需要理由的庆祝，只为让平凡的一天变得柔软一点。', image: 'assets/images/occ-just-because.svg', tone: 'apricot' }
];

/* 灵感条目：category/occasion 对应上面的 id */
window.BLOOM_IDEAS = [
  {
    id: 'blush-balloon-garland', title: '陶土气球拱门', en: 'Clay Balloon Garland',
    category: 'balloons', occasion: 'birthday', tone: 'blush', featured: true,
    image: 'assets/images/idea-balloon-garland.svg',
    intro: '用不同尺寸的陶土、橄榄与暖纸白气球错落串联，做一道轻盈的拱门。它不喧宾夺主，却能成为合影里最有质感的背景。',
    scene: '生日派对入口、周岁礼拍照区',
    palette: ['#B06A4C', '#8C9C79', '#F4F0E6', '#8E4A31'],
    paletteNote: '陶土与暖纸白打底，橄榄绿收住甜度，留下更有层次的暖调。',
    styling: '搭配亚麻布幔与一小束干燥花，让气球从「道具」变成空间的一部分。',
    tags: ['气球拱门', '陶土', '生日', '拍照背景']
  },
  {
    id: 'soft-balloon-bouquet', title: '气球花束', en: 'Soft Balloon Bouquet',
    category: 'balloons', occasion: 'just-because', tone: 'apricot', featured: false,
    image: 'assets/images/idea-balloon-bouquet.svg',
    intro: '把气球做成花束的模样，用纸绳与薄纱束起，像捧着一束不会凋谢的花。',
    scene: '日常惊喜、探访亲友、节日问候',
    palette: ['#B06A4C', '#F0E4DC', '#F4F0E6', '#8C9C79'],
    paletteNote: '陶土与浅陶色相邻，橄榄绿把甜度压得刚刚好。',
    styling: '选两三个哑光气球做主色，透明波波球点缀其间，绑好后留出自然的长度差。',
    tags: ['气球花束', '哑光气球', '惊喜']
  },
  {
    id: 'garden-posy', title: '花园感小花束', en: 'Garden Posy',
    category: 'flowers', occasion: 'anniversary', tone: 'sage', featured: true,
    image: 'assets/images/idea-garden-posy.svg',
    intro: '像刚从院子里剪下来的一束花：不追求整齐，保留枝叶的弧度与颜色深浅，反而更生动。',
    scene: '纪念日晚餐、居家花礼、午后拜访',
    palette: ['#8C9C79', '#FBF8F1', '#B06A4C', '#5F704F'],
    paletteNote: '橄榄绿打底，陶土与暖纸白穿插，保留植物本来的青涩。',
    styling: '用低矮的玻璃瓶或牛皮纸包裹，花头保持松散，让每朵花都能被看见。',
    tags: ['花束', '自然风', '纪念日']
  },
  {
    id: 'dried-flower-corner', title: '干花角落', en: 'Dried Flower Corner',
    category: 'flowers', occasion: 'just-because', tone: 'apricot', featured: false,
    image: 'assets/images/idea-dried-flowers.svg',
    intro: '把干花插在细颈瓶里，放在窗边或书桌一角。它不需要被特别照料，就能长久地留着一点柔和的颜色。',
    scene: '日常居家、书桌布置、拍照小景',
    palette: ['#F0E4DC', '#8C9C79', '#F4F0E6', '#8E4A31'],
    paletteNote: '浅陶色与灰绿，适合自然光下的日常角落。',
    styling: '选两三支形态舒展的干花即可，瓶身留白比插满更重要。',
    tags: ['干花', '居家', '留白']
  },
  {
    id: 'ribbon-gift-set', title: '丝带礼物组', en: 'Ribbon Gift Set',
    category: 'gifts', occasion: 'birthday', tone: 'blush', featured: true,
    image: 'assets/images/idea-ribbon-gifts.svg',
    intro: '同色系的包装纸与丝带，把大小不一的礼物盒统一成一组有秩序的陈列。',
    scene: '生日礼物桌、节日送礼、拍照道具',
    palette: ['#B06A4C', '#8E4A31', '#F0E4DC', '#FBF8F1'],
    paletteNote: '陶土与深陶色拉开层次，暖纸白作底。',
    styling: '丝带不必系得太紧，松松地垂下来更有呼吸感；再别上一小张手写卡片。',
    tags: ['礼物包装', '丝带', '陶土色系']
  },
  {
    id: 'little-thought-box', title: '小心意礼盒', en: 'Little Thought Box',
    category: 'gifts', occasion: 'anniversary', tone: 'lilac', featured: false,
    image: 'assets/images/idea-gift-box.svg',
    intro: '一个素色礼盒，里面是几件对方提过的小东西。价值不重要，被记住才重要。',
    scene: '纪念日、日常惊喜、道歉与和好',
    palette: ['#8C9C79', '#E9EEE4', '#FBF8F1', '#5F704F'],
    paletteNote: '橄榄绿与暖纸白，安静而克制。',
    styling: '盒内铺一层棉纸，把小物按顺序放好，打开时像翻开一页短诗。',
    tags: ['礼盒', '心意', '纪念日']
  },
  {
    id: 'soft-table-setting', title: '轻盈派对桌面', en: 'Soft Table Setting',
    category: 'party', occasion: 'birthday', tone: 'lilac', featured: true,
    image: 'assets/images/idea-table-setting.svg',
    intro: '用一块素色桌布、几只玻璃杯与一小束花，搭出一张不费力却很好看的庆祝桌。',
    scene: '生日餐会、下午茶、小型聚会',
    palette: ['#E9EEE4', '#8C9C79', '#FBF8F1', '#B06A4C'],
    paletteNote: '浅橄榄与暖纸白为主，一点陶土让桌面活起来。',
    styling: '餐具不必成套，颜色接近就好；留出让食物和谈话发生的空白。',
    tags: ['派对桌面', '布置', '下午茶']
  },
  {
    id: 'candle-light-dinner', title: '烛光晚餐角', en: 'Candlelight Corner',
    category: 'party', occasion: 'anniversary', tone: 'apricot', featured: false,
    image: 'assets/images/idea-candle-dinner.svg',
    intro: '把餐桌移到窗边，点上几支高低不同的蜡烛，夜色和暖光会替你完成剩下的布置。',
    scene: '纪念日晚餐、两人聚会、安静的夜晚',
    palette: ['#B06A4C', '#8E4A31', '#F4F0E6', '#5F704F'],
    paletteNote: '陶土与深陶色，在夜间会显得格外温润。',
    styling: '蜡烛高度错开，花束尽量低矮，保证隔着桌子也能看见对方。',
    tags: ['烛光', '晚餐', '纪念日']
  },
  {
    id: 'spring-picnic', title: '春日野餐布景', en: 'Spring Picnic',
    category: 'holidays', occasion: 'holiday', tone: 'sage', featured: false,
    image: 'assets/images/idea-picnic.svg',
    intro: '一块格纹野餐布、一篮当季水果和几支小雏菊，就是春天最合适的庆祝方式。',
    scene: '春游、复活节、户外聚会',
    palette: ['#8C9C79', '#B06A4C', '#F4F0E6', '#5F704F'],
    paletteNote: '橄榄绿与陶土，像阳光落在草地上。',
    styling: '食物装进透明盒或藤篮，颜色自然就成了装饰。',
    tags: ['野餐', '春天', '户外']
  },
  {
    id: 'winter-warmth', title: '冬日暖意角落', en: 'Winter Warmth',
    category: 'holidays', occasion: 'holiday', tone: 'sky', featured: false,
    image: 'assets/images/idea-winter.svg',
    intro: '松枝、暖灯与针织毯，把冬天的节日感收进一个小小的角落。',
    scene: '圣诞、新年、冬日夜居',
    palette: ['#8C9C79', '#E9EEE4', '#FBF8F1', '#8E4A31'],
    paletteNote: '灰绿与暖纸白，像窗外有雪、室内有灯。',
    styling: '松枝插在素色瓶里，旁边放一盏暖光小灯，晚上效果最好。',
    tags: ['冬日', '节日', '暖灯']
  },
  {
    id: 'graduation-bouquet', title: '毕业花束', en: 'Graduation Bouquet',
    category: 'flowers', occasion: 'graduation', tone: 'sky', featured: false,
    image: 'assets/images/idea-graduation.svg',
    intro: '一束轻快的浅色花，包成方便手持的大小，刚好能出现在那张合影里。',
    scene: '毕业典礼、谢师宴、校园拍照',
    palette: ['#8C9C79', '#FBF8F1', '#B06A4C', '#5F704F'],
    paletteNote: '灰绿与暖纸白，干净又带一点郑重。',
    styling: '包装纸选半透明雾面，让花的形状透出来，重量也轻。',
    tags: ['毕业', '花束', '合影']
  },
  {
    id: 'everyday-surprise', title: '日常小惊喜', en: 'Everyday Surprise',
    category: 'gifts', occasion: 'just-because', tone: 'blush', featured: false,
    image: 'assets/images/idea-everyday.svg',
    intro: '在对方常坐的位置放一朵花、一张便签，让普通的周二也有一个可以记住的细节。',
    scene: '日常居家、办公桌、给朋友的惊喜',
    palette: ['#B06A4C', '#FBF8F1', '#8C9C79', '#F0E4DC'],
    paletteNote: '陶土与橄榄绿，像没刻意布置却刚刚好。',
    styling: '一张手写便签比精美的卡片更动人，字不必好看。',
    tags: ['日常', '惊喜', '便签']
  }
];
