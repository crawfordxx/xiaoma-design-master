import { build as arch } from './arch/compare.mjs';

export const meta = {"zh": "长提示对一句话", "category": "图表数据", "beats": ["contrast", "number"], "description": "长提示词不停滚动、字数持续攀升，随后一行字敲出就完成同样的活。", "id": "unskilled-vs-skilled-output", "nameEn": "Long Prompt vs One Line", "group": "compare", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "两种方案", "left": {"title": "口播版", "items": ["单人出镜", "3 天一条", "完播 41%"]}, "right": {"title": "混剪版", "items": ["口播 + B-roll", "5 天一条", "完播 58%"]}, "rows": [{"dimension": "抖音", "a": "86", "b": "116"}, {"dimension": "B 站", "a": "93", "b": "123"}, {"dimension": "小红书", "a": "100", "b": "130"}], "verdict": "示例：新版更优"};

export const OPTIONS = {"style": "panels", "presenter": "none", "winner": "right"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
