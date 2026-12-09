# B-roll 的 16 套视觉风格

每套风格是一组 CSS 令牌（底色、表面、前景、强调、次强调、描边、圆角、阴影、玻璃、网格），所有镜头共用。一条视频只选一套；要区分章节用章节卡，不换风格。

选法：先看题材对不对（下表"适用"），再看明暗——16:9 横向课程类浅底更耐看，抖音竖屏深底更抓眼；有品牌色时选次强调色接近的那套再覆盖 `--accent`（`broll-rules.md` 第 6 节）。

| # | id | 名称 | 明暗 / 表面 | 底色 | 前景 | 强调 / 次强调 | 适用 |
|---|---|---|---|---|---|---|---|
| 01 | `black-grid-white` | 黑底白格 | 深 / 网格 | `#08090c` | `#ffffff` | `#ffffff` / `#38bdf8` | 默认。产品发布、极简科技。 |
| 02 | `pure-bw` | 黑白描边 | 浅 / 描边 | `#ffffff` | `#0a0a0a` | `#0a0a0a` / `#2563eb` | 工具、教程、效率类。 |
| 03 | `dark-yellow-grid` | 暗底黄格 | 深 / 网格 | `#0e1015` | `#f8fafc` | `#ffe600` / `#38bdf8` | 科技解说，需要醒目的黄色强调。 |
| 04 | `frosted-white` | 磨砂白 | 浅 / 玻璃 | `#f5f8fd` | `#0f172a` | `#2563eb` / `#0ea5e9` | 干净明亮，任何题材都行。 |
| 05 | `craft-green-mat` | 绿切割垫 | 中 / 切割垫 | `#174834` | `#15201b` | `#facc15` / `#ef4444` | 动手拆解、手作拼贴风。 |
| 06 | `ice-blue-lab` | 冰蓝实验室 | 浅 / 纸面 | `#e6effa` | `#0f172a` | `#dc2626` / `#2563eb` | 研究、论文、科学拆解。 |
| 07 | `wallstreet-crimson-gold` | 绯红鎏金 | 深 / 暗面 | `#1c060a` | `#fefce8` | `#eab308` / `#ef4444` | 金融、市场、钱的故事。 |
| 08 | `sandbox-mint-stack` | 炭灰薄荷 | 中 / 暗面 | `#11161e` | `#064e3b` | `#047857` / `#0284c7` | 商业战略、公司竞争。 |
| 09 | `pitch-neon-lime` | 霓虹青柠 | 深 / 玻璃 | `#080a0b` | `#ffffff` | `#bef264` / `#38bdf8` | AI 工具测评、产品评测。 |
| 10 | `walnut-studio-cyan` | 胡桃青绿 | 深 / 网格 | `#221812` | `#fef3c7` | `#2dd4bf` / `#f59e0b` | 影视、音频、器材讲解。 |
| 11 | `noir-crimson-spec` | 黑底赤红 | 深 / 纸面 | `#08090c` | `#ffffff` | `#ef4444` / `#f59e0b` | 科学深挖、硬数字。 |
| 12 | `paper-ink-orange` | 暖纸墨橙 | 浅 / 描边 | `#f5ede0` | `#1c1917` | `#ea580c` / `#0f766e` | 随笔、故事，手作感。 |
| 13 | `grunge-vintage-sand` | 做旧羊皮纸 | 中 / 纸面 | `#16161a` | `#291d14` | `#b91c1c` / `#d97706` | 历史、新旧对比。 |
| 14 | `studio-silver-noir` | 钛银 | 中 / 玻璃 | `#cfd7e3` | `#f8fafc` | `#f97316` / `#38bdf8` | 高端产品发布。 |
| 15 | `cobalt-course` | 钴蓝 | 深 / 纸面 | `#0042c7` | `#ffffff` | `#ff8a00` / `#38bdf8` | 课程、教程、教学。 |
| 16 | `terracotta-desk-grid` | 陶土桌面 | 中 / 网格 | `#c49570` | `#291d16` | `#0d9488` / `#ea580c` | 计划、手账、日常流程。 |

四套主力（调得最细）：`black-grid-white`（默认）、`pure-bw`、`dark-yellow-grid`、`frosted-white`。其余 12 套是把这四套的表面逻辑换到不同底色上，组件会自动适配。

## 按题材选

| 题材 | 首选 | 备选 |
|---|---|---|
| 产品发布、AI 工具、科技评测 | `black-grid-white` | `pitch-neon-lime`、`studio-silver-noir` |
| 教程、课程、知识科普 | `cobalt-course` | `pure-bw`、`frosted-white` |
| 论文、研究、数据 | `ice-blue-lab` | `noir-crimson-spec` |
| 商业、金融、公司分析 | `sandbox-mint-stack` | `wallstreet-crimson-gold` |
| 影视、音频、器材 | `walnut-studio-cyan` | `black-grid-white` |
| 随笔、故事、手作 | `paper-ink-orange` | `craft-green-mat` |
| 历史、怀旧 | `grunge-vintage-sand` | `paper-ink-orange` |
| 计划、手账、日常 | `terracotta-desk-grid` | `frosted-white` |
| 高端品牌片 | `studio-silver-noir` | `black-grid-white` |

## 一套风格里的一致性

- 底色不变：所有镜头同一底色和同一网格 / 噪点；竖屏和横屏是同一套换画幅
- 强调色只用一个：数字高亮、连线、勾选、胶囊标签全用它；图表第二条序列用次强调色
- 表面不变：玻璃风格里不出现描边卡片，描边风格里不出现投影卡片（组件按 `surfaceMode` 自动处理，自己写 CSS 时不要硬编码阴影）
- 字体不变：Inter 正文 + 得意黑大标题；不要在某一个镜头里换衬线或手写体
- 圆角 / 描边宽度跟随风格的 `--radius` / `--border`，不自己写死

## 令牌速查（设计像素）

| 令牌 | 含义 |
|---|---|
| `--bg` `--bg-image` `--bg-size` | 底色与网格 / 噪点 |
| `--surface` `--surface-2` | 面板、卡片底色 |
| `--ink` `--canvas-ink` `--muted` | 卡片内文字、画布上文字、次要文字 |
| `--accent` `--accent-ink` `--accent-2` | 强调色、强调色上的文字、次强调色 |
| `--pos` `--neg` `--warn` | 涨 / 跌 / 警示（只给数据用） |
| `--rule` `--border` `--radius` `--shadow` | 分隔线、描边、圆角、投影 |
| `--glass*` | 玻璃面板的底、边、高光、影 |
| `--lm-t1…t5` `--lm-soft` `--lm-soft-ink` | 强调色的 5 级色阶、淡底、淡底上的字 |
| `--lm-panel-*` `--lm-card-*` `--lm-pill-*` `--lm-ib-*` `--lm-logo-*` | 面板 / 卡片 / 胶囊 / 图标方块 / 品牌位的表面 |

完整数值在 `broll/scripts/themes.mjs` 的 `STYLES_16`。要加一套新风格：复制一条，改 `id / num / zh / mode / surfaceMode / bg / ink / accent / accent2 / chan`，`_lm-kit` 会按底色亮度自动算出色阶，不用手调。
