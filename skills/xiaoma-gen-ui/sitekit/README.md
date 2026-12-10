# sitekit · 单文件网站套件

两层：**① 10 个完整模板**（`templates/`，带真实图片、多路由、可用的筛选 / 购物车 / 表单，直接打开或改内容）；**② 116 套预设**（`presets/` → `build.mjs` 生成的参数化单页）。要一个能直接用的站，从 ① 开始改；要快速出一版结构，用 ②。

## ① 完整模板（`templates/`）

| id | 气质 |
|---|---|
| `mono-designer-portfolio` | 单色平面设计师作品集（14 路由，sticky 工具栏、索引 / 网格视图） |
| `ember-ebike-store` | 橙色摄影电动车店（35 路由，车型对比、续航计算器、门店查找） |
| `green-pharmacy-storefront` | 线上药房（处方上传、药师咨询、会员） |
| `gridpaper-beverage-brand` | 网格纸燕麦饮品牌站（货架、食谱 bento、冰箱门评价） |
| `lime-frame-portfolio` | 青柠框设计师作品集 |
| `marker-doodle-studio` | 马克笔涂鸦品牌工作室 |
| `mint-noir-saas` | 薄荷 + 黑的 SaaS 营销站 |
| `royal-blue-pet-store` | 皇家蓝宠物店（39 路由，筛选抽屉、购物袋、结账） |
| `sticker-gifting-app` | 贴纸礼品 App 站（11 路由 + 8 张礼品卡详情） |
| `tracklane-devtool` | 开发者工具营销站（亮 / 暗双主题） |

每个目录：`index.html` + `images/`（直接双击打开；本地起个静态服务更稳：`python3 -m http.server`）。规矩：品牌名、文案、价格、客户、引言全是示例，交付前逐条换成真实内容（页脚 / 关于页的"演示示意"同步去掉）；图片有 alt 与宽高；路由表、导航、页脚、页内链接四者同步，删页必须同步删链接。体检：`node ../../xiaoma-studio/engine/webcheck.mjs file:///…/index.html`（五个宽度截图 + 溢出 / 404 / 坏图 / 报错），再按 `../references/quality-checklist.md` 逐项过。要迁到 React / Vite / Next 时按 `../references/page-library.md` 的区块清单拆组件。

## ② 预设（`presets/` → `build.mjs`）

116 套站点预设（SaaS / 工具 / 作品集 / 工作室 / 电商 / 内容站 / 活动页 / 文档站 / 产品套件）→ 一个自包含的 `index.html`：零外部请求、响应式（360–1920）、滚动 reveal、减少动效、键盘可达。适合"要一个能离线打开、能直接部署的落地页 / 官网"，不需要框架和构建。预设的配色 / 字体气质 / 圆角 / 首屏变体 / 区块组成按 100 余个成品页校准过。

```bash
node sitekit/build.mjs --list                                   # 116 套：id  类型  中文名
node sitekit/build.mjs sitekit/presets/alabaster-lime-fintech-site.json --out site/   # → site/index.html
node sitekit/build.mjs sitekit/presets/<id>.json --out site/ --shot site/full.jpg       # 顺带 1440 宽全页截图（需 xiaoma-studio/engine 里 npm install）
```

预设 = `tokens`（底 / 表面 / 前景 / 强调 / 次强调 / 圆角 / 字体气质）+ `brand` + `sections`（按顺序的区块列表）。改法：复制一份 JSON，改文案、换区块顺序、改 tokens；区块类型见 `build.mjs` 顶部注释（hero 六种变体：split / product / cards / gallery / type / search / logos / features / bento / steps / stats / testimonials / pricing / faq / compare / gallery / cta / changelog / blog / contact）。

规矩（和 `../references/quality-checklist.md` 一致）：
- 预设里的文案全是占位（虚构品牌、示例数据）；交付前逐条换成真实内容，页脚"演示示意"同步去掉
- 图位是色块 + 图标占位；真实图片用 `<img>` 替换 `.ph`，给 alt / width / height
- 要框架项目（React / Vite / Next）时不用本套件，走 SKILL.md 主流程；本套件产出的 HTML 可以作为"结构与区块清单"的蓝本
- 交付前跑一遍 `node ../../xiaoma-studio/engine/webcheck.mjs file:///…/index.html`（五个宽度截图 + 溢出 / 404 检查），再按 `references/quality-checklist.md` 逐项过
