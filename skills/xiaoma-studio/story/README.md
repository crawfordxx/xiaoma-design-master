# story · 故事片引擎（纸片剪贴 / 毛绒剧组）

两套"分镜 JSON → 单文件预览 → 逐帧确定性渲染"的故事片引擎，都走 `film.seek(t)`，和 `engine/` 的渲染合约同源。适合 30–60 秒、有旁白 / 配乐节奏的品牌故事片、产品发布片、儿童科普片。

| | `papercut/` | `plush/` |
|---|---|---|
| 画面 | 剪纸拼贴：纸片单词、道具、纸屑，场景类型 paper / world / steps / cards / end | 毛绒剧组在一个"工作台"里拍片：五个 plush 成员、聊天气泡、时间线、标志升起、产出墙 |
| 风格 | 7 套主题（meadow / spring / autumn / seaside / snow / dusk / desert） | 3 套剧组（bots / felt / faces）+ 品牌色自动分配成员 |
| 分镜 | `references/storyboard-schema.md`、`story-writing.md`、`props.md`、3 个示例 | `references/storyboard-schema.md`（含中文字段表）、`story-mapping.md`、1 个中文示例 |
| 配乐 | `scripts/music.mjs` 或自带音轨 | `scripts/soundtrack.mjs` / `beats.mjs` 先从音乐抽拍点，再 build |

## 三条命令

```bash
cd papercut/scripts
node build.mjs --storyboard ../references/examples/wash-hands.json --out /tmp/film    # → /tmp/film/index.html（可直接打开预览）
node render.mjs /tmp/film --out film.mp4 --audio music.mp3 --audio-fade 2.5           # 1080p / 2k / 4k，多进程逐帧，确定性
node qa.mjs /tmp/film                                                                 # 联系表 + 字幕 / 越界 / 对比度检查

cd ../../plush/scripts
node build.mjs --storyboard ../references/example-storyboard.json --out /tmp/plush --offline   # 中文示例：合板 · 40 秒
node render.mjs /tmp/plush --out plush.mp4 --from 0 --to 20
```

- 依赖：`skills/xiaoma-studio/engine` 里 `npm install`（playwright-core）+ 系统 Chrome + FFmpeg；引擎会自动复用那里的 playwright
- 图像生成（新道具 / 贴纸 / 新成员）走仓库统一入口：`scripts/lib/gen-bridge.mjs` → `python3 toolkit/gen.py image …`，先配好 `toolkit/providers.toml`；配乐不走外部接口，用 `engine/audio.py synth` 代码合成或自带音轨交给 `--audio`
- 预览：打开 `index.html` 拖时间线；`serve.mjs` 起本地服务给手机看

## 分镜怎么写

- **papercut**：`scenes[]` 每场一个 `type`，`words` 用空格 / 换行决定纸片拆分，`props` 从 `props.md` 的道具表里选并给 `enter`（pop / grow / drop / slide / walk…）；旁白句 ≤ 12 字一片
- **plush**：`scenes` 固定五幕（brand / what / fit / how / proof）+ `end`，每幕的字段见 schema；中文片必须补 `ui` / `crew` / `chat` 的中文字段（build 会列缺哪些）；`sources` 每条对应片里一个可核的说法，缺了就不要写进片里

## 规矩

- 整片一种风格；"认得出"的特征（纸片边缘阴影、毛绒缝线）不能删
- 每场 ≤ 4.6 秒，首场 0.3 秒内出第一个动作；字幕 / 气泡不进底部字幕带
- 导出前跑 `qa.mjs`：联系表逐场看、字幕越界、对比度、最后一帧不是空帧
- 渲染必须走 `render.mjs`（seek 定格），不要录屏
