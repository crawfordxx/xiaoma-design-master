# B-roll 版式与工程规则

镜头库能一套代码跑出 16 种风格 × 4 种画幅 × 任意内容，靠的是下面这些规矩。写新镜头、改旧镜头、人工排一帧，都按这里来。

## 1. 画布与安全区

设计画布固定，分辩率只改渲染缩放（`--resolution` → `render.mjs --scale`），**不要把版式按分辩率重排**。

| 画幅 | 设计画布 | 顶 | 底（字幕带） | 两侧 | 用于 |
|---|---|---|---|---|---|
| 16:9 | 1920×1080 | 68 | 168 | 80 | YouTube、B 站、课程 |
| 9:16 | 1080×1920 | 168 | 380 | 56 | 抖音、Reels、Shorts |
| 4:3 | 1440×1080 | 68 | 168 | 64 | 嵌进横向片子的画中画 |
| 3:4 | 1080×1440 | 100 | 260 | 56 | 小红书、图文转视频 |

- **底部那条永远留空**：平台字幕、剪辑软件字幕、进度条都在那里。镜头里的字和关键图形不进字幕带。
- 竖屏（9:16 / 3:4）默认**上下分栏**：内容在上，口播窗在字幕带上方（9:16 口播窗高 540，3:4 高 420），中间留 24px。
- 分辩率档：720p = 2/3、1080p = 1、2K = 4/3、4K = 2，对应 `--scale 0.6667 / 1 / 1.3333 / 2`。B-roll 一般 1080p 够用；要和 4K 口播对轨时出 4K。

## 2. 时长与节奏

- 每个镜头有**原长**（6–9 秒），时间线用 GSAP 的 paused timeline，第 0 秒就要有东西在动（0.5 秒内一定有物件入场），**不要黑场、不要渐变底标题淡入**。
- 结构固定为"**建 → 一个主运动 → 停在结果上**"：前 30% 把元素落位，中间 40% 做主运动（数字滚动、柱子长出来、连线画出来、列表逐条打勾），最后 30% 静下来让观众读完。B-roll 是给句子配的，句子说完时画面要已经是结果。
- `--duration` 对齐台词：最多加速 1.6×，否则停在结束帧。一条镜头 3–12 秒。
- 相邻镜头之间不做转场：B-roll 是剪辑软件里硬切的，硬切落在句首。

## 3. 字

- 正文、数字、英文：**Inter**（变体），中文回退苹方 / Noto Sans CJK；数字一律 `tabular-nums`。
- 大标题（`.display`，成片层开时）：**得意黑**（Smiley Sans），只用在大字花字和章节标题，正文不用。
- 等宽元信息：IBM Plex Mono。
- 字号（设计像素，16:9）：主标题 56–76、卡片标题 40–48、正文 28–34、元信息 20–24。**任何文字不小于 20px**；手机上看就是 9:16 画幅的 44px 以上才读得清，竖屏版把标题放大、把元信息砍掉。
- 一行 ≤ 12 个汉字（英文 ≤ 7 个词）；列表项 ≤ 8 个字。超了就换更短的词，不要缩字号。
- 中文按字入场（`lmWords()` 对中文逐字拆 span），英文按词；`accentLast: 2` 是最后两个字 / 词用强调色。
- 对比度：可见文字 ≥ 3:1（`engine/lint.mjs` 会查），深底上的强调色如果本身很暗（深绿、深红），`_lm-kit` 会自动混白提亮。

## 4. 颜色与表面

- 一套风格 = 一个底色 + 一个前景色 + 一个强调色 + 一个次强调色（只给图表的第二条序列用）。**不引入第三种彩色**；图表多序列用强调色的 5 级色阶（`--lm-t1 … --lm-t5`）加中性灰。
- 三类表面，由风格的 `surfaceMode` 决定，组件自动切换：
  - **玻璃**（`glass`）：半透明面板 + 顶部内侧 1px 高光 + 大而软的投影 + 背景模糊
  - **描边**（`ink-border`）：白底、2px 实线描边、`6px 6px 0` 硬阴影、无模糊（黑白描边、暖纸墨橙两套）
  - **暗面**（`3d-dark` / `grid`）：深色面板 + 1px 浅色描边 + 顶部 0.14 白高光
- 图标：1.8–2.2px 描边的线性图标（`lmIcon(name)`），放在 52px 圆角方块或"宝石"渐变方块里；不混用实心图标。
- 手机 / 窗口外壳：`phoneMockup()`、`macWindow()`，阳极氧化边框 + 岛 + 状态栏，屏幕里的内容用主题色。
- 品牌位不内置任何第三方商标：`lmBrand(name)` 按名字哈希到一枚通用图标；要放真 logo 用 `--images` 传图片。

## 5. 成片层（finish layer）

默认开。三样东西让片段像"剪过的视频"而不是网页：

1. **慢推镜**：`#cm-camera` 从 1.00 到 1.03，线性，贯穿全片；缩放原点在安全框底边中点，所以画面往上推、不会把内容推进字幕带
2. **胶片颗粒**：256px 平铺的噪点图，`soft-light` 混合，每帧换一次 `background-position`（按帧号取模，确定性）
3. **暗角**：径向渐变，暗底 34% 黑、浅底 9% 黑

关掉它只有两种情况：需要纯扁平的描边风格系列、或者要嵌进另一个合成里。

## 6. 风格覆盖与品牌色

`--style` 选 16 套之一（见 `broll-styles.md`）。要贴品牌，在生成时覆盖令牌（`builder.mjs` 的 `overrides`，或直接改生成的 `index.html` 里的 `:root` 变量）：

```css
:root { --accent: #ff6b35; --accent-ink: #ffffff; --accent-2: #2dd4bf; }
```

覆盖后必须看一次**浅底**和**深底**各一张静帧：强调色在深底上要够亮（亮度 < 0.20 会被自动混白 44%），在浅底上要够暗。

## 7. 写一个新镜头模板

镜头库分两层：`broll/shots/arch/*.mjs` 是 **archetype**（一类构图，20 个：大数字、条形、折线、环图、表格、清单、卡片网格、对比、步骤、时间线、节点流、动态文字、章节卡、转场卡、引语、应用窗、手机、文档证据、发布片场景、照片拼贴，数据约定见 `arch/PLAN.md`）；`broll/shots/<id>.mjs` 是 **preset**（选项 + 中文示例数据），507 个。要新镜头，先看能不能用现有 archetype 加一份 preset：

```js
import { build as arch } from './arch/bar-chart.mjs';
export const meta = { zh: '榜单卡', category: '图表数据', beats: ['ranking'], description: '一句话画面与动法', id: 'my-shot', group: 'bar-chart', duration: 6.8, needsPresenter: true };
export const defaults = { title: '营收前五', unit: '亿', items: [{ label: '甲', value: 120 }] };
export const OPTIONS = { mode: 'ranked', orientation: 'h', presenter: 'rounded' };
export default function build(ctx) { return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait }); }
```

确实没有合适的 archetype 才从头写一个（按下面的合约），写完同时给它配一份 preset：

一个从头写的镜头 = `broll/shots/<id>.mjs` 一个文件，三段：

```js
import { lmCSS, lmIcon, lmWords, esc } from './_lm-kit.mjs';
import { presenterBox, resolveIn, landIn, popIn } from './_visual-kit.mjs';

export const meta = {
  zh: '中文镜头名', category: '口播叠加',            // 7 类之一
  beats: ['number', 'contrast'],                     // 1–2 个句型，planner 靠它选
  description: '一句话画面与动法',
  id: 'my-shot', nameEn: 'My Shot', group: 'cards',
  duration: 6.5,                                     // 原长
  needsPresenter: true,                              // 有口播窗
  // needsMatte: true,                               // 标题在人后面，需要抠像
  defaultStyle: 'frosted-white',                     // 可选
};

export const defaults = {                            // 示例内容 = 字段说明书，会被 --schema 打印
  title: '示例标题',
  items: [{ label: '第一项', value: '42%' }],
};

export default function build({ data: raw = {}, esc: e = esc, theme = {}, width: W = 1920, height: H = 1080, portrait, safe, split, media, poster, images, frame }) {
  const d = { ...defaults, ...(raw || {}) };
  const P = portrait ?? (H > W);
  const S = safe || (P ? { top: 168, bottom: 380, side: 56 } : { top: 68, bottom: 168, side: 80 });
  // …算几何、拼 html / css / js…
  return { duration: 6.5, html, css: lmCSS(theme) + css, js, noAutocentre: true };
}
```

合约（builder 会检查）：

- `build(ctx)` 必须返回 `{ html, css, js, duration }`；`js` 是往全局 `tl`（GSAP paused timeline）上追加的语句字符串
- **确定性**：只有 `tl.from / to / fromTo`，没有 `setTimeout`、`requestAnimationFrame`、`Math.random()`、CSS transition / animation；随机用 `gsap.utils.seededRandom` 或按索引取模
- **不要给会被缩放 / 位移的层加 `will-change: transform`**：Chromium 会按光栅缓存出图，乱序 seek（lint 的确定性检查、拼图）会出现 0.2–4% 的像素差；成片层的慢推镜层就不加，每帧重新光栅反而一致
- 每个元素入场前是 `opacity: 0`（CSS 里写死），入场用 `tl.fromTo`，这样 seek 到任意时刻都对
- 用户内容一律 `esc()`；列表按 `d.items` 真实长度渲染，空数组回退 `defaults`
- 竖屏：`P` 为真时重排（上下分栏，`split.presenterTop` 是口播窗顶边）；横屏用 `S.side` 内的区域
- 口播窗用 `presenterBox({ media, poster, width, height, pos: frame(w, h), radius })`，`frame()` 按脸部焦点算 `object-position`
- 图解类直接用 `_film-diagram-kit.mjs` 的 `filmKit(ctx)`：`text / box / glyph / paper / path / draw / reveal`，坐标全部相对画布并在安全区内
- 结尾 `tl.to({}, {duration: .01}, duration - .01)` 把时间线撑到原长

写完三步验证：

```bash
node broll/scripts/create.mjs --schema my-shot
node broll/scripts/create.mjs --shot my-shot --out /tmp/x --sheet /tmp/x/sheet.jpg        # 看拼图
node broll/scripts/create.mjs --shot my-shot --out /tmp/x --aspect 9:16 --stills 5.9 --dir /tmp/x/p   # 竖屏结束帧
node broll/scripts/create.mjs --shot my-shot --out /tmp/x --lint                          # 确定性 / 对比度 / 重叠
```

再换两套反差最大的风格（`pure-bw` 浅底描边、`pitch-neon-lime` 深底）各看一张结束帧，字都能读才算过。

### 组件速查

| 要做的东西 | 用 |
|---|---|
| 玻璃面板 / 卡片 | `.lm-panel` `.lm-card`（CSS 变量自动按风格切换） |
| 顶部胶囊标签 + 宝石图标 | `lmEyebrow('rocket', '标签')` |
| 圆角方块图标 | `<span class="lm-ib is-acc">${lmIcon('check')}</span>` |
| CTA 按钮 | `.lm-cta` |
| 主按钮式光标 | `lmCursor('cur')`，`tl.to('#cur', {x, y, duration, ease})` |
| 手机 | `phoneMockup({ body })` 或 `.lm-phone > .lm-phone-scr + .lm-island` |
| 浏览器窗口 | `macWindow({ url, body })` |
| 文档 / 论文卡 | `paperClip({ masthead, headline, lines, highlightIdx })` |
| 印章标签 | `stampTag({ text: '已验证', tone: 'pos' })` |
| 入场动效 | `resolveIn(sel, at)` 标题从模糊里显出；`landIn(sel, at)` 卡片带透视落地；`popIn(sel, at)` 小元素回弹 |
| 数字滚动 | `_evidence-kit.mjs` 的 `counter(id, value, start, dur, { digits, prefix, suffix })`，HTML 里放 `<span id="id">0</span>` |
| 连线画出 | `_film-diagram-kit` 的 `draw('path-id', at)`，路径带 `pathLength="1"` |
| 图片 / 视频槽位 | `slotMedia(src, { key })`，视频会自动获得时间属性；缺图时留回退，不要用色块假扮照片 |

## 8. 常见翻车

- **示例文案没换**：生成命令会提示哪些字段还是示例值，一条都不能留
- **列表凑数**：句子说三点，镜头给了五条；按真实条数
- **数字没出处**：B-roll 把数字放大了，错的也放大了；查不到来源就不写具体数字
- **一行太长缩字号**：缩到 20px 以下手机上就看不清；换短词或拆两句
- **全屏卡片连着来**：三句以上没出现人，观众忘了谁在讲；中间插口播窗镜头
- **一套视频两套风格**：系列感来自同一套风格；要区分章节用章节卡，不用换风格
- **`--duration` 硬塞**：句子 3 秒、镜头原长 9 秒，1.6× 也放不下，提示会出现；换短镜头
- **seek 乱序结果不同**：一定是哪里用了 `setTimeout` / 随机数 / CSS transition；`lint.mjs` 会指出时刻
