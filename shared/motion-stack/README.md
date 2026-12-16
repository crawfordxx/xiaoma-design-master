# 动效栈：15 个开源项目的选型与接入

全部许可证已核对（见 [LICENSES.md](LICENSES.md)）：13 个 MIT 可直接商用；affectUI 的 Pro 组件、Remotion 的运行时不在开源范围，这里只收录它们的开源部分。`vendor/` 里的文件是上游 npm 包的浏览器构建原样拷贝，带各自的 LICENSE。

## 一张表选库

| 你要做的事 | 用哪个 | 为什么是它 | 文件 / 安装 |
|---|---|---|---|
| React / 网页的进出场、滚动、手势微交互 | **Motion** | gen-ui 已指定它；声明式、体积小 | `vendor/motion/motion.js`（全局 `Motion`） |
| 时间线驱动的复杂 DOM / SVG / 属性动画 | **Anime.js v5** | timeline + stagger + SVG 路径，一个库管整段编排 | `vendor/anime/anime.umd.min.js`（全局 `anime`） |
| 只要一条缓动曲线 / 数值插值，不要动画循环 | **shifty** 或 **tween.js** | 纯函数式插值，渲染器自己定时间 | `vendor/shifty/shifty.js`、`vendor/tween/tween.umd.js` |
| 实时跟手：拖拽、滚动、鼠标位置的数值平滑 | **ola** | 2 KB，按速度连续地追目标值 | `vendor/ola/ola.min.js`（全局 `Ola`） |
| 播放设计师给的 AE 动画 | **lottie-web** | 行业标准 JSON 格式 | `vendor/lottie/lottie.min.js`、`lottie_light.min.js` |
| Canvas 2D：场景图、拖拽、变换、导出 | **Konva** | 节点树 + 事件 + `toDataURL`，做编辑器首选 | `vendor/konva/konva.min.js` |
| Canvas 2D / SVG / WebGL 同一份绘制代码 | **two.js** | renderer 可切换，偏绘图 API | `vendor/two/two.min.js` |
| Canvas 帧序列导出 GIF | **gifenc** | 浏览器内编码 + 量化，不走服务器 | `vendor/gifenc/gifenc.esm.js` |
| 网页 3D（声明式 HTML 标签） | **Lume** | `<lume-box>` 这类自定义元素，GPU 渲染 | `<script src="https://cdn.lume.io/lume.min.js">` 或 `npm i lume` |
| 数学 / 几何讲解动画 | **Manim** | Python，公式、图形、坐标系一站式 | `pip install manim`（Python ≥ 3.11，需 FFmpeg） |
| 代码写视频（TS，时间轴即代码） | **Motion Canvas** | 编辑器实时预览，每帧可寻址 | `npm i @motion-canvas/core @motion-canvas/2d` + 插件 |
| AI 产品的界面（agent 树、trace、审批、聊天） | **affectUI** | 一组件一文件，零依赖，配 Agent 技能 | `skills/xiaoma-gen-ui/references/affectui/SKILL.md` |
| 让模型流式生成结构化界面 | **OpenUI** | OpenUI Lang + 多框架渲染器 | `npx @openuidev/cli@latest create --name genui-chat-app` |
| React 写视频 | **Remotion** | 生态大，但**公司超过 3 人要买许可** | 不收录；需要时用户自己 `npx remotion skills add` |

## xiaoma-studio 里的用法：一切以 `seek(t)` 为准

xiaoma-studio 的渲染器只做一件事：对每个 t 调 `window.__ms.seek(t)`，画面必须是 t 的纯函数（见 `skills/xiaoma-studio/references/code-rules.md`）。所以接入分两类：

**时间驱动型（视频可用）**：库自己不走时钟，由你在 `render(t)` 里喂数据。

```js
// shifty：纯插值，最适合给 MS.lerp 之外补复杂缓动
const v = shifty.interpolate({ x: 0, o: 0 }, { x: 320, o: 1 }, prog, 'easeOutExpo');

// tween.js：建一次，每帧 update 到当前时间
const g = new TWEEN.Group();
const state = { y: 0 };
g.add(new TWEEN.Tween(state).to({ y: 200 }, 800).easing(TWEEN.Easing.Cubic.Out));
function render(t) { g.update(t * 1000); /* 用 state.y 画 */ }

// anime / Motion：建完立刻 pause，每帧 seek 到毫秒
const a = anime({ targets: '.box', translateX: 320, duration: 800, autoplay: false });
const m = Motion.animate('.box', { x: 320 }, { duration: 0.8 });
m.pause();
function render(t) { a.seek(t * 1000); m.seek(t * 1000); }

// lottie：跳帧渲染，不用 play
const an = lottie.loadAnimation({ container, renderer: 'svg', loop: false, autoplay: false, path: 'anim.json' });
function render(t) { an.goToAndStop(t * 1000, true); }  // 第二参 true = 按时间（ms）

// Konva / two.js：每帧重画
function render(t) { rect.x(lerp(0, 320, prog)); layer.draw(); }   // Konva
function render(t) { rect.translation.set(x, y); two.update(); }    // two.js，别调 two.play()
```

**时钟驱动型（只给网页用）**：ola 按真实时间追值，Lume / Motion 的滚动与手势绑定同理。这些放在 `templates/web` 走官网 / 落地页轨道，不要塞进视频合成。

**GIF 导出**：渲染器截到的 canvas 帧直接喂 gifenc，不经 ffmpeg：

```js
import { GIFEncoder, quantize, applyPalette } from './gifenc.esm.js';
const gif = GIFEncoder();
for (const rgba of frames) {                       // 每帧 Uint8Array RGBA
  const palette = quantize(rgba, 256);
  gif.writeFrame(applyPalette(rgba, palette, 'rgb565'), w, h, { palette, delay: 1000 / fps });
}
gif.finish();
const blob = new Blob([gif.bytes()], { type: 'image/gif' });
```

## xiaoma-gen-ui 里的用法

- 动画默认 Motion，复杂编排再上 anime；affectUI 组件按 `references/affectui/SKILL.md` 的四步走（找 → 读 → 装 → 接真数据），装完跑它的 `checklist.md`。
- affectUI 只装 Free 条目（`references/affectui/references/catalog.md` 第三列写 Free / Pro）。Pro 条目的源码不在开源仓库里，要类似布局就照着截图自己写。
- OpenUI 用于"模型边生成边渲染"的场景：先用 `@openuidev/cli` 从组件库生成系统提示词，再用 `@openuidev/react-lang` 的 Renderer 渲染流。静态落地页用不上它。

## 版本钉死

| 包 | 版本 | 包 | 版本 |
|---|---|---|---|
| motion | 15.0.3 | konva | 10.14.0 |
| animejs | 5.0.1 | two.js | 0.8.26 |
| lottie-web | 5.13.0 | gifenc | 1.0.3 |
| shifty | 3.0.9 | @tweenjs/tween.js | 25.0.0 |
| ola | 1.2.2 | lume | 0.3.0-alpha.46 |
| manim（PyPI） | 0.22.1 | @motion-canvas/core | 3.17.2 |
| @openuidev/* | 1.3.0 | affectui | 提交 `b6dd82b` |

机器可读版本在 [registry.json](registry.json)。升级时同步替换 `vendor/` 文件和它的 LICENSE，并重跑 `toolkit/verify.sh`。
