/* Leo's World — language detection, labels and themed word marks */
window.LeoI18n = (function () {
  'use strict';

  var DICT = {
    en: {
      'skip': 'Jump to the fun part',
      'nav.home': 'Home', 'nav.artwork': 'Artwork', 'nav.creations': 'Creations',
      'nav.moments': 'Moments', 'nav.about': 'About',
      'nav.menu': 'Open menu', 'nav.language': 'Language',
      'theme.auto': 'Follow system', 'theme.light': 'Day', 'theme.dark': 'Night',
      'theme.short.auto': 'AUTO', 'theme.short.light': 'DAY', 'theme.short.dark': 'NIGHT',
      'top': 'Back to top',

      'hero.eyebrow': 'ROAR! Welcome to my world',
      'hero.title': 'Big Ideas, Little Dino!',
      'hero.lead': 'Draw a dino. Build a hero. Make a big mess of fun!',
      'hero.cn': '我最喜欢恐龙、英雄，还有用小手做东西！',
      'hero.artwork': 'See my art', 'hero.about': 'Meet LEO',
      'hero.sticker1': 'DINO POWER!', 'hero.sticker2': 'HERO TIME!',
      'explore.eyebrow': "Let's explore", 'explore.title': '4 cool places',
      'explore.desc': '画恐龙、搭积木、造英雄，还有好多开心的日子。',
      'cat.1': 'Dino Drawings', 'cat.1d': '画画、涂色、变成大作品',
      'cat.2': 'Hero Builds', 'cat.2d': '动手做，变出小宝贝',
      'cat.3': 'Block Lab', 'cat.3d': '积木、恐龙蛋、秘密基地',
      'cat.4': 'Big Moments', 'cat.4d': '跳舞、变身、开心的日子',

      'featured.eyebrow': 'Super picks', 'featured.title': 'Best of the best',
      'featured.link': 'See all my art',
      'latest.eyebrow': 'Brand new', 'latest.title': 'Fresh from the lab',
      'latest.note': '最近收进这个小世界的一些作品。',

      'note.eyebrow': 'A note from LEO', 'note.title': "Hi! I'm LEO - ROAR!",
      'note.text': 'I love dinosaurs, heroes and making things with my hands. One day I want to draw a whole jungle of dinos! This is my little corner - it is growing, just like me.',
      'note.sign': '— LEO',

      'page.artwork.eyebrow': 'Gallery', 'page.artwork.title': 'My Artwork',
      'page.artwork.desc': '绘画、水彩、油画棒、彩铅、涂鸦，还有那些说不出口的小小想象。',
      'page.creations.eyebrow': 'Made by hand', 'page.creations.title': 'My Creations',
      'page.creations.desc': '手工、纸艺、积木和小模型。点开任意作品，可以看到更多过程图片。',
      'page.moments.eyebrow': 'Little memories', 'page.moments.title': 'My Moments',
      'page.moments.desc': '舞蹈、才艺展示和有纪念意义的小日子。点击卡片查看内容。',
      'page.about.eyebrow': 'A little introduction', 'page.about.title': "Hi! I'm LEO - ROAR!",
      'page.about.lead': 'Welcome to my little world!',

      'about.mine.eyebrow': 'In my own words',
      'about.mine.title': 'Welcome to my little world!',
      'about.mine.text': 'I love creating, exploring, imagining, and turning little ideas into something special.',
      'about.mine.sign': '— LEO',
      'about.things.eyebrow': 'Things I love', 'about.things.title': 'Dinos, heroes & more',
      'about.c1': 'Making', 'about.c1d': '颜色、纸张，还有突然冒出来的好点子。',
      'about.c2': 'Exploring', 'about.c2d': '像小恐龙一样到处找新鲜事。',
      'about.c3': 'Imagining', 'about.c3d': '把一个小念头变成大冒险。',
      'about.c4': 'Growing', 'about.c4d': '一天比一天更厉害，像小英雄一样。',
      'about.site.eyebrow': 'About this site', 'about.site.title': 'A home for big little ideas',
      'about.site.text': "LEO's World 是一个记录作品与成长的小小空间。这里只展示经过挑选、适合公开的内容；关于年龄、学校、家庭和联系方式等私人信息，一律不会放在网站上。目前你看到的作品与图片都标注为 DEMO，真实素材会在完成隐私处理后逐步替换。",

      'demo.artwork': '当前是示例内容。所有图片均为标注 DEMO 的占位图，并非 LEO 的真实作品；替换真实作品前请先处理图片元数据与隐私信息。',
      'demo.creations': '当前是示例内容。作品与过程图均为 DEMO 占位图，并非真实作品记录。',
      'demo.moments': '默认不公开原始影像素材。当前封面均为 DEMO 占位图、视频为空；加入真实视频前请裁切画面、移除地理与设备元数据，并确认不包含可识别的隐私信息。',

      'filter.type': 'Filter by type', 'filter.year': 'Filter by year',
      'filter.allWorks': 'All works', 'filter.allYears': 'All years',
      'filter.allCreations': 'All creations',
      'filter.countWorks': 'works', 'filter.countCreations': 'creations',
      'filter.empty': '换一个筛选试试看。', 'filter.emptyTitle': '没有符合条件的作品',
      'empty.featured': 'No super picks yet', 'empty.latest': 'Nothing new yet',
      'empty.artwork': 'No drawings yet', 'empty.creations': 'No builds yet', 'empty.moments': 'No moments yet',

      'modal.process': 'Making process', 'modal.pictures': 'Pictures',
      'modal.picture': 'picture', 'modal.pictures2': 'pictures',
      'modal.close': 'Close', 'modal.prev': 'Previous image', 'modal.next': 'Next image',
      'modal.preview': 'Image preview', 'modal.open': 'Open',
      'video.demo': '这段视频还是 DEMO 占位。公开视频请先裁切、遮挡并移除元数据后再加入。',
      'video.hint': 'Add a processed, privacy-checked video to data/moments.json',
      'error.title': '作品暂时无法显示',
      'error.file': '请通过本地 HTTP 服务预览（例如 python3 -m http.server 8000），浏览器不允许 file:// 页面读取 JSON。',
      'error.generic': '作品数据暂时无法读取，请稍后再试。'
    },

    cn: {
      'skip': '跳到主要内容',
      'nav.home': '首页', 'nav.artwork': '绘画', 'nav.creations': '创意',
      'nav.moments': '瞬间', 'nav.about': '关于',
      'nav.menu': '打开菜单', 'nav.language': '语言',
      'theme.auto': '跟随系统', 'theme.light': '日间', 'theme.dark': '夜间',
      'theme.short.auto': '自动', 'theme.short.light': '日间', 'theme.short.dark': '夜间',
      'top': '返回顶部',

      'hero.eyebrow': '吼！欢迎来到我的世界',
      'hero.title': '大大的想法，小小的恐龙！',
      'hero.lead': '画恐龙、造英雄、玩得满地都是！',
      'hero.cn': '我最喜欢恐龙、英雄，还有用小手做东西！',
      'hero.artwork': '看我的画', 'hero.about': '认识 LEO',
      'hero.sticker1': '恐龙能量！', 'hero.sticker2': '英雄时间！',
      'explore.eyebrow': '一起逛逛', 'explore.title': '4 个超酷的地方',
      'explore.desc': '画恐龙、搭积木、造英雄，还有好多开心的日子。',
      'cat.1': '恐龙画', 'cat.1d': '画画、涂色、变成大作品',
      'cat.2': '英雄造物', 'cat.2d': '动手做，变出小宝贝',
      'cat.3': '积木实验室', 'cat.3d': '积木、恐龙蛋、秘密基地',
      'cat.4': '大事件', 'cat.4d': '跳舞、变身、开心的日子',

      'featured.eyebrow': '超级精选', 'featured.title': '最棒的作品',
      'featured.link': '看我所有的画',
      'latest.eyebrow': '新鲜出炉', 'latest.title': '实验室新作品',
      'latest.note': '最近收进这个小世界的一些作品。',

      'note.eyebrow': 'LEO 的小纸条', 'note.title': '嗨！我是 LEO——吼！',
      'note.text': '我最喜欢恐龙、英雄，还有用小手做东西。我想画一整片恐龙森林！这个小角落就是我的想法住的地方，它和我一起慢慢长大。',
      'note.sign': '—— LEO',

      'page.artwork.eyebrow': '作品集', 'page.artwork.title': '我的绘画',
      'page.artwork.desc': '绘画、水彩、油画棒、彩铅、涂鸦，还有那些说不出口的小小想象。',
      'page.creations.eyebrow': '动手做', 'page.creations.title': '我的创意作品',
      'page.creations.desc': '手工、纸艺、积木和小模型。点开任意作品，可以看到更多过程图片。',
      'page.moments.eyebrow': '小记忆', 'page.moments.title': '我的成长瞬间',
      'page.moments.desc': '舞蹈、才艺展示和有纪念意义的小日子。点击卡片查看内容。',
      'page.about.eyebrow': '一个小介绍', 'page.about.title': '嗨！我是 LEO——吼！',
      'page.about.lead': '欢迎来到我的小小世界！',

      'about.mine.eyebrow': '用我自己的话',
      'about.mine.title': '欢迎来到我的小小世界！',
      'about.mine.text': '我喜欢创造、探索、想象，把小小的想法变成大冒险。',
      'about.mine.sign': '—— LEO',
      'about.things.eyebrow': '我最爱的', 'about.things.title': '恐龙、英雄和好玩的事',
      'about.c1': '动手做', 'about.c1d': '颜色、纸张，还有突然冒出来的好点子。',
      'about.c2': '去探索', 'about.c2d': '像小恐龙一样到处找新鲜事。',
      'about.c3': '去想象', 'about.c3d': '把一个小念头变成大冒险。',
      'about.c4': '在长大', 'about.c4d': '一天比一天更厉害，像小英雄一样。',
      'about.site.eyebrow': '关于这个网站', 'about.site.title': '给大大想法的小小家',
      'about.site.text': "LEO's World 是一个记录作品与成长的小小空间。这里只展示经过挑选、适合公开的内容；关于年龄、学校、家庭和联系方式等私人信息，一律不会放在网站上。目前你看到的作品与图片都标注为 DEMO，真实素材会在完成隐私处理后逐步替换。",

      'demo.artwork': '当前是示例内容。所有图片均为标注 DEMO 的占位图，并非 LEO 的真实作品；替换真实作品前请先处理图片元数据与隐私信息。',
      'demo.creations': '当前是示例内容。作品与过程图均为 DEMO 占位图，并非真实作品记录。',
      'demo.moments': '默认不公开原始影像素材。当前封面均为 DEMO 占位图、视频为空；加入真实视频前请裁切画面、移除地理与设备元数据，并确认不包含可识别的隐私信息。',

      'filter.type': '按类型筛选', 'filter.year': '按年份筛选',
      'filter.allWorks': '全部作品', 'filter.allYears': '全部年份',
      'filter.allCreations': '全部创意',
      'filter.countWorks': '件作品', 'filter.countCreations': '件创意',
      'filter.empty': '换一个筛选试试看。', 'filter.emptyTitle': '没有符合条件的作品',
      'empty.featured': '还没有超级精选', 'empty.latest': '还没有新作品',
      'empty.artwork': '还没有恐龙画', 'empty.creations': '还没有英雄造物', 'empty.moments': '还没有大事件',

      'modal.process': '制作过程', 'modal.pictures': '过程图片',
      'modal.picture': '张', 'modal.pictures2': '张',
      'modal.close': '关闭', 'modal.prev': '上一张', 'modal.next': '下一张',
      'modal.preview': '图片预览', 'modal.open': '打开',
      'video.demo': '这段视频还是 DEMO 占位。公开视频请先裁切、遮挡并移除元数据后再加入。',
      'video.hint': '把处理并确认隐私安全的视频加入 data/moments.json',
      'error.title': '作品暂时无法显示',
      'error.file': '请通过本地 HTTP 服务预览（例如 python3 -m http.server 8000），浏览器不允许 file:// 页面读取 JSON。',
      'error.generic': '作品数据暂时无法读取，请稍后再试。'
    }
  };

  /* works for /en/index.html on a server and /Users/.../leo/cn/index.html on file:// */
  function pathInfo() {
    var m = window.location.pathname.match(/\/(en|cn)\/(.*)$/);
    return m
      ? { lang: m[1], rest: m[2] || 'index.html' }
      : { lang: 'en', rest: 'index.html' };
  }

  function lang() { return pathInfo().lang; }

  function t(key) {
    var table = DICT[lang()] || DICT.en;
    return table[key] != null ? table[key] : (DICT.en[key] != null ? DICT.en[key] : key);
  }

  function localized(value) {
    if (value && typeof value === 'object' && ('en' in value || 'cn' in value)) {
      return value[lang()] || value.en || '';
    }
    return value;
  }

  function apply(root) {
    var scope = root || document;
    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-aria]'), function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    Array.prototype.forEach.call(scope.querySelectorAll('a[data-lang]'), function (a) {
      var target = a.getAttribute('data-lang');
      a.href = target + '/' + pathInfo().rest;
      a.setAttribute('aria-current', target === lang() ? 'true' : 'false');
    });
  }

  return { lang: lang, t: t, apply: apply, localized: localized, dict: DICT };
})();
