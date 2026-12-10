import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "户型图定位机位", "category": "口播叠加", "beats": ["presenter", "process"], "description": "路线在户型图上画到讲者标记，旁边接实时机位画面。", "id": "floorplan-pip-locator", "nameEn": "Floorplan Camera Locator", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "获客", "value": 182}, {"label": "转化", "value": 172}, {"label": "复购", "value": 162}, {"label": "口碑", "value": 152}, {"label": "效率", "value": 142}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "circle"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
