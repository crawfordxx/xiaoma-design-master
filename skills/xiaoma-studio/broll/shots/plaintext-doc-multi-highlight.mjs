import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "纯文逐句高亮", "category": "动态文字", "beats": ["list", "takeaway"], "description": "一份纯文本文件，关键短语一条条被高亮，适合讲规则或要点。", "id": "plaintext-doc-multi-highlight", "nameEn": "Highlighted Plain-Text Doc", "group": "type-card", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "延迟每少 100 毫秒，转化就多一分。", "sub": "看懂", "term": "P95 延迟", "definition": "95% 的请求都低于这个时间", "quote": "延迟每少 100 毫秒，转化就多一分。", "by": "示例 · 2026", "before": "接口响应很快。", "after": "P95 延迟 180 毫秒，比上一版快 40%。"};

export const OPTIONS = {"style": "marker", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
