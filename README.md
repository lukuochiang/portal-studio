# 甜屿 CAKE

`cake.fs.kg`：个人烘焙 / 私房甜品品牌展示与微信引流官网。第一版只做品牌与产品展示、微信咨询入口，不含后台、支付、自动下单。

**零依赖、零构建**：纯 HTML + CSS + JS，16 个独立页面，整目录可直接部署或直接双击打开。

## 页面（16 个）

| 页面 | 路径 |
| --- | --- |
| 首页 | `index.html` |
| 作品 | `products/index.html` |
| 今日甜度 | `sweetness/index.html` |
| 产品详情 ×6 | `products/*/index.html` |
| 关于甜屿 | `about/index.html` |
| 甜屿日记 | `journal/index.html` |
| 文章详情 ×4 | `journal/*/index.html` |
| 联系订购 | `contact/index.html` |

每页都有独立 Title / Description / OG / canonical，语义化标题层级与图片 Alt。

## 文件结构

```
cake/
├── index.html / about/index.html / contact/index.html
├── products/                 # 列表 + 6 个详情目录
├── sweetness/                # 今日甜度（按日期推荐 + 换一款）
├── journal/                  # 列表 + 4 个详情目录
├── assets/
│   ├── css/style.css         # 纯 CSS 设计系统（暖色调、响应式）
│   ├── js/data.js            # 品牌配置 + 产品 + 文章 + 今日小记
│   ├── js/app.js             # 微信弹窗、移动菜单、筛选、复制、今日甜度
│   └── images/               # 16 个本地 SVG（含 logo.svg）
├── favicon.svg / favicon.ico
├── robots.txt / sitemap.xml / vercel.json
└── README.md
```

## 本地预览

```bash
cd cake
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

直接双击 `index.html` 也可以：所有路径按页面所在目录用 `window.CAKE_BASE` 做相对解析，子目录页面也能正确加载 CSS、JS 和图片。

## 内容维护

- **品牌 / 微信 / 接单信息**：`assets/js/data.js` 的 `CAKE_SITE`。修改 `wechat.displayId` 与 `wechat.qrImage` 即可更新全站微信号与二维码（所有页面的微信号用 `data-wechat-id`、二维码用 `data-wechat-qr` 标记，由 `app.js` 统一注入）。
- **产品**：`CAKE_PRODUCTS`。新增产品后复制一个 `products/<id>/index.html` 目录并改内容，同时更新 `products/index.html`、首页精选与 `sitemap.xml`。首页「想找哪一种甜？」的分类入口会带上 `?category=<key>`，作品页会按参数自动预选分类。
- **文章**：`CAKE_POSTS`。新增同理；日记列表支持 `?tag=<标签>` 预选。
- **今日甜度**：推荐结果按当天日期从 `CAKE_PRODUCTS` 固定抽取，小记来自 `CAKE_SWEETNESS_NOTES`；点「换一款看看」临时浏览其他作品，刷新后回到当天推荐。
- **图片**：`assets/images/`，其中 `logo.svg` 为左上角品牌图标；`assets/images/icons/` 为全站线性图标。当前产品与日记图为本地 SVG 示意图，换真实作品照时保持文件名不变即可，无需改页面结构；产品页已有主图 + `gallery` 细节图位（`data.js` 的 `cover` / `gallery`），可再补场景图。
- **配色**：`assets/css/style.css` 顶部 CSS 变量。主背景暖杏白 `#fdf6ea`，产品区以香槟米 `#f3e2cd` 与暖杏白交替；蜜桃粉 `#f2a9a0`（浅色 `#fce3da`）作主强调与按钮，暖莓红 `#e49487` 作深一档强调；香槟米 `#f3e2cd`、浅焦糖 `#8b5e3c`、深咖棕 `#6b4529` 维持品牌骨架。无荧光色与金属渐变，无深色模式。页面底层有一层纯 CSS 的暖色柔光缓慢漂浮动画（`body::before` + `bgDrift`），以及 `app.js` 随机生成的全屏杯子蛋糕浮动层（桌面 9 个 / 移动 5 个，位置、大小、速度、透明度随机，低透明度只作氛围），开启系统「减少动效」时两者自动静止或隐藏。
- **布局**：衬线标题（首屏 76px / 区块 42px）+ 常规留白（区块 88px 上下）；卡片无边框圆角阴影，以细线分隔、图片满幅呈现，精选作品两列大图。
- **字体**：`assets/css/style.css` 顶部 `--sans` / `--serif` / `--num`。中文正文 Noto Sans SC（回退苹方 / 微软雅黑），中文品牌名与标题 Noto Serif SC（回退宋体），英文品牌名与小标题 Cormorant Garamond，数字与价格 Inter。全部用系统字体栈实现，无外部字体文件与 CDN。

## 微信咨询

所有 `data-wechat` 按钮都会打开统一弹窗（二维码、微信号、复制按钮、备注提示）；产品页按钮通过 `data-product="产品名"` 带入备注。支持 `Esc`、点遮罩、关闭按钮退出，移动端自适应。

## 部署到 Vercel

| Framework Preset | Root Directory | Build Command | Output Directory |
| --- | --- | --- | --- |
| Other | `cake` | 留空 | 留空 |

`vercel.json` 已配置等价参数。绑定 `cake.fs.kg` 时按 Vercel 页面实际显示的 DNS 记录配置，证书由 Vercel 自动签发。
