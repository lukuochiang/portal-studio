# 甜屿里 SWEET ISLE

`cake.fs.kg`：甜屿里 SWEET ISLE 品牌官网。品牌理念是「让每一份甜蜜，都成为日常的小岛」，主张「遇你 · 与你 · 予你 · 余你」「甜一点，慢一点」。定位为「烘焙 · 甜品 · 咖啡」的奶油粉色小店，展示作品、今日甜度、甜屿里日记，并通过微信承接咨询与定制。第一版不含后台、支付、自动下单。

**零依赖、零构建**：纯 HTML + CSS + JS，16 个独立页面，整目录可直接部署或直接双击打开。

## 页面（16 个）

| 页面 | 路径 |
| --- | --- |
| 首页 | `index.html` |
| 作品 | `products/index.html` |
| 今日甜度 | `sweetness/index.html` |
| 产品详情 ×6 | `products/*/index.html` |
| 关于甜屿里 | `about/index.html` |
| 甜屿里日记 | `journal/index.html` |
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
│   ├── css/style.css         # 纯 CSS 设计系统（奶油粉 / 蜜桃橙 / 木质暖调）
│   ├── js/data.js            # 品牌配置 + 产品 + 文章 + 今日小记
│   ├── js/app.js             # 微信弹窗、移动菜单、筛选、复制、今日甜度
│   └── images/               # 本地 SVG 与门店实景图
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

- **品牌 / 微信 / 接单信息**：`assets/js/data.js` 的 `CAKE_SITE`。品牌名为「甜屿里 SWEET ISLE」，微信号默认 `Reneemao520`；修改 `wechat.displayId` 与 `wechat.qrImage` 即可更新全站微信号与二维码（所有页面的微信号用 `data-wechat-id`、二维码用 `data-wechat-qr` 标记，由 `app.js` 统一注入）。
- **产品**：`CAKE_PRODUCTS`。新增产品后复制一个 `products/<id>/index.html` 目录并改内容，同时更新 `products/index.html`、首页精选与 `sitemap.xml`。首页「想找哪一种甜？」的分类入口会带上 `?category=<key>`，作品页会按参数自动预选分类。
- **文章**：`CAKE_POSTS`。新增同理；日记列表支持 `?tag=<标签>` 预选。
- **今日甜度**：推荐结果按当天日期从 `CAKE_PRODUCTS` 固定抽取，小记来自 `CAKE_SWEETNESS_NOTES`；点「换一款看看」临时浏览其他作品，刷新后回到当天推荐。
- **图片**：`assets/images/`。`logo.svg` 与根目录 `favicon.svg` 均按品牌视觉手册中的「商标图形版」绘制（樱桃奶油蛋糕 + 海浪 + 麦叶），`store-hero.webp` 仍为首页首屏门店实景主视觉，`hero-strawberry-island.svg` 为品牌理念区草莓小岛蛋糕配图，`store-corner.webp` 为到店场景图；产品与日记图仍为本地 SVG 示意图，换真实作品照时保持文件名不变即可，无需改页面结构；产品页已有主图 + `gallery` 细节图位（`data.js` 的 `cover` / `gallery`）。
- **配色**：`assets/css/style.css` 顶部 CSS 变量严格采用品牌色卡：奶油白 `#FFF9F3`（背景 60%）、浅蜜桃粉 `#FCE3D8` 与樱花粉 `#F7C8D0`（表面 30%）、焦糖棕 `#8B5A3C`（文字 8%）、莓果红 `#D6455B`（强调 2%）。板块交替背景、卡片衬底与投影统一由 `--veil-peach` / `--veil-blush` / `--veil-cream` 等半透明变量派生，不再混用旧蜜桃橙。主按钮、卡片咨询按钮均为焦糖棕；莓果红只保留给价格、首屏四词标题、active 状态等小面积点缀，符合 2% 的强调比例。无荧光色与金属渐变，无深色模式。`logo.svg` / `favicon.svg` 按同一色卡绘制。页面底层有一层暖色柔光缓慢漂浮动画（`body::before` + `bgDrift`），以及 `app.js` 随机生成的全屏杯子蛋糕浮动层（桌面 9 个 / 移动 5 个）；开启系统「减少动效」时两者自动静止或隐藏。
- **布局与造型**：衬线标题（首屏四词 66px / 区块 42px）+ 88px 区块留白。首页首屏以「遇你 · 与你 · 予你 · 余你」为大标题第一视觉，右侧保留门店实景图（`store-hero.webp`），品牌主张「让每一份甜蜜，都成为日常的小岛。」紧随其后；草莓小岛蛋糕插画置于品牌理念区；卡片统一为 20px 圆角、细线描边与轻投影，产品卡分类标签与咨询按钮为樱花粉、价格为莓果红；「甜一点 · 慢一点」樱花粉通栏（`.slow-banner`）在首页与关于页做节奏分隔。`app.js` 统一注入移动端底部导航（首页 / 面包 / 蛋糕 / 咖啡 / 我的），沿用同一套配色与线性图标语言，并按当前页面自动高亮。
- **字体**：`assets/css/style.css` 顶部 `--sans` / `--serif` / `--num`。中文正文 Noto Sans SC（回退苹方 / 微软雅黑），中文品牌名与标题 Noto Serif SC（回退宋体），英文品牌名与小标题 Cormorant Garamond，数字与价格 Inter。全部用系统字体栈实现，无外部字体文件与 CDN。

## 微信咨询

所有 `data-wechat` 按钮都会打开统一弹窗（二维码、微信号、复制按钮、备注提示）；产品页按钮通过 `data-product="产品名"` 带入备注。支持 `Esc`、点遮罩、关闭按钮退出，移动端自适应。

## 部署到 Vercel

| Framework Preset | Root Directory | Build Command | Output Directory |
| --- | --- | --- | --- |
| Other | `cake` | 留空 | 留空 |

`vercel.json` 已配置等价参数。绑定 `cake.fs.kg` 时按 Vercel 页面实际显示的 DNS 记录配置，证书由 Vercel 自动签发。
