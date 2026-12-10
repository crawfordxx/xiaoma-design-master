import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "荧光笔划金句", "category": "动态文字", "beats": ["quote", "takeaway"], "description": "口播人像旁升起引语卡，半透明荧光笔扫过关键短语。", "id": "marker-highlight", "nameEn": "Marker Highlight", "group": "type-card", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "把一件事做完，比开三件事更有价值。", "sub": "看懂", "term": "幸存者偏差", "definition": "只看到活下来的，没看到倒下的", "quote": "把一件事做完，比开三件事更有价值。", "by": "示例 · 2024", "before": "多做一点。", "after": "做完一件有用的事。"};

export const OPTIONS = {"style": "marker", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
