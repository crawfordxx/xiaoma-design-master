import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "屏墙指标俯冲", "category": "图表数据", "beats": ["product-ui", "number"], "description": "四块应用看板甩过并折成倾斜屏墙，镜头俯冲到三张指标卡翻数。", "id": "data-whip-carousel-through", "nameEn": "Screen Wall Metrics", "group": "kpi-count", "duration": 6.4};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 18, "unit": "万", "label": "本月播放", "note": "示例"}, {"value": 65, "unit": "%", "label": "完播率"}, {"value": 21, "unit": "%", "label": "互动率"}, {"value": 18, "unit": "倍", "label": "涨粉效率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "wall", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
