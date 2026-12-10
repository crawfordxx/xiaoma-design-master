# 第三方声明

本仓库部分内容改写自下列开源项目。改写均为重新组织的文字和自拟例子；按原许可证要求，在此保留原版权声明与许可全文。

## Short-Drama Factory（漫剧老李）

- 来源：Short-Drama Factory v4.9，作者 lixiaoxiao9888-create（老李）
- 吸收位置：`skills/xiaoma-short-drama/references/series-arc.md`、`continuity-ledger.md`，`dialogue.md` 第 9–10 节，`structure.md` 1.5 行动坚持型、第 4 节两种卡法、6.4 前三集节拍卡，`SKILL.md` 人设表与剧本格式
- 许可证：MIT

```
MIT License

Copyright (c) 2026 lixiaoxiao9888-create (老李)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## mg-styles-15（15 种 MG 动态设计风格）

- 来源：https://github.com/Vincentwei1021/mg-styles-15 ，作者 Vincentwei1021
- 吸收位置：`skills/xiaoma-studio/references/mg-prompts/`（15 份完整提示词，原文照录）、`references/mg-styles.md`（15 张风格卡与写新风格卡的模板）、`references/jury.md`（评审与修改提示词、7 维刻度）、`references/prompts.md` 的质量标尺写法、`references/storyboard.md` 的节拍硬指标；`references/audio.md` 只链接其配乐工具包，不分发代码和采样
- 许可证：MIT

```
MIT License

Copyright (c) 2026 Vincentwei1021

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## B-roll 镜头库随包的字体、运行时与图标

- **Inter Variable**（`skills/xiaoma-studio/broll/assets/fonts/inter-variable-*.woff2`）：Copyright © The Inter Project Authors，SIL Open Font License 1.1，许可全文见同目录 `inter-OFL.txt`
- **IBM Plex Mono**（`ibm-plex-mono-*.ttf`）：Copyright © IBM Corp.，SIL Open Font License 1.1，见 `ibmplexmono-OFL.txt`
- **得意黑 Smiley Sans**（`smiley-sans.woff2`）：Copyright © 2022–2023 atelierAnchor，SIL Open Font License 1.1，见 `smiley-sans-OFL.txt`
- **Noto Sans SC**：仓库不分发字体文件，仅保留许可文本 `noto-sans-sc-OFL.txt`（运行时使用系统自带的中文字体）
- **GSAP 3.14.2**（`skills/xiaoma-studio/broll/assets/gsap.min.js`）：Copyright 2025 GreenSock，按 https://gsap.com/standard-license 免费使用（允许随项目分发，文件头部的许可声明保留）
- **Lucide 图标路径**（`broll/shots/_lm-kit.mjs` 的 `LM_ICONS`）：Copyright © Lucide Contributors，ISC License

```
ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT).
All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

## 可编辑演示引擎（skills/xiaoma-ppt/deckkit/framework/vendor）

- PptxGenJS — MIT，许可全文见 `vendor/PptxGenJS-LICENSE.txt`
- Lucide — ISC，许可全文见 `vendor/Lucide-LICENSE.txt`

## 故事片引擎（skills/xiaoma-studio/story）

- Lucide 图标节点数据 — ISC
- Noto Sans SC（可变字体子集，`story/plush/engine/fonts`）— SIL Open Font License 1.1
- 毛绒成员贴图与道具（`crew/`）— 随引擎一并引入，仅用于本引擎输出
