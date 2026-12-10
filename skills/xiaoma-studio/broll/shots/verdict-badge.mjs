import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "对错判定章", "category": "动态文字", "beats": ["contrast", "takeaway"], "description": "一行被红叉否掉，另一行盖绿勾通过，各自踩点弹出。", "id": "verdict-badge", "nameEn": "Verdict Badge", "group": "type-card", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "快不等于清楚", "sub": "改后", "term": "完播率", "definition": "看完的人占开头的人的比例", "quote": "观众不是看完了才点赞，是看懂了才点赞。", "by": "示例 · 2025", "before": "标题写长一点。", "after": "前三个字就要有钩子。"};

export const OPTIONS = {"style": "verdict", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
