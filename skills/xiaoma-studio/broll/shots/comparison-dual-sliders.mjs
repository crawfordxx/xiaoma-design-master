import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "双向倾向尺", "category": "图表数据", "beats": ["contrast", "number"], "description": "两把刻度尺各自滑到读数，再用括号把两个读数连到一串选项。", "id": "comparison-dual-sliders", "nameEn": "Dual Tendency Scales", "group": "compare", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "旧版", "items": ["P95 300ms", "单 region", "手动扩容"]}, "right": {"title": "新版", "items": ["P95 180ms", "三 region", "自动扩容"]}, "rows": [{"dimension": "响应", "a": "69", "b": "99"}, {"dimension": "吞吐", "a": "76", "b": "106"}, {"dimension": "错误率", "a": "83", "b": "113"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "sliders", "presenter": "dual"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
