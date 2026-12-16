<p align="center">
  <img src="docs/readme-assets/hero.jpg" alt="xiaoma-design-master" width="100%">
</p>

<h1 align="center">xiaoma-design-master</h1>

<p align="center">
  <b>小马设计全家桶 —— 17 个 AI 创作技能，一句话装进你的 Agent。</b><br/>
  <i>Writing, images, slides, video, 3D, web UI — and now one-to-one video remakes. One skill suite for your AI agent.</i>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/skills-17-ff6b35" alt="skills"/>
  <img src="https://img.shields.io/badge/works_with-Claude%20Code%20·%20pi%20·%20any%20agent-475569" alt="agents"/>
  <img src="https://img.shields.io/badge/license-MIT-22c55e" alt="license"/>
  <img src="https://img.shields.io/badge/made_by-小马-f59e0b" alt="author"/>
</p>

<p align="center">
  <a href="#-新技能xiaoma-replicate-爆款复刻">爆款复刻</a> ·
  <a href="#-技能总览">技能总览</a> ·
  <a href="#-安装">安装</a> ·
  <a href="#-技能案例">技能案例</a> ·
  <a href="#-创作知识总览">知识总览</a>
</p>

---

## 🔥 新技能：xiaoma-replicate 爆款复刻

**给一条爆款视频，换掉你想换的（人物、商品、场景、画风），其余全部照原片来**：镜头切换时机、机位、构图、运镜、动作节拍。

它先用本地 FFmpeg 把原片拆成逐镜合同（候选切点 → 逐帧确认真硬切 → 每镜写清看到了什么、要换成什么），等你确认后再生成，最后按原片帧率**整数帧回拼**，机器验收每个硬切 0 帧误差，并自动出左右分屏、逐秒看板和下面这种对比 GIF。

> 每组都是 **左：原片 ｜ 右：复刻**，原片节选 9–15 秒。复刻全部按本技能流程做出：整段替换后跑偏的个别镜头单独重做，再按镜校准回拼，没有手工修帧。

<table>
  <tr>
    <td width="33%"><img src="docs/readme-assets/replicate-douyin-skincare.gif" width="100%" alt="douyin-skincare"/></td>
    <td width="33%"><img src="docs/readme-assets/replicate-dance.gif" width="100%" alt="dance"/></td>
    <td width="33%"><img src="docs/readme-assets/replicate-street-food.gif" width="100%" alt="street-food"/></td>
  </tr>
  <tr>
    <td align="center"><sub>抖音真人带货 · 换人换场景，产品不换</sub></td>
    <td align="center"><sub>舞蹈 · 换舞者，动作逐拍</sub></td>
    <td align="center"><sub>美食探店 · 换菜品换后厨</sub></td>
  </tr>
</table>

<p><img src="docs/readme-assets/replicate-tvc-perfume.gif" width="100%" alt="tvc-perfume"/></p>
<p align="center"><sub>TVC · 换模特与光粒，8 个硬切全部 0 帧</sub></p>

<p><img src="docs/readme-assets/replicate-ai-manju.gif" width="100%" alt="ai-manju"/></p>
<p align="center"><sub>AI 漫剧 · 写实转日系二次元，走位表情照原片</sub></p>

<p><img src="docs/readme-assets/replicate-outfit-change.gif" width="100%" alt="outfit-change"/></p>
<p align="center"><sub>变装卡点 · 两套裙子换成马面裙与红礼服，变装落在原片同一帧</sub></p>

<p><img src="docs/readme-assets/replicate-city-promo.gif" width="100%" alt="city-promo"/></p>
<p align="center"><sub>文旅宣传 · 现代都市换成江南古城，运镜转场保留</sub></p>

<p><img src="docs/readme-assets/replicate-film-action.gif" width="100%" alt="film-action"/></p>
<p align="center"><sub>电影片段 · 火焰换电光、老巷换赛博朋克（镜头时机未完全对上，见报告）</sub></p>

<p><img src="docs/readme-assets/replicate-talking-review.gif" width="100%" alt="talking-review"/></p>
<p align="center"><sub>口播测评 · 换主播换商品（口型未对齐原音轨，见报告）</sub></p>

<sub>⚠️ 以上原片取自网络公开视频，仅为 skills 能力测试使用，不作商业用途；如有侵权请联系 ksgt950817@gmail.com 删除。逐镜分镜、验收报告与完整分屏视频见 <a href="showcase/xiaoma-replicate/">showcase/xiaoma-replicate</a>。</sub>

**它怎么做到的**

| 步骤 | 谁来做 | 产出 |
|---|---|---|
| 拆原片 | 脚本：场景切点 + 抽帧联系表 + 切点前后逐帧图 | 候选镜头表 |
| 定分镜 | 模型看图：合并闪光/特效造成的假切点，逐镜写观察与替换方案 | `storyboard.json`（等你确认） |
| 生成 | 原片当参考视频 + 新主体参考图，整段替换；不支持参考视频时逐镜「先出替换关键帧再出视频」 | 草稿 → 终版 |
| 回拼验收 | 脚本：按原片帧率整数帧回拼，帧数守恒，硬切 0 帧检查 | 无字底片、分屏、看板、GIF、验收报告 |

---

## ✨ 技能总览

**🎬 视频**

| 技能 | 一句话能力 | 状态 |
|---|---|---|
| **xiaoma-replicate** 🆕 | 给一条爆款，换人/换商品/换场景/换画风，镜头切点照原片，硬切 0 帧验收 | 🌱 v0.1 |
| **xiaoma-studio** | 用代码做爆款级动效视频、HTML 幻灯片、动效官网；给真人口播逐句配 B-roll 镜头（507 个模板 + 505 种镜头词典 + 16 套风格 × 4 画幅） | 🏆 成熟 |
| **xiaoma-director** | 17 片种编导分镜表 + 分镜图 + 单文件 HTML 交付 | 🏆 成熟 |
| **xiaoma-short-drama** | 8 片种短剧 / 漫剧：全剧单元与付费点 → 剧本 → 分镜 → 出片 → 剪辑 → 三评委自评 | 🌱 v0.4 |
| **xiaoma-editor** | 逐镜片段拼成片：入出点、三层混音、字幕字卡、成片体检报告 | 🌱 v0.1 |
| **xiaoma-gen-video** | 导演式提示词 + 草稿试参数 + 确认出片的视频编排 | 🌱 v0.1 |
| **xiaoma-video-script** | 3 秒钩子 + 口播逐字稿 + 分镜表的短视频脚本 | 🌱 v0.1 |

**🎨 设计与图片**

| 技能 | 一句话能力 | 状态 |
|---|---|---|
| **xiaoma-designer** | 海报/封面/KV/Logo 设计与评审，为生图模型写高质量提示词 | 🏆 成熟 |
| **xiaoma-gen-image** | 五要素提示词 + 人物设计逻辑 + 两档生成的生图编排 | 🌱 v0.1 |
| **xiaoma-gen-infographic** | 知识拆解 + 五大布局框架 + 提示词包的信息图生产线 | 🌱 v0.1 |
| **xiaoma-gen-cover** | 三创意方向 + 平台规格锁定的封面生产线 | 🌱 v0.1 |

**✍️ 写作**

| 技能 | 一句话能力 | 状态 |
|---|---|---|
| **xiaoma-write-article** | 选题评分→框架→写作→去 AI 味→配图的深度长文生产线 | 🌱 v0.1 |
| **xiaoma-write-xhs** | 话题或长文 → 3:4 轮播小红书帖，交付发布就绪包 | 🌱 v0.1 |
| **xiaoma-de-ai** | 任意文本四级去 AI 味，附逐级对照报告 | 🌱 v0.1 |

**🧩 网页 · 3D · PPT**

| 技能 | 一句话能力 | 状态 |
|---|---|---|
| **xiaoma-gen-ui** | 指定技术栈 + 10 大设计参考源 + awwwards 级品质自检；内置 10 个带图完整站点模板和 116 套单文件落地页预设 | 🌱 v0.1 |
| **xiaoma-opus3d** | three.js 纯代码搭建可嵌入网页的交互式 3D 场景 | 🏆 成熟 |
| **xiaoma-ppt** | 把任意文档套进你自己的 PPT 模板，出可编辑 pptx | 没有模板时用内置 51 套 HTML 演示风格 | 🏆 成熟 |

## 📊 我想做……用哪个？

| 你说 | 它接手 |
|---|---|
| "照这条爆款做一条同款 / 换成我的产品" | xiaoma-replicate |
| "把这段视频换个人、换个场景、换个画风" | xiaoma-replicate |
| "我要做个宣传片/动效视频（代码渲染）" | xiaoma-studio |
| "把这段视频拆成分镜 / 帮我出分镜表" | xiaoma-director |
| "做个 AI 短剧 / 漫剧，写剧本和分镜" | xiaoma-short-drama |
| "把这些片段剪成片，配乐加字幕" | xiaoma-editor |
| "用 AI 生成一段视频" | xiaoma-gen-video |
| "写个短视频口播脚本" | xiaoma-video-script |
| "把这个古镇做成 3D 网页模型" | xiaoma-opus3d |
| "把这份文档套进公司 PPT 模板" | xiaoma-ppt |
| "做张海报 / 封面 / KV" | xiaoma-designer |
| "给这篇文章配张封面" | xiaoma-gen-cover |
| "做张知识信息图" | xiaoma-gen-infographic |
| "生成一张图（要控制风格比例）" | xiaoma-gen-image |
| "写篇深度文章 / 公众号" | xiaoma-write-article |
| "做成小红书图文" | xiaoma-write-xhs |
| "这段太像 AI 写的，改改" | xiaoma-de-ai |
| "做个网站 / 落地页 / 作品集" | xiaoma-gen-ui |
| "给口播视频配 B-roll / 逐句配镜头 / 做榜单、步骤条、章节卡叠加层" | xiaoma-studio（B-roll 镜头库） |
| "做分享图 / OG 图 / 产品海报" | xiaoma-gen-cover |

## 🚀 安装

把下面这句话发给你的 AI 助手（Claude Code、pi 等任何会装技能的 Agent）：

```
帮我安装 https://github.com/crawfordxx/xiaoma-design-master 里的全部技能到你的技能目录
```

装完它就自然会说："✅ 已就绪，想创作什么？"

---

## 🎬 技能案例

### xiaoma-studio · 代码驱动动效视频

每一帧都是时间 t 的纯函数，先看拼图再出片。规则提炼自 30 条高赞爆款视频的逐帧拆解，附 17 张经典动效风格卡（等轴、扁平、像素、HUD、综艺花字、纸片剪贴、毛绒几何等）、30 张故事片 / 发布片风格卡（各带完整提示词）和两套故事片引擎（纸片剪贴、毛绒剧组：分镜 → 预览 → 逐帧渲染）、独立评委评审（不带制作上下文，7 维打分，每项 ≥ 7.5 才交付）、确定性渲染引擎（HTML→MP4）、合成配乐、多宽度截图体检。

**口播 B-roll 镜头库**：把逐字稿 / SRT 逐句切成句型（介绍人 / 列举 / 对比 / 数字 / 图表 / 排名 / 步骤 / 概念 / 流程 / 时间线 / 结论 / 章节 / 产品界面 / 证据），每句从镜头库里配一个镜头，内容用 JSON 填，时长跟台词走（最多 1.6× 加速或停在结束帧），16 套视觉风格一条视频只用一套，4 种画幅底部字幕带永远留空。507 个参数化模板开箱即用——20 个 archetype（大数字、条形、折线、环图、表格、清单、卡片网格、对比、步骤、时间线、节点流、动态文字、章节卡、转场卡、引语、应用窗、手机、文档证据、发布片场景、照片拼贴）× 选项 × 中文示例数据，覆盖 505 种镜头词典里的每一种句型；要新构图，给 archetype 加一份 preset 10 分钟。

```bash
node <skill>/broll/scripts/create.mjs --plan script.srt --out plan.json      # 逐句配镜头 → plan.md
node <skill>/broll/scripts/create.mjs --shot kpi-quad-strip --out 01 --data 01.json --duration 6.3 --media presenter.mp4 --render
```

<p><img src="docs/readme-assets/broll-1.jpg" width="100%" alt="b-roll shots"/></p>
<p><sub>镜头库节选 · <a href="showcase/xiaoma-studio/docs/broll-reel.mp4">看 69 秒成片</a> · <a href="showcase/xiaoma-studio/broll/index.html">507 个镜头 × 16 套风格的全集页</a></sub></p>

<p>
  <img src="docs/readme-assets/studio-1.jpg" width="49%" alt="swiss reel"/>
  <img src="docs/readme-assets/studio-2.jpg" width="49%" alt="paper cloud"/>
</p>

### xiaoma-opus3d · 交互式 3D 场景

平面图 → 分区施工 → 截图对比 → 打包成可双击打开、可 iframe 嵌入的单文件 HTML。鼠标拖动旋转、滚轮缩放、右键平移。

<p><img src="docs/readme-assets/opus3d.jpg" width="70%" alt="3d scene"/></p>
<p><sub>乌镇水乡 · 完整动图见 <a href="showcase/xiaoma-opus3d/docs/preview.gif">preview.gif</a></sub></p>

### xiaoma-ppt · 模板套用生成可编辑 PPTX

自动拆解你的模板（版式/母版/色板/字体），按内容形态匹配版式，颜色字体全取自模板，背景 logo 原样保留——标准是"像模板本来就长这样"。

<p>
  <img src="docs/readme-assets/ppt-1.jpg" width="49%" alt="consulting deck"/>
  <img src="docs/readme-assets/ppt-2.jpg" width="49%" alt="tourism deck"/>
</p>

### xiaoma-director · 17 片种编导分镜

"我想做个视频" → 判定片种 → 按片种规矩写分镜表（镜号/时间码/景别运镜/画面/台词/音效/转场）→ 出图前过导演审核 → 每镜分镜图 → 单文件 HTML 交付。

<p><img src="docs/readme-assets/director-1.jpg" width="100%" alt="tvc"/></p>
<p><img src="docs/readme-assets/director-2.jpg" width="100%" alt="short drama"/></p>
<p><img src="docs/readme-assets/director-3.jpg" width="100%" alt="city tourism"/></p>

### xiaoma-designer · 视觉设计与评审

设计 = 编码，观看 = 解码。海报、封面、KV、Logo、活动物料，或给现有设计打分改进——三层关评判标准，任何主题适用。

<p>
  <img src="docs/readme-assets/designer-1.jpg" width="24%" alt="brand"/>
  <img src="docs/readme-assets/designer-2.jpg" width="24%" alt="festival"/>
  <img src="docs/readme-assets/designer-3.jpg" width="24%" alt="book cover"/>
  <img src="docs/readme-assets/designer-4.jpg" width="24%" alt="logo"/>
</p>

### xiaoma-write-article · 深度长文生产线

选题五维评分（每题带原子洞察草稿）→ 六大框架 → 写前八项思考 → 全文写作 → **四级去 AI 味** → 三选一标题 → 配图 → 定稿。

> 案例：[《为什么你收藏了 500 篇教程，还是什么都没学会》](showcase/xiaoma-write-article/example-01.md) ——痛点型框架，含选题评分与去 AI 味记录；作者亲历和数据留了 `[待补]` 占位，不替作者编。

### xiaoma-write-xhs · 小红书图文

原文保留式或提炼式拆页，大字首图（文字排版叠加，绝不让生图写字），一图一观点，8–12 标签，交付"发布就绪包"。

> 案例：[《普通人怎么开始跑步（无痛版）》](showcase/xiaoma-write-xhs/example-01.md) —— 9 图提炼式，含标题三选一、正文文案、标签与免责声明。

### xiaoma-de-ai · 去 AI 味改写器

> **改写前**："随着人工智能的飞速发展，内容创作行业正在经历深刻变革。值得注意的是……首先……其次……综上所述……"
> **改写后**："给几个工具同一个题目，出来的初稿是不是常常长一个样——开头宏大叙事，中间三条要点，结尾升华？效率确实高。高到让人想问一句：如果所有工具写的都长一个样，用工具的意义是什么？"
>
> 原文没有的经历和数字一律不编，缺具体性的地方标 `[此处建议补充]` 留给作者填。

四级协议：词汇清洗 → 结构打散 → 认知人味化 → 声音终检。[对照报告示例 →](showcase/xiaoma-de-ai/example-01.md)

### xiaoma-gen-image · 生图编排（内置人物设计逻辑）

五要素提示词 + **角色卡十要素**（骨相/五官/皮肤/神态各一句，至少两处不完美细节）——画面里需要人又没照片时，先设计人物再生成画面，角色可跨图复用。

<p><img src="docs/readme-assets/gen-character.jpg" width="45%" alt="character portrait"/></p>
<p><sub>角色卡生成：深夜独立开发者 · 32 岁（定妆照，跨画面可复用）</sub></p>

### xiaoma-gen-infographic · 知识信息图

知识拆解 4–6 模块 → 五大布局（阶梯/对比/因果/辐射/时间轴）→ 图上文案 → 结构化提示词包。生成失败时，提示词包本身就是交付物。

<p><img src="docs/readme-assets/gen-infographic.jpg" width="45%" alt="infographic"/></p>
<p><sub>"收藏≠学会" · 阶梯式布局，图上文字模型直出、逐字校对 · <a href="showcase/xiaoma-gen-infographic/">提示词</a></sub></p>

### xiaoma-gen-cover · 文章封面

三创意方向（直接冲击 / 氛围 / 信息可视化）各出一稿，平台规格锁定，主体必须落在缩略图安全区内，交付带标题的成品——短标题模型直出，位置要求严格时走底图 + 排版叠字。

<p>
  <img src="docs/readme-assets/cover-a.jpg" width="32%" alt="direct"/>
  <img src="docs/readme-assets/cover-b.jpg" width="32%" alt="atmos"/>
  <img src="docs/readme-assets/cover-c.jpg" width="32%" alt="infoviz"/>
</p>
<p><sub>同一篇文章的三个创意方向：A 直接冲击 · B 氛围 · C 信息可视化（A、C 为底图 + 排版叠字，<a href="showcase/xiaoma-gen-cover/">看源文件</a>）</sub></p>

### xiaoma-gen-video · 视频生成编排

导演式提示词（场景总述 + Timeline 时间轴）→ 低价档试参数 → 确认 → 正式档出片。逐镜质检，失败只重出该镜。

<p><img src="docs/readme-assets/gen-video-frame.jpg" width="60%" alt="video frame"/></p>
<p><sub>样片帧 · <a href="showcase/xiaoma-gen-video/sample-01.mp4">看完整 10 秒 mp4</a>（书堆上的橘猫 · seed-2-mini 档）</sub></p>

### xiaoma-video-script · 短视频脚本

3 秒钩子三选一 → 口播逐字稿（读出声不别扭）→ 分镜表（镜号/时长/画面/台词/BGM）。逐字稿和分镜可以排成一张提词卡：选中的钩子高亮，每段左边时间码、中间逐字稿（红色下划线 = 重读，「／」= 停半拍），右边这一段的画面、字幕和音效，拿着就能录。

<p><img src="docs/readme-assets/video-script.jpg" width="60%" alt="口播提词卡"/></p>

> 537 是占位数字，录制前换成你自己的。[完整脚本 + 分镜表 →](showcase/xiaoma-video-script/example-01.md)

### xiaoma-gen-ui · 网站 UI 设计

**指定技术栈保证 oneshot 品质**：shadcn/ui（Nova 风格）组件 · Lucide 图标 · Motion 动画 · react-resizable-panels 布局 · dnd-kit 拖拽 · Zustand 状态——同类能力只装一个库，全站一套设计语言。

写任何区块前先查对应参考源（导航→navbar.gallery，CTA→cta.gallery，布局→bentogrids.com，微交互→60fps.design……共 10 个），然后进入 **awwwards 级自检循环**：真实跑起来截图，先过硬指标（移动端无横滚 / 对比度 / Lighthouse），再按 Design 40% / Usability 30% / Creativity 20% / Content 10% 打分，任何一维不到 9 分就修了重评，最多三轮。

> 对你的 Agent 说："用 xiaoma-gen-ui 做一个深色高级感的 AI 产品落地页"——下面就是这句话跑出来的结果（虚构产品「墨隙」，三轮自检后 Lighthouse 移动端 Performance 98 / Accessibility 100）：

<p><img src="docs/readme-assets/gen-ui-1.jpg" width="100%" alt="墨隙落地页首屏"/></p>
<p><img src="docs/readme-assets/gen-ui-2.jpg" width="100%" alt="墨隙功能网格"/></p>

> [设计 tokens、三轮自检记录、移动端截图与源码 →](showcase/xiaoma-gen-ui/README.md)

---

## 📚 创作知识总览

各技能背后的创作知识（171 条短剧样本、30 条代码动效样本的拆解规律，17 片种编导卡，505 种 B-roll 镜头词典，剪辑、复刻、产线、写作、设计、网站、封面方法论）汇成一个单文件网页：克隆后打开 [`docs/knowledge/index.html`](docs/knowledge/index.html)。改了任何 reference 后运行 `python3 tools/build_portal.py` 重新生成。

---

## 🧩 内置动效栈（15 个开源项目，可商用）

[`shared/motion-stack/`](shared/motion-stack/README.md) 收进了 Motion、Anime.js、lottie-web、Konva、two.js、gifenc、shifty、TweenJS、ola 的浏览器构建（原样拷贝、随附 LICENSE），以及 Manim、Motion Canvas、Lume、affectUI、OpenUI 的接入方式；选型表、在 `seek(t)` 渲染器里的用法、GIF 导出都在里面。许可证逐个核对过：[LICENSES.md](shared/motion-stack/LICENSES.md)——13 个 MIT 可商用；affectUI 只收 Free 组件，Remotion 因公司许可不收录。

```html
<script src="shared/motion-stack/vendor/anime/anime.umd.min.js"></script>
```

---

## 🤝 贡献

欢迎提交新技能和改进！每个技能是一个独立目录（`SKILL.md` + 参考资料），本仓库提供结构自检工具。详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## License

MIT © 2026 小马。部分内容改写自第三方开源项目，见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
