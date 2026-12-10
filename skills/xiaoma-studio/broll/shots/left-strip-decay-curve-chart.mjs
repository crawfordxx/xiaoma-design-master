import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "竖条衰减曲线", "category": "口播叠加", "beats": ["presenter", "chart"], "description": "口播人像立在窄条旁，绿转红曲线随时间一路下滑。", "id": "left-strip-decay-curve-chart", "nameEn": "Presenter Strip Decay Curve", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 181}, {"label": "B 站", "value": 171}, {"label": "小红书", "value": 161}, {"label": "公众号", "value": 151}, {"label": "视频号", "value": 141}]};

export const OPTIONS = {"mode": "simple", "orientation": "h", "presenter": "left-strip"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
