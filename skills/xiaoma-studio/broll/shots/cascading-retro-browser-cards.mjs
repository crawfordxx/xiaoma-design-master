import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "复古窗定位对比", "category": "图表数据", "beats": ["contrast"], "description": "复古浏览器窗里，模糊说法被划掉，具体卖点压在其上。", "id": "cascading-retro-browser-cards", "nameEn": "Cascading Retro Windows", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "个人版", "items": ["只有你", "¥12/月", "2 分钟"]}, "right": {"title": "团队版", "items": ["最多 10 人", "¥48/月", "1 天"]}, "rows": [{"dimension": "获客", "a": "86", "b": "116"}, {"dimension": "转化", "a": "93", "b": "123"}, {"dimension": "复购", "a": "100", "b": "130"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "panels", "presenter": "none", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
