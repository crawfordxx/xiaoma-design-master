import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "对半斜切三联", "category": "图解步骤证据", "beats": ["concept", "process"], "description": "两块斜切卡片从中心轴展开，展示一件事如何对半分给两边。", "id": "fifty-fifty-workflow-3d-tiles", "nameEn": "Fifty-Fifty Tilted Triptych", "group": "card-grid", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "钩子", "note": "前 3 秒", "icon": "users", "value": "121", "unit": "%"}, {"title": "节奏", "note": "每 2 秒一变", "icon": "zap", "value": "31", "unit": "%"}, {"title": "字幕", "note": "逐字出现", "icon": "heart", "value": "38", "unit": "%"}, {"title": "B-roll", "note": "一句一镜", "icon": "star", "value": "45", "unit": "%"}, {"title": "配乐", "note": "卡点", "icon": "clock", "value": "52", "unit": "%"}, {"title": "封面", "note": "大字标题", "icon": "dollar", "value": "59", "unit": "%"}], "footnote": null};

export const OPTIONS = {"style": "grid", "cols": 3, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
