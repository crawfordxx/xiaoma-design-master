import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "卡片概率圈选", "category": "图表数据", "beats": ["ranking", "chart"], "description": "索引卡上按名次排的选项带概率条，红铅笔圈出胜者。", "id": "index-card-probability-pencil", "nameEn": "Index Card Odds and Pencil", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "份额与排名", "unit": "万", "items": [{"label": "抖音", "value": 133}, {"label": "B 站", "value": 123}, {"label": "小红书", "value": 113}, {"label": "公众号", "value": 103}, {"label": "视频号", "value": 93}]};

export const OPTIONS = {"mode": "ranked", "orientation": "v", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
