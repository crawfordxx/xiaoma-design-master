# 网页动效系统：令牌、配方与禁令

适用于官网 / 落地页 / 作品集 / 电商 / 工具站。核心原则：**只动 `transform` / `opacity`**（手风琴加 `grid-template-rows`，折线加 `stroke-dashoffset`），从不动 width / height / top / left；无 JS 时内容全部可见；`prefers-reduced-motion` 下一切瞬时完成。

## 1. 令牌（写进 tokens，全站只用这几个值）

```css
:root {
  --ease-out: cubic-bezier(.22, 1, .36, 1);      /* 入场 / reveal / hover / 弹出 */
  --ease-press: cubic-bezier(.23, 1, .32, 1);    /* 按压回弹 */
  --ease-in-out: cubic-bezier(.77, 0, .175, 1);  /* 加载扫条、FLIP 移动 */
  --ease-drawer: cubic-bezier(.32, .72, 0, 1);   /* 抽屉、sheet */
  --d-press: 140ms;    /* 按压、颜色、边框 */
  --d-fast: 180–220ms; /* hover、小状态、菜单、tabs、开关 */
  --d-base: 260–280ms; /* 箭头、下划线、手风琴、toast、sheet */
  --d-route: 300–480ms;/* 页面切换淡入 */
  --d-reveal: 640–700ms;/* 滚动 reveal */
  --d-drawer: 420–460ms;
  --stagger: 60–80ms;  /* 列表项错峰（hero 文案 40–60ms，字母 28ms） */
}
```

React + Motion 的对应：reveal 用 `whileInView` + `viewport={{ once: true, margin: '0px 0px -6% 0px' }}`，缓动传 `cubicBezier(.22,1,.36,1)`，并读 `useReducedMotion()`；路由切换用 `AnimatePresence` 的 `mode="wait"`。

## 2. 守卫：无 JS 也能看见

- `<head>` 里一行脚本给 `<html>` 加 `js` 类；**起始态（opacity 0 / 位移）只写在 `.js` 下**。没有 JS 时所有 `.reveal` 可见
- 首屏不等滚动：hero 入场在加载后 0–900ms 内完成；视口内 96% 的 reveal 元素渲染后立即显示；400ms（或 1.2s）后安全网把首屏全部显示；`beforeprint` 全部显示
- 筛选 / 搜索后新渲染的卡片不用 reveal（或用更短的 fade-up），否则会出现"隐形卡"

## 3. 配方

### Hero 入场（≤ 900ms）
- 文案逐元素上移 10–14px + 淡入，每元素 480–620ms，从 40ms 起每 60ms 一个（eyebrow → H1 → 短句 → CTA）
- 展示词按字母升 0.3em + 倾斜 2°，560ms，28ms 错峰（只给大标题，正文不做）
- 人物 / 产品框：`scale(1.015 → 1)` 淡入 720–760ms，或上移 14px 700ms，延迟 100–120ms
- 整体不超过 0.9s；不要 blur-in、弹跳、视差

### 滚动 reveal
- `opacity 0 → 1` + `translateY(14–20px) → 0`，640–700ms，`--ease-out`；同行卡片 60–80ms 错峰
- IntersectionObserver：`threshold` 0.06–0.12，`rootMargin: '0px 0px -6% 0px'`，进入一次即 `unobserve`；没有 IO 就直接加 `.in`
- 横向滚动容器整体 reveal，不逐项

### 路由 / 页面切换
- 旧页淡出 + 上移 6px 140–170ms → 换页 → 滚到顶 → 新页淡入 + 上移 10px 300–480ms；焦点移到页面 h1（无可见焦点环），更新 `document.title` 与导航 `aria-current`
- 前进后退都要能渲染（`popstate` + `hashchange`）

### hover / 按压（位移类只在 `@media (hover:hover) and (pointer:fine)`）
- 卡片抬 2–6px + 边框或阴影加深，160–280ms；海报 hover 抬 6px 换更深的阴影 + 画作 `scale 1.03`（1.1s）
- 按钮箭头移 3px；文字链接下划线向右擦除；服务行 / 索引行标题右移 8px；工具瓦片抬 3px 倾斜 −5°
- `:active` 按压缩放 .97–.99（`--ease-press` 140ms）；主按钮 hover 外圈 `0 0 0 4px` 强调色 14%
- 图片 hover `scale 1.03–1.045`（800–900ms）；心形填充 420ms；手风琴 plus 旋转 45°，面板 `grid-template-rows 0fr → 1fr` 360ms

### 商业反馈
- 购物袋计数 `scale 1 → 1.28 → 1` 360ms；"加入购物袋"按钮 spinner 450ms 后变绿勾 1.5s；删除行滑出 16px 260ms；免运费条 `scaleX`
- 表单：loading → success 勾 `scale .6 → 1` 500ms；toast 升 10–16px 280–320ms，停 2.2–3.6s

### 数字与图表
- 数字 count-up 1.1–1.2s，`easeOutCubic`（`1 − (1 − k)³`），元素 60% 可见才开始；reduced 直接写终值
- 折线 `stroke-dashoffset` 画入 1.1s；进度条 `scaleX` 从 5–20% 长出 800ms，70ms 错峰

### 跑马灯（全站至多一条）
- `translateX` 线性 46–48s 无限循环，hover `animation-play-state: paused`，两侧 12% mask 渐隐；内容至少 ≥ 6 项否则删掉这段
- reduced：停住并 `flex-wrap` 成静态行（隐藏 `aria-hidden` 的复制组），去 mask

### 自动演示（产品 tabs / 看板）
- 视图指示条是真实 `tablist`，激活条 `scaleX 0 → 1`，每步 6.4–7.8s，**只跑一轮**后停在默认视图
- 暂停条件：指针悬停、焦点在组件内、组件离屏（IO threshold .35）、文档隐藏；**用户点了任何 tab 即永久停止自动推进**
- 产品内一次性事件：卡片可见 2.6s 后 FLIP 820ms 从"待办"移到"进行中"，兄弟重排 520ms；app 内 toast 3.4s

### 抽屉 / 对话框
- 右侧滑入 420ms `--ease-drawer` + scrim 淡入；底部 sheet 上滑；关闭原路返回；焦点 trap + Esc + 返回焦点

## 4. 减少动效（必须做）

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; transition-delay: 0ms !important; }
  .reveal, .hero-in { opacity: 1 !important; transform: none !important; }
}
```
JS 侧：`matchMedia('(prefers-reduced-motion: reduce)')` 为真时跳过 count-up、自动推进、卡片移动、WAAPI；颜色 / 透明度反馈保留；滚动用 `behavior: 'auto'`。

## 5. 禁令

- 禁：文字 blur-in、弹跳缓动（UI 上）、阅读内容视差、光标跟随、自动轮播（跑马灯至多一条）
- 禁：把 reveal 目标长期留在 `opacity: 0`（脚本渲染的内容不再套 reveal）
- 禁：用滚动位置拖住内容（scroll-jacking）、`body.style.overflow = 'hidden'` 锁滚动、`max-height: 999px` 过渡
- 禁：动 width / height / top / left / margin；逐帧读布局（scroll 监听 `{ passive: true }`）
- 禁：一屏多个主动画事件；每个动画要说得出目的（引导注意 / 反馈 / 空间连续）

## 6. 自检

1. 关掉 JS 刷新：内容全部可见、首屏完整
2. 开"减少动效"：一切瞬时、没有隐藏内容、跑马灯静止
3. 慢速滚动：reveal 在元素进入 94% 视口时触发一次，不重复
4. 点每个 tab / 筛选 / 加购：反馈都在 300ms 内开始，toast 有 `aria-live`
5. 切路由：淡出到顶、焦点到 h1、前进后退可用
6. Performance 面板：动画期间没有 Layout / Paint 大块（只有 Composite）
