# opc — OPC圈中转入口

一个**单文件静态中转页**，作为 `opcquan.com`（OPC圈）的入口 / 中转着陆页。视觉风格参考 OPC圈 官网：暖色渐变背景 + 橙/琥珀柔光晕 + 极淡网格。

## 特性

- **中转引导**：主 CTA「前往 OPC圈 →」指向 `https://www.opcquan.com/`（改链接见下）。
- **动态域名**：底部显示当前访问的主机名（`window.location.hostname`），适合绑定任意域名做中转。
- **三态主题**：跟随系统 / 日间 / 夜间，选择存 `localStorage`，联动 `theme-color`。
- **背景装饰**：暖色对角渐变 + 三团橙/琥珀柔光（缓慢漂浮，`prefers-reduced-motion` 下静止）+ 向边缘淡出的网格。
- 零依赖、零构建，直接双击 `index.html` 即可打开（此时域名显示 `localhost`，属预期）。

## 文件

```
opc/
├── index.html   # 单文件页面（内联 CSS / JS）
└── favicon.svg
```

## 本地预览

```bash
cd opc
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 修改

- 中转目标：改 `index.html` 中 `<a class="link" href="https://www.opcquan.com/">` 的 `href`。
- 文案：`index.html` 的 `<body>` 内（标题、副标题、说明、版权）。
- 配色：`index.html` 顶部 `:root` 与 `:root[data-theme="dark"]`（含 `--bg` 渐变、`--accent` 主色橙 `#f97316`）。
- 背景柔光：`.glow--orange` / `.glow--amber` / `.glow--soft`（径向渐变）与 `.backdrop::before`（网格遮罩）。

## 部署

Vercel：Framework Preset 选 `Other`，Root Directory 设为 `opc`，Build / Output 留空。绑定域名后在 **Settings → Domains** 按页面提示填 DNS。
