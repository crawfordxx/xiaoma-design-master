import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "十亿播放口播", "category": "口播叠加", "beats": ["presenter", "number"], "description": "口播人满屏站天台，字词在身边堆叠，城市照片扇开，末尾场景抬走，计数冲上十亿。", "id": "data-products-you-own", "nameEn": "Billion Views", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 71, "unit": "万", "label": "本月播放", "note": "示例"}, {"value": 118, "unit": "%", "label": "完播率"}, {"value": 74, "unit": "%", "label": "互动率"}, {"value": 71, "unit": "倍", "label": "涨粉效率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
