# LEO's World

> Big Ideas, Little Dino! / 大大的想法，小小的恐龙！
>
> 一个为 5 岁半男孩设计的创意作品网站，主题是原创小恐龙和光之小英雄。域名：`leo.fs.kg`，品牌署名：A LUKC Project。
>
> **版权说明**：站点里的恐龙、小英雄、火山、积木等角色全部为本项目原创 SVG，未使用奥特曼（圆谷制作）或其他受版权保护的角色形象与名称。替换素材时请继续保持原创或使用已获授权的图片。

## 项目状态

这是一个**可以运行的静态站点骨架**。当前所有作品图片都带有 `DEMO` 标记，数据来自 `data/*.json` 中的示例条目。示例标题、日期、说明和图片**都不是 LEO 的真实作品或真实经历**。上线前必须替换为经过筛选与隐私处理的真实素材。

## 已实现的能力

- **双语文路径**：`/en/` 英文、`/cn/` 中文，两套页面共享资源与数据；根路径按浏览器语言自动跳转
- **三态主题**：跟随系统（显示器图标）→ 日间（太阳）→ 夜间（月亮），按钮循环切换，选择保存在本地存储
- **恐龙 + 小英雄主题**：原创圆滚滚小恐龙、银红配色胸口星星灯的小英雄、火山与恐龙蛋等元素贯穿全部 26 张 SVG；浅色为奶油底 + 火山橙 + 恐龙绿，深色为夜空蓝 + 荧光绿描边
- **贴合 5 岁半**：文案短句口语化、`ROAR/吼`、`DINO POWER/恐龙能量` 等口头禅，按钮和筛选加大方便小手点击
- **数据驱动**：作品全部从 JSON 读取，标题与说明支持中英双语
- **真实交互**：分类/年份筛选、大图灯箱、作品详情与过程图、视频隐私占位、移动菜单、返回顶部、滚动淡入
- **响应式**：桌面 / 平板 / 手机三档适配，图片懒加载，无第三方依赖
- **完整图标**：`assets/images/favicon.svg` + `favicon.ico`（16/32/48/64/128/256 多尺寸），10 个双语页面均以两条 `<link rel="icon">` 声明
- **统一署名**：全部页面页脚为 `© 2026 Kuochiang.Lu · A LUKC Project`，并提供 `leo.fs.kg` 与 `lukc@v.cd` 联系入口
- **标题排版**：主标题与内页标题启用 `text-wrap: balance`，中文标题换行更自然

## 目录结构

```
leo/
├── index.html            # 根路径：按浏览器语言跳转到 en/ 或 cn/
├── en/                   # 英文页面（index / artwork / creations / moments / about）
├── cn/                   # 中文页面（同结构）
├── start.command         # macOS 双击启动本地预览并打开浏览器
├── tools/
│   └── sync-data.py      # 把 JSON 打包成 data/bundle.js（供 file:// 预览）
├── vercel.json           # Vercel 配置（Other / 无构建）
├── assets/
│   ├── css/
│   │   ├── style.css        # 设计变量、日/夜主题、基础布局、页头页脚
│   │   ├── components.css   # 卡片、按钮、筛选、灯箱、弹层
│   │   ├── theme-kids.css   # 恐龙+小英雄主题覆盖层（配色/装饰/童趣尺寸）
│   │   └── responsive.css   # 平板/手机断点（最后加载）
│   ├── js/
│   │   ├── i18n.js          # 双语字典、路径识别、文本替换
│   │   ├── theme.js         # 三态主题与系统监听
│   │   ├── data.js          # 读取 JSON（file:// 时回退到 bundle.js）
│   │   ├── app.js           # 导航、动画、各页面渲染
│   │   └── gallery.js       # 大图预览、作品详情、视频弹层
│   ├── images/              # 作品/封面图片（当前为 DEMO 占位图）+ favicon.svg / favicon.ico
│   └── videos/              # 处理后公开视频（当前为空，见 .gitkeep）
└── data/
    ├── artwork.json
    ├── creations.json
    ├── moments.json
    └── bundle.js            # JSON 镜像，供双击打开使用（由 sync-data.py 生成）
```

## 本地预览

### 方式一：双击 `start.command`（推荐，macOS）

双击 `leo/start.command`，脚本会启动本地服务并自动打开英文首页。地址栏会显示：

- 英文：<http://localhost:8000/en/>
- 中文：<http://localhost:8000/cn/>
- 根路径 <http://localhost:8000/> 会按浏览器语言自动跳转

脚本只在端口空闲时启动服务，重复双击不会冲突。窗口里可按 `Ctrl+C` 结束服务。

### 方式二：手动命令（任意系统）

```bash
cd leo
python3 -m http.server 8000
```

然后访问上面同样的地址。

### 方式三：直接双击 HTML（无需服务）

也可以双击 `en/index.html` 或 `cn/index.html` 直接在浏览器里查看。浏览器禁止 `file://` 页面 `fetch()` 本地 JSON，所以站点会退回到读 `data/bundle.js`（数据镜像）。**修改 `data/*.json` 后，需要重新生成镜像才能在双击模式下看到更新：**

```bash
cd leo
python3 tools/sync-data.py
```

提示：用 HTTP 服务时始终读取 JSON，最贴近线上效果；双击方式适合快速看一眼。

主题按钮在页头右侧：首次为「跟随系统」，点击依次切换到日间、夜间，再点回到跟随系统。选择保存在浏览器本地。

## 如何新增作品

作品写在 `data/` 下的 JSON 中，HTML 不需要修改。所有可显示文本都写成 `{ "en": "...", "cn": "..." }`。

### 绘画作品 `data/artwork.json`

```json
{
  "id": "art-009",
  "title": { "en": "New Painting", "cn": "新画作" },
  "date": "2026-05-01",
  "category": "painting",
  "cover": "assets/images/art-09.svg",
  "description": {
    "en": "A short note.",
    "cn": "一句话说明。"
  },
  "featured": false
}
```

- `category` 会自动变成 Artwork 页的筛选按钮；新增类型需要同时在 `assets/js/i18n.js` 或 `app.js` 的 `CATS` 映射里补一条中英标签。
- `featured: true` 会出现在首页 Featured Works（最多 3 件）。
- `description` 可以留空字符串，不强制填写。

### 创意作品 `data/creations.json`

```json
{
  "id": "cr-007",
  "title": { "en": "New Creation", "cn": "新创意作品" },
  "date": "2026-05-02",
  "category": "diy",
  "cover": "assets/images/creation-13.svg",
  "description": { "en": "What I made.", "cn": "作品简介。" },
  "process": { "en": "Cut, fold, paint.", "cn": "裁剪、折叠、上色。" },
  "gallery": [
    "assets/images/creation-13.svg",
    "assets/images/creation-14.svg"
  ]
}
```

点击卡片打开详情弹窗，`gallery` 里的图片可逐张大图预览；`process` 可留空。

### 成长瞬间 `data/moments.json`

```json
{
  "id": "mo-005",
  "title": { "en": "A Little Moment", "cn": "一个小瞬间" },
  "date": "2026-05-03",
  "category": "dance",
  "cover": "assets/images/moment-05.svg",
  "description": { "en": "", "cn": "" },
  "video": "assets/videos/moment-05.mp4"
}
```

- 封面图建议 16:9。
- `video` 支持 `.mp4` / `.webm` / `.ogg` 相对路径。
- **没有公开视频时把 `video` 留空字符串**：点击卡片显示 DEMO 占位提示，不会播放空白播放器。
- 请先按下方隐私建议处理视频，再填写路径。

## 如何修改页面文字

静态文案分两层：

- **导航、按钮、筛选、弹窗、提示语**：改 `assets/js/i18n.js` 里的 `DICT.en` / `DICT.cn`，一处修改对两种语言同时生效。
- **各页正文（首页介绍、页头标题、About 内容）**：分别改 `en/*.html` 和 `cn/*.html` 中带 `data-i18n="..."` 的元素；改英文时不需要改中文，反之亦然。
- **分类中文名**：改 `assets/js/app.js` 的 `CATS` 映射（弹窗里的分类名在 `gallery.js` 中同名字典）。
- **颜色、主题变量、圆角、字体**：集中在 `assets/css/style.css` 顶部的 `:root` 与 `html[data-dark="1"]`。

改动后 `/en` 和 `/cn` 都会生效，因为它们共享同一份脚本和样式。

## 隐私与素材处理建议

这是儿童个人网站，请遵守以下原则：

1. 不展示真实姓名、学校、班级、住址、联系方式等可识别信息。
2. 默认不公开正脸照片和能识别身份的视频；使用作品特写、手部、背影或经过遮挡的画面。
3. 发布图片前移除 EXIF / GPS 元数据，例如：
   ```bash
   exiftool -all= image.jpg
   ```
4. 原始素材与公开展示版本分开保存；**原始照片、未处理视频不要放进 Git 仓库**。
5. 私密内容不要只靠 CSS 隐藏或前端隐藏链接保护，应使用真正的私有存储或访问控制。
6. 当前图片都是明确标注 `DEMO` 的占位图，替换真实素材时请一并去掉占位标记。

## 部署到 Vercel

1. 把 `leo/` 目录作为项目根目录推送到 GitHub。
2. Vercel → Add New → Project，导入该仓库。
3. 配置保持：Framework Preset **Other**、Build Command 留空、Output Directory `.`、Install Command 留空。仓库中也有等价的 `vercel.json`。
4. 点击 Deploy。`/en/` 与 `/cn/` 是真实目录，不需要 rewrite 规则。
5. 绑定 `leo.fs.kg` 后，把各页 `og:url` 与域名保持一致即可。

站点不依赖本地开发服务器，也不依赖第三方 JS / CSS / 字体 CDN；字体使用系统字体栈，Inter 与 Noto Sans SC 可用时自动启用。

## 已完成 / 待完成

**已完成**：双语路径与切换、三态主题、视觉换肤、5 个页面 × 2 种语言、JSON 双语渲染、全部交互、响应式、SEO 与 Open Graph、DEMO 占位图与隐私提示；本轮补充 `favicon.ico` 多尺寸图标并在 10 个双语页面统一声明、页脚统一为 `© 2026 Kuochiang.Lu · A LUKC Project` 并加入 `lukc@v.cd`、标题启用 `text-wrap: balance` 改善中文换行。

**待完成（需要真实素材后）**：替换 DEMO 图片与示例文案、加入经过隐私处理的公开视频、绑定 Vercel 域名并验证线上访问（**本项目未执行部署，不宣称上线成功**）。
