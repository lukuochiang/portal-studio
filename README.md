# 卜 · BU

静态术数文化网站，正式域名 `bu.fs.kg`。品牌名始终为「卜」。

本站把**计算**、**依据**和**解读**分开呈现：四柱、铜钱卦、抽牌等由本地确定性规则生成；解读使用原创模板；不会编造古籍原文，也不会把模板伪装成 AI 或权威结论。

## 技术架构

- 纯静态：HTML + CSS + 原生 JavaScript，无构建步骤、无框架、无运行时依赖。
- 存储：浏览器 `localStorage`，键名前缀 `bu:`；不设账号、不上传输入内容。
- 无 Key 可运行：默认不请求任何外部 API。`BU_AI` 是本地降级解读引擎，输出固定结构：`计算事实 / 可核验依据 / 现代解读 / 边界提醒`。
- 页面壳由 `core.js` 统一注入页头、页脚、移动端菜单和「清除本地记录」按钮。

## 本地运行

在 `bu/` 目录启动任意静态服务器：

```bash
cd bu
python3 -m http.server 8000
```

打开 <http://localhost:8000/>。直接双击 `index.html` 也能看到页面，但部分浏览器会限制 `localStorage`，建议使用本地服务器。

语法检查：

```bash
cd bu
for f in assets/js/*.js; do node --check "$f"; done
```

## 目录结构

```
bu/
├── index.html                首页
├── bazi/                     八字基础排盘
├── yinyuan/                  姻缘趣味测算
├── fengshui/                 阳宅环境观察
├── tarot/                    塔罗牌阵与每日一牌
├── liuyu/                    六爻铜钱起卦
├── advanced/                 奇门 / 紫微 / 每日卦演示
├── knowledge/                知识库与资料来源
├── records/                  本地记录
├── about/                    关于与免责声明
├── assets/css/style.css      全站样式
├── assets/js/
│   ├── data.js               静态数据与原创文案
│   ├── core.js               工具、存储、页面壳
│   ├── ai.js                 无 Key 降级解读
│   ├── bazi.js               四柱计算
│   ├── yinyuan.js            生肖与日主关系
│   ├── tarot.js              78 张文字牌与牌阵
│   ├── liuyu.js              铜钱起卦与卦序
│   ├── fengshui.js           观察清单评分
│   ├── advanced.js           进阶演示
│   └── app.js                页面初始化
├── favicon.svg               「卜」字印章图标
├── vercel.json               静态部署配置
├── AUDIT.md                  参考项目合规审查
└── .env.example              环境变量说明（当前无需配置）
```

## 已实现功能

| 模块 | 内容 |
| --- | --- |
| 八字 | 公历输入、立春分年、十二节分月、儒略日日柱、23 点子初换日、五鼠遁时干、五行计数、十神、规则的显式展示 |
| 姻缘 | 生肖三合 / 六合 / 相冲 / 相害、八字日主五行关系、按日期固定的每日签 |
| 风水 | 阳宅采光、通风、动线、采光条件等观察清单与反馈，强调「观察先于结论」 |
| 塔罗 | 78 张原创文字牌、单张 / 两张 / 三张 / 四张牌阵、正逆位、按日期固定的每日一牌 |
| 六爻 | 三枚铜钱数值 6/7/8/9、老阴老阳动爻、本卦 / 变卦、上下卦、按日期固定的每日卦 |
| 进阶 | 奇门九宫演示、紫微星曜示例、每日卦；明确标注为演示而非真实排盘 |
| 知识库 | 分类筛选、关键词搜索、来源性质标注 |
| 本地记录 | 各功能「保存到本地」；记录页查看；页脚一键清除 |

## 计算规则与已知限制

- 八字只支持 1900–2099 年公历输入，默认 UTC+8；节气用 1900–2099 常用经验公式算到「日」，临界日需人工复核。
- 八字基础版不含大运、流年、通根、月令旺衰、藏干，不输出人生结论。
- 六爻使用上下卦名称映射表确定卦序；只展示卦名、动爻和变卦，不展示未经核验的卦辞、爻辞原文。
- 塔罗牌面为文字符号，牌义为本站在世面上常见体系之上重写的现代解读，不复制商业牌组图像与说明书。
- 姻缘是趣味模型，分数只反映所用规则，不判断感情忠诚或婚姻结果。
- 风水页是环境舒适度观察清单，不替代实地勘测，也不随流派口径混用。
- 每日结果由日期种子生成，同一天固定；手动抽牌 / 起卦使用随机种子。

## 隐私

输入只在当前页面参与计算。点击「保存到本地」后，结果摘要写入 `localStorage`（最多 40 条）。记录只保存在当前浏览器和当前域名下，清除浏览器数据或点击页脚按钮即可删除。本站无账号、无埋点、无外部 AI 调用。

## 部署到 `bu.fs.kg`

项目自带 `vercel.json`：`framework: null`、`buildCommand: null`、输出目录为 `.`，并开启 `cleanUrls`。

### Vercel

1. 把本目录作为项目根目录导入 Vercel，构建命令留空。
2. 在项目的 **Settings → Domains** 添加 `bu.fs.kg`（如需也添加 `www.bu.fs.kg` 并重定向到主域）。
3. 在域名注册商处按 Vercel 提示设置 DNS：主域通常用 `A 76.76.21.21`，`www` 用 `CNAME cname.vercel-dns.com`。以 Vercel 域名页面给出的值为准。
4. Vercel 自动签发并续期 HTTPS 证书；确认访问 `https://bu.fs.kg` 正常，HTTP 自动跳转 HTTPS。

### 自托管（示意）

将 `bu/` 整个目录作为站点根目录即可，不需要 Node 或数据库。Nginx 示例：

```nginx
server {
    listen 80;
    server_name bu.fs.kg www.bu.fs.kg;
    return 301 https://bu.fs.kg$request_uri;
}
server {
    listen 443 ssl http2;
    server_name bu.fs.kg;
    root /var/www/bu;
    index index.html;
    location / { try_files $uri $uri/ $uri.html =404; }
    ssl_certificate     /etc/letsencrypt/live/bu.fs.kg/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/bu.fs.kg/privkey.pem;
}
```

证书可用 `certbot --nginx -d bu.fs.kg -d www.bu.fs.kg` 申请。

## 实现状态

- 已完成：首页、六大专区、每日内容、知识库、资料来源页、本地记录、关于页、移动端布局、无 Key 降级解读、静态部署配置。
- 未实现：真实紫微安星与大运流年、真实奇门排局、服务端 AI 接入、账号与跨设备同步、真 Random 占卜的服务器签名。
- 后续计划：细化节气临界日校验、补充十神与五行的知识条目、增加牌阵解读模板的多样性、在不引入 Key 的前提下增加本地可复现实验。

参考项目的许可证与复用结论见 [AUDIT.md](AUDIT.md)。
