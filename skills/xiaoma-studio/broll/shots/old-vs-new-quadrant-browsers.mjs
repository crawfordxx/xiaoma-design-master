import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "今昔四格对比", "category": "图表数据", "beats": ["contrast"], "description": "两组田字图标格新旧并列，旧标签被划掉，新卡片浮起。", "id": "old-vs-new-quadrant-browsers", "nameEn": "Then vs Now Quadrants", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "旧版", "items": ["P95 300ms", "单 region", "手动扩容"]}, "right": {"title": "新版", "items": ["P95 180ms", "三 region", "自动扩容"]}, "rows": [{"dimension": "响应", "a": "82", "b": "112"}, {"dimension": "吞吐", "a": "89", "b": "119"}, {"dimension": "错误率", "a": "96", "b": "126"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "quadrant", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
