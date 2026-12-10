import { build as arch } from './arch/type-card.mjs';

export const meta = {"zh": "主角数字跳动", "category": "动态文字", "beats": ["number", "takeaway"], "description": "一道光带扫出主数字，缓动跳升，背后升起一条细曲线。", "id": "stat-count-up", "nameEn": "Stat Count Up", "group": "type-card", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"kicker": "结论", "title": "延迟每少 100 毫秒，转化就多一分。", "sub": "看懂", "term": "P95 延迟", "definition": "95% 的请求都低于这个时间", "quote": "延迟每少 100 毫秒，转化就多一分。", "by": "示例 · 2026", "before": "接口响应很快。", "after": "P95 延迟 180 毫秒，比上一版快 40%。"};

export const OPTIONS = {"style": "marker", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
