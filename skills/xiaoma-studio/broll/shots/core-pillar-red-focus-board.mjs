import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "核心业务红亮", "category": "图表数据", "beats": ["chart", "ranking"], "description": "副业渐灰，核心业务亮红，占比数字一路往上数。", "id": "core-pillar-red-focus-board", "nameEn": "Core Business Focus Board", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 213, "unit": "条", "label": "本月更新", "note": "示例"}, {"value": 109, "unit": "%", "label": "完播率"}, {"value": 98, "unit": "%", "label": "互动率"}, {"value": 89, "unit": "%", "label": "转粉率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
