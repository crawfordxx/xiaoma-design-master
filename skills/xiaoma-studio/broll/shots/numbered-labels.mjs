import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "数字贴片报点", "category": "动态文字", "beats": ["list", "number"], "description": "白色数字贴片绕着口播人像的头部逐个弹出，预告要讲几点。", "id": "numbered-labels", "nameEn": "Numbered Labels", "group": "type-card", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "增长 54 倍", "sub": "同比", "term": "幸存者偏差", "definition": "只看到活下来的，没看到倒下的", "quote": "把一件事做完，比开三件事更有价值。", "by": "示例 · 2024", "before": "多做一点。", "after": "做完一件有用的事。", "unit": "倍", "value": 54};

export const OPTIONS = {"style": "stat", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
