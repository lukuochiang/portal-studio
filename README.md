# SOUL.

霓虹全息风格的开发者作品集仪表盘，按照参考设计图 1:1 复刻的单页静态站。

## 文件

- `index.html` — 页面结构：统一侧栏（导航 + 翻页钟 + 代码窗口）/ 主内容区（肖像 + 作品卡）/ 详情弹层
- `styles.css` — 暗色霓虹视觉、青/粉发光环、悬浮卡片、主题变量与响应式布局
- `app.js` — 本地时间翻页钟与一周日期轴、详情弹层、分区导航联动、复制邮箱与代码、提示条、弹层焦点陷阱、入场动画、键盘可达性
- `assets/portrait.jpg` — 站点头像（本地化保存，运行时不依赖外链，同时用于 favicon）
- `favicon.svg` / `favicon.ico` — 头像裁剪 + 青粉霓虹环站点图标（ICO 含 16/32/48/64/128/256 六种尺寸）
- `robots.txt` / `sitemap.xml` / `vercel.json` — SEO 与部署配置

## 设计

- 深空蓝黑背景（网格 + 星点 + 青/粉/琥珀柔光）之上悬浮一块圆角暗色面板，两栏结构：统一侧栏（导航 + 翻页钟 + 代码窗口）、主内容区（缩小后的肖像 + 作品卡）
- 主色：霓虹青 `#22e5f5`、霓虹粉 `#ff2d92`、蓝 `#4d7cff`、荧光绿 `#b8ff3d`
- 侧栏顶部为 LOCAL TIME 翻页钟：三组上下半卡显示系统当前的时/分/秒，秒每秒动态翻页；下方一周日期轴（周一至周日）以青色实心标今天，配色随主题切换
- 中央为多层发光同心圆环绕的肖像，可点击查看关于我
- 底部四张作品卡（ABOUT / PROJECTS / SKILLS / CONTACT）各有独立图标，点击展开详情弹层
- 侧栏底部为可复制的代码片段窗口
- 已移除 Lorem ipsum 占位文字、重复社交入口、假导航项，以及与导航重复的顶部分区导航、ABOUT ME 主按钮、PROJECTS 胶囊和手机状态组件，所有可点击元素均有真实行为
- 三态主题（跟随系统 / 日间 / 夜间）占用社交图标区第三个图标位：`localStorage` 键 `soul.theme`，首屏防闪 + 系统主题联动 + `theme-color` 同步
- 尊重 `prefers-reduced-motion`，移动端自适应为单栏

## 预览

```bash
cd soul
python3 -m http.server 8000
# 打开 http://localhost:8000
```

也可直接双击 `index.html` 打开。

## 部署

零构建静态站，Vercel Root Directory 设为 `soul`，其余保持默认。默认域名 `soul.fs.kg`，如需更换，同步修改 `index.html` 中的 `canonical` 与 `robots.txt` / `sitemap.xml` 里的域名。
