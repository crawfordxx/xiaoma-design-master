# archetype 清单与数据约定（v1）

每个 archetype 的 `data` 字段是 preset 要填的内容；`options` 是版式开关。字段名一经确定不要改（preset 批量依赖）。所有列表字段：preset 给几条就画几条，空数组 / 缺省回退 archetype 自带的示例（示例也必须是中文）。

| archetype | 覆盖的镜头类型 | data | options |
|---|---|---|---|
| `kpi-count` ✅ | 大数字计数、KPI 条、数字墙、主数字 + 规格签、口播旁浮卡 | `title, kicker?, kpis:[{value, unit?, label?, note?, icon?, digits?}], footnote?, tags?[]` | `style: strip|wall|trio|hero|float`, `highlight`, `presenter` |
| `bar-chart` ✅ | 竖柱 / 横条 / 排名榜 / 堆叠 / 分组 / 盈亏对开 / 满轨占比 / 百分百条 | `title, kicker?, unit?, footnote?, series?, colors?, items:[{label, value?, display?, values?, note?}]` | `mode: simple|ranked|stacked|grouped|diverging|track|100`, `orientation: v|h`, `highlight`, `values`, `target:{value,label}`, `mono`, `sharp`, `glow`, `digits`, `presenter` |
| `line-chart` | 折线画趋势、双线相关、面积堆叠、回撤、阈值打点 | `title, unit?, footnote?, x:[...], series:[{name, values, dashed?}], area?, callouts:[{i, label}], stat:{label, value, unit?}` | `style: line|area|dual|drawdown`, `threshold:{value,label}`, `presenter` |
| `donut` | 环图、仪表、雷达、华夫格、扇块弹出 | `title, value, total?, label?, note?, segments?:[{label, value}], axes?:[{label, value}] (radar)` | `style: ring|gauge|radar|waffle|segments`, `presenter` |
| `table-highlight` | 表格落定高亮行 / 格、浮卡数字、扫描行、状态标签表、预测表 | `title, header:[...], rows:[[...]], footnote?` | `highlightRow`, `highlightCol`, `floatCard:{value, unit, label}`, `scan: bool`, `statusCol`, `presenter` |
| `list-reveal` | 要点 / 清单 / 打勾 / 胶囊条 / 横幅 / 文件夹标签 / 渐进高亮 / 三态印章 / 编号贴片 / 图标行 | `title, kicker?, items:[{label, note?, status?, icon?}], footnote?` | `style: pills|banners|cards|checklist|folders|labels|icons`, `highlight`, `progressive: bool`, `stamps: bool`, `numbered: bool`, `presenter` |
| `card-grid` | 2×2 / 3×2 / 九宫 / 便当 / 优先落牌 / 扇形手牌 / 叠卡 | `title, cards:[{title, note?, icon?, value?, unit?, badge?, image?}], footnote?` | `cols`, `rows`, `badgeIndex`, `style: grid|bento|fan|stack`, `selectIndex`, `presenter` |
| `compare` | 双栏对垒、勾叉矩阵、判定章、象限聚焦、前后对比、双档滑条 | `title, left:{title, items[]}, right:{title, items[]}, verdict?, rows?:[{dimension, a, b}]` | `style: panels|matrix|verdict|quadrant|before-after|sliders`, `winner: left|right`, `presenter` |
| `steps-flow` | 步骤节点、箭头流程、文件夹阶梯、编号步骤条 | `title, steps:[{title, note?, icon?}], footnote?` | `orientation: h|v`, `style: nodes|cards|chevrons|tabs`, `current`, `presenter` |
| `timeline` | 时间轴逐点亮、三级路线图、里程碑详解、竖向路线 | `title, milestones:[{time, title, note?}], footnote?` | `style: track|roadmap|vertical`, `highlight`, `presenter` |
| `flow-nodes` | 多入一出 / 一入多出 / 中枢分发 / 金字塔 / 层级栈 / 因果箭 / 小漏斗 | `title, inputs:[{label}], outputs:[{label}], center:{label, note?}, tiers?:[{label, note?}]` | `style: converge|fanout|hub|pyramid|layers|arrows|funnel`, `presenter` |
| `type-card` | 关键词色块、荧光笔金句、术语卡、引语、观点、对错章、主数字、行话解码、打字标题 | `kicker?, title, sub?, term?, definition?, quote?, by?, before?, after?, lines?:[]` | `style: keyword|marker|term|quote|statement|verdict|stat|bilingual|typed`, `presenter` |
| `chapter-card` | 章节卡、罗马数字、灯牌提问、描边跑光、网格平移、年份胶囊 | `chapter, title, subtitle?` | `style: pill|roman|question|orbit|grid|year` |
| `transition-card` | 擦除 / 故障 / 像素 / 折展 / 砸题 / 方块溶解 / 字符拼词 | `title, sub?, word?` | `style: wipe|glitch|pixel|unfold|smash|tiles|ascii` |
| `quote-card` | 引言牌、好评墙、帖子拍结论、双语引语、人物卡特质章 | `quotes:[{text, by?, avatar?, stars?}], title?, stamp?` | `style: plaque|wall|post|card`, `highlight`, `presenter` |
| `ui-window` | 浏览器 / 应用窗：仪表盘、表格、聊天、清单、命令栏 + 光标 + 标注 | `url?, title, kpis?:[], rows?:[[...]], chat?:[{from, text}], list?:[], typed?, callouts:[{label, x, y}], footnote?` | `content: dashboard|table|chat|list|omnibox`, `cursor: bool`, `clickAt:{x,y}`, `presenter` |
| `ui-phone` | 手机特写：列表、圆环进度、聊天、通知堆叠、批准按钮、钱包 | `app, screen:{ring?:{value,label}, list?:[], chat?:[], notifications?:[], balance?:{value, unit}}, callouts:[{label}]` | `style: app|lock|wallet`, `approve: bool`, `presenter` |
| `doc-evidence` | 文档 / 论文 / 公文：荧光笔逐句、红框、引线批注、盖章、双语对照 | `masthead?, title?, lines:[], highlight:[indexes], box?:index, callout:{label, note}?, stamp?, translation?:[]` | `style: paper|dark|bilingual|card`, `presenter` |
| `launch-hero` | 标题压印仪表盘、logo 墙、斜地立体字、倍速标、CTA 点击、字标 + 标语 | `title, sub?, cta?, logos?:[{label}], multiplier?:{value, unit}, stats?:[]` | `style: stamp|logos|isometric|benchmark|cta|lockup`, `device: dashboard|phone|laptop|none` |
| `media-collage` | 照片卡扇形 / 叠卡 / 墙 / 情绪板（无图时用色块 + 图标占位） | `title, photos:[{caption?, image?}], footnote?` | `style: fan|stack|wall|board`, `selectIndex`, `presenter` |

约定：
- 所有 `title` 可省略；省略时内容区占满
- `footnote` 画在内容区底部，小字
- `presenter` 为 none 时内容区占满安全区；有口播窗时内容区自动缩小
- 示例数据（archetype 自带）必须是中文通用场景，不含品牌名
