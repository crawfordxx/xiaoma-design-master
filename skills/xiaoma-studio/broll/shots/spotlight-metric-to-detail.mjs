import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "环形数字推近", "category": "动态文字", "beats": ["number", "evidence"], "description": "截图上的百分比圆环消散，镜头推进框出数字背后的证据。", "id": "spotlight-metric-to-detail", "nameEn": "Metric to Interface Detail", "group": "type-card", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "增长 35 倍", "sub": "同比", "term": "完播率", "definition": "看完的人占开头的人的比例", "quote": "观众不是看完了才点赞，是看懂了才点赞。", "by": "示例 · 2025", "before": "标题写长一点。", "after": "前三个字就要有钩子。", "unit": "倍", "value": 35};

export const OPTIONS = {"style": "stat", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
