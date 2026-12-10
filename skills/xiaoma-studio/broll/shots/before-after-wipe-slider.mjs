import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "前后对比滑块", "category": "图表数据", "beats": ["contrast", "transition"], "description": "滑块手柄从一帧画面上横扫而过，停在中点，左右并显修改前后。", "id": "before-after-wipe-slider", "nameEn": "Before After Wipe Slider", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "口播版", "items": ["单人出镜", "3 天一条", "完播 41%"]}, "right": {"title": "混剪版", "items": ["口播 + B-roll", "5 天一条", "完播 58%"]}, "rows": [{"dimension": "抖音", "a": "120", "b": "150"}, {"dimension": "B 站", "a": "127", "b": "157"}, {"dimension": "小红书", "a": "134", "b": "164"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "sliders", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
