import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "斜切四联对比", "category": "图表数据", "beats": ["contrast", "list"], "description": "同一片段切成四条斜片各带一种风格，选中的那条被描边。", "id": "quad-angled-sample-compare", "nameEn": "Four Angled Slices", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "口播版", "items": ["单人出镜", "3 天一条", "完播 41%"]}, "right": {"title": "混剪版", "items": ["口播 + B-roll", "5 天一条", "完播 58%"]}, "rows": [{"dimension": "抖音", "a": "125", "b": "155"}, {"dimension": "B 站", "a": "132", "b": "162"}, {"dimension": "小红书", "a": "139", "b": "169"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "panels", "presenter": "none", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
