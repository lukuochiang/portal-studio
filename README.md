# LEO's World

> A Little World of Creativity.
>
> 一个记录孩子创意作品与成长瞬间的个人展示网站。域名：`leo.fs.kg`
> 品牌署名：A LUKC Project

## 项目状态

这是一个**可以运行的静态站点骨架**，当前所有作品图片都带有 `DEMO` 标记，数据来自 `data/*.json` 中的示例条目。示例标题、日期、说明和图片**都不是 LEO 的真实作品或真实经历**，只是为了演示页面结构和交互而存在。上线前必须替换为经过筛选与隐私处理的真实素材。

## 目录结构

```
leo/
├── index.html            # 首页
├── artwork.html          # 绘画作品
├── creations.html        # 创意作品（含过程图详情）
├── moments.html          # 成长瞬间（视频）
├── about.html            # 关于 LEO
├── vercel.json           # Vercel 配置（Other / 无构建）
├── assets/
│   ├── css/
│   │   ├── style.css        # 设计变量、基础布局、页头页脚
│   │   ├── components.css   # 卡片、按钮、筛选、灯箱、弹层
│   │   └── responsive.css   # 平板/手机断点
│   ├── js/
│   │   ├── data.js          # 读取 JSON
│   │   ├── app.js           # 导航、动画、各页面渲染
│   │   └── gallery.js       # 大图预览、作品详情、视频弹层
│   ├── images/              # 作品/封面图片（当前为 DEMO 占位图）
│   └── videos/              # 处理后公开视频（当前为空，见 .gitkeep）
└── data/
    ├── artwork.json
    ├── creations.json
    └── moments.json
```

## 本地预览

由于浏览器不允许 `file://` 页面读取本地 JSON，请通过 HTTP 服务访问：

```bash
cd leo
python3 -m http.server 8000
```

然后打开 <http://localhost:8000/>。

## 如何新增作品

所有作品都写在 `data/` 下的 JSON 文件中，HTML 不需要修改。

### 绘画作品 `data/artwork.json`

在 `items` 数组中追加一条：

```json
{
  "id": "art-009",
  "title": "New Painting",
  "date": "2026-05-01",
  "category": "painting",
  "cover": "assets/images/art-09.svg",
  "description": "一句话说明，也可以留空字符串。",
  "featured": false
}
```

- `category` 会变成 Artwork 页面上的筛选按钮，新增类型会自动出现在筛选栏。
- `featured: true` 会让作品出现在首页 Featured Works（最多取 3 件）。
- `description` 允许为空，不强制填写。
- 图片放入 `assets/images/`，`cover` 写相对路径。

### 创意作品 `data/creations.json`

```json
{
  "id": "cr-007",
  "title": "New Creation",
  "date": "2026-05-02",
  "category": "diy",
  "cover": "assets/images/creation-13.svg",
  "description": "作品简介。",
  "process": "可选的制作过程说明。",
  "gallery": [
    "assets/images/creation-13.svg",
    "assets/images/creation-14.svg"
  ]
}
```

点击卡片会打开详情弹窗，`gallery` 里的图片可以逐张大图预览。`process` 可留空。

### 成长瞬间 `data/moments.json`

```json
{
  "id": "mo-005",
  "title": "A Little Moment",
  "date": "2026-05-03",
  "category": "dance",
  "cover": "assets/images/moment-05.svg",
  "description": "简短说明。",
  "video": "assets/videos/moment-05.mp4"
}
```

- 封面图建议 16:9。
- `video` 支持 `.mp4` / `.webm` / `.ogg` 相对路径。
- **没有公开视频时把 `video` 留空字符串**：点击卡片会显示 DEMO 占位提示，而不是空白播放器。
- 视频不会自动以原始素材公开，请按下方隐私建议处理后再填写路径。

## 如何修改页面文字

- 首页标题、标语、中文介绍、分类入口：直接编辑 `index.html`。
- 各内页顶部标题和说明：编辑对应的 `artwork.html` / `creations.html` / `moments.html` / `about.html`。
- About 页面的介绍文字在 `about.html` 的 `.note-card` 内。
- 页脚文字在每个 HTML 文件末尾的 `.site-footer` 内。
- 颜色、圆角、字体、阴影等视觉变量集中在 `assets/css/style.css` 顶部的 `:root`。

## 隐私与素材处理建议

这是儿童个人网站，请遵守以下原则：

1. 不展示真实姓名、学校、班级、住址、联系方式等可识别信息。
2. 默认不公开正脸照片和能识别身份的视频；使用作品特写、手部、背影或经过遮挡的画面。
3. 发布图片前移除 EXIF / GPS 元数据，例如：
   ```bash
   exiftool -all= image.jpg
   ```
4. 原始素材与公开展示版本分开保存；**原始照片、未处理视频不要放进 Git 仓库**。
5. 私密内容不要只靠 CSS 隐藏或前端隐藏链接实现保护，应使用真正的私有存储或访问控制。
6. 当前所有图片都是明确标注 `DEMO` 的占位图，替换真实素材时请一并去掉占位标记。

## 部署到 Vercel

1. 把 `leo/` 目录作为项目根目录推送到 GitHub。
2. 在 Vercel 选择 **Add New → Project**，导入该仓库。
3. 配置保持：
   - Framework Preset: **Other**
   - Build Command: 留空
   - Output Directory: `.`
   - Install Command: 留空
4. 点击 Deploy。仓库中也提供了等价的 `vercel.json`。
5. 绑定域名 `leo.fs.kg` 后，把各页 `og:url` 中的域名保持一致即可。

站点不依赖本地开发服务器，也不依赖任何第三方 JS / CSS / 字体 CDN：字体使用系统字体栈，Inter 与 Noto Sans SC 可用时自动启用。

## 已完成 / 待完成

**已完成**

- 5 个页面的完整结构与统一视觉体系
- JSON 数据驱动的作品展示、分类/年份筛选、大图灯箱、作品详情与过程图
- 移动菜单、返回顶部、滚动淡入、视频弹层（含 DEMO 占位提示）
- 桌面 / 平板 / 手机响应式布局、图片懒加载、SEO 与 Open Graph 信息
- DEMO 占位图与示例数据，隐私提示文案

**待完成（需要真实素材后）**

- 替换全部 DEMO 图片与示例文案
- 加入经过隐私处理的公开视频
- 绑定 Vercel 域名并验证线上访问（本项目未执行部署）
