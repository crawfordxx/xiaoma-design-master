import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "行话解码卡", "category": "动态文字", "beats": ["quote", "takeaway"], "description": "上半是原话引语，下半是白话释义，下划线划过并标出年份。", "id": "bilingual-quote-underline-card", "nameEn": "Quote and Plain Gloss Card", "group": "type-card", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "延迟每少 100 毫秒，转化就多一分。", "sub": "看懂", "term": "P95 延迟", "definition": "95% 的请求都低于这个时间", "quote": "延迟每少 100 毫秒，转化就多一分。", "by": "示例 · 2026", "before": "接口响应很快。", "after": "P95 延迟 180 毫秒，比上一版快 40%。"};

export const OPTIONS = {"style": "marker", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
