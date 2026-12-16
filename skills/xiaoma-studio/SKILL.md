---
name: xiaoma-studio
description: 用代码做「Opus 5.5 爆款级」动效视频、HTML 幻灯片和有动效的官网 / 落地页 / 展厅大屏页，以及给真人口播逐句配 B-roll 动效镜头：知识科普、品牌/产品发布片、motion reel、歌词 MV、数据叙事、纪录片风短片、可演讲也可导出视频/PDF 的 HTML slides、带交互演示的产品官网。视频规则来自抖音/X/YouTube 30 条高赞 Opus 5.5 视频的逐帧拆解，网页规则来自一个真实上线官网的多轮走查反馈；附 17 张经典动效风格卡（等轴、扁平、像素、HUD、综艺花字、纸片剪贴、毛绒几何等）、独立评委评审、确定性渲染引擎（HTML→MP4）、代码合成配乐音效、网页骨架、多宽度截图体检、字体与 logo 工具，以及配图配视频的审美规则。B-roll 镜头库按句型组织（介绍人 / 列举 / 对比 / 数字 / 图表 / 排名 / 步骤 / 概念 / 流程 / 时间线 / 结论 / 章节 / 产品界面 / 证据），507 个参数化镜头模板（20 个 archetype）+ 505 种镜头词典 + 16 套视觉风格 × 4 种画幅，内容用 JSON 填、时长跟台词走。当用户要做动画视频、动效、宣传片、MV、解说视频、片头、showreel、PPT/幻灯片/演示文稿、把文章或数据做成视频、做官网/落地页/产品展示页/展会大屏页、给页面或视频配图配视频、给口播视频配 B-roll / 字卡 / 信息图叠加层、逐句配镜头时使用。任何能写代码的模型或 agent 都能用。
---

# xiaoma-studio

一句话：**每一帧都是时间 t 的纯函数，先看拼图再出片。**

这份 skill 把 30 条高赞 Opus 5.5 视频（抖音 12 / X 10 / YouTube 8，最高 60 万赞、64 万播放）归纳成可执行的工作流、审美规则和一套渲染引擎。照着做，任何模型都能产出同一标准的视频和幻灯片。

做**网页**（官网、落地页、展厅大屏）走另一条线：网页是实时的，不是 `f(t)`，直接跳到下面的「网页」一节。
给**真人口播逐句配 B-roll**（讲解类视频的动效叠加层、榜单、图表、步骤条、章节卡）走第三条线：镜头从库里选、内容用 JSON 填，直接跳到「口播 B-roll」一节。

## 环境

```bash
cd <skill>/engine && npm install          # 只装 playwright-core；浏览器复用本机 Chrome / Playwright 缓存
# 另需：ffmpeg（含 ffprobe）、python3 + numpy（scipy 可选，加速音频合成）
```

B-roll 镜头库（`<skill>/broll`）用的是同一个引擎，字体和 GSAP 已随技能打包，不用额外安装；中文正文用系统字体（macOS 苹方，其他系统装一套 Noto Sans CJK）。

找不到浏览器时：`npx playwright install chromium-headless-shell`，或设 `CHROME_PATH`。

## 工作流（不要跳步）

1. **Brief**：弄清楚主题、时长、画幅（16:9 / 9:16 / 1:1）、受众、有没有品牌素材 / 音乐 / 旁白。缺的按默认值来，不要卡住（默认值：16:9、30–60 秒、纯音乐 + 字幕叙事）。
2. **选风格原型**：从 `references/aesthetics.md` 的 10 个原型里选一个，整片只用这一个。题材和原型的对应关系见同一文档开头的选型表。用户点名某种动效风格（等轴、像素、Synthwave、综艺花字……）时，改用 `references/mg-styles.md` 的风格卡。做的是 30–60 秒带旁白 / 配乐节奏的故事片、发布片时，选 `references/story-styles-*.md` 的 30 张故事片风格卡之一，或直接用 `story/` 里现成的纸片剪贴 / 毛绒剧组引擎（分镜 JSON 驱动，不用从零写画面）。
3. **写 STORYBOARD.md**：按 `templates/STORYBOARD.md` 写。要有一句话 logline、钩子、按拍排的镜头表、每个镜头要让观众「读到」什么、转场、首尾怎么呼应。写完先对照 `references/storyboard.md` 的检查表自查。有用户在场时，先给用户看分镜。
4. **搭合成**：`node engine/init.mjs <项目目录> video|slides` 建一个自包含项目（模板 + 运行时 + STORYBOARD.md），只改内容和镜头函数，不改 engine。动效写法见 `references/motion.md`，引擎 API 和坑见 `references/code-rules.md`。
5. **拼图自检循环**（最关键的一步）：
   ```bash
   node engine/render.mjs comp.html --sheet out/sheet.jpg      # 默认每拍一帧；--every 1 = 每秒一帧
   ```
   再跑一遍不需要看图的自动检查（每轮都跑，不能读图的模型更要靠它）：
   ```bash
   node engine/lint.mjs comp.html        # 确定性（乱序渲染 = 顺序渲染）/ 文字对比度 / 文字重叠
   ```
   **能读图就打开图片亲自看**；不能读图的模型以 lint 全绿 + `--stills` 关键帧的像素统计为准，并在报告里写明「未目视检查」。按 6 项各打 1–10 分：开头钩子（0.5 秒内）、手机尺寸可读性、动效质量、变化密度、风格一致、声画同步。修最差的 3 处，重出拼图，直到每项 ≥ 8 才进下一步。单个时刻用 `--stills 2.5,7.0 --dir out/stills` 看原尺寸。
6. **声音**：默认纯音乐 + 卡点音效。用 `engine/audio.py synth cues.json` 从零合成；用户给了音乐就先 `audio.py analyze` 拿到 BPM 和拍点，再把镜头对到拍上。需要旁白时看 `references/audio.md`（TTS 选型、逐字时间戳、闪避混音）。
7. **出片 + 体检**：
   ```bash
   node engine/render.mjs comp.html --out out/video.mp4 --audio out/audio.wav [--subframes 8]   # 运动模糊，快速推拉用 12–16
   python3 engine/qa.py out/video.mp4 --duration <秒>   # 规格 / 时长 / 响度 / 真峰值 / 单帧跳变 / 静止段
   node engine/lint.mjs comp.html          # 交付前必须全绿
   ```
   渲染整片可能要几分钟：放后台跑，或者分段跑（`--from/--to`），等 ffprobe 能读出时长再验收，别在文件写完之前就去跑 qa。
   跳变和静止段要么修掉，要么能说清楚是故意的。
8. **独立评审**：另派一个不带制作上下文的评委，按 `references/jury.md` 的 7 个维度打分，再把评审贴回来按意见改。每项 ≥ 7.5 且没有致命问题才交付，最多 3 轮；3 轮还不过，就把评审表交给用户决定。第一轮 6–7 分是常态，自评的 8 分不等于评委的 8 分。

幻灯片：`node engine/render.mjs deck.html --slides out/slides --pdf out/deck.pdf`；同一个文件直接 `--out deck.mp4` 就是视频版。

## 网页（官网、落地页、展厅大屏）

一句话：**每一屏都在演示，而不是在描述。** 规则全在 `references/web.md`，配图配视频看 `references/art-direction.md`。

1. **结构**：首屏（主视觉 + 四字口号 + 一句它替你做什么）→ 过去 / 现在 → 核心演示（访客自己选条件，看数字员工一步步做，拿到产物）→ 能力格 → 工作流（全部一屏排开）→ 收尾回到口号。多个业务场景加一个分屏入口页。
2. **搭骨架**：`node engine/init.mjs <目录> web`（Vite + GSAP + Lenis）。换主题只改 `<body>` 的 `t-paper / t-signal / t-light`。共用模块：拆字升起、平滑滚动、光标与磁吸、可取消的演示运行 `Run`、展厅自动演示。
3. **素材**：logo 只用品牌方正式文件（`.ai` 用 `pdftocairo -svg` + `engine/split-logo.py` 拆）；配图先定用途、主题色板、真实度，再按 `art-direction.md` 的公式写 prompt；人物先出四视图。
4. **体检**：
   ```bash
   python3 engine/fontcheck.py <fonts.css> --chars <页面上的标题文字>   # 缺字体分片 / 字重被冻结 / 缺字
   node engine/webcheck.mjs http://localhost:5173/                     # 390–1920 五个宽度逐版块截图 + 溢出 / 404 / 坏图 / 报错
   ```
   全绿后逐张看截图，按 `web.md` 第 7 节的 6 项打分，每项 ≥ 8 才交付。

## 口播 B-roll（逐句配镜头）

一句话：**每一句台词都配一个让观众"看见"它的镜头；镜头按句型选，内容用 JSON 填，时长跟着句子走。** 规则全在 `references/broll.md`，版式与写新镜头在 `references/broll-rules.md`。

```bash
node <skill>/broll/scripts/create.mjs --plan script.srt --out <项目>/plan.json          # 逐句配镜头 → plan.md / plan.json
node <skill>/broll/scripts/create.mjs --list [--beat number]                              # 镜头库（507 个现成模板，按句型筛）
node <skill>/broll/scripts/create.mjs --schema <镜头id>                                   # 这个镜头要填哪些字段
node <skill>/broll/scripts/create.mjs --shot <镜头id> --out <项目>/01 --data <项目>/01.json \
     --duration 6.3 --media presenter.mp4 --style cobalt-course --sheet <项目>/01/sheet.jpg   # 先看拼图
node <skill>/broll/scripts/create.mjs --shot <镜头id> --out <项目>/01 --data <项目>/01.json \
     --duration 6.3 --media presenter.mp4 --render --lint                                 # 再出片 + 自检
```

- 片段无声、30 fps、默认 1080p（`--resolution 4k`），16 套风格一条视频只用一套（`references/broll-styles.md`），底部字幕带永远留空
- 每个镜头 = archetype（20 个构图）+ preset（选项 + 示例数据）；要新构图按 `broll-rules.md` 第 7 节给 archetype 加一份 preset，10 分钟
- 口播是主体：有口播素材优先带口播窗的叠加镜头，全屏卡片一期不超过三分之一，相邻两句不重复镜头

## 七条硬规矩（来自 30 条样本的共性）

1. **不剪，变。** 25 条成片里 11 条一次硬切都没有。镜头靠形变、泛洪、遮罩升起、推镜穿越、匹配剪辑衔接。硬切只用在卡点 MV 和对比类内容，而且必须落在拍点上。
2. **一底、一字、一强调色。** 一个底色、一个前景色、一个强调色。一个标题字体加一个正文 / UI 字体，最多再加一个等宽体放元信息。16/25 用暗底。
3. **字幕就是旁白。** 14/25 没有人声，只用音乐加屏幕文字讲完故事。字幕底部居中、逐字出现，中文下面压一行小号英文斜体（纪录片质感）。
4. **0.5 秒内必须有一个物件在动**：骰子落地、金币分裂、红点弹出、光标点击。开头的空画面或黑场不超过 0.3 秒，不要用「渐变底 + 居中标题淡入」开场。
5. **每 2–4 秒发生一件新事，一次只让观众读一件事。** 快动作，慢意义：动作可以很快，但它的意思要留够时间被看懂。
6. **首尾呼应。** 最后一帧要呼应第一帧：同一个物件、同一句话或同一个形状，状态变了。高潮放在全片 60–75% 处，结尾画面定住 0.8–1.2 秒，并保留一点微动。
7. **帧 = f(t)，先拼图后整片。** 见下方渲染合约。

**事实**：片子里出现的数据、年份、人名、研究结论，必须能说出处。查不到原始数字就不写具体数字（用「更多 / 更少」、趋势图代替），不准编。引用研究时把作者、年份写在画面上。

**禁用清单**：渐变底居中标题、所有元素都用同一种淡入、通用粒子背景 / 粒子爆炸、冲击波圆环、RGB 分离、镜头抖动、镜头光晕、霓虹发光（霓虹原型除外）、网格地板、闪烁背景、UI 上的弹跳缓动、四角乱贴科技标签（HUD 原型除外）、屏幕文字带句号、任何一眼就像模板的东西、超过 1 秒的无意义停顿、一个画面同时冒出两件事。**例外**：用了 `mg-styles.md` 的风格卡时，卡上写明的标志特征优先（Synthwave 的网格地板和霓虹、HUD 的四角括号、VHS 的 RGB 分离）。

## 渲染合约

- 画面只由 `MS.render(t => …)` 决定，同一个 t 永远画出同一帧。渲染器会乱序 seek，看拼图时尤其如此。
- 禁止 CSS transition / animation、setTimeout、在渲染里用 requestAnimationFrame、`Math.random()`、帧间状态。随机用 `MS.rng(seed)` / `MS.hash(i)`，弹簧用闭式解 `MS.spring()`。
- 每帧换内容的文字（计数、标签）按整帧取值（`MS.counter` / `MS.typewriter` 已经这样做，自己写的用 `MS.frameT(t)`），否则运动模糊会把新旧两个字叠在一起。canvas 里画的字用 `MS.textBox()` 登记，lint 才查得到。
- **跨镜头存在的层（canvas、全局元素）每帧都要设值或清空**，不能只在某个镜头里画。否则跳着 seek 时会残留别的镜头的画面。
- **转场层画在内容之上**（泛洪、擦除），新场景的元素在转场铺满之后才入场；否则 `qa.py` 会报单帧跳变。
- 外部视频素材先 `ffmpeg -g 1` 转成全帧内编码，再用 `MS.videoAt(video, t)` 精确 seek。

## 什么时候读哪份参考

| 要做的事 | 读 |
|---|---|
| 选风格、配色、字体、版式、手机可读字号 | `references/aesthetics.md` |
| 用户点名某种动效风格；17 张风格卡和写新风格卡的模板 | `references/mg-styles.md` |
| 按风格卡直接开工的完整提示词（17 份，可整段发给模型或子 agent） | `references/mg-prompts/` |
| 故事片 / 品牌开场 / 发布片风格（30 张卡，卡 18–47，各带完整提示词） | `references/story-styles-1.md`、`story-styles-2.md`、`story-styles-3.md` |
| 纸片剪贴 / 毛绒剧组两套故事片引擎（分镜 JSON → 预览 → 逐帧确定性渲染） | `story/README.md` |
| 只有参考视频，要拆片再复刻：拆片包怎么读、接到镜头 / 拍点 / 风格卡 | `references/remake.md` |
| 纸片 / 牛皮纸 / 黏土 / 毛毡 / 半调网点 / 剪刀白边的 SVG 滤镜链、阴影分层、纸面覆盖层、`--t` 局部循环 | `references/textures.md` |
| 独立评委：评审提示词、7 维刻度、修改提示词、过线规则 | `references/jury.md` |
| 写分镜、排节奏、选叙事结构（纪录片 / 闯关 / showreel / 发布片 / MV / 角色科普） | `references/storyboard.md` |
| 转场、形变、文字动画、数据可视化动画、角色动画原则 | `references/motion.md` |
| 引擎 API、渲染 CLI、坑、性能 | `references/code-rules.md` |
| 配乐、音效、拍点、旁白 TTS、混音 | `references/audio.md` |
| 用 GPT Image 2 / 2.5、Seedance 生成素材后合成 | `references/ai-assets.md` |
| 要什么样的配图、人物、视频素材、3D，怎么写 prompt，放进页面怎么处理 | `references/art-direction.md` |
| 官网、落地页、展厅大屏：结构、主题、动效分层、演示台、品牌规矩、反馈过的坑、验收 | `references/web.md` |
| 要接第三方动效库（Anime / Motion / Lottie / Konva / two.js / gifenc / shifty / TweenJS / ola / Manim / Motion Canvas / Lume）：选型、许可证、在 `seek(t)` 里怎么用 | 仓库根目录 `shared/motion-stack/README.md` |
| HTML 幻灯片 | `references/slides.md` |
| 口播 B-roll：工作流、句型 → 镜头、时长对齐、交付清单 | `references/broll.md` |
| 安全区、字号、时长、成片层、品牌色覆盖、写新镜头模板的合约与组件速查 | `references/broll-rules.md` |
| 16 套视觉风格的令牌、按题材选、系列一致性 | `references/broll-styles.md` |
| 505 种镜头词典（按句型查，中文）；机器可读版 `broll-shots.json` | `references/broll-shots.md` |
| 直接可抄的 prompt（给用户，或给子 agent） | `references/prompts.md` |
| 30 条样本明细、数据与出处 | `references/research.md` |

## 搭配外部模型（推荐，不强制）

纯代码就能出片。下面几类模型补的是代码做不好的部分：

> 模型 API 用户自己配：图像 / 视频走 `<skill>/toolkit/gen`（配置模板 `toolkit/providers.example.toml`），已有别的渠道就用别的，什么都不配也能纯代码出片。接法见 `references/ai-assets.md`「调用方式」。

- **GPT Image 2 / 2.5**：角色设定图、写实背景板、纸张 / 笔触纹理、主视觉。代码负责让它们动起来。
- **Seedance 2.x**：真人表演、自然景观、写实 B-roll。代码在上面叠 UI、字幕和数据图。
- **配音**：豆包 TTS（中文，能拿逐字时间戳对字幕）、Fish Audio、ElevenLabs、Gemini TTS、MiniMax。**配乐**：Lyria、MiniMax Music，或直接用 `audio.py` 合成。

具体怎么调用、怎么写素材 prompt、怎么合成，见 `references/ai-assets.md` 和 `references/audio.md`。

## 交付清单

**清单没全部打勾之前，不要结束回合、不要输出「最终报告」。** 中途汇报进度可以，但汇报完要接着干。（实测：较弱的模型常常在「接下来我会渲染……」这句话之后就停了。）


- [ ] STORYBOARD.md 写过，且对照检查表自查过
- [ ] 至少一轮拼图自检，6 项都 ≥ 8，修改记录写进 STORYBOARD.md 末尾
- [ ] `qa.py`：0 处未解释的跳变 / 静止段，响度 −14 LUFS 左右，真峰值 ≤ −1 dBTP，时长符合要求
- [ ] 独立评审每项 ≥ 7.5、无致命问题（或已到 3 轮并把评审表交给用户），每轮分数记进 STORYBOARD.md
- [ ] `lint.mjs` 全绿（视频和幻灯片都要跑）
- [ ] 画面里的每个数字都有出处
- [ ] 交付 mp4（+ 幻灯片的 PDF），并告诉用户怎么改：改哪个文件、改哪个常量

网页的交付清单（替换上面的视频项）：

- [ ] `fontcheck.py` 与 `webcheck.mjs` 全绿，五个宽度的截图逐张看过，6 项都 ≥ 8
- [ ] logo、公司全称、电话与品牌方正式资料一致
- [ ] 每页都有通往真正使用的入口（下载 / 登录 / 预约），成功态都有下一步
- [ ] 演示的所有条件组合用脚本跑过，演示数据标了「演示示意」
- [ ] 素材登记齐全（用途、prompt、参考图、文件名）

B-roll 的交付清单（替换上面的视频项）在 `references/broll.md` 末尾：plan.md 过目、示例文案清零、每条看过拼图或 lint 全绿、片段时长 = 台词时长、整条一套风格。
