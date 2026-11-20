# CAKE. 甜屿

`cake.fs.kg`：一个记录甜点、小确幸和一点点开心的小站。品牌 **CAKE**，中文名 **甜屿**，Slogan **A Little Taste of Happiness.**。

零依赖、零构建，整目录直接部署。单一固定主题，按 **奶油白 65% + 奶杏色 20% + 柔雾粉 10% + 焦糖奶茶 5%** 的配比配色，无主题切换。

## 页面内容

| 区块 | 内容 |
| --- | --- |
| 页眉 | `CAKE.` + `甜屿`，导航「甜点库 / 今日甜度 / 关于」，窄屏折叠为菜单按钮 |
| 首屏 | 标题「给今天，加一点甜.」、Slogan、简介、统计（甜点记录 / 口味分类 / 五星推荐），右侧奶油草莓蛋糕 SVG 插画 |
| 甜点库 | 按口味筛选 + 搜索 + 四种排序（最新 / 最早 / 评分 / 名称），卡片含 emoji、中英名称、简介、星级、标签，点击打开详情弹窗 |
| 详情弹窗 | 大图 emoji、编号分类、简介与做法、口感 / 适合什么时候 / 搭配 / 记录于、小贴士、星级；支持 `Esc`、点遮罩、点关闭按钮退出 |
| 今日甜度 | 一键随机抽一份甜点，连续点击不会重复抽到同一份 |
| 关于 | 站点定位、静态无追踪说明、联系方式 |
| 页脚 | 单行 `© 2026 Kuochiang.Lu · cake.fs.kg · lukc@v.cd` |

## 文件结构

```
cake/
├── index.html    # 页面结构（含蛋糕插画）
├── styles.css    # 全部样式：固定四色配比，响应式
├── app.js        # 筛选搜索排序、详情弹窗、随机推荐
├── data.js       # 站点信息、5 个口味分类、12 条甜点记录
├── favicon.svg   # 可可棕圆角底 + 草莓奶油蛋糕
├── favicon.ico   # 16/32/48/64/128/256 多尺寸
├── robots.txt
├── sitemap.xml
├── vercel.json
└── README.md
```

## 本地预览

```bash
cd cake
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

直接双击 `index.html` 也可以；站点不读取外部数据，`file://` 下功能完整。

## 如何新增甜点

数据在 `data.js`，HTML 不需要改。复制一条对象、改字段即可：

```js
{
  id: 'C-013', name: '新甜点', en: 'New Treat', emoji: '🍮',
  category: 'cake', rating: 4,
  desc: '一句话简介。',
  detail: '做法、口感和为什么值得记下来。',
  taste: '甜 · 软 · 香', mood: '什么心情时吃', pairing: '搭配什么',
  tip: '一条实用的小贴士。',
  tags: ['标签一', '标签二'], date: '2026-11-20'
}
```

- `category` 必须是 `CAKE_CATS` 里已有的 `key`；要新增口味分类，先在 `CAKE_CATS` 加一条，再在 `styles.css` 无需改动（chip 自动按数据生成）。
- `rating` 为 1–5 的整数，显示成 `★ / ☆`。
- `date` 用 `YYYY-MM-DD`，影响「最新记录 / 最早记录」排序。
- 所有文本由 `app.js` 用 `esc()` 转义后写入，不会解析 HTML。

新增后首屏「甜点记录」和统计条会自动更新。

## 配色

站点只保留一种固定主题，页眉没有主题切换按钮，也不读写 `localStorage` 主题键、不监听系统配色。所有颜色集中在 `styles.css` 的 `:root`：

- `--bg` 奶油白、`--surface` 奶杏色、`--ink` 焦糖奶茶、`--accent` 柔雾粉，其余变量由这四色派生
- `theme-color` 固定为 `#fdf7ef`，首屏无主题判定脚本
- 首屏蛋糕插画是内联 SVG，颜色全部走 CSS 变量，无图片请求
- 卡片网格三列 → 两列 → 单列自适应；窄屏导航折叠为菜单按钮
- 无外部字体 / 图片 / 图标库 / CDN，无统计、广告、Cookie 与追踪脚本
- 尊重 `prefers-reduced-motion`，开启后关闭平滑滚动与过渡

## 部署到 Vercel

| Framework Preset | Root Directory | Build Command | Output Directory |
| --- | --- | --- | --- |
| Other | `cake` | 留空 | 留空 |

仓库内已有等价的 `vercel.json`。Git 导入时把 Root Directory 设为 `cake` 即可，或在 `cake/` 目录内执行 `npx vercel --prod`。

绑定 `cake.fs.kg`：项目 **Settings → Domains** 添加域名，并**按 Vercel 页面实际显示的记录**去注册商处配置 DNS；证书由 Vercel 自动签发与续期。
