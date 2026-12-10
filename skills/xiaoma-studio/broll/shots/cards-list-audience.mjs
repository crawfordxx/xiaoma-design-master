import { build as arch } from './arch/list-reveal.mjs';

export const meta = {"zh": "三问扩散人群", "category": "图解步骤证据", "beats": ["list", "concept"], "description": "三个问题在高亮人物旁搭起，波浪铺满整个人群。", "id": "cards-list-audience", "nameEn": "Questions to Crowd", "group": "list-reveal", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "要点", "items": [{"label": "拆解岗位", "note": "明确 3–5 项核心能力", "status": "是"}, {"label": "匹配合适的人", "note": "按能力而非资历"}, {"label": "小步试点", "note": "两周一个周期", "status": "否"}, {"label": "复盘再放大", "note": "只放大有效的"}], "footnote": "来源：示例"};

export const OPTIONS = {"style": "pills", "presenter": "none", "numbered": true, "stamps": false};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
