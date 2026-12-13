# Portal Studio

多个独立静态站点的集合仓库。各站点都是纯 HTML / CSS / JavaScript，无统一构建步骤；可单独预览、单独部署。

## 站点索引

| 目录 | 站点 | 域名 / 用途 | 说明 |
| --- | --- | --- | --- |
| [`bu/`](bu/README.md) | 卜 · BU | `bu.fs.kg` | 术数文化站：八字、姻缘、风水、塔罗、六爻，本地计算与解读 |
| [`cake/`](cake/README.md) | 甜屿 CAKE | `cake.fs.kg` | 烘焙 / 私房甜品品牌展示与微信咨询 |
| [`cins/`](cins/README.md) | CINS | `cins.nastu.net` | 保险咨询门户，含服务、文章与规划内容 |
| [`leo/`](leo/README.md) | LEO's World | `leo.fs.kg` | 儿童创意作品站，中英双语、日/夜主题，当前为 DEMO 骨架 |
| [`opc/`](opc/README.md) | OPC圈中转入口 | `opcquan.com` | 单文件中转着陆页 |
| [`party/`](party/README.md) | Bloom | `bloom.fs.kg` | 庆祝时刻与布置灵感站，目录名保留为 `party` |
| [`soul/`](soul/README.md) | SOUL. | `soul.fs.kg` | 霓虹全息风格开发者作品集仪表盘 |

每个目录都有自己的 `README.md`，包含功能、目录结构、内容维护方式与部署说明。

## 本地预览

进入任一站点目录启动静态服务器：

```bash
cd <站点目录>
python3 -m http.server 8000
```

然后打开 <http://localhost:8000/>。部分站点支持直接双击 `index.html`，具体以各站点 README 为准；`leo/` 另提供 macOS 双击启动脚本 `start.command`。

## 部署

各站点相互独立。使用 Vercel 时，将 Root Directory 设为对应站点目录（如 `cake`、`soul`），Framework Preset 选择 `Other`，构建命令与输出目录留空；各目录内的 `vercel.json` 已包含所需配置。其他静态托管平台直接发布对应站点目录即可。

## 仓库约定

- 不引入统一包管理器、框架或构建产物。
- 新增站点时请创建独立目录，并附上该站点的 `README.md`、`robots.txt`、`sitemap.xml`、`favicon` 与 `vercel.json`（如适用）。
- 替换图片、二维码或真实人物素材前，先阅读对应站点 README 中的隐私与版权说明。
