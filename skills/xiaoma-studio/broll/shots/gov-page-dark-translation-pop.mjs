import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "公文白话弹卡", "category": "口播叠加", "beats": ["evidence", "concept"], "description": "红条标出公文里的关键一行，随后弹出深色卡片用白话解释。", "id": "gov-page-dark-translation-pop", "nameEn": "Official Page Plain English Pop", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 125}, {"label": "B 站", "value": 115}, {"label": "小红书", "value": 105}, {"label": "公众号", "value": 95}, {"label": "视频号", "value": 85}]};

export const OPTIONS = {"mode": "simple", "orientation": "h", "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
