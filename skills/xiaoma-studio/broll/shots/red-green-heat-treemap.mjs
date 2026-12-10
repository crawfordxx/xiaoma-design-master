import { build as arch } from './arch/list-reveal.mjs';

export const meta = {"zh": "涨跌热力方块", "category": "口播叠加", "beats": ["chart", "contrast"], "description": "红绿方块按权重涨缩并跳出涨跌数，领头者被圈出，旁有人像窗。", "id": "red-green-heat-treemap", "nameEn": "Gain Loss Heat Treemap", "group": "list-reveal", "duration": 6.6, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "要点", "items": [{"label": "拆解岗位", "note": "明确 3–5 项核心能力", "status": "是"}, {"label": "匹配合适的人", "note": "按能力而非资历"}, {"label": "小步试点", "note": "两周一个周期", "status": "否"}, {"label": "复盘再放大", "note": "只放大有效的"}], "footnote": "来源：示例"};

export const OPTIONS = {"style": "pills", "presenter": "circle"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
