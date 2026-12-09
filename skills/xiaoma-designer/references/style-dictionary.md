# 表现层：风格词典

> 摄影接管"像"之后，视觉的价值转向"表现"。流派是前人验证过的视觉词汇表——选一个，比发明一个稳。

## 使用方法

1. 拿策略层的「基调关键词」在下表"情绪适配"列匹配 1-2 个候选流派；**现代产品 / 品牌 / 封面 / deck / B-roll 类题材先查 `style-library.md`（24 式，带色值、字号、圆角与禁忌），艺术史流派只做点缀层**
2. 读该流派"视觉特征"，转写成提示词/设计规则
3. 提示词里**必须**包含：流派名 + 媒介质感 + 2-3 个特征词；禁用空泛词（精美/高级/大气）

## 风格词典

| 流派 | 视觉特征 | 情绪适配 | 提示词关键词（中/英） |
|---|---|---|---|
| 浮世绘 | 平涂色块、波浪云纹线条、大胆透视 | 东方、宁静、力量 | ukiyo-e, woodblock print, flat color |
| 水墨写意 | 留白、笔触浓淡、逸笔草草 | 禅意、古典、空灵 | ink wash, sumi-e, negative space |
| Art Deco | 几何对称、金色线条、装饰框架 | 华丽、复古、都市 | art deco, geometric, gilded lines |
| 包豪斯 | 三原色+黑白、基本形、功能主义 | 现代、理性、先锋 | bauhaus, primary colors, geometric |
| 瑞士国际主义 | 网格、无衬线大字、非对称平衡 | 专业、编辑感、冷静 | swiss style, grid layout, sans-serif |
| 工艺美术 | 手作纹理、植物纹样、中世纪感 | 温暖、匠心、自然 | arts and crafts, botanical pattern |
| 新艺术运动 | 藤蔓曲线、纤细人物线条、花卉 | 优雅、梦幻、装饰 | art nouveau, organic curves |
| 印象派 | 碎笔触、外光、瞬间氛围 | 柔和、诗意、光 | impressionist, broken brushwork |
| 后印象派 | 主观色、厚涂、形变 | 炽热、个性、生命力 | post-impressionist, impasto, bold color |
| 野兽派 | 高饱和原色、平涂、狂野轮廓 | 激情、解放、活力 | fauvism, vivid flat color |
| 表现主义 | 扭曲形、主观色、强烈情绪 | 焦虑、冲击、呐喊 | expressionism, distorted, emotional |
| 立体主义 | 多视点拼贴、几何解构 | 智性、先锋、音乐感 | cubism, fragmented geometry |
| 未来主义 | 连续动线、速度线、重复形 | 速度、科技、躁动 | futurism, motion lines, dynamic |
| 风格派 | 三原色+直角+黑白网格 | 秩序、纯粹、现代 | de stijl, mondrian, right angles |
| 构成主义 | 红黑白、斜线、照片拼贴 | 号召、力量、革命感 | constructivism, diagonal, poster art |
| 超现实主义 | 逼真物象的错误并置 | 梦境、荒诞、吸引 | surrealism, impossible juxtaposition |
| 达达 | 拼贴、错位、反逻辑 | 反叛、戏谑 | dada, collage, anti-logic |
| 抽象表现主义 | 滴洒、大笔触、行动痕迹 | 原始、能量、直觉 | abstract expressionism, drip, gesture |
| 波普 | 丝网网点、高饱和撞色、复数 | 流行、戏谑、消费 | pop art, halftone, screen print |
| 极简主义 | 大留白、少元素、精确 | 高级、克制、信任 | minimalist, generous whitespace |
| 孟菲斯 | 几何糖果色、反常规组合 | 活泼、年轻、潮流 | memphis design, playful geometric |
| 复古旅行海报 | 扁平色块、几何化风景、丝网颗粒 | 向往、怀旧、目的地 | vintage travel poster, flat, grain |
| 蒸汽波/赛博 | 霓虹渐变、故障、旧电脑 UI | 迷幻、未来、疏离 | vaporwave, glitch, neon gradient |
| 等距 2.5D | 轴测视角、模块化场景 | 科技、系统、说明 | isometric, 2.5d, axonometric |
| 手绘线稿 | 单线勾勒、淡彩、纸纹 | 亲切、人文、日记感 | hand-drawn line art, sketch, paper |

## 媒介质感词（叠加用，去 AI 味的关键）

丝网印刷颗粒 / 纸张纹理 / 版画肌理 / 胶片颗粒 / 水彩晕染边缘 / 粗糙铅笔线 / 孔版印刷
→ screen-print grain, paper texture, film grain, risograph

## 两套词典，别用错

| 要定的 | 用哪个 | 在哪 |
|---|---|---|
| **一张图**长什么样（海报 / 封面 / 插画 / 生图提示词） | 本文件（艺术流派词典） | `style-dictionary.md` |
| **一个界面**长什么样（网站 / App / 落地页 / 后台） | UI 风格库 | `shared/ui-design-styles/README.md`（18 个结构原型 × 6 套调色板） |
| **一个界面怎么动**（Agent 对话 / 仪表盘 / 编辑器） | 交互模式库 | `shared/ui-interactions/README.md` |

做 UI 时：先走风格库定 tokens，再用本文件的"媒体质感词"给要生成的图定调。两套可以叠加：void-poster-mute 结构的网站 + 本文件的"极简主义"流派做配图。

## 像与表现

- AI 生图的默认倾向是"像"（讨好眼睛的平均脸），必须用流派 + 质感词把它拽向"表现"
- 一张图只属于一个流派世界；混搭仅限"主风格 + 媒介质感"

## 人文底蕴检查（AI 味排除清单）

- [ ] 有明确的流派/媒介，而非"高清、唯美、梦幻"
- [ ] 有可说出的"想法"（一个视角、一个并置、一个瞬间），而非元素堆砌
- [ ] 有不完美（笔触、颗粒、留白），而非无菌感
- [ ] 画面元素彼此讲同一个故事

## 四重境界（自我表达成熟度，供自评）

1. 不知道自己不知道：套模板，感觉良好
2. 知道自己不知道：能看出差距，说不出原因
3. 知道自己知道：能拆解任何作品的层次与手法
4. 忘掉套路：规范内化后的自由表达，从心所欲不逾矩
