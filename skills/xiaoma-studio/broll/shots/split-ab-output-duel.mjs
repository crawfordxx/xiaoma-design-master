import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "双答对决", "category": "图表数据", "beats": ["contrast", "ranking"], "description": "同一问题的两个答案左右并排，清楚的那个逐条打勾胜出。", "id": "split-ab-output-duel", "nameEn": "Side-by-Side Output Duel", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "旧版", "items": ["P95 300ms", "单 region", "手动扩容"]}, "right": {"title": "新版", "items": ["P95 180ms", "三 region", "自动扩容"]}, "rows": [{"dimension": "响应", "a": "84", "b": "114"}, {"dimension": "吞吐", "a": "91", "b": "121"}, {"dimension": "错误率", "a": "98", "b": "128"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "panels", "presenter": "none", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
