import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "规则配文档证据", "category": "动态文字", "beats": ["evidence", "quote"], "description": "上方编号规则，下方文档原句佐证，关键词高亮。", "id": "rule-header-doc-proof-split", "nameEn": "Rule With Doc Proof", "group": "type-card", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "快不等于清楚", "sub": "一次小的时间测试", "term": "P95 延迟", "definition": "95% 的请求都低于这个时间", "quote": "延迟每少 100 毫秒，转化就多一分。", "by": "示例 · 2026", "before": "接口响应很快。", "after": "P95 延迟 180 毫秒，比上一版快 40%。"};

export const OPTIONS = {"style": "keyword", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
