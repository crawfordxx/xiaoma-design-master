import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "双牌反超", "category": "图表数据", "beats": ["contrast", "number"], "description": "两块数值牌在标题下跳数，后来者反超并与第一名换位。", "id": "dual-plaque-valuation-pk", "nameEn": "Overtake Value Plaques", "group": "compare", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "口播版", "items": ["单人出镜", "3 天一条", "完播 41%"]}, "right": {"title": "混剪版", "items": ["口播 + B-roll", "5 天一条", "完播 58%"]}, "rows": [{"dimension": "抖音", "a": "123", "b": "153"}, {"dimension": "B 站", "a": "130", "b": "160"}, {"dimension": "小红书", "a": "137", "b": "167"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "panels", "presenter": "dual", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
