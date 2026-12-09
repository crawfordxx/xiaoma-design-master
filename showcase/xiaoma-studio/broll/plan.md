# B-roll 逐句镜头计划

共 10 句，64.4 秒；现成镜头 10 句，需要自建 0 句。

| # | 时间 | 台词 | 句型 | 镜头 | 命令 |
|---|---|---|---|---|---|
| 1 | 0.0–6.3s | 大家好，我是小马，今天用五分钟讲清楚口播视频怎么配 B-roll。 | 介绍人 | **三联玻璃名条** `lower-third-glass-trio`<br>**斜切名牌条** `lower-third-nameplate`<br>**双栏数据坞条** `overlay-dock-dual-bars` | ✓ |
| 2 | 6.5–12.5s | 先说结论：B-roll 不是装饰，是让观众每句话都"看见"一个东西。 | 结论 / 引语 | **管线打包成品** `diagram-pipeline-package`<br>**人后大标题** `type-behind-subject`<br>**文案改写卡** `type-copy-correction` | ✓ |
| 3 | 12.7–17.7s | 第一步，把逐字稿按句切开，每句判断它是什么句型。 | 步骤 | **编号步骤条** `steps-numbered-pill`<br>**步骤引线标注** `diagram-anchored-callouts`<br>**闭环循环搭建** `diagram-cycle-build` | ✓ |
| 4 | 17.9–24.9s | 第二步，给每种句型准备两三个固定镜头，比如数字用 KPI 条，对比用矩阵。 | 步骤 / 对比 | **编号步骤条** `steps-numbered-pill`<br>**步骤引线标注** `diagram-anchored-callouts`<br>**闭环循环搭建** `diagram-cycle-build` | ✓ |
| 5 | 25.1–32.3s | 第三步，对齐时长：句子短就把镜头加速到 1.6 倍，句子长就停在结束帧。 | 步骤 / 数字 | **编号步骤条** `steps-numbered-pill`<br>**步骤引线标注** `diagram-anchored-callouts`<br>**闭环循环搭建** `diagram-cycle-build` | ✓ |
| 6 | 32.5–38.8s | 2023 年我们测了 149 条视频，人工精编的页面流量高了 3.4 倍。 | 时间线 / 数字 | **里程碑节点详解** `diagram-milestone-detail`<br>**泳道时序图** `diagram-sequence-lanes`<br>**时间轴逐点亮** `diagram-timeline-nodes` | ✓ |
| 7 | 39.0–47.5s | 和纯 AI 生成的页面相比，精编页面的自然流量占比是 27.4%，而 AI 页面只有 8.1%。 | 对比 / 图表 | **双栏数据坞条** `overlay-dock-dual-bars`<br>**算式到回报** `compare-calc-roi`<br>**功能对比矩阵** `compare-feature-matrix` | ✓ |
| 8 | 47.7–55.6s | 为什么会这样？因为搜索引擎奖励的是"有人看过"的页面，而不是"机器生成"的页面。 | 对比 / 引语 | **双栏数据坞条** `overlay-dock-dual-bars`<br>**算式到回报** `compare-calc-roi`<br>**功能对比矩阵** `compare-feature-matrix` | ✓ |
| 9 | 55.8–62.9s | 打开后台，点击数据面板，你会看到四个指标：更新数、完播率、互动率、转粉率。 | 产品界面 / 列举 | **五机扇形展开** `ui-phone-coverflow-fan`<br>**三联玻璃名条** `lower-third-glass-trio`<br>**五强榜单卡** `ranking-top-five` | ✓ |
| 10 | 63.1–66.2s | 最后记住一句话：快不等于清楚。 | 结论 | **管线打包成品** `diagram-pipeline-package`<br>**人后大标题** `type-behind-subject`<br>**文案改写卡** `type-copy-correction` | ✓ |

生成命令见 plan.json 每条的 build 字段。每句先 `--sheet` 看拼图，再 `--render` 出片。
