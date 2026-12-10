# deckkit · 内置 HTML 演示套件

两条路：**① `build.mjs`**（本文件下面）——简单、不可编辑的 1280×720 网页演示，51 套风格；**② `framework/`**——可编辑的 HTML 演示 + 浏览器编辑器 + 可编辑 PPTX 导出，9 套风格配方（见 [`framework/README.md`](framework/README.md)）。要交给别人改、要 PPTX，走 ②；要的是网页演示 / 视频版幻灯片，走 ①。

51 套 deck 风格（公司介绍 / 营销计划 / 学术 / 创意提案 / 课程 / 产品发布）→ 一个自包含的 `deck.html`：1280×720、键盘翻页（← → 空格 Home End，数字键跳页，P 全屏）、底部进度点、打印样式；遵守 xiaoma-studio 渲染合约，可直接导出每页 PNG / PDF。适合"没有 PPT 模板，要一套像样的演示"。

```bash
node deckkit/build.mjs --list                                   # 51 套：id  类型  中文名
node deckkit/build.mjs deckkit/decks/cobalt-ribbon.json --out deck/   # → deck/deck.html
node ../../xiaoma-studio/engine/render.mjs deck/deck.html --slides deck/png --pdf deck/deck.pdf   # 每页 PNG + PDF（需 engine 里 npm install）
```

deck = `theme`（底 / 表面 / 前景 / 强调 / 次强调 / 圆角 / 字体气质 / 斜切标题带）+ `meta` + `slides`（12 种版式：cover / toc / section / bullets / cards / stats / compare / chart（column / bar / line / donut）/ table / quote / image / closing）。

规矩：
- 每页一个 h1（≤ 14 字，写结论不写名词）、lead 一句、正文 ≥ 17px；上屏的字从原文删减而来，不编数据
- 图位是色块占位，真实图片替换 `.ph`；图表用 CSS/SVG 画，数据改 JSON 即可
- 要可编辑的 .pptx 或有公司模板时，走 SKILL.md 主流程（`inspect_template.py` → `plan.py` → `build.py`）；本套件是"没有模板时的内置风格"，也能当分镜草稿
- 生成前跑 `engine/readability.py` 的同等检查：标题字数、每页字数、备注讲稿（本套件的 `meta` 里可加 `notes`，导出 PDF 时不印）
