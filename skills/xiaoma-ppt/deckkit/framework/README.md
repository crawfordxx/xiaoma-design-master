# 可编辑演示文稿框架（HTML + 浏览器编辑 + 可编辑 PPTX 导出）

一套离线的"项目 JSON + 编辑器配置 → 单文件 HTML"引擎：打开就是干净的页面视图，按 **E** 进编辑器，可以改文字 / 换图 / 增删移动卡片 / 调栏位 / 切布局 / 改颜色 / 写备注 / 撤销重做 / 保存为 HTML；**导出 PowerPoint** 时每页文字变成原生可编辑文本框、图片变成独立图片、其余装饰按浏览器渲染分层绘制，PowerPoint / Keynote / WPS 都能打开。界面 20 种语言（含中文、繁体、日语、阿拉伯语 RTL）。

```
framework/
├── assemble.py  presentation-format.js  editor.js  persistence.js  i18n.js   引擎（不改）
├── shell.template.html  editor.css  rtl.css  locales/  *.schema.json       外壳、样式、语言包、schema
├── vendor/pptx-runtime.js (+ PptxGenJS / Lucide 许可)                        导出库（首次导出时解压加载）
├── scripts/   build-deck.py  check-deck.py  check-pptx.py  style-kit.py  optimize-images.py  schema_checks.py
└── styles/    9 套风格：style-kit.json（调色板 / 字体 / 9 个版式配方）+ layouts.md（配方与可替换文字节点 id）+ themes.md + style-source.css + example-*
```

## 三条命令

```bash
cd framework/scripts
# 1. 用风格配方 + 计划拼出项目（计划 = 每页选一个配方 + 按 layouts.md 的节点 id 给文字 / 图片）
python3 style-kit.py compose --style-kit ../styles/violet-glass-pitch/style-kit.json --plan plan.json --output project.json
# 2. 生成单文件 HTML
python3 build-deck.py --project project.json --config ../styles/violet-glass-pitch/example-config.json --output deck.html
# 3. 结构与离线检查（页数、大小、schema、未替换的示例内容）
python3 check-deck.py deck.html --expected-slides 6 --report check.json
```

`styles/violet-glass-pitch/example-plan.json` 是一份能直接跑通的中文计划（6 页）。计划写法：

```json
{"id":"my-deck","title":"标题","contentLocale":"zh","slides":[
  {"recipe":"cover","text":{"m-cover-11":"把协作\n变简单。","m-cover-12":"一句副标"}},
  {"recipe":"problem","text":{"m-problem-33":"找到下一步该做什么。"},"notes":"这一页讲……"}]}
```

- `recipe` 是配方 id（cover / problem / solution / evidence / model / roadmap / team / closing 等，各风格略有不同），**节点 id 以该风格 `layouts.md` 为准**
- `text` 的值可以是字符串，或 `[段1, 段2]` 对应带样式的分段（`structureLost` 会报出被压平的节点）
- `images`：`{"m-cover-3": "路径或 data URI"}`；`remove`：删掉不用的节点；`notes`：演讲者备注
- compose 的报告里 `unfilledImages` / `leftoverExample` 是**必过清单**：每个示例字、每个示例图都要换掉

## 风格（9 套）

| id | 气质 |
|---|---|
| `violet-glass-pitch` | 深紫玻璃路演（玻璃块 + 浅紫纸 + 圆角照片窗） |
| `blue-block-company` | 白底蓝色错位块的公司介绍（衬线标题、框景照片） |
| `cobalt-ribbon-profile` | 钴蓝斜切标题带 + 对角出血照片 |
| `cobalt-serif-marketing` | 全深色 + 大衬线 + 钴蓝新月盘 |
| `mint-marker-workshop` | 暖纸 + 巨型大写标题 + 马克笔插画 |
| `spectrum-brand-strategy` | 黑底 + 奶油标题 + 四色圆角块 |
| `steel-curve-profile` | 钢蓝框页 + 白面板 + 拱角照片 |
| `ice-blue-service` | 冰蓝纸 + 有机等高线 + 海军蓝页 |
| `narrated-report` | 旁白报告（有示例工程，无配方包） |

版式规则、字号与字数预算见各风格的 `layouts.md` / `themes.md`；写文案与可读性门槛见 `../../references/writing.md` / `readability.md`。

## 规矩

- 引擎（assemble / editor / runtime）**不改**：风格只通过 style kit（调色板、字体、节点样式、配方）表达
- 页面 1280×720；每页 ≤ 3 块、标题 ≤ 7 词 / 14 字、正文 ≥ 17px；一页 ≤ 100 张、节点 ≤ 10,000、深度 ≤ 20
- 图片必须内嵌；超过 12 MB 警告、20 MB 失败，用 `optimize-images.py` 压到 1920px 长边 WebP
- 导出 PPTX 用**下载到本地的 HTML**（iframe 沙箱里只能临时编辑）；导出后用 `check-pptx.py` 核对每页文本 / 图片 / 备注都在
- 浏览器验收必做：逐页看字体、层级、颜色、裁切、边界；实际改一处文字、增删一张卡、切换一个布局、导出一次 PPTX 再打开
