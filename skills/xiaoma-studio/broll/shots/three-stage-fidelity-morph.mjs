import { build as arch } from './arch/line-chart.mjs';

export const meta = {"zh": "三段精度进化", "category": "图表数据", "beats": ["process", "steps"], "description": "线框、网格、成品从左到右依次显影，展示从粗到细。", "id": "three-stage-fidelity-morph", "nameEn": "Three Stage Fidelity Build", "group": "line-chart", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "趋势", "unit": "万", "x": ["1月", "2月", "3月", "4月", "5月", "6月"], "series": [{"name": "优化后", "values": [68, 79, 90, 101, 112, 123]}], "stat": {"label": "总变化", "value": 250, "unit": "%"}, "callouts": [{"i": 2, "label": "改版上线"}]};

export const OPTIONS = {"style": "line", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
