---
name: xiaoma-replicate
version: 0.1.0
description: 爆款视频复刻（逐镜复刻 / 翻拍 / 换人换景换商品换画风）：把参考视频拆成逐镜合同——本地 FFmpeg 找候选切点、抽帧联系表、切点逐帧细查、每镜首中尾参考帧；Agent 看图写分镜并等用户确认；再用原片当参考视频做「整段参考替换」，或在不支持参考视频时「先出替换关键帧、再逐镜出视频」；最后按原片帧率整数帧回拼、出左右分屏、逐秒看板和对比 GIF，机器验收硬切 0 帧。TVC、电商带货、漫剧、电影片段、舞蹈、美食探店、文旅宣传、变装都适用。当用户说「复刻这个视频」「爆款复刻」「照这个视频做一条同款」「1:1 翻拍」「换成我的产品/人物/场景」「逐帧复刻」「视频同款」「把这段换个画风」「拆这个视频的分镜再重做」时使用，即使没提到 Skill。不要降级成只写一段提示词。
triggers: [视频复刻, 爆款复刻, 逐帧复刻, 1:1复刻, 翻拍, 做同款, 视频同款, 换人换景, 换成我的产品, 换画风, 原片对比, remake video, replicate video]
group: video
requires: gen
---

# 爆款视频复刻

把参考视频变成一份**可验收的逐镜合同**，只改用户允许改的层（人物、商品、场景、画风、文案、音色），其余尽量继承原片：镜头顺序、切点、景别、构图、运镜、动作节点、节奏。

分工：**有唯一正确答案的步骤用脚本做**（探测、切点、抽帧、帧换算、回拼、帧数核对、GIF）；**判断交给模型**（哪些是真硬切、每镜在演什么、像不像）。

下文 `S=<本技能目录>`。本地工具 `python3 $S/scripts/replicate.py <子命令>`（简写 `xr`），生成一律走 `$S/toolkit/gen`。依赖：Python 3.9+、FFmpeg 5.1+（`ffmpeg`/`ffprobe` 在 PATH，或用 `XR_FFMPEG`/`XR_FFPROBE` 指定）。首次使用先跑 `python3 $S/scripts/selftest.py`。

## 两种模式

| 模式 | 适用 | 产出 |
|---|---|---|
| **严格复刻**（默认） | 自有/已授权原片；要求镜头、切点、动作对得上 | 逐镜合同 + 生成 + 按帧回拼 + 验收报告 + 对比 GIF |
| **结构借鉴** | 第三方爆款要公开发布；或只想要「同款感觉」 | 只借节奏、镜头功能和转化结构，重写脚本与表演，不做可识别的复制品 |

权利不明时可以做拆解和内部样片，但不说「可公开发布」。

## 工具速查

| 子命令 | 作用 |
|---|---|
| `xr probe 原片` | 帧率（有理数）、总帧数、尺寸、音轨、是否疑似变帧率 |
| `xr cuts 原片 [--start --end --threshold 0.08] [--out cuts.json]` | 候选切点（原片绝对秒 + 帧号 + 分数）与候选镜头 |
| `xr sheet 原片 --out 01-拆解/sheet.jpg [--start --end --limit 15]` | 抽帧联系表 + 同名 .json（时间戳按从左到右、从上到下） |
| `xr around 原片 --at 4.84 --out x.jpg [--window 0.5] [--step 0.1]` | 切点/接缝前后细查，默认逐帧 |
| `xr clip 原片 --start a --end b [--mute] --out x.mp4` | 按帧截取原片区间：带声版做复刻底本，去声版做参考视频 |
| `xr init 原片 [--start --end] --ratio 9:16 --out storyboard.json` | 由候选切点生成分镜骨架 |
| `xr check storyboard.json [--compose] [--min 4 --max 15 --price-per-second p]` | 校验连续性/路线/素材；给模型时长范围就输出生成计划与估价 |
| `xr refs storyboard.json --out 02-参考/shots` | 每镜首、中、尾原片参考帧（半开区间，尾帧属于本镜） |
| `xr align storyboard.json --clip 04-生成/final.mp4 [--cuts a,b]` | 整段生成后按镜校准：对齐生成片切点，写回每镜 clipOffset/clipEnd（每镜微调速度） |
| `xr compose storyboard.json --out 05-成片/final-nosub.mp4 [--audio source\|none\|文件]` | 按原片帧率整数帧回拼无字底片，帧数不符直接报错 |
| `xr captions storyboard.json --out final.srt [--burn final-nosub.mp4 --burn-out final-sub.mp4]` | 导出字幕；烧录需要带 libass 的 FFmpeg |
| `xr sbs storyboard.json --result final-nosub.mp4 --out 05-成片/sbs.mp4` | 原片｜复刻 左右同步分屏 |
| `xr board sbs.mp4 --out 06-质检/board [--interval 0.5]` | 关键帧看板（分屏抽帧，一格 = 左原片右复刻） |
| `xr verify storyboard.json --result final-nosub.mp4` | 机器验收：帧率、总帧数、尺寸、音轨、每个硬切 0 帧误差 |
| `xr gif sbs.mp4 --out 07-gif/compare.gif [--max-mb 3.5]` | 分屏转对比 GIF，超体积自动缩小 |

所有输出都是 JSON，图片旁有同名 .json 记录时间码。

## 开工前四道闸门

1. **权利**：记录原片来源、权利人、用途。未授权的第三方作品要公开发布 → 结构借鉴模式。不做未经许可的真人脸、声音代言。
2. **商品真实**：换成用户商品时，请用户上传自己实物的三视图（正面、侧面或 45°、背面）；会旋转、开盖、看底部的，升级六视图或 360°。不让模型重画 Logo、包装文字、关键结构；功效类镜头用真实实拍，路线标 `source`。
3. **成本**：付费生成前列出生成次数、时长、单价、重试预算和总额（`xr check --min --max --price-per-second`）。**必停点：用户确认金额。**
4. **生成能力**：`$S/toolkit/gen models --cap video` 看当前配置了哪些视频模型，确认有没有支持参考视频的模型，决定走路线 A 还是 B。没有的话，在 `toolkit/providers.toml` 里给 async-video 协议的 provider 登记一个支持参考视频的模型（toolkit 不负责上传本地文件，参考素材要先拿到公网 URL 或平台素材 ID）。能力不够时照常完成拆解、合同和提示词，停在「等待配置生成能力」，不虚构调用结果。

选品和合规评分读 [references/applicability-research.md](references/applicability-research.md)；合同模板读 [references/workflow-contracts.md](references/workflow-contracts.md)。

## 流程

项目目录按 `00-原片/ 01-拆解/ 02-参考/ 03-提示词/ 04-生成/ 05-成片/ 06-质检/ 07-gif/` 组织，`storyboard.json` 放项目根目录，路径相对它写。

### 1. 封存原片
- 本地文件复制进 `00-原片/`；授权链接用 `yt-dlp` 下载原画质。
- `xr probe`。`variableFrameRate: true` 时先转恒定帧率：`ffmpeg -i in.mp4 -fps_mode cfr -r <fps> -c:v libx264 -crf 16 -c:a copy raw-cfr.mp4`。
- 和用户确认复刻区间（路线 A 单次 ≤15 秒）和要换什么，然后切出本次底本：
  `xr clip raw.mp4 --start a --end b --out 00-原片/source.mp4`（带声）和 `xr clip raw.mp4 --start a --end b --mute --out 00-原片/ref-muted.mp4`（去声参考）。之后所有步骤都对 `source.mp4` 做，时间从 0 起。

### 2. 取证据（本地，零成本）
1. `xr sheet` 出联系表，用读图能力打开，按 `timestamps` 对应画面。
2. `xr cuts` 看候选切点。**候选不等于硬切**：闪白、火光电光、字卡、字幕变化、快速运动都会触发。
3. 每组密集切点都 `xr around --at <切点>` 逐帧看，确认「最后一帧旧镜」和「第一帧新镜」。
4. 有台词时做 ASR（环境里有 whisper 类工具就用），对照字幕帧校正错字和说话人。

### 3. 写分镜，等用户确认
1. `xr init source.mp4 --out storyboard.json` 生成骨架，然后编辑（字段见 [references/storyboard-schema.md](references/storyboard-schema.md)）：
   - 合并假切点、补漏切点；镜头首尾相接，不留空隙。
   - `observations`：看得见、可复核的事实（主体位置、景别、动作、视线、光线、画面文字）。关键表演写「起始姿势 → 动作转折 → 结束姿势」并标时码。
   - `direction`：这一镜保留什么、替换成什么。
   - `route`：`generate` 生成 · `source` 保留原片像素（真实商品证明）· `graphics` 纯字卡底色 · `reuse` 复用已生成素材的另一段。
   - `captions`：原片字幕/花字的文字和时间，后期做成独立文字层，**不让模型画字**。
   - `summary`：给用户看的替换方案，短句。
2. `xr check storyboard.json` 必须 `pass: true`。
3. **必停点**：把 summary 和逐镜表给用户确认，确认前不调用付费生成。

### 4. 准备替换素材
- 新人物：白底全身或半身图（`$S/toolkit/gen image --prompt … --ratio 2:3 --tier final`）。新商品：用户实物三视图优先。换画风：把原片一帧（`xr refs` 取）改成目标画风，当风格参考图。
- **打开图片看图核对**，不对就改提示词重出。一张参考图只承担一种职责，不要让「正确商品 + 错误人物」出现在同一张参考里。
- 参考素材要给生成接口的是**公网 URL 或平台素材 ID**；本地文件按所用平台的上传方式取 URL。很多平台要求**含人脸的素材（真人、虚拟人、写实动漫脸）先过素材审核**拿到 ID，原片当参考视频时同样要先过审。

### 5A. 路线 A：整段参考替换（首选）
条件：所选视频模型支持参考视频，本次区间 ≤15 秒。实测最贴原片：镜头切换时机、机位、动作逐拍都能跟住。

1. 草稿（`--tier draft`）：
   ```bash
   $S/toolkit/gen video --tier draft --model <支持参考视频的模型> \
     --ref-video <原片去声参考的 URL 或素材 ID> --ref <新主体参考图> [--ref <第二张>] \
     --ref-mode reference --duration <区间秒数取整> --ratio <原片画幅> \
     --prompt "将视频1中的<原主体>替换为图1中的<新主体>（外观要点……），保持视频1的每个镜头切换时机、机位、构图、运镜、动作和节奏完全不变；<逐镜替换要点>；画面中不要出现任何文字、字幕、水印、Logo" \
     --out 04-生成/draft.mp4
   ```
   提示词具体、原创，不写品牌名、真人姓名、影视作品名（平台有版权审核）。
2. 接入分镜：`xr align storyboard.json --clip 04-生成/draft.mp4`——在生成片里找硬切，按顺序对应分镜，写回每镜 `clip`/`clipOffset`/`clipEnd`，每镜各自微调速度对齐原片帧数（默认 ±15%，分镜顶层 `maxRetime` 可放宽到 0.3）。转圈、闪光让检测误报时，先 `xr around` 看生成片，再 `--cuts 0.75,7.79` 手动给出切点。然后 `xr compose → xr sbs → xr board`，**打开看板逐格核对**。
3. 方向对了换 `--tier final`（同样参数）出 `04-生成/final.mp4`，再 align 一次。个别镜头跑偏（主体没换、产品被改、构图不对）时，**只重做那一镜**：`xr clip --mute` 截这一镜的原片当参考视频，只给需要的参考图，生成后在分镜里把这一镜的 `clip`/`clipOffset`/`clipEnd` 指向新素材。

实测要点：
- 整段生成常比参考片略短（1–3%）、切点早几帧——这正是 align 要解决的，不要用补帧或整体拉伸糊过去。
- 写「替换」时部分模型按「视频编辑」处理：时长、画幅参数要按平台要求改成跟随参考片，且编辑式会把原片的**字幕、水印**一起画进来。原片带字幕/水印时，改用「参考视频1的……生成……」写法；先抹掉再送参考往往会把抹痕也画出来。
- 便宜档在编辑式下常常换不掉大特写的脸，终版档才换得掉；不要拿便宜档的失败否定路线。
- 原片过不了素材审核（常见提示：涉及版权）时，换一段画面里人物不那么醒目的区间，或改走路线 B。
- 10 秒里超过 6–8 个硬切的密集快切，整段生成容易乱序，直接走路线 B。
- 参考图不要放「产品摆在桌上」这类构图很强的场景图：模型会把手持镜头改成静物。场景图只用于没有主体动作的镜头。

### 5B. 路线 B：逐镜关键帧（无参考视频能力 / 区间超长 / 原片过不了审）
1. `xr refs` 取每镜首、中、尾原片帧——它们是构图、光线、动作的**证据**，不是新身份。
2. 每个不同机位：用「原片参考帧 + 新主体图」生成**替换关键帧**（`gen image --ref …`），看图核对景别、主体位置、光线、商品大小和手部关系；不对就改关键帧，不花钱生成整段。不要把白底肖像当场景首帧。
3. `xr check --min <模型最短> --max <模型最长>` 算每镜生成时长：短于下限的生成下限再裁；长于上限的拆成生成段。
4. **每个硬切镜单独生成**（`gen video --ref <替换关键帧> --ref-mode first-frame --duration …`），提示词按 [references/generation-guide.md](references/generation-guide.md) 写逐镜时间线。只有同机位连续表演才共用一段素材（`reuse` + `clipOffset`）。不要用轻微放大冒充切镜。

两条路线通用：每次提交记下任务号和费用；**超时或结果不明时不自动重发**，先查原任务；不合格只重生那一镜。

### 6. 按帧回拼
- `xr check --compose` 通过后 `xr compose`：每镜按原片帧率换算成整数帧，统一尺寸后硬拼；`graphics` 只出底色，`source` 取原片像素；默认带原片同区间音轨（口型跟原片走时正好对上；`--audio none` 或换配音文件）。
- 素材不够长直接报错——重生成更长的，不用黑帧、静帧或重复素材补齐。
- 字幕：`xr captions` 导出 SRT 进剪辑软件做字幕花字层（或 `--burn`）。保留无字底片。

### 7. 三层验收
1. **机器硬门槛**：`xr verify`。帧率、总帧数、尺寸、音轨、每个硬切 0 帧误差；`extraDetected` 里的多余切点用 `xr around` 看是闪光还是穿帮。
2. **关键帧语义**：`xr sbs` + `xr board`，逐格对比景别、主体位置、动作相位、手势、表情、视线、运镜方向、商品状态。通过率 = 通过格 / 全部格，不挑最像的；默认目标 ≥90%。
3. **接缝细审**：对成片每个切点 `xr around 成片 --at <秒>`，看新镜段首有没有带上一镜的残影。
有台词时对成片再做一次 ASR，逐句核对文字和说话人。

### 8. 交付
- `05-成片/final-nosub.mp4`、`final.srt`、`05-成片/sbs.mp4`、`06-质检/` 看板、`07-gif/compare.gif`（`xr gif`）、`storyboard.json`、`*.verify.json`、`06-质检/验收报告.md`（模板见 workflow-contracts.md）。
- 汇报顺序：成片与分屏 → 机器验收（帧数、硬切误差）→ 看板通过率与未通过的具体时间和差异 → 保留的真实商品镜头与 AI 改动范围 → 实际模型、任务号、重试次数、费用 → 发布前待办（权利、商品真实性、AI 生成标识）。没验证过的如实说没验证。

## 不要做的事

- 不把候选切点直接当硬切，不用均匀抽样判断快切。
- 不在用户确认分镜和金额前付费生成。
- 不让一条长视频一次自由生成后硬对齐多个错镜头（路线 A 也要逐格验收）。
- 不把上一轮生成的画面当原片参考。
- 不用黑帧、静帧、重复素材凑时长；不用放大冒充切镜。
- 不让模型画字幕、Logo、包装文字。
- 不重生已经通过的镜头；超时不自动重发。
- 不把未授权第三方作品的可识别复制品当成可商用素材。
- 写完计划就停（「接下来开始制作」）不算完成：用户确认后要一直做到成片回存或遇到具体阻塞。
