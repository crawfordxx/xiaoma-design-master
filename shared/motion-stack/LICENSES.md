# 动效栈许可证清单

本目录收录的 15 个项目，许可证逐个核对于上游仓库的 LICENSE 文件（核对日期 2026-12-16）。结论只有三类：

| 结论 | 项目数 | 含义 |
|---|---|---|
| ✅ MIT，可免费商用 | 13 | 保留版权声明与许可全文即可用于商业产品，可修改、可再分发 |
| ⚠️ 仓库 MIT，但另含付费部分 | 2 | 仓库内代码 MIT 可商用；标 Pro 的组件 / 公司许可不在开源范围内 |
| ⛔ 未授权 | 0 | — |

没有人能替上游改许可证，所以这里的做法是：**MIT 的原样收录并随附许可全文；带付费部分的只收录开源部分并写清边界。**

## 逐项结论

| # | 项目 | 核对版本 | 许可证 | 商用 | 本仓库收录 | 边界 |
|---|---|---|---|---|---|---|
| 1 | [flohoeller/affectui](https://github.com/flohoeller/affectui) | `b6dd82b` | MIT | ✅ 仓库内 Free 组件 | `skills/xiaoma-gen-ui/references/affectui/`（其 Agent 技能 525 个文件 + LICENSE） | 237 个 **Pro** 组件是付费一次性买断，源码不在上游仓库，本仓库没有、也拿不到 |
| 2 | [motiondivision/motion](https://github.com/motiondivision/motion) | motion 15.0.3 | MIT | ✅ | `vendor/motion/motion.js` | — |
| 3 | [juliangarnier/anime](https://github.com/juliangarnier/anime) | animejs 5.0.1 | MIT | ✅ | `vendor/anime/anime.umd.min.js` | v4+ 改了 API（`animate()` / `createScope()`），与 v3 教程不通用 |
| 4 | [remotion-dev/skills](https://github.com/remotion-dev/skills) | 4.0.550 | **无 LICENSE 文件** | ⚠️ | **不收录原文**，只在 `README.md` 写选型说明 | 技能仓库本身没有许可证（package 标 private）；Remotion 运行时是自定义许可：个人、≤3 人营利组织、非营利组织免费商用，更大的公司必须买 Company License |
| 5 | [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | 5.13.0 | MIT | ✅ | `vendor/lottie/lottie.min.js`、`lottie_light.min.js` | 播放器免费；你用的 Lottie JSON 素材看素材自己的授权 |
| 6 | [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | 0.22.1 (PyPI) | MIT | ✅ | 不收录，`pip install manim` | Python ≥ 3.11，需要 FFmpeg |
| 7 | [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | 3.17.2 (`@motion-canvas/core`) | MIT | ✅ | 不收录，npm 安装 | — |
| 8 | [konvajs/konva](https://github.com/konvajs/konva) | 10.14.0 | MIT | ✅ | `vendor/konva/konva.min.js` | GitHub API 识别成 NOASSERTION，实际 LICENSE 文件是 MIT（含 KineticJS 原作者版权行） |
| 9 | [jonobr1/two.js](https://github.com/jonobr1/two.js) | 0.8.26 | MIT | ✅ | `vendor/two/two.min.js` | — |
| 10 | [mattdesl/gifenc](https://github.com/mattdesl/gifenc) | 1.0.3 | MIT | ✅ | `vendor/gifenc/gifenc.esm.js` | 纯 ESM，无 UMD 包 |
| 11 | [jeremyckahn/shifty](https://github.com/jeremyckahn/shifty) | 3.0.9 | MIT | ✅ | `vendor/shifty/shifty.js` | 许可全文在 `shifty.js.LICENSE.txt` |
| 12 | [lume/lume](https://github.com/lume/lume) | 0.3.0-alpha.46 | MIT | ✅ | 不收录，走 CDN 或 npm | 仍是 alpha，API 会变 |
| 13 | [CreateJS/TweenJS](https://github.com/CreateJS/TweenJS) | `@tweenjs/tween.js` 25.0.0 | MIT | ✅ | `vendor/tween/tween.umd.js` | npm 包名是 `@tweenjs/tween.js`，不是 `/tweenjs` |
| 14 | [franciscop/ola](https://github.com/franciscop/ola) | 1.2.2 | MIT | ✅ | `vendor/ola/ola.min.js` | 2 KB，只做数值插值平滑 |
| 15 | [thesysdev/openui](https://github.com/thesysdev/openui) | `@openuidev/*` 1.3.0 | MIT | ✅ | 不收录（monorepo 约 500 MB），`npx @openuidev/cli@latest create` | 框架本体 MIT；Thesys 的托管网关 / 可观测云服务是另一回事 |

## Remotion 为什么不能"变成免费商用"

Remotion 运行时（`remotion`、`@remotion/*`）的许可证由 Remotion 公司持有，条款是：

- 个人、不超过 3 名员工的营利组织、非营利组织：免费，含商用
- 其他营利组织：必须购买 Company License
- 禁止复制或修改 Remotion 代码后出售、再许可

这不是开源许可证，任何第三方都无法替它改成 MIT。本仓库的处理：

1. 不收录 `remotion-dev/skills` 的原文（该仓库没有许可证，默认保留所有权利）
2. `xiaoma-studio` 的出片路径不依赖 Remotion，走自带的 HTML → MP4 确定性渲染引擎（本仓库 MIT）
3. 需要Remotion 时由用户自己 `npx remotion skills add` 安装官方技能，许可证问题由用户与 Remotion 之间解决

## affectUI 的 Free / Pro 边界

上游 README 写明：仓库内所有内容 MIT，个人和商业项目都可以用；标 <sup>Pro</sup> 的 237 个组件、整页、区块和插图属于 affectUI Pro（一次性买断），源码不在仓库里。本仓库收录的是它的 Agent 技能文档，其中 `references/catalog.md` 会列出 Pro 条目——agent 选用时只挑 Free 条目，Pro 条目只能作为"自己手写一个类似布局"的参考。

## MIT 义务（对 13 个 MIT 项目统一适用）

把 `vendor/` 下的文件用于商业产品时，满足以下两条即可：

1. 在你的产品或文档中保留对应 `LICENSE` 文件里的版权行和许可全文（随 `vendor/<name>/LICENSE*` 一起分发即可）
2. 不用原作者名字为衍生产品背书

各项目版权行：

```
affectui       Copyright (c) 2026 Florian Höller (adfects)
motion         Copyright (c) 2024 [Motion](https://motion.dev) B.V.
anime.js       Copyright (c) 2025 Julian Garnier
lottie-web     Copyright (c) 2015 Bodymovin
manim          Copyright (c) 2018 3Blue1Brown LLC
motion-canvas  Copyright (c) 2022 motion-canvas
konva          Original work Copyright (C) 2011 - 2013 by Eric Rowell (KineticJS)
               Modified work Copyright (C) 2014 - present by Anton Lavrenov (Konva)
two.js         Copyright (c) 2012 - 2025 @jonobr1 / http://jono.fyi
gifenc         Copyright (c) 2017 Matt DesLauriers
shifty         Copyright (c) 2013 Jeremy Kahn
               （内含 Robert Penner 2003 缓动方程，BSD 条款，见 LICENSE.txt）
lume           Copyright (c) 2015 Lume authors (https://github.com/lume/lume#contributors)
tween.js       Copyright (c) 2010-2012 Tween.js authors.
ola            Copyright (c) 2019 Francisco Presencia
openui         Copyright (c) 2011-2024 Thesys Inc.
```

许可全文以各 `vendor/<name>/LICENSE*` 文件为准；未收录的四个项目（manim、motion-canvas、lume、openui）安装时会随包附带各自的 LICENSE。
