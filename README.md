# opc — OPC圈中转入口

一个**单文件静态中转页**，作为 `opcquan.com`（OPC圈）的入口 / 中转着陆页。整页采用「路线 + 票券」的编辑式版面：左侧叙事与跳转路线，右侧一张票券式通行卡。暖色渐变底、橙调网格、同心圆环与斜向色带构成背景。

## 特性

- **整页结构**：顶部导航（品牌方块 + 「安全跳转」状态胶囊 + 主题切换），主体双栏 —— 左栏大标题与「当前站点 → 目的地」的虚线路线时间线，右栏票券卡（渐变票头、`OPC圈` 大字、撕线凹口、目的地、主 CTA）；窄于 900px 自动改单栏。
- **中转引导**：票券内明确写出目的地 `opcquan.com`，主 CTA「前往 OPC圈」是渐变按钮（带箭头滑动反馈），带 `rel="noopener noreferrer"`。
- **一键复制**：路线时间线两端分别可复制当前访问域名与官网完整地址；`navigator.clipboard` 不可用时回退到 `execCommand`，结果由 toast 提示；受限环境（如 `file://`）降级为「浏览器限制了自动复制，地址：…」直接展示完整地址。
- **动态域名**：`window.location.hostname` 写入路线里的 `#hostname`，适合绑定任意域名做中转。
- **三态主题**：跟随系统 / 日间 / 夜间，显示器 / 太阳 / 月亮图标，选择存 `localStorage('opc.theme')`（旧的 `theme` 键会自动迁移），联动 `theme-color`；`data-theme-choice` 记选择、`data-theme` 记实际生效主题，三块变量（`:root` / `:root[data-theme="dark"]` / `prefers-color-scheme` 回退）完全对称。
- **技术细节**：`preconnect` / `dns-prefetch` 预连官网、OG / Twitter 元数据、`focus-visible` 与 `aria-label`、`main[aria-labelledby]`、路线为 `role="group"`、toast 为 `aria-live` 区域；背景装饰是静态径向渐变与网格（无 `blur()`、无常驻 `will-change`），只有状态胶囊的呼吸点与 hover 有动效，`prefers-reduced-motion` 下关闭；标题、说明与页脚长文案用 `text-wrap: balance` / `pretty` 均衡换行。
- 零依赖、零构建，直接双击 `index.html` 即可打开（此时 `hostname` 为空，路线 FROM 行保留占位 `opcquan.com`，属预期）。

## 文件

```
opc/
├── index.html   # 单文件页面（内联 CSS / JS）
├── favicon.svg
├── favicon.ico  # 16/32/48/64/128/256 多尺寸
└── README.md
```

## 本地预览

```bash
cd opc
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 修改

- 中转目标：`index.html` 中四处一起改 —— `<a class="cta">` 的 `href`、`.dest__host` 的显示域名、路线 TO 站的 `.stop__host`、`#copyTarget` 的 `data-copy`（均指向 `https://www.opcquan.com/`）；另有 body 末尾脚本里的两处兜底字符串 `'https://www.opcquan.com/'` 与 `'opcquan.com'`。
- 文案：`<body>` 内（状态胶囊、`.eyebrow`、`h1`、`.lede`、路线标签、票头 / `.ticket__hint` / `.card__foot`、页脚版权）。
- 配色：`:root`、`:root[data-theme="dark"]` 与 `prefers-color-scheme` 回退块里的 `--bg` 渐变、`--accent`、`--panel` / `--panel-alt` / `--notch` / `--shadow`、`--cta` / `--cta-fg` 与 `--grid`；**三处变量块需保持一致**。
- 背景装饰：`.backdrop::before`（网格遮罩）/ `.backdrop::after`（斜向色带）/ `.glow--orange|amber|soft`（同心圆环与色斑）。
- 版面与交互：`.topbar`、`.route` / `.stop`、`.card` / `.card__top` / `.card__cut` / `.dest` / `.cta` / `.copy-btn` / `.toast`；复制逻辑在 body 末尾最后一个 `<script>`（`copyTarget` / `copyHost` / `toast()`）。
- SEO：`<link rel="canonical">` 指向官网（把权重交给官网），`<meta name="robots">` 为 `noindex,follow`，明确本页只做中转、不单独参与索引。若希望中转域名本身被索引，需同时把 canonical 改成自身 URL、robots 改成 `index,follow`。
- 主题键：`opc.theme`（旧 `theme` 值会自动迁移）；图标由 `data-theme-choice` 控制，实际主题写入 `data-theme`。

## 部署

Vercel：Framework Preset 选 `Other`，Root Directory 设为 `opc`，Build / Output 留空。绑定域名后在 **Settings → Domains** 按页面提示填 DNS。
