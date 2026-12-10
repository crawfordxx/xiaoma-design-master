import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "关键词色块", "category": "动态文字", "beats": ["takeaway", "concept"], "description": "话音落下瞬间，粗体关键词啪地落到实色块上，位于口播人像旁。", "id": "keyword-block", "nameEn": "Keyword Block", "group": "type-card", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "快不等于清楚", "sub": "一次小的时间测试", "term": "P95 延迟", "definition": "95% 的请求都低于这个时间", "quote": "延迟每少 100 毫秒，转化就多一分。", "by": "示例 · 2026", "before": "接口响应很快。", "after": "P95 延迟 180 毫秒，比上一版快 40%。"};

export const OPTIONS = {"style": "keyword", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
