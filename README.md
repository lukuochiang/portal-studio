# opc — OPC圈中转入口

一个**单文件静态中转页**，作为 `opcquan.com`（OPC圈）的入口 / 中转着陆页。视觉风格参考 OPC圈 官网：暖色渐变背景 + 橙/琥珀柔光晕 + 极淡网格。

## 特性

- **中转引导**：卡片内明确写出目的地 `opcquan.com`，主 CTA「前往 OPC圈」是渐变按钮（带箭头滑动反馈），带 `rel="noopener noreferrer"`。
- **一键复制**：可复制官网完整地址，也可复制当前访问域名；`navigator.clipboard` 不可用时回退到 `execCommand`，结果由 toast 提示。
- **动态域名**：显示当前访问的主机名（`window.location.hostname`），适合绑定任意域名做中转。
- **状态与装饰**：顶部「安全跳转」胶囊带呼吸点，卡片右上角一枚淡圆环；三团橙/琥珀柔光缓慢漂浮（尊重 `prefers-reduced-motion`），网格向边缘淡出。
- **三态主题**：跟随系统 / 日间 / 夜间，选择存 `localStorage`，联动 `theme-color`；卡片、按钮、胶囊、复制按钮在三态下都有对应配色。
- **技术细节**：`preconnect` / `dns-prefetch` 预连官网、OG / Twitter 元数据、`focus-visible` 与 `aria-label`、`main[aria-labelledby]`、toast 为 `aria-live` 区域；柔光不再使用大面积 `blur()` 与常驻 `will-change`；`body` 用 `.wrap { margin: 0 auto }` 居中，不依赖「只有一个流内子元素」的 flex 单行布局；标题与页脚长文案用 `text-wrap: balance` 均衡换行。
- 零依赖、零构建，直接双击 `index.html` 即可打开（此时 `hostname` 为空，域名行保留占位 `opcquan.com`，属预期）。

## 文件

```
opc/
├── index.html   # 单文件页面（内联 CSS / JS）
├── favicon.svg
└── README.md
```

## 本地预览

```bash
cd opc
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 修改

- 中转目标：`index.html` 中三处一起改 —— `<a class="cta">` 的 `href`、`.dest__host` 的显示域名、`#copyTarget` 的 `data-copy`（均指向 `https://www.opcquan.com/`）。
- 文案：`<body>` 内（状态胶囊、卡片眉标、标题、副标题、说明、目的地行、页脚版权）。
- 配色：`:root`、`:root[data-theme="dark"]` 与 `prefers-color-scheme` 回退块里的 `--bg` 渐变、`--accent` 主色橙 `#f97316`，以及卡片用的 `--panel` / `--panel-solid` / `--shadow`、按钮用的 `--cta` / `--cta-fg`；**三处变量块需保持一致**。
- 背景柔光：`.glow--orange` / `.glow--amber` / `.glow--soft`（径向渐变）与 `.backdrop::before`（网格遮罩）。
- 卡片与交互：`.card` / `.card::after`（装饰圆环）/ `.dest` / `.cta` / `.copy-btn` / `.toast`；复制逻辑在 body 末尾最后一个 `<script>`（`copyTarget` / `copyHost` / `toast()`）。
- SEO 注意：`<link rel="canonical">` 目前指向官网（把权重交给官网），而 `<meta name="robots">` 是 `index,follow`，两者语义上存在张力。若希望中转域名本身被索引，把 canonical 改成自身 URL；若明确只做中转，把 robots 改成 `noindex,follow`。

## 部署

Vercel：Framework Preset 选 `Other`，Root Directory 设为 `opc`，Build / Output 留空。绑定域名后在 **Settings → Domains** 按页面提示填 DNS。
