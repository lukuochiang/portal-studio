/* Leo's World — language detection, labels and themed word marks */
window.LeoI18n = (function () {
  'use strict';

  var DICT = {
    en: {
      'skip': 'Skip to content',
      'nav.home': 'Home', 'nav.artwork': 'Artwork', 'nav.creations': 'Creations',
      'nav.moments': 'Moments', 'nav.about': 'About',
      'nav.menu': 'Open menu', 'nav.language': 'Language',
      'theme.auto': 'Follow system', 'theme.light': 'Day', 'theme.dark': 'Night',
      'theme.short.auto': 'AUTO', 'theme.short.light': 'DAY', 'theme.short.dark': 'NIGHT',
      'top': 'Back to top',

      'hero.eyebrow': 'A personal creative space',
      'hero.title': 'A Little World of Creativity.',
      'hero.lead': 'Every little idea can become something wonderful.',
      'hero.cn': '这里收藏着我的绘画、手工作品、创意和成长中的小惊喜。',
      'hero.artwork': 'Explore Artwork', 'hero.about': 'Meet LEO',
      'hero.sticker1': 'made with imagination', 'hero.sticker2': 'little ideas, big fun',
      'explore.eyebrow': 'Explore', 'explore.title': 'Four little corners',
      'explore.desc': '画画、手工、小项目，还有值得记住的瞬间。',
      'cat.1': 'My Artwork', 'cat.1d': '绘画与艺术创作',
      'cat.2': 'My Creations', 'cat.2d': '手工与创意作品',
      'cat.3': 'My Little Projects', 'cat.3d': '积木、模型及其他创意项目',
      'cat.4': 'My Moments', 'cat.4d': '舞蹈、才艺与成长瞬间',

      'featured.eyebrow': 'Handpicked', 'featured.title': 'Featured Works',
      'featured.link': 'See all artwork',
      'latest.eyebrow': 'Just added', 'latest.title': 'Latest Updates',
      'latest.note': '最近收进这个小世界的一些作品。',

      'note.eyebrow': 'A Little Note', 'note.title': 'Hello from LEO',
      'note.text': 'I like making things, trying new colours and turning small ideas into something special. This little corner is where those ideas live. It is still growing, just like me.',
      'note.sign': '— LEO',

      'page.artwork.eyebrow': 'Gallery', 'page.artwork.title': 'My Artwork',
      'page.artwork.desc': '绘画、水彩、油画棒、彩铅、涂鸦，还有那些说不出口的小小想象。',
      'page.creations.eyebrow': 'Made by hand', 'page.creations.title': 'My Creations',
      'page.creations.desc': '手工、纸艺、积木和小模型。点开任意作品，可以看到更多过程图片。',
      'page.moments.eyebrow': 'Little memories', 'page.moments.title': 'My Moments',
      'page.moments.desc': '舞蹈、才艺展示和有纪念意义的小日子。点击卡片查看内容。',
      'page.about.eyebrow': 'A little introduction', 'page.about.title': "Hello, I'm LEO!",
      'page.about.lead': 'Welcome to my little world!',

      'about.mine.eyebrow': 'In my own words',
      'about.mine.title': 'Welcome to my little world!',
      'about.mine.text': 'I love creating, exploring, imagining and turning little ideas into something special.',
      'about.mine.sign': '— LEO',
      'about.things.eyebrow': 'Things I like', 'about.things.title': 'Small things, big fun',
      'about.c1': 'Creating', 'about.c1d': '颜色、纸张和一些突发奇想。',
      'about.c2': 'Exploring', 'about.c2d': '留意身边有趣的小细节。',
      'about.c3': 'Imagining', 'about.c3d': '把一个念头变成一件作品。',
      'about.c4': 'Growing', 'about.c4d': '慢慢收集值得记住的瞬间。',
      'about.site.eyebrow': 'About this site', 'about.site.title': 'A space for little ideas',
      'about.site.text': "LEO's World 是一个记录作品与成长的小小空间。这里只展示经过挑选、适合公开的内容；关于年龄、学校、家庭和联系方式等私人信息，一律不会放在网站上。目前你看到的作品与图片都标注为 DEMO，真实素材会在完成隐私处理后逐步替换。",

      'demo.artwork': '当前是示例内容。所有图片均为标注 DEMO 的占位图，并非 LEO 的真实作品；替换真实作品前请先处理图片元数据与隐私信息。',
      'demo.creations': '当前是示例内容。作品与过程图均为 DEMO 占位图，并非真实作品记录。',
      'demo.moments': '默认不公开原始影像素材。当前封面均为 DEMO 占位图、视频为空；加入真实视频前请裁切画面、移除地理与设备元数据，并确认不包含可识别的隐私信息。',

      'filter.type': 'Filter by type', 'filter.year': 'Filter by year',
      'filter.allWorks': 'All works', 'filter.allYears': 'All years',
      'filter.allCreations': 'All creations',
      'filter.countWorks': 'works', 'filter.countCreations': 'creations',
      'filter.empty': '换一个筛选试试看。', 'filter.emptyTitle': '没有符合条件的作品',
      'empty.featured': '暂无精选作品', 'empty.latest': '暂无最新作品',
      'empty.artwork': '暂无绘画作品', 'empty.creations': '暂无创意作品', 'empty.moments': '暂无成长瞬间',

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

      'hero.eyebrow': '一个小小的创意空间',
      'hero.title': '小小世界，大大创意。',
      'hero.lead': '每一个小想法，都可能变成很棒的东西。',
      'hero.cn': '这里收藏着我的绘画、手工作品、创意和成长中的小惊喜。',
      'hero.artwork': '看看绘画作品', 'hero.about': '认识 LEO',
      'hero.sticker1': '用想象力制作', 'hero.sticker2': '小想法，大乐趣',
      'explore.eyebrow': '逛一逛', 'explore.title': '四个小小角落',
      'explore.desc': '画画、手工、小项目，还有值得记住的瞬间。',
      'cat.1': '我的绘画', 'cat.1d': '绘画与艺术创作',
      'cat.2': '我的创意作品', 'cat.2d': '手工与创意作品',
      'cat.3': '我的小项目', 'cat.3d': '积木、模型及其他创意项目',
      'cat.4': '我的成长瞬间', 'cat.4d': '舞蹈、才艺与成长瞬间',

      'featured.eyebrow': '精选', 'featured.title': '精选作品',
      'featured.link': '查看全部绘画',
      'latest.eyebrow': '最近更新', 'latest.title': '最新动态',
      'latest.note': '最近收进这个小世界的一些作品。',

      'note.eyebrow': '一张小纸条', 'note.title': 'LEO 想说',
      'note.text': '我喜欢做东西、尝试新的颜色，把小小的想法变成特别的东西。这个小角落就是这些想法住的地方。它还在慢慢长大，就像我一样。',
      'note.sign': '—— LEO',

      'page.artwork.eyebrow': '作品集', 'page.artwork.title': '我的绘画',
      'page.artwork.desc': '绘画、水彩、油画棒、彩铅、涂鸦，还有那些说不出口的小小想象。',
      'page.creations.eyebrow': '动手做', 'page.creations.title': '我的创意作品',
      'page.creations.desc': '手工、纸艺、积木和小模型。点开任意作品，可以看到更多过程图片。',
      'page.moments.eyebrow': '小记忆', 'page.moments.title': '我的成长瞬间',
      'page.moments.desc': '舞蹈、才艺展示和有纪念意义的小日子。点击卡片查看内容。',
      'page.about.eyebrow': '一个小介绍', 'page.about.title': '你好，我是 LEO！',
      'page.about.lead': '欢迎来到我的小小世界！',

      'about.mine.eyebrow': '用我自己的话',
      'about.mine.title': '欢迎来到我的小小世界！',
      'about.mine.text': '我喜欢创造、探索、想象，把小小的想法变成特别的东西。',
      'about.mine.sign': '—— LEO',
      'about.things.eyebrow': '我喜欢的事', 'about.things.title': '小事也很好玩',
      'about.c1': '创造', 'about.c1d': '颜色、纸张和一些突发奇想。',
      'about.c2': '探索', 'about.c2d': '留意身边有趣的小细节。',
      'about.c3': '想象', 'about.c3d': '把一个念头变成一件作品。',
      'about.c4': '成长', 'about.c4d': '慢慢收集值得记住的瞬间。',
      'about.site.eyebrow': '关于这个网站', 'about.site.title': '给小想法留个位置',
      'about.site.text': "LEO's World 是一个记录作品与成长的小小空间。这里只展示经过挑选、适合公开的内容；关于年龄、学校、家庭和联系方式等私人信息，一律不会放在网站上。目前你看到的作品与图片都标注为 DEMO，真实素材会在完成隐私处理后逐步替换。",

      'demo.artwork': '当前是示例内容。所有图片均为标注 DEMO 的占位图，并非 LEO 的真实作品；替换真实作品前请先处理图片元数据与隐私信息。',
      'demo.creations': '当前是示例内容。作品与过程图均为 DEMO 占位图，并非真实作品记录。',
      'demo.moments': '默认不公开原始影像素材。当前封面均为 DEMO 占位图、视频为空；加入真实视频前请裁切画面、移除地理与设备元数据，并确认不包含可识别的隐私信息。',

      'filter.type': '按类型筛选', 'filter.year': '按年份筛选',
      'filter.allWorks': '全部作品', 'filter.allYears': '全部年份',
      'filter.allCreations': '全部创意',
      'filter.countWorks': '件作品', 'filter.countCreations': '件创意',
      'filter.empty': '换一个筛选试试看。', 'filter.emptyTitle': '没有符合条件的作品',
      'empty.featured': '暂无精选作品', 'empty.latest': '暂无最新作品',
      'empty.artwork': '暂无绘画作品', 'empty.creations': '暂无创意作品', 'empty.moments': '暂无成长瞬间',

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
