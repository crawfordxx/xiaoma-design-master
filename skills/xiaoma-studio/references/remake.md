# 拆参考片 → 复刻成镜头 / 风格卡

手上只有一条参考视频（没有源码）时，先拆片再复刻，不要凭印象写。

## 工具：rea-video（本地，ffmpeg + Python，不用账号）

```bash
git clone https://github.com/JuneYaooo/rea-video && cd rea-video && bash scripts/install_skill.sh
rea-video decompose 参考.mp4 -o out/ref --no-vlm --no-ocr --no-asr --no-stems --no-packaging --no-survey --no-moments
# 开了多模态模型时去掉 --no-vlm：实拍 / AI / 3D 的判断会准很多
```

产出是一个拆片包：`VIDEO.md`（先读这个，分层展开）→ `video/timeline.md`（一行一镜）→ `video/rhythm.md`（切点、转场、每镜关键帧）→ `video/remake.md`（复刻方案：哪些拍、哪些生成、哪些写代码）→ `frames/`（每场景原尺寸帧 + 画上去的那一层的抠图）→ `shots/`（联系表）。

## 怎么用拆片包

| 想做的事 | 读哪一层 | 接到哪 |
|---|---|---|
| 判断这条片值不值得学、学什么 | `VIDEO.md` 结论 + `video/content.md` | 决定用 `mg-styles.md` / `story-styles-*.md` 哪张卡 |
| 照着节奏剪 | `video/rhythm.md` 的切点与镜头长度 | 写进 `beat-grid.md` 的拍点表；每镜 ≤ 4.6 秒 |
| 复刻某一镜的构图 | `frames/scene_NN_end.jpg` + `scene_NN_layer.png`（画上去的那层） | 选 B-roll archetype（`broll/shots/arch/`），对照末帧调 preset 的选项与数据 |
| 复刻某一镜的动法 | `video/shots/NN.md` 的画面变化曲线 | 调 archetype 的入场 / 缓动 / 顺序；`broll-rules.md` 的入场表 |
| 整片重做 | `video/remake.md` | 生成单元走 `toolkit/gen.py video`，代码镜头按 `engine/` 合约写 |

## 对照（必做）

1. 用 `broll/scripts/create.mjs --shot <id> --stills <末拍>` 出末帧，和 `frames/scene_*_end.jpg` 并排
2. 先比三件事：主体在哪、几层、谁在动；再比配色与字号量级
3. 结构像但细节差 → 改 preset 选项；结构不像 → 换 archetype，不要硬调
4. 拆片工具的"制作方式判断"只是推断（没开 VLM 时可信度有限），以你看到的帧为准

## 红线

- 参考片里的真人、品牌、素材属于原作者：复刻的是镜头结构与动法，内容换成自己的
- 复刻出来的镜头照样走 `lint.mjs`（确定性 / 对比度 / 重叠）和 `jury.md`，像参考不是免检理由
