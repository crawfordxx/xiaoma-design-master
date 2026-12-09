# B-roll 镜头库（`broll/`）

给真人口播逐句配动效镜头的参数化引擎。规则与方法在 `../references/broll.md`、`broll-rules.md`、`broll-styles.md`、`broll-shots.md`，这里只放用法。

```bash
# 列镜头（按类别 / 句型 / 是否带口播窗）
node broll/scripts/create.mjs --list [--cat 口播叠加] [--beat number] [--presenter]

# 看一个镜头要填哪些字段（含示例值）
node broll/scripts/create.mjs --schema ranking-top-five

# 逐句配镜头：逐字稿 / SRT → plan.json + plan.md
node broll/scripts/create.mjs --plan script.srt --out <项目>/plan.json

# 生成一个镜头：内容 JSON + 口播素材 → index.html（可独立打开），可选拼图 / 静帧 / 出片 / 自检
node broll/scripts/create.mjs --shot kpi-quad-strip --out <项目>/01 --data <项目>/01.json \
     --duration 6.3 --media presenter.mp4 --style cobalt-course --aspect 16:9 --resolution 1080p \
     --sheet <项目>/01/sheet.jpg --lint --render
```

- 产物：`index.html`（GSAP paused timeline，`window.__ms.seek(t)` 遵守 studio 渲染合约）、`build.json`、`assets/`（字体 + GSAP + 颗粒 + 引用到的素材）、`output.mp4`（`--render`）
- 渲染与自检复用 `../engine/render.mjs` / `lint.mjs`（先 `cd ../engine && npm install`）
- 目录：`shots/` 里不带下划线的 `.mjs` 是镜头（`meta` + `defaults` + `build(ctx)`），带下划线的是共用组件（玻璃 / 描边面板、手机 / 窗口外壳、图解绘制原语、证据卡）；`assets/fonts` 随包（Inter、IBM Plex Mono、得意黑，均为 OFL）
- 写新镜头：照 `shots/diagram-funnel-absorption.mjs`（图解类）或 `shots/ranking-top-five.mjs`（面板类）的写法，合约见 `../references/broll-rules.md` 第 7 节
