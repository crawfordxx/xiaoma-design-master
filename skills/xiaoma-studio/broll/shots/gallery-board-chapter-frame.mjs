import { build as arch } from './arch/list-reveal.mjs';

export const meta = {"zh": "章节画廊板", "category": "图解步骤证据", "beats": ["chapter", "ranking"], "description": "大章节号压在素材卡画廊上，其中一张被挑出。", "id": "gallery-board-chapter-frame", "nameEn": "Chapter Gallery Board", "group": "list-reveal", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "要点", "items": [{"label": "拆解岗位", "note": "明确 3–5 项核心能力", "status": "是"}, {"label": "匹配合适的人", "note": "按能力而非资历"}, {"label": "小步试点", "note": "两周一个周期", "status": "否"}, {"label": "复盘再放大", "note": "只放大有效的"}], "footnote": "来源：示例"};

export const OPTIONS = {"style": "cards", "presenter": "none", "numbered": true};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
