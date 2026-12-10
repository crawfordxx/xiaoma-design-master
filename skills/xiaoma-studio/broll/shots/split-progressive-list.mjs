import { build as arch } from './arch/bar-chart.mjs';

export const meta = {"zh": "口播配渐进清单", "category": "口播叠加", "beats": ["presenter", "list"], "description": "口播占半屏，另半屏短要点逐条出现，一条强调竖条逐条下移。", "id": "split-progressive-list", "nameEn": "Progressive Presenter List", "group": "bar-chart", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "逐项对比", "unit": "万", "items": [{"label": "抖音", "value": 122}, {"label": "B 站", "value": 112}, {"label": "小红书", "value": 102}, {"label": "公众号", "value": 92}, {"label": "视频号", "value": 82}]};

export const OPTIONS = {"mode": "simple", "orientation": "h", "presenter": "split"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
