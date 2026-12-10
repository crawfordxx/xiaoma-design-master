import { build as arch } from './arch/list-reveal.mjs';

export const meta = {"zh": "对决分屏", "category": "动态文字", "beats": ["contrast", "transition"], "description": "两块带标签的面板从两侧滑入，爆出漫画风VS，胜者镶上青柠边框。", "id": "versus-split", "nameEn": "Versus Split", "group": "list-reveal", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "要点", "items": [{"label": "定选题", "note": "一句话说清", "status": "是"}, {"label": "写钩子", "note": "前 3 秒留人"}, {"label": "拍口播", "note": "一镜到底", "status": "否"}, {"label": "剪成片", "note": "字幕 + B-roll"}], "footnote": "来源：示例"};

export const OPTIONS = {"style": "cards", "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
