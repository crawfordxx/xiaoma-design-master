import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "竖屏短片展示台", "category": "图解步骤证据", "beats": ["evidence", "number"], "description": "竖屏片段在粉彩几何台上播放，旁边播放量数字攀升。", "id": "vertical-reel-pastel-stage", "nameEn": "Vertical Reel Showcase", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 218, "unit": "条", "label": "本月更新", "note": "示例"}, {"value": 114, "unit": "%", "label": "完播率"}, {"value": 103, "unit": "%", "label": "互动率"}, {"value": 94, "unit": "%", "label": "转粉率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
