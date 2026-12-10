import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "页面审计双屏", "category": "图表数据", "beats": ["contrast", "steps"], "description": "左边网页、右边简短审计清单，逐项打勾核对。", "id": "page-vs-audit-split", "nameEn": "Page vs Audit Split", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "口播版", "items": ["单人出镜", "3 天一条", "完播 41%"]}, "right": {"title": "混剪版", "items": ["口播 + B-roll", "5 天一条", "完播 58%"]}, "rows": [{"dimension": "抖音", "a": "94", "b": "124"}, {"dimension": "B 站", "a": "101", "b": "131"}, {"dimension": "小红书", "a": "108", "b": "138"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "matrix", "presenter": "none", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
