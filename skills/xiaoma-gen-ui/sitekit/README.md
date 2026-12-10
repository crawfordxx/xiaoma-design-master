# sitekit · 单文件网站套件

116 套站点预设（SaaS / 工具 / 作品集 / 工作室 / 电商 / 内容站 / 活动页 / 文档站 / 产品套件）→ 一个自包含的 `index.html`：零外部请求、响应式（360–1920）、滚动 reveal、减少动效、键盘可达。适合"要一个能离线打开、能直接部署的落地页 / 官网"，不需要框架和构建。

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
