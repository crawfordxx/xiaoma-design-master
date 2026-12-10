import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "批注三栏走查", "category": "图表数据", "beats": ["contrast", "list", "ranking"], "description": "焦点扫过三张竖图栏，批注逐条叠上，选中项被圈出。", "id": "comparison-column-annotations", "nameEn": "Annotated Column Walk", "group": "bar-chart", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 149}, {"label": "B 站", "value": 139}, {"label": "小红书", "value": 129}, {"label": "公众号", "value": 119}, {"label": "视频号", "value": 109}]};

export const OPTIONS = {"mode": "simple", "orientation": "v", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
