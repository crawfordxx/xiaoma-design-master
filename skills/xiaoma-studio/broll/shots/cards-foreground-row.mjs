import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "口播前景四卡", "category": "口播叠加", "beats": ["presenter", "list"], "description": "四张图片卡落在口播人旁依次归位，面部始终不被遮挡。", "id": "cards-foreground-row", "nameEn": "Presenter Foreground Card Row", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "ms", "items": [{"label": "响应", "value": 139}, {"label": "吞吐", "value": 129}, {"label": "错误率", "value": 119}, {"label": "延迟", "value": 109}, {"label": "成本", "value": 99}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
