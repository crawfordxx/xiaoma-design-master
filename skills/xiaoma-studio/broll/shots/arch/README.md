# archetype 写法（给写镜头模板的人）

一个 archetype = 一类构图（例如"大数字计数""横条排名""口播旁清单"）。镜头 preset 只是 `archetype + 选项 + 中文示例数据`。
所有 archetype 放 `broll/shots/arch/`，文件名不带下划线；`_layout.mjs` 是共用积木。

## 合约

```js
import { layout, wrap, header, headerJS, baseCSS, countUp, esc, icon, num, fmt, lmCSS, lmIcon, lmWords, presenterBox, macWindow, phoneMockup, resolveIn, landIn, popIn, words, slotMedia } from './_layout.mjs';

export function build(ctx, o) {
  // ctx: { data, media, poster, images, esc, theme, style, aspect, width, height, portrait, safe, split, frame }
  // o:    { ...OPTIONS, data: 合并后的内容, P: 竖屏?, duration }
  const L = layout(ctx, o);             // 口播窗模式 → 内容区 L.box{x,y,w,h}、L.pres（口播窗 HTML）、L.P/L.T/L.B/L.X/L.W/L.H
  const d = o.data || {};               // 内容；缺字段时回退到你的示例
  // …拼 inner（相对内容区的绝对定位 HTML）、css、js（往全局 tl 追加的 GSAP 语句字符串）…
  return wrap(ctx, L, inner, css, js, o.duration || 6.6);   // wrap 负责：根节点、主题变量、口播窗入场、noAutocentre
}
```

- 返回值必须含 `html / css / js / duration`；`js` 里只能用全局 `tl`（GSAP paused timeline）：`tl.fromTo / tl.to / tl.from`，没有 setTimeout / 随机数 / CSS transition
- 元素初始态写在 CSS 或行内（`opacity:0`），入场用 `tl.fromTo`；结束前留 30% 时间静止（B-roll 要停在结果上）
- 所有文字 `esc()`；数字滚动用 `countUp(id, value, at, {digits, prefix, suffix})`；列表按真实长度渲染，空数组回退示例
- 横屏用 `L.box`，竖屏（`L.P`）重排：上下堆叠、字号放大、元信息砍掉；底部字幕带已由 `layout` 避开，不要再往 `L.B` 以下画
- 口播窗由 `o.presenter` 选：`none | circle | rounded | corner | phone | left-strip | right-strip | vertical | dual | split`；没有口播素材时 layout 自动退成 none
- 颜色只用令牌：`var(--accent)` `var(--accent-2)` `var(--ink)` `var(--canvas-ink)` `var(--muted)` `var(--rule)` `var(--pos)` `var(--neg)` `var(--warn)` `var(--lm-card-acc)` `var(--lm-canvas-acc)` `var(--lm-soft)` `var(--surface)`；表面用 `.ar-panel`（玻璃大面板）`.ar-card`（卡片）`.lm-pill`（胶囊）；图标 `icon(name, size)`
- 文字最小 22px（设计像素），标题 56–72，大数字 96–260；一行 ≤ 12 个汉字

## 选项约定（preset 会传）

- `style` / `mode` / `variant`：同一 archetype 的子样式，用简短英文枚举
- `presenter`：口播窗模式
- `highlight`：要强调的下标（-1 = 不强调）
- `values`：是否显示数值
- `duration`：原长（秒），默认 6.4–7

## 自测（必做，横竖各一张，有 / 无口播素材各一张）

```bash
node broll/scripts/try.mjs <arch> '{"style":"x","presenter":"rounded"}' '{"title":"示例","items":[...]}' --poster /tmp/broll-test/presenter.jpg
node broll/scripts/try.mjs <arch> '{"style":"x","presenter":"rounded"}' '{...}' --aspect 9:16 --poster /tmp/broll-test/presenter.jpg
```

打印出的 jpg 用 read_image 看：字不互相压、不出框、不进字幕带、没有空卡、竖屏重排合理。再换两套反差大的风格各看一张：在 options 里传不了 style 时，用 `--out` 配合 `create.mjs --style pure-bw / pitch-neon-lime` 手工生成一次。
