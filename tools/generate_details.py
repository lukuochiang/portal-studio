#!/usr/bin/env python3
"""从 data.js 读取 BLOOM_IDEAS，生成灵感详情页。
运行：python3 tools/generate_details.py
需先确保 data.js 可被 Node 读取（纯 window 赋值）。
"""
import json, subprocess, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
data_js = ROOT / 'assets' / 'js' / 'data.js'

# 用 node 读取 data.js 并导出 JSON
script = """
global.window = {};
require('%s');
console.log(JSON.stringify({
  site: global.window.BLOOM_SITE,
  cats: global.window.BLOOM_CATEGORIES,
  occs: global.window.BLOOM_OCCASIONS,
  ideas: global.window.BLOOM_IDEAS
}));
""" % str(data_js).replace('\\', '/')
out = subprocess.check_output(['node', '-e', script], text=True)
D = json.loads(out)
site, cats, occs, ideas = D['site'], D['cats'], D['occs'], D['ideas']

def cat_of(id): return next((c for c in cats if c['id'] == id), {})
def occ_of(id): return next((o for o in occs if o['id'] == id), {})

tpl = '''<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}｜灵感详情｜Bloom — Make Every Moment Bloom.</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#FBF7F2">
<meta property="og:type" content="article">
<meta property="og:title" content="{title}｜Bloom">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="https://bloom.fs.kg/inspiration/{id}/">
<meta property="og:image" content="https://bloom.fs.kg/{image}">
<link rel="canonical" href="https://bloom.fs.kg/inspiration/{id}/">
<link rel="icon" href="../../favicon.svg" type="image/svg+xml">
<link rel="alternate icon" href="../../favicon.ico" sizes="any">
<link rel="stylesheet" href="../../assets/css/style.css">
<script>window.BLOOM_BASE='../../';</script>
<script src="../../assets/js/data.js" defer></script>
<script src="../../assets/js/app.js" defer></script>
</head>
<body>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="../../" aria-label="Bloom 首页"><img class="brand-mark" src="../../assets/images/logo.svg" alt="" width="34" height="34"><span class="brand-name">Bloom</span></a>
    <nav class="nav" aria-label="主导航">
      <a href="../../">首页</a><a href="../">灵感分类</a><a href="../../occasions/">庆祝场景</a><a href="../../about/">关于 Bloom</a>
    </nav>
    <button class="menu-btn" type="button" data-menu-toggle aria-expanded="false" aria-label="打开菜单">☰</button>
    <nav class="mobile-nav" data-mobile-nav aria-label="移动端导航">
      <a href="../../">首页</a><a href="../">灵感分类</a><a href="../../occasions/">庆祝场景</a><a href="../../about/">关于 Bloom</a>
    </nav>
  </div>
</header>

<main>
  <div class="container detail-head">
    <img class="detail-decor" src="../../assets/images/decor-balloons.svg" alt="" aria-hidden="true">
    <p class="eyebrow">Inspiration Detail · {cat_zh}</p>
    <h1>{title}</h1>
    <p class="en">{en}</p>
    <div class="detail-meta">
      <span class="badge badge-{tone}">{cat_zh}</span>
      <span class="tag">适用：{occ_zh}</span>
      <span class="tag">示例内容</span>
    </div>
  </div>

  <div class="container">
    <img class="detail-hero" src="../../{image}" alt="{title}布置示意插画" width="800" height="600">
    <p class="notice">本文为 Bloom 网站设计示例内容，用于展示详情页结构，不代表真实商家、价格或用户评价。</p>
  </div>

  <div class="container detail-grid">
    <div>
      <div class="detail-section"><h2>关于这份灵感</h2><p>{intro}</p></div>
      <div class="detail-section"><h2>适用场景</h2><p>{scene}</p></div>
      <div class="detail-section"><h2>配色灵感</h2><p>{palette_note}</p><div class="palette">{palette}</div></div>
      <div class="detail-section"><h2>搭配与布置</h2><div class="detail-note">{styling}</div></div>
      <div class="detail-section"><h2>标签</h2><div class="detail-meta" style="margin-top:0">{tags}</div></div>
    </div>
    <aside class="detail-aside">
      <h2>Related · 相关灵感</h2>
      <div class="related-list" data-related data-current="{id}"></div>
    </aside>
  </div>

  <section class="section section-tint section-border">
    <div class="container">
      <div class="section-head reveal"><div><p class="eyebrow">Keep Exploring</p><h2 class="section-title">继续看看</h2></div><a class="btn" href="../">全部灵感 →</a></div>
      <div class="grid grid-3" data-related-lower></div>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="container">
    <div class="footer-main">
      <div class="footer-brand"><a class="brand" href="../../"><img class="brand-mark" src="../../assets/images/logo.svg" alt="" width="34" height="34"><span class="brand-name">Bloom</span></a><p>Make Every Moment Bloom.<br>让每个值得庆祝的时刻，绽放光彩。</p></div>
      <div class="footer-col"><h4>Explore</h4><ul><li><a href="../../">首页</a></li><li><a href="../">灵感分类</a></li><li><a href="../../occasions/">庆祝场景</a></li><li><a href="../../about/">关于 Bloom</a></li></ul></div>
      <div class="footer-col"><h4>This Idea</h4><ul><li><a href="../?category={cat_id}">更多{category_zh}</a></li><li><a href="../../occasions/?occasion={occ_id}">更多{occ_zh}</a></li></ul></div>
    </div>
    <div class="footer-bottom"><span>© 2026 Bloom · bloom.fs.kg</span><span class="footer-note">本站为设计示例，内容不代表真实商家、价格或用户评价。</span></div>
  </div>
</footer>
</body>
</html>
'''

count = 0
for idea in ideas:
    cat = cat_of(idea['category'])
    occ = occ_of(idea['occasion'])
    palette_html = ''.join('<span style="background:%s" title="%s"></span>' % (c, c) for c in idea.get('palette', []))
    tags_html = ''.join('<span class="tag">%s</span>' % t for t in idea.get('tags', []))
    html = tpl.format(
        id=idea['id'], title=idea['title'], en=idea.get('en',''), image=idea['image'],
        desc=idea['intro'][:120], tone=idea.get('tone','blush'),
        cat_zh=cat.get('zh', idea['category']), category_zh=cat.get('zh', idea['category']),
        cat_id=idea['category'], occ_zh=occ.get('zh', idea['occasion']), occ_id=idea['occasion'],
        intro=idea['intro'], scene=idea['scene'], palette_note=idea['paletteNote'],
        palette=palette_html, styling=idea['styling'], tags=tags_html,
    )
    d = ROOT / 'inspiration' / idea['id']
    d.mkdir(parents=True, exist_ok=True)
    (d / 'index.html').write_text(html, encoding='utf-8')
    count += 1

print('Generated', count, 'detail pages')
