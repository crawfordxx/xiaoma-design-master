# 材质滤镜配方

纸片、牛皮纸、黏土、毛毡、半调网点、剪刀白边，这些质感用一条按比例缩放的 SVG 滤镜链 + 分层阴影 + 纸面覆盖层就够了。下面的代码都能直接抄进项目。数值取自动效参考里的实测值；参考里没给数值、由本文件定的默认值（牛皮纸底色、网点间距、纸面不匀渐变的位置）标了「默认」，按画面调。

和风格卡的对应：16 纸片剪贴故事用纸张 / 牛皮纸 / 剪刀白边 / 纸面覆盖层 / `--t`，17 毛绒几何角色用毛毡 / 阴影分层，09 拼贴剪贴用半调网点 / 剪刀白边，01 逐帧手绘的纸纹底用纸面覆盖层。

## 先懂 k：屏幕像素 ÷ SVG 单位

同一个道具有大有小，纸边的毛刺和纤维颗粒却必须一样大。做法是链里所有频率和位移都除以 `k`（`k` = 道具在屏幕上的像素数 ÷ 它 `viewBox` 的单位数）：道具 `viewBox="0 0 200 240"` 渲染成 300 px 高，`k = 300 / 240 = 1.25`，链里的 `0.028` 写成 `0.028 / 1.25 = 0.0224`，`3.4` 写成 `3.4 / 1.25 = 2.72`。

- 下面的 `<filter>` 都按 `k = 1` 写；实际项目给常用尺寸各生成一份（`k = 1 / 2 / 4`），道具按自己的渲染倍数选。
- 相机缩放不用管：颗粒跟着画面一起放大，和实拍一张纸片一致。
- 所有滤镜统一 `x="-6%" y="-6%" width="112%" height="112%"`（给位移和阴影留边）和 `color-interpolation-filters="sRGB"`。
- 放滤镜的 `<svg>` 用 `width="0" height="0" style="position:absolute"` 藏起来，不要 `display: none`。

## 纸张（卡纸片）

两层：`paper-flat` 只做手剪抖边，给薄纸片；`paper-card` 加一点膨起（relief 0.5）和淡纤维（tex 0.2），给厚卡纸、纸条、纸卡。

```svg
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <!-- 薄纸片：低频噪声把边缘推开 3.4 px（手剪抖边），再柔化 0.55 px -->
    <filter id="paper-flat" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="7" result="wob"/>
      <feDisplacementMap in="SourceGraphic" in2="wob" scale="3.4" xChannelSelector="R" yChannelSelector="G" result="cut"/>
      <feGaussianBlur in="cut" stdDeviation="0.55"/>
    </filter>

    <!-- 厚卡纸：抖边 2.8 → 用形状的 alpha 当高度图、左上打光做膨起（surfaceScale = 4 × relief 0.5）→ 叠纤维噪声 -->
    <filter id="paper-card" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="7" result="wob"/>
      <feDisplacementMap in="SourceGraphic" in2="wob" scale="2.8" xChannelSelector="R" yChannelSelector="G" result="cut"/>
      <feGaussianBlur in="cut" stdDeviation="0.55" result="soft"/>
      <feGaussianBlur in="cut" stdDeviation="5" result="h"/>
      <feDiffuseLighting in="h" surfaceScale="2" lighting-color="#fff" result="lit">
        <feDistantLight azimuth="225" elevation="60"/>
      </feDiffuseLighting>
      <feComposite in="lit" in2="soft" operator="arithmetic" k1="1.155" k2="0" k3="0" k4="0" result="bump"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="3" seed="11" result="fibre"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.009 0.016" numOctaves="3" seed="13" result="blotch"/>
      <feComposite in="fibre" in2="blotch" operator="arithmetic" k1="0" k2="0.5" k3="0.5" k4="0" result="noise"/>
      <feColorMatrix in="noise" type="saturate" values="0" result="noiseG"/>
      <feComposite in="bump" in2="noiseG" operator="arithmetic" k1="0" k2="1" k3="0.2" k4="-0.1" result="textured"/>
      <feComposite in="textured" in2="soft" operator="in"/>
    </filter>
  </defs>
</svg>
```

链里每一步在做什么：`feTurbulence(0.028)` 是大块的噪声，拿它当位移图，边缘就被推开成手剪的毛边；`feGaussianBlur(5)` 把形状的 alpha 模成一座小山，`feDiffuseLighting` 从方位 225°、仰角 60°（屏幕左上）打光，平面处亮度是 `sin 60° = 0.866`，所以 `k1 = 1.155` 把它补回 1.0，只剩边缘的明暗；纤维（0.62）和斑块（0.009 × 0.016）两层噪声各占一半转灰度后，按 `tex` 叠进去：`结果 = 1 × 膨起 + tex × 噪声 − tex / 2`；最后 `operator="in"` 裁回原形。

阴影跟剪纸件一样分两层（见下面「阴影分层」）：

```css
.cut  { filter: url(#paper-flat) drop-shadow(0 2px 2px rgba(50,50,30,.16)) drop-shadow(0 8px 12px rgba(50,50,30,.10)); }
.card { filter: url(#paper-card) drop-shadow(0 2px 2px rgba(50,50,30,.16)) drop-shadow(0 12px 18px rgba(50,50,30,.12)); }
```

- **在 f(t) 合约里**：滤镜只描述「长什么样」，不含时间——`filter` 写在静态样式里，`seed` 固定；位置、旋转、缩放全部由 `MS.render(t => …)` 每帧重算，渲染器乱序 seek 时每一帧看到的纸边都一样。

## 牛皮纸

牛皮纸 = 厚卡纸链 + 暖褐底色 + 更明显的纤维和斑块。底色是默认值：调色板里的棕 `#A8744A` 向白混 35%（`shade(#A8744A, 0.35)`，约等于 `#C6A589`）。

整张牛皮纸底（三层叠在一起）：

```html
<div class="kraft">
  <div class="mottle"></div>   <!-- 纸面不匀 -->
  <div class="grain"></div>    <!-- 颗粒 -->
  <div class="fibre"></div>    <!-- 纤维 -->
</div>
```

```css
.kraft  { position: absolute; inset: 0; background: #C6A589; overflow: hidden; }
.mottle { position: absolute; inset: 0;
  background:
    radial-gradient(ellipse at 18% 12%, rgba(255,255,255,.35), transparent 60%),   /* 位置是默认值 */
    radial-gradient(ellipse at 85% 90%, rgba(90,80,50,.10), transparent 60%); }
.grain, .fibre { position: absolute; inset: 0; mix-blend-mode: multiply; opacity: .22; pointer-events: none; }
.grain { filter: url(#grain); }
.fibre { filter: url(#fibre); }
```

`#grain` / `#fibre` 两个滤镜见下面「纸面覆盖层」。牛皮纸剪片：`fill="#C6A589"` + `filter: url(#paper-card)`，片内再铺一层 `.fibre`（opacity .22）。底色深，纤维靠 `multiply` 自然比白纸上显眼；不要再往上调，再高就像脏点（`.specks` 默认关就是这个原因）。

- **在 f(t) 合约里**：牛皮纸底和覆盖层是常驻的静态层，不随 `t` 变，但每帧都得在（跨镜头存在的层不能只在某个镜头里画）；相机缓推照常由 `MS.camera(t, keys)` 驱动，覆盖层放在相机层里跟着一起推。

## 黏土

同一条链，膨起更重、纹理更强。默认 relief 1、wobble 3.4、tex 0.26；三个命名变体只换这三个数：`clay-card`（relief 0.5、wobble 2.8、tex 0.2，就是上面的 `paper-card`）、`clay-disc`（relief 1.3、wobble 2.6）、`clay-strip`（relief 0.6、wobble 2、tex 0.2）。风景件：山丘 relief 1.4、wobble 5；云和太阳 relief 1.3；远景 relief 0.5。换算：`surfaceScale = 4 × relief`，`k3 = tex`，`k4 = −tex / 2`。

```svg
<filter id="clay" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="7" result="wob"/>
  <feDisplacementMap in="SourceGraphic" in2="wob" scale="3.4" xChannelSelector="R" yChannelSelector="G" result="cut"/>
  <feGaussianBlur in="cut" stdDeviation="0.55" result="soft"/>
  <feGaussianBlur in="cut" stdDeviation="5" result="h"/>
  <feDiffuseLighting in="h" surfaceScale="4" lighting-color="#fff" result="lit">
    <feDistantLight azimuth="225" elevation="60"/>
  </feDiffuseLighting>
  <feComposite in="lit" in2="soft" operator="arithmetic" k1="1.155" k2="0" k3="0" k4="0" result="bump"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="3" seed="11" result="fibre"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.009 0.016" numOctaves="3" seed="13" result="blotch"/>
  <feComposite in="fibre" in2="blotch" operator="arithmetic" k1="0" k2="0.5" k3="0.5" k4="0" result="noise"/>
  <feColorMatrix in="noise" type="saturate" values="0" result="noiseG"/>
  <feComposite in="bump" in2="noiseG" operator="arithmetic" k1="0" k2="1" k3="0.26" k4="-0.13" result="textured"/>
  <feComposite in="textured" in2="soft" operator="in"/>
</filter>

<!-- 圆盘件：凸得更高、边缘更规整 -->
<filter id="clay-disc" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="7" result="wob"/>
  <feDisplacementMap in="SourceGraphic" in2="wob" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="cut"/>
  <feGaussianBlur in="cut" stdDeviation="0.55" result="soft"/>
  <feGaussianBlur in="cut" stdDeviation="5" result="h"/>
  <feDiffuseLighting in="h" surfaceScale="5.2" lighting-color="#fff" result="lit">
    <feDistantLight azimuth="225" elevation="60"/>
  </feDiffuseLighting>
  <feComposite in="lit" in2="soft" operator="arithmetic" k1="1.155" k2="0" k3="0" k4="0" result="bump"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="3" seed="11" result="fibre"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.009 0.016" numOctaves="3" seed="13" result="blotch"/>
  <feComposite in="fibre" in2="blotch" operator="arithmetic" k1="0" k2="0.5" k3="0.5" k4="0" result="noise"/>
  <feColorMatrix in="noise" type="saturate" values="0" result="noiseG"/>
  <feComposite in="bump" in2="noiseG" operator="arithmetic" k1="0" k2="1" k3="0.26" k4="-0.13" result="textured"/>
  <feComposite in="textured" in2="soft" operator="in"/>
</filter>
```

**HTML 元件保文字锐利**：颜色放在 `::before` 层上套滤镜，文字留在父层不经过滤镜。

```css
.clay-card { position: relative; border-radius: 22px; }
.clay-card::before {
  content: ""; position: absolute; inset: 0; z-index: -1;
  background: var(--bg); border-radius: inherit;
  filter: url(#clay-card) drop-shadow(0 2px 2px rgba(50,50,30,.14)) drop-shadow(0 12px 18px rgba(50,50,30,.12));
}
```

**镜像陷阱**：CSS `scaleX(-1)` 会把光照方向一起翻掉（左上打光变成右上）。镜像要放在滤镜组的内部：

```svg
<g filter="url(#clay)">                          <!-- 滤镜在最外层，光照方向固定 -->
  <g transform="translate(240 0) scale(-1 1)">   <!-- 240 = 道具宽度 -->
    <path d="…"/>
  </g>
</g>
```

- **在 f(t) 合约里**：滤镜挂在 `::before`、颜色用 CSS 变量，变量由 `MS.render` 每帧写（比如随镜头换纸色）；文字层不过滤镜，`lint.mjs` 的文字对比和重叠检查才查得到。

## 毛毡

角色的绒毛质感最稳的来源是预渲染的角色图（毛毡款 = 绒毛质感 + 小配饰），引擎只给 `drop-shadow(0 2px 3px rgba(0,0,0,.25))`，不在 CSS 里给整只角色合成绒毛。纯 SVG 几何形要一圈绒毛边时，用这条链：把黏土链的抖边噪声换成纤维频率（0.62，3 oct），位移 2.6 px——高频噪声推开 1–2 px，边缘就是细密的毛刺；膨起取 `clay-disc` 的 relief 1.3（毛毡厚），表面再叠同一层高频噪声当绒面。

```svg
<filter id="felt" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
  <!-- 绒毛边：高频纤维噪声做位移 -->
  <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="3" seed="11" result="fuzz"/>
  <feDisplacementMap in="SourceGraphic" in2="fuzz" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="cut"/>
  <feGaussianBlur in="cut" stdDeviation="0.55" result="soft"/>
  <!-- 膨起：surfaceScale = 4 × relief 1.3 -->
  <feGaussianBlur in="cut" stdDeviation="5" result="h"/>
  <feDiffuseLighting in="h" surfaceScale="5.2" lighting-color="#fff" result="lit">
    <feDistantLight azimuth="225" elevation="60"/>
  </feDiffuseLighting>
  <feComposite in="lit" in2="soft" operator="arithmetic" k1="1.155" k2="0" k3="0" k4="0" result="bump"/>
  <!-- 绒面：同一层高频噪声灰度后叠在表面 -->
  <feColorMatrix in="fuzz" type="saturate" values="0" result="fuzzG"/>
  <feComposite in="bump" in2="fuzzG" operator="arithmetic" k1="0" k2="1" k3="0.26" k4="-0.13" result="textured"/>
  <feComposite in="textured" in2="soft" operator="in"/>
</filter>
```

角色图的阴影和名字标签：箭头、角色图 `drop-shadow(0 2px 3px rgba(0,0,0,.25))`；贴纸 `0 0 0 4px #fff, 0 14px 28px -10px rgba(0,0,0,.4)`；印章 `0 12px 24px -10px rgba(0,0,0,.35)`。颜色工具：`tint = mix(c, #fff, .82)`（片段底色）、`deep = mix(c, #121313, .45)`（片段文字）、`highlighter(brand)`（同色相、饱和度 ≥ .85、亮度从 .62 提亮到 ≥ .45，中性或暗品牌色回退 `#F4FF71`）。

- **在 f(t) 合约里**：角色图按 `t` 每帧重算位置和压扁，压扁用闭式解 `MS.spring()`（`sx = 2 − sq, sy = sq`）；滤镜只挂在静态样式上，文字永远不进滤镜。

## 半调网点

印刷网点的做法：图片转灰度，乘上一层「中心黑、四角白」的网点渐变，再用离散阈值切成黑白——暗处网点大、亮处网点小。网点间距 6 px 是默认值（1920 宽约 320 个点），要粗就改成 8–12 px，`feImage` 的宽高和渐变里的尺寸一起改。

```svg
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
  <filter id="halftone" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
    <!-- 网点单元：6 × 6 px，中心黑、边缘白 -->
    <feImage href="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='6' height='6'><defs><radialGradient id='g' cx='50%' cy='50%' r='50%'><stop offset='0' stop-color='%23000'/><stop offset='1' stop-color='%23fff'/></radialGradient></defs><rect width='6' height='6' fill='url(%23g)'/></svg>"
            x="0" y="0" width="6" height="6" preserveAspectRatio="none" result="cell"/>
    <feTile in="cell" result="screen"/>
    <feColorMatrix in="SourceGraphic" type="saturate" values="0" result="gray"/>
    <feBlend in="gray" in2="screen" mode="multiply" result="mixed"/>
    <!-- 阈值 0.5：低于 0.5 的地方是墨 -->
    <feComponentTransfer in="mixed" result="bw">
      <feFuncR type="discrete" tableValues="1 0"/>
      <feFuncG type="discrete" tableValues="1 0"/>
      <feFuncB type="discrete" tableValues="1 0"/>
    </feComponentTransfer>
    <!-- 黑白图改成 alpha 遮罩，再填墨色，裁回原形 -->
    <feColorMatrix in="bw" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="mask"/>
    <feFlood flood-color="#27406E" result="ink"/>
    <feComposite in="ink" in2="mask" operator="in" result="inkDots"/>
    <feComposite in="inkDots" in2="SourceAlpha" operator="in"/>
  </filter>
</defs>
</svg>
```

```css
.halftone { filter: url(#halftone); }   /* 直接套在抠好的 <img> 或 SVG 形状上，下面垫纸色 */
```

网点大小随明暗变化的快慢，调渐变的 stop（加一个中间 stop 让中间调过渡更长）；墨色换 `flood-color`；和剪刀白边叠用时，白边挂在外层 `<g>`、半调挂在里层。

- **在 f(t) 合约里**：网点在用户空间里，会跟着元素缩放；要像印刷品一样网点恒定，就把半调放在屏幕空间（相机层外面）的克隆层上，每帧只由 `MS.render` 同步它的位置和裁切。

## 剪刀白边（含撕纸边）

白边 2–4 px，三种情况三种做法。

**透明 PNG 贴纸**：四向 `drop-shadow` 用白色描一圈，后面再跟两层投影。

```css
.sticker {
  filter:
    drop-shadow(4px 0 0 #fff) drop-shadow(-4px 0 0 #fff)      /* 白边约 4 px；要 2 px 就把偏移改成 2 */
    drop-shadow(0 4px 0 #fff) drop-shadow(0 -4px 0 #fff)
    drop-shadow(0 3px 1px rgba(40,45,30,.22))                  /* 贴边 */
    drop-shadow(0 9px 10px rgba(40,45,30,.14));                /* 抬起 */
}
```

四个正方向的偏移在斜角处只剩约七成宽，要均匀就补四个斜向 `drop-shadow(3px 3px 0 #fff)` 等（3 ≈ 4 / √2）。

**SVG 形状**：`paint-order: stroke` 让描边垫在填充下面，描边居中、只露外面一半，所以 `stroke-width` 是白边的两倍。

```svg
<path d="…" fill="#E25B4B" stroke="#fff" stroke-width="6" stroke-linejoin="round" paint-order="stroke" style="filter: drop-shadow(0 3px 1px rgba(40,45,30,.22)) drop-shadow(0 9px 10px rgba(40,45,30,.14))"/>
```

**SVG 形状要均匀的白边，或者先抖边再描白边**：用 `feMorphology` 把 alpha 胀出去再填白，抖边挂内层、白边挂外层。

```svg
<filter id="white-edge" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
  <feMorphology in="SourceAlpha" operator="dilate" radius="3" result="fat"/>   <!-- radius = 白边宽度，2–4 -->
  <feFlood flood-color="#fff" result="white"/>
  <feComposite in="white" in2="fat" operator="in" result="edge"/>
  <feMerge>
    <feMergeNode in="edge"/>
    <feMergeNode in="SourceGraphic"/>
  </feMerge>
</filter>

<!-- 用法：里层先手剪抖边，外层再描白边 -->
<g filter="url(#white-edge)">
  <g filter="url(#paper-flat)">
    <path d="…" fill="#6DB85C"/>
  </g>
</g>
```

**撕纸边**：一条纸色的窄条，右边缘每 22 px 一个 ±11 px 的随机点，左侧一道投影（纸边翘起来的厚度）。随机点用 `MS.hash` 生成，函数外不碰 `Math.random()`。

```js
// 撕纸条：ex 是撕口基线，从 ex 向左宽 w px；y0→y1 竖着走，step 22 px 一个点，幅度 ±11 px
function tornStrip(ex, y0, y1, seed = 1, w = 40, step = 22, amp = 11) {
  const pts = [];
  for (let y = y0, i = 0; y <= y1 + step; y += step, i++) {
    pts.push([ex + (MS.hash(i, seed) - 0.5) * 2 * amp, Math.min(y, y1)]);
  }
  return 'M' + pts.map((p) => p.join(',')).join(' L') + ` L${ex - w},${y1} L${ex - w},${y0} Z`;
}

MS.render((t) => {
  const p = MS.prog(t, 3.0, 3.75, MS.ease.inOutCubic);                 // wipe 0.75 秒
  const x = (1 - p) * (1920 + 60);                                     // 撕口前沿：从右往左退
  MS.css(MS.$('#wipe'), { clipPath: `inset(0 0 0 ${x}px)` });          // 新场在前沿右侧露出
  MS.$('#torn').setAttribute('d', tornStrip(x - 40, 0, 1080, 3));      // 撕纸条跟在前沿后面 40 px
});
```

```css
#torn { fill: #FBF7EE; filter: drop-shadow(-6px 0 10px rgba(50,50,30,.18)); }
```

- **在 f(t) 合约里**：白边是静态样式，跟着元素的 `transform` 走；撕纸边的随机点只用 `MS.hash(i, seed)`，前沿位置只由 `t` 算，乱序 seek 每次撕出来的边都一样。

## 阴影分层

一律两层：第一层小而实，表示「贴在纸上」；第二层大而淡，表示「抬起来」。颜色统一用暖褐 `rgba(50,50,30,·)`，不用纯黑。

| 对象 | 第一层（贴边） | 第二层（抬起） |
|---|---|---|
| 剪纸件 `.cut` | `drop-shadow(0 2px 2px rgba(50,50,30,.16))` | `drop-shadow(0 8px 12px rgba(50,50,30,.10))` |
| 纸卡 / 圆章 | `drop-shadow(0 2px 2px rgba(50,50,30,.14))` | `drop-shadow(0 12px 18px rgba(50,50,30,.12))` / `drop-shadow(0 8px 12px rgba(50,50,30,.12))` |
| 贴纸 `.sticker` | `drop-shadow(0 3px 1px rgba(40,45,30,.22))` | `drop-shadow(0 9px 10px rgba(40,45,30,.14))` |
| 山丘 | `drop-shadow(0 -4px 6px rgba(40,70,40,.12))` 向上，上边缘受光 | — |
| 太阳 | `drop-shadow(0 4px 6px rgba(150,100,20,.18))` | — |
| 草丛 | `drop-shadow(0 -2px 5px rgba(20,50,20,.22))` | — |
| 毛绒角色 / 光标箭头 | `drop-shadow(0 2px 3px rgba(0,0,0,.25))` | — |
| 工作区面板 | `0 0 0 1px rgba(20,20,20,.07)` | `0 30px 60px -40px rgba(60,45,20,.35)` |
| 工作区卡片 | `0 0 0 1px rgba(20,20,20,.06)` | `0 24px 50px -26px rgba(40,30,10,.45)` |
| 砖 | `border-radius: 22%` | `0 10px 24px -14px` |
| 印章 | — | `0 12px 24px -10px rgba(0,0,0,.35)` |
| 贴纸（带白边） | `0 0 0 4px #fff` | `0 14px 28px -10px rgba(0,0,0,.4)` |
| 设备倒影 | `scaleY(-1)`、opacity .22、`mask: linear-gradient(0deg, transparent 72%, black 100%)` | 地面线 `linear-gradient(90deg, transparent, rgba(255,255,255,.22), transparent)` |

深度靠「深色副本错位」或「半边加深」：`shade(c, −0.12)` 和 `shade(c, −0.16)` 的副本垫在下面，比再加一层阴影更像纸。

- **在 f(t) 合约里**：阴影挂在元素上跟着 `transform` 走，由 `MS.render` 每帧设置；压扁、跳起时影子缩小变淡也在同一帧里算，不用 `transition` 让影子自己过渡。

## 纸面覆盖层

铺在最上面（或纸色底上）的四层，按 `t` 不变的常驻层：

```svg
<filter id="grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="3"/>
  <feColorMatrix type="matrix" values="0 0 0 0 0.35
                                      0 0 0 0 0.30
                                      0 0 0 0 0.22
                                      0.55 0 0 0 0"/>   <!-- 暖褐 (0.35, 0.30, 0.22)，alpha 0.55 -->
</filter>

<filter id="fibre" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="5"/>   <!-- 各向异性：横着拉的纤维 -->
  <feColorMatrix type="matrix" values="0 0 0 0 0.35
                                      0 0 0 0 0.30
                                      0 0 0 0 0.22
                                      0.55 0 0 0 0"/>
</filter>
```

```css
.grain  { position: absolute; inset: 0; filter: url(#grain);  mix-blend-mode: multiply; opacity: .22; pointer-events: none; }
.fibre  { position: absolute; inset: 0; filter: url(#fibre);  mix-blend-mode: multiply; opacity: .22; pointer-events: none; }
.mottle { position: absolute; inset: 0;   /* 纸面不匀：两团对角径向渐变，位置是默认值 */
  background:
    radial-gradient(ellipse at 18% 12%, rgba(255,255,255,.35), transparent 60%),
    radial-gradient(ellipse at 85% 90%, rgba(90,80,50,.10), transparent 60%); }
.vignette { position: absolute; inset: 0;
  background: radial-gradient(ellipse at 50% 45%, transparent 60%, rgba(90,80,50,.16) 100%); }
```

- `.specks` 默认关：屏幕上像脏点，真要杂点再开。
- 顺序：纸色底 → `.mottle` → 内容 → `.grain` → `.fibre` → `.vignette`。颗粒和纤维用 `multiply`，只会压暗不会发灰。
- 高亮纸条：`background: linear-gradient(transparent 52%, var(--hl) 52%, var(--hl) 86%, transparent 86%)`，`background-size` 从 `0% 100%` 到 `100% 100%` 铺开 0.5 秒。

- **在 f(t) 合约里**：覆盖层是常驻层，每帧都在 DOM 里，不随镜头增删；它本身不随 `t` 变，只有高亮纸条的 `background-size` 由 `MS.render` 按 `t` 写。

## 局部循环：`--t` CSS 变量

自转、摇摆、浮动、扇动、冒气这类「永远在动」的局部循环，不用每帧给每个部件算 `transform`：每帧只写一次 `stage.style.setProperty('--t', T)`，部件用 CSS 三角函数自己动。`--ph` 是每个实例的相位（`MS.hash(key) · 10`），同款道具不同步。

```css
.prop svg .spin  { transform: rotate(calc(var(--t) * 80deg + var(--ph, 0) * 36deg)); }
.prop svg .sway  { transform: rotate(calc(sin((var(--t) + var(--ph, 0)) * 1.6rad) * 2.4deg)); }
.prop svg .bob   { transform: translateY(calc(sin((var(--t) + var(--ph, 0)) * 2.2rad) * 5px)); }
.prop svg .flap  { transform: scaleX(calc(0.6 + 0.4 * sin((var(--t) + var(--ph, 0)) * 11rad))); }
.prop svg .wave  { transform: rotate(calc(sin((var(--t) + var(--ph, 0)) * 6rad) * 14deg)); }
.prop svg .steam { transform: translateY(calc(sin((var(--t) + var(--ph, 0)) * 2.4rad) * -4px));
                    opacity: calc(0.65 + 0.3 * sin((var(--t) + var(--ph, 0)) * 3rad)); }
/* 每个部件的旋转轴心：肩、肘、髋、翅膀根 */
.prop svg .sway, .prop svg .wave { transform-origin: 50% 100%; transform-box: fill-box; }
.prop svg .flap                   { transform-origin: 0% 50%;  transform-box: fill-box; }
```

```js
// 舞台根元素上每帧写一次；t 先对齐整帧，运动模糊的子帧之间不会出现两层纸片
MS.render((t) => {
  const T = MS.frameT(t);
  stage.style.setProperty('--t', T.toFixed(4));
  stage.style.setProperty('--t12', (Math.floor(T * 12) / 12).toFixed(4));   // 12 fps 抽帧用的阶梯时间
  // …其余编舞
});

// 定格手摆抖动：按影片时间量化到 5 Hz，±2 px，同一步内不变
const step = Math.floor(t * 5);
const jx = (i) => (MS.hash(i, step) - 0.5) * 4;
const jy = (i) => (MS.hash(i + 99, step) - 0.5) * 4;
```

- `--t` 是不带单位的数，`var(--t) * 80deg` 才是角度；`sin()` 里要先乘 `rad`。
- `transform-box: fill-box` 让 `transform-origin` 按部件自己的包围盒算，不然会绕着整个 SVG 的原点转。
- CSS 三角函数需要 Chromium 111 以上；不支持的浏览器里这些声明整条失效、部件会静止——用 `render.mjs comp.html --stills 2.0 --dir out/stills` 抽一帧确认部件在动。
- 这套写法仍然是 `f(t)`：`--t` 的值就是传入的 `t`，没有任何 CSS `animation` / `transition`。

- **在 f(t) 合约里**：`--t` 每帧只写一次、值就是 `t`，部件的三角函数是 `t` 的纯函数，渲染器乱序 seek 结果一致；抖动用 `MS.hash(i, floor(T·5))` 量化影片时间，不碰时钟和 `Math.random()`。

## 速查表

| 材质 | 抖边噪声 | 位移 wobble | surfaceScale（= 4 × relief） | tex / k4 | 附加 |
|---|---|---|---|---|---|
| 薄纸片 `paper-flat` | 0.028 / 2 oct | 3.4 | — | — | 只抖边 |
| 厚卡纸 `paper-card` | 0.028 / 2 oct | 2.8 | 2（relief 0.5） | 0.2 / −0.1 | 纤维 0.62 + 斑块 0.009 × 0.016 |
| 牛皮纸 | 同厚卡纸 | 2.8 | 2 | 0.2 / −0.1 | 底色 `#C6A589`（默认）+ grain / fibre multiply .22 |
| 黏土 `clay` | 0.028 / 2 oct | 3.4 | 4（relief 1） | 0.26 / −0.13 | 同上 |
| 圆盘 `clay-disc` | 0.028 / 2 oct | 2.6 | 5.2（relief 1.3） | 0.26 / −0.13 | 同上 |
| 纸条 `clay-strip` | 0.028 / 2 oct | 2 | 2.4（relief 0.6） | 0.2 / −0.1 | 同上 |
| 山丘 | 0.028 / 2 oct | 5 | 5.6（relief 1.4） | 0.26 / −0.13 | 向上阴影 |
| 远景 | 0.028 / 2 oct | 2.8 | 2（relief 0.5） | 0.2 / −0.1 | 其余同厚卡纸 |
| 毛毡 `felt` | 0.62 / 3 oct | 2.6 | 5.2（relief 1.3） | 0.26 / −0.13 | 高频噪声同时当绒面 |
| 半调网点 | — | — | — | — | 网点间距 6 px（默认），阈值 0.5 |
| 剪刀白边 | 0.028 / 2 oct（可选） | 3.4 | — | — | `drop-shadow` ±4 px 或 `dilate` radius 2–4 |

光照一律方位 225°、仰角 60°、`k1 1.155`；滤镜区域 −6% / 112%；`color-interpolation-filters: sRGB`；所有频率和位移按 `k` 除。
