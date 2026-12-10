import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "双机计时竞速", "category": "图表数据", "beats": ["contrast", "number"], "description": "两部手机同做一件事，计时器实时对跑，比谁更快。", "id": "dual-phone-timer-pk", "nameEn": "Dual Phone Speed Race", "group": "compare", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "口播版", "items": ["单人出镜", "3 天一条", "完播 41%"]}, "right": {"title": "混剪版", "items": ["口播 + B-roll", "5 天一条", "完播 58%"]}, "rows": [{"dimension": "抖音", "a": "70", "b": "100"}, {"dimension": "B 站", "a": "77", "b": "107"}, {"dimension": "小红书", "a": "84", "b": "114"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "panels", "presenter": "dual", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
