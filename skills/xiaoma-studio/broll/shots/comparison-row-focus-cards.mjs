import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "双列高亮扫读", "category": "图表数据", "beats": ["contrast", "list"], "description": "两列素材清单并排，高亮带先扫左列再扫右列。", "id": "comparison-row-focus-cards", "nameEn": "Row Focus Cards", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 186}, {"label": "B 站", "value": 176}, {"label": "小红书", "value": 166}, {"label": "公众号", "value": 156}, {"label": "视频号", "value": 146}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
