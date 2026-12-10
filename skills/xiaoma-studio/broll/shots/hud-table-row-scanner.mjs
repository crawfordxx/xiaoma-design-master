import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "表格行扫描", "category": "图解步骤证据", "beats": ["evidence", "list"], "description": "高亮条自上而下扫过一张短表格，锁定最要紧的那一行。", "id": "hud-table-row-scanner", "nameEn": "Row Scanner Table", "group": "card-grid", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "钩子", "note": "前 3 秒", "icon": "users", "value": "124", "unit": "%"}, {"title": "节奏", "note": "每 2 秒一变", "icon": "zap", "value": "34", "unit": "%"}, {"title": "字幕", "note": "逐字出现", "icon": "heart", "value": "41", "unit": "%"}, {"title": "B-roll", "note": "一句一镜", "icon": "star", "value": "48", "unit": "%"}, {"title": "配乐", "note": "卡点", "icon": "clock", "value": "55", "unit": "%"}, {"title": "封面", "note": "大字标题", "icon": "dollar", "value": "62", "unit": "%"}], "footnote": null};

export const OPTIONS = {"style": "grid", "cols": 3, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
