import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "界面聚光", "category": "产品UI", "beats": ["product-ui", "steps"], "description": "应用界面压暗，一束聚光收拢到某一面板上。", "id": "dimmed-ui-cutout-spotlight", "nameEn": "Dimmed UI Spotlight", "group": "ui-window", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "console.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "kpis": [{"label": "P95 延迟", "value": "180", "unit": "ms"}, {"label": "QPS", "value": "1.2", "unit": "万"}, {"label": "可用性", "value": "99.99", "unit": "%"}, {"label": "成本下降", "value": "37", "unit": "%"}]};

export const OPTIONS = {"content": "dashboard", "cursor": true, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
