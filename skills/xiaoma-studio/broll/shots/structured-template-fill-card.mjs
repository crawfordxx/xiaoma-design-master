import { build as arch } from './arch/list-reveal.mjs';

export const meta = {"zh": "虚化背景填空卡", "category": "动态文字", "beats": ["list", "concept"], "description": "填空模板卡浮在虚化画面上，逐格打出内容。", "id": "structured-template-fill-card", "nameEn": "Blurred Backdrop Fill-In Card", "group": "list-reveal", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "要点", "items": [{"label": "拆解岗位", "note": "明确 3–5 项核心能力", "status": "是"}, {"label": "匹配合适的人", "note": "按能力而非资历"}, {"label": "小步试点", "note": "两周一个周期", "status": "否"}, {"label": "复盘再放大", "note": "只放大有效的"}], "footnote": "来源：示例"};

export const OPTIONS = {"style": "cards", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
