import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "点阵板人像卡", "category": "口播叠加", "beats": ["product-ui", "presenter"], "description": "点阵画板上的应用窗从菜单选了一项，口播人像在旁讲解。", "id": "dotted-frame-vertical-pip", "nameEn": "Dotted Canvas Presenter Card", "group": "card-grid", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "钩子", "note": "前 3 秒", "icon": "users", "value": "38", "unit": "%"}, {"title": "节奏", "note": "每 2 秒一变", "icon": "zap", "value": "45", "unit": "%"}, {"title": "字幕", "note": "逐字出现", "icon": "heart", "value": "52", "unit": "%"}, {"title": "B-roll", "note": "一句一镜", "icon": "star", "value": "59", "unit": "%"}, {"title": "配乐", "note": "卡点", "icon": "clock", "value": "66", "unit": "%"}, {"title": "封面", "note": "大字标题", "icon": "dollar", "value": "73", "unit": "%"}], "footnote": null};

export const OPTIONS = {"cols": 3, "badgeIndex": 0, "presenter": "vertical"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
