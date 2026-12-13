# CINS

`cins.nastu.net`：个人保险事业官网。CINS = CONSULTANT + INSURANCE，定位为独立、专业、中立、可信赖的个人保险咨询品牌，围绕个人与家庭的长期保障需求提供咨询、规划与持续服务，不绑定保险公司、不做产品促销。

**零依赖、零构建**：纯 HTML + CSS + JS，整目录可直接部署，也可用 `python3 -m http.server` 本地预览。

## 页面结构

单页九区块：顶部导航 / 首屏 Hero / 品牌理念 / 八大专业服务 / 家庭保障规划 / 专业知识与资讯 / 关于顾问 / 联系与咨询 / 页脚。桌面端服务为 4×2 网格，移动端单列；规划部分桌面为时间轴式分栏。

## 文件结构

```
cins/
├── index.html                   # 页面结构（静态正文，保证 SEO 与无脚本可读）
├── styles.css                   # 设计系统：藏蓝 / 香槟金 / 暖白，响应式
├── assets/
│   ├── js/data.js               # 站点配置、服务详情、文章详情、分类
│   ├── js/app.js                # 导航状态、筛选、详情弹窗、二维码放大、内容接口
│   └── images/
│       ├── hero-family.jpg      # 首屏家庭摄影（用户提供）
│       ├── wechat-qr.png        # 微信二维码展示图（220×220）
│       └── wechat-qr-large.png  # 点击放大用的高清二维码（610×610）
├── favicon.svg / favicon.ico    # CINS 字母组合标识
├── robots.txt / sitemap.xml / vercel.json
└── README.md
```

## 本地预览

```bash
cd cins
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

直接双击 `index.html` 也可以；仅预留的 CMS 内容加载在 `file://` 下会自动跳过，不影响其他功能。

## 内容维护

- **品牌配置**：`assets/js/data.js` 的 `CINS_SITE`。当前 `phone: '15072367281'`（移动端一键拨打 `tel:15072367281`）、`hours: '7×24 小时'`，联系区与咨询弹窗会同步显示。
- **服务详情**：`CINS_SERVICES` 的 8 个条目，对应 HTML 中 `data-service` 按钮。改 `title` / `intro` / `points` / `note` 即可更新弹窗内容；列表卡片的标题与摘要直接写在 `index.html`。
- **服务图标**：8 个 `.service-icon` 内联 SVG 统一为 24 格网格、1.7 描边、浅橙圆角底（`.service-icon` 样式在 `styles.css`），悬停时轻微上移并加深底色。语义分别为房屋 / 盾牌加号 / 学士帽 / 含货币符号的税单 / 文档放大镜 / 盾牌勾选 / 车辆加保障盾牌 / 含人民币符号的钱袋。换图标时保持 `viewBox="0 0 24 24"` 与类名即可。
- **规划阶段卡片**：原左右分栏已取消，改为 2×2 卡片网格（手机单列）。每张 `.stage` 卡内包含「编号 + 线框图标 + 标题」头部、说明与重点标签；四个图标分别是单人 / 家庭 / 学士帽 / 雨伞，采用浅橙圆角底与品牌橙描边，和服务卡图标保持同一网格与描边语言。
- **文章分类**：`CINS_INSIGHT_CATEGORIES` 生成筛选按钮，每项带 15px 线性图标（宫格 / 书本 / 盾牌加号 / 雨伞 / 税单 / 清单）；`CINS_ARTICLES` 按文章 id 提供正文。当前共 14 篇，其中 8 篇基础名词与规划思路整理自用户提供的《保险基础名词》PDF，已去掉其中的具体产品推荐、额度建议与收益化表述，只保留可解释的名词与逻辑。新增文章时，在 `index.html` 的 `#insightList` 加一条带 `data-article` 与 `data-category` 的按钮，并在 `CINS_ARTICLES` 补同 id 的正文。
- **联系信息图标**：联系区四行标签与咨询弹窗列表都使用 16px 线性图标（电话 / 对话 / 时钟 / 人物），描边跟随品牌橙，样式为 `.contact-icon`；弹窗图标标记写在 `assets/js/app.js` 顶部。
- **微信二维码**：从用户提供的微信名片中裁出的真实二维码，仅保留码面。`wechat-qr.png`（220×220）用于卡片展示，`wechat-qr-large.png`（610×610）用于点击放大。更换时两张图一起覆盖即可，无需改代码。
- **配色 / 字体**：`styles.css` 顶部 CSS 变量。参考平安官网（`pingan.com`）的清晰金融门户语言，采用橙红强调色体系：品牌橙为 `#FF5F16`，用于实底按钮、分类选中态与装饰线；白底文字用同色系加深的 `#D94A0A` 保证可读，首屏遮罩上的强调文字仍用亮橙 `#FF8247`；`theme-color` 与 favicon 同步为 `#FF5F16`；纯白背景 `#FFFFFF`、中浅灰分割线 `#E5E7EB`、深灰近黑文字 `#242B33`、辅助灰 `#6B7280`。内容区块与页脚统一为白色，仅用 1px 中浅灰细线划分层级；首屏保留深灰摄影遮罩，卡片与列表靠细边框和悬停阴影建立层次，不再使用大面积灰底。字体统一为苹方 / 微软雅黑无衬线栈，标题加粗，无外部字体与图片请求。仅借鉴配色与信息层级，不使用平安品牌标识。
- **首屏摄影**：`assets/images/hero-family.jpg` 为用户提供的 1080×720 横版素材，在 `.hero-media` 上叠加中性炭灰渐变（已合并进背景层，不再有独立 `hero-veil` 元素）后左侧留给标题、右侧显示一家四口；强调色与 CTA 用橙红。换图时保持横向构图、主体偏右即可。
- **关于区**：采用文字主导的编辑式版面，不再放重复的家庭照片。四步咨询流程（`.about-flow`）为带圆形序号的连接线卡片，背景 `.about-mark` 是低对比的盾形 CINS 线稿，窄屏自动隐藏。文案与流程步骤都直接写在 `index.html` 的 `.about-panel` 内。
- **页脚**：完整重排为「品牌标识+定位 / 独立·专业·中立·可信赖 + 标语」双栏，四项品牌原则配 16px 线性图标（人物 / 公文包 / 平衡圆 / 盾牌勾选）；底部为版权与 `CONSULTANT + INSURANCE` 元信息行、独立成行的免责声明。不放快捷导航与联系信息；电话与服务时间仍在联系区，由 `CINS_SITE` 统一配置。

## 后台内容接口（预留）

静态站自身没有后台，但 `data.js` 的 `CINS_SITE.cmsEndpoint` 预留了 JSON 覆盖入口。设置例如 `'data/content.json'` 后，通过 HTTP 访问时 `app.js` 会尝试读取并浅覆盖内置内容，读取失败时静默使用本地数据：

```json
{
  "site": { "phone": "138 0000 0000", "hours": "周一至周五 09:30–18:30" },
  "services": {
    "review": { "title": "保单年检", "excerpt": "列表卡片摘要", "intro": "弹窗正文", "points": ["..."], "note": "..." }
  },
  "articles": {
    "policy-basics": { "title": "文章标题", "excerpt": "列表摘要", "categoryLabel": "保险基础知识", "paragraphs": ["..."] }
  }
}
```

`services` / `articles` 的键必须与 HTML 中的 `data-service` / `data-article` 一致。未提供的字段保留原值。

## 合规说明

站点不展示虚构客户评价、荣誉资质、合作机构标识或收益承诺；规划部分标注为整理框架，免责声明放在页脚。所有具体责任、保障范围与理赔条件以保险合同和保险公司正式条款为准。

## 部署

Vercel 导入本仓库，Root Directory 设为 `cins`，Framework Preset 选 Other，构建命令与输出目录留空；`vercel.json` 已配置静态资源长缓存。也可用 `vercel --prod` 或拖拽目录部署。域名 `cins.nastu.net` 添加到项目 Domains 后按 Vercel 页面显示的 DNS 记录配置，证书由 Vercel 自动签发。
