import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "线框引文弹出", "category": "动态文字", "beats": ["quote", "takeaway"], "description": "手绘网页里一行文案弹出成大引语，用来点评网站话术。", "id": "ink-wireframe-quote-popout", "nameEn": "Wireframe Quote Pop-Out", "group": "type-card", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "快不等于清楚", "sub": "一次小的时间测试", "term": "幸存者偏差", "definition": "只看到活下来的，没看到倒下的", "quote": "把一件事做完，比开三件事更有价值。", "by": "示例 · 2024", "before": "多做一点。", "after": "做完一件有用的事。"};

export const OPTIONS = {"style": "quote", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
