import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "缺口聚光修补", "category": "动态文字", "beats": ["concept", "steps"], "description": "聚光灯扫过方案找到缺口，修补步骤跟上，最后落印章。", "id": "spotlight-issue-resolution", "nameEn": "Gap Spotlight to Stamp", "group": "type-card", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "把一件事做完，比开三件事更有价值。", "sub": "看懂", "term": "幸存者偏差", "definition": "只看到活下来的，没看到倒下的", "quote": "把一件事做完，比开三件事更有价值。", "by": "示例 · 2024", "before": "多做一点。", "after": "做完一件有用的事。"};

export const OPTIONS = {"style": "marker", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
