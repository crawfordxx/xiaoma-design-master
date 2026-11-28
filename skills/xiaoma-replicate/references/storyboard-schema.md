# storyboard.json 字段

一份分镜 = 一次复刻的合同。`xr init` 生成骨架，Agent 填写，用户确认后锁定；`check / refs / compose / verify` 都只认这个文件。

## 规则

- 时间一律写**原片绝对秒**（不是相对选段起点）。脚本按 `fps` 换算整数帧，区间左闭右开 `[start, end)`。
- 镜头首尾相接：第一镜 `start` = `range.start`，每镜 `start` = 上一镜 `end`，最后一镜 `end` = `range.end`。
- 路径相对 `storyboard.json` 所在目录，也可以写绝对路径。
- 确认后改动要另存版本（如 `storyboard.v2.json`），保留用户确认过的那版。

## 顶层

| 字段 | 必填 | 说明 |
|---|---|---|
| `schemaVersion` | 是 | 固定 1 |
| `source` | 是 | 原片路径（恒定帧率版本） |
| `fps` | 是 | 原片帧率有理数，如 `"25/1"`、`"30000/1001"`，取自 `xr probe` |
| `range` | 是 | `{ "start": 秒, "end": 秒 }` 本次复刻的原片区间 |
| `output` | 是 | `{ "ratio": "9:16", "width": 720, "height": 1280 }`，宽高为偶数 |
| `summary` | 是 | 给用户看的替换方案，短句 |
| `keep` / `change` | 建议 | 不变项 / 允许改变项，对应允许变化合同 |
| `shots` | 是 | 镜头数组 |
| `maxRetime` | 否 | 按镜校准允许的变速幅度，默认 0.15（±15%），最多 0.3 |

## 镜头

| 字段 | 必填 | 说明 |
|---|---|---|
| `id` | 是 | 唯一，如 `s01` |
| `start` / `end` | 是 | 原片绝对秒 |
| `route` | 是 | `generate` / `source` / `graphics` / `reuse` |
| `hardCutBefore` | 否 | 默认 true；同机位连续表演的分段写 false，验收时不要求此处有切点 |
| `observations` | 是 | 原片里看得见、可复核的事实 |
| `direction` | 是 | 这一镜怎么做：保留什么、替换成什么 |
| `subjects` | 否 | 本镜出现的替换主体 id，如 `["char-a", "product-x"]` |
| `clip` | generate/reuse 回拼时必填 | 生成素材路径 |
| `clipOffset` | 否 | 从素材第几秒开始取，默认 0 |
| `clipEnd` | 否 | 取到素材第几秒；给了就把 [clipOffset, clipEnd) 匀速调整到本镜时长（按镜校准，`xr align` 自动写） |
| `graphics` | graphics 用 | `{ "background": "#RRGGBB" }`，字卡文字放 captions |
| `look` | 否 | 回拼微调：`{ "brightness": -0.5~0.5, "zoom": 1~2 }` |
| `captions` | 否 | `[{ "start": 秒, "end": 秒, "text": "…", "style": "可选：字体/颜色/位置描述" }]`，原片绝对秒 |
| `prompt` / `keyframe` / `taskIds` | 否 | 记录实际提示词、关键帧路径、生成任务号，便于追溯 |

## 示例

```json
{
  "schemaVersion": 1,
  "source": "00-原片/source.mp4",
  "fps": "25/1",
  "range": { "start": 0, "end": 10 },
  "output": { "ratio": "9:16", "width": 720, "height": 1280 },
  "summary": "保留原片 4 镜节奏与机位；主角换成蓝夹克男生，杯子换成用户的蓝色陶瓷杯（右把手）；第 3 镜数字卡改为本地字卡。",
  "keep": ["镜头顺序与硬切点", "景别、构图、运镜", "动作节点与表情", "字幕节点"],
  "change": ["人物身份与服装", "手持商品"],
  "shots": [
    {
      "id": "s01", "start": 0, "end": 0.6, "route": "generate",
      "observations": "近景正面，人物居中直视镜头，暖色侧光，背景虚化书架。",
      "direction": "换成 char-a，构图与光线照原片；0.0 直视 → 0.4 微笑 → 0.6 保持。",
      "subjects": ["char-a"], "clip": "04-生成/s01.mp4",
      "captions": [{ "start": 0.1, "end": 0.55, "text": "我做了一个服装品牌" }]
    },
    {
      "id": "s02", "start": 0.6, "end": 4.84, "route": "generate",
      "observations": "中景，人物低头看手中白杯（右手、杯把朝右），2.1s 抬头。",
      "direction": "杯子换 product-x，保持右把手与手部关系；2.1s 抬头时码不变。",
      "subjects": ["char-a", "product-x"], "clip": "04-生成/s02.mp4"
    },
    { "id": "s03", "start": 4.84, "end": 5.6, "route": "graphics", "graphics": { "background": "#111111" },
      "observations": "黑底白字数字卡「3 个月」。", "direction": "本地字卡。",
      "captions": [{ "start": 4.84, "end": 5.6, "text": "3 个月" }] },
    { "id": "s04", "start": 5.6, "end": 10, "route": "reuse", "clip": "04-生成/s02.mp4", "clipOffset": 0.5,
      "hardCutBefore": true, "observations": "同 s02 机位，人物转身。", "direction": "复用 s02 素材后段。" }
  ]
}
```
