import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "人后话题云", "category": "口播叠加", "beats": ["concept", "presenter"], "description": "大号主题标题藏在口播人像身后，相关词围绕头部聚拢。", "id": "type-topic-cloud", "nameEn": "Topic Cloud Behind Presenter", "group": "type-card", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "快不等于清楚", "sub": "一次小的时间测试", "term": "完播率", "definition": "看完的人占开头的人的比例", "quote": "观众不是看完了才点赞，是看懂了才点赞。", "by": "示例 · 2025", "before": "标题写长一点。", "after": "前三个字就要有钩子。"};

export const OPTIONS = {"style": "typed", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
