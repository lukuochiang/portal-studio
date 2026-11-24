# Bloom

`bloom.fs.kg`：庆祝时刻与美好布置灵感网站。品牌主题 **Bloom — Make Every Moment Bloom.**，中文标语「让每个值得庆祝的时刻，绽放光彩。」

**零依赖、零构建**：纯 HTML + CSS + 原生 JS，16 个独立页面，整目录可直接部署，也可双击打开。联系订购通过微信人工沟通完成，无需交易、注册或评论后台。

## 页面（16 个）

| 页面 | 路径 |
| --- | --- |
| 首页 | `index.html` |
| 灵感分类 | `inspiration/index.html` |
| 灵感详情 ×12 | `inspiration/<id>/index.html` |
| 庆祝场景 | `occasions/index.html` |
| 关于 Bloom | `about/index.html` |
| 404 | `404.html` |

每页都有独立 Title / Description / OG / canonical，语义化标题层级与图片 Alt。

## 文件结构

```
party/
├── index.html / 404.html
├── inspiration/            # 列表 + 12 个详情目录
├── occasions/              # 庆祝场景
├── about/                  # 品牌理念
├── assets/
│   ├── css/style.css        # 纯 CSS 设计系统（暖纸底 + 陶土/橄榄双色，纸纹与编辑式排版）
│   ├── js/data.js           # 品牌配置 + 分类 + 场景 + 12 条灵感
│   ├── js/app.js            # 卡片渲染、搜索筛选、相关推荐、移动菜单、滚动淡入、微信弹框
│   ├── js/fireworks.js      # 首页 Hero 氛围烟花（仅首页引入）
│   └── images/              # 24 张统一风格 SVG 插画 + logo / OG / 二维码图
├── tools/
│   ├── generate_art.py      # 生成统一风格 SVG 插画
│   └── generate_details.py  # 从 data.js 生成详情页
├── favicon.svg / favicon.ico
├── robots.txt / sitemap.xml / vercel.json
└── README.md
```

## 本地预览

```bash
cd party
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

直接双击 `index.html` 也可以：所有路径按页面所在目录用 `window.BLOOM_BASE` 做相对解析，子目录页面也能正确加载 CSS、JS 和图片。

## 内容维护

- **品牌 / 域名 / 标语**：`assets/js/data.js` 的 `BLOOM_SITE`。
- **微信咨询 / 订购**：修改 `BLOOM_SITE.wechatId` 与 `wechatQr`。导航菜单的「咨询订购」、首页和关于页的联系订购区块、各页页脚的「微信咨询与订购」都会打开同一个二维码弹框，可复制微信号。上线前把 `assets/images/wechat-qr.svg` 换成真实二维码图片。
- **新增分类**：在 `BLOOM_CATEGORIES` 追加，字段 `id` / `name` / `zh` / `desc` / `image` / `tone`；首页分类入口、列表页筛选自动读取。
- **新增场景**：在 `BLOOM_OCCASIONS` 追加，字段同上（无 `desc` 也可）；首页场景入口、场景页、列表页场景筛选自动读取。
- **新增灵感**：在 `BLOOM_IDEAS` 追加字段 `id` / `title` / `en` / `category` / `occasion` / `tone` / `featured` / `image` / `intro` / `scene` / `palette` / `paletteNote` / `styling` / `tags`，然后运行：
  ```bash
  python3 tools/generate_details.py   # 生成对应详情页
  python3 - <<'PY'                    # 更新 sitemap
  # 重新执行 README 同目录的 sitemap 生成逻辑，或手动在 sitemap.xml 增加一条 URL
  PY
  ```
- **插画**：`assets/images/` 的 SVG 由 `tools/generate_art.py` 生成，带纸纹颗粒与手绘线条，统一色板与风格。换真实照片时保持文件名不变即可，无需改页面结构。
- **配色**：`assets/css/style.css` 顶部 CSS 变量。坚持三色体系：暖纸色 `#F4F0E6` 为底、纸白 `#FBF8F1` 承托内容，陶土 `#B06A4C` 与橄榄 `#8C9C79` 为双主色，深陶土 `#8E4A31` 作强调。插画、徽章、色卡与图标共用这组颜色，不再引入芥末、灰紫或雾蓝。
- **排版**：衬线大标题（Cormorant Garamond / Noto Serif SC）+ 无衬线正文（Inter / Noto Sans SC），章节用大号编号与手写批注（Kaiti SC / Snell Roundhand）做编辑式层次，全部系统字体栈，无外部字体或 CDN。
- **动效**：滚动淡入、卡片悬浮，以及首页的低频氛围动效——烟花在屏幕上随机位置绽放（点击主视觉插画可在指定位置放一束），气球从屏幕下方随机升起并轻轻摆动；标签页隐藏时暂停，系统「减少动效」下全部自动关闭。颜色沿用陶土 / 橄榄 / 暖沙。

## 部署

仓库根目录其他站点使用 Vercel，Root Directory 设为站点目录（此处为 `party`），其余留空。`vercel.json` 已配置 `cleanUrls` 与 `trailingSlash`，无需构建命令。

- 域名：`bloom.fs.kg`
- 静态托管（Vercel / Netlify / GitHub Pages / Cloudflare Pages 均可）直接发布整个 `party/` 目录。

## 第一版范围与后续可扩展

第一版完成：品牌首页、5 大分类入口、5 个庆祝场景、12 条灵感与详情页、搜索筛选、联系订购与微信弹框、响应式、基础 SEO、统一风格插画与 404 页。

后续可在此基础上扩展（不影响现有结构）：
- 内容替换：把插画与文案换成实际布置照片与案例。
- 场景落地页：为生日/纪念日等做独立、更丰富的专题页。
- 收藏与清单：访客本地收藏喜欢的灵感，生成自己的布置清单。
- 内容检索增强：按颜色、预算区间、空间大小等维度筛选。
- 多语言：参考 `leo` 站的双语目录结构增加英文版。

## 内容说明

Bloom 收录庆祝场景、配色与搭配灵感，内容用于持续积累与展示网站结构，可按后续实际业务需要替换为真实案例。
