import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "砖墙谬论击破", "category": "图表数据", "beats": ["contrast", "number"], "description": "砖墙前一句话被划掉，随后只有关键的几块砖亮起。", "id": "strikethrough-myth-brick-grid", "nameEn": "Struck Myth Brick Wall", "group": "card-grid", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "钩子", "note": "前 3 秒", "icon": "users", "value": "102", "unit": "%"}, {"title": "节奏", "note": "每 2 秒一变", "icon": "zap", "value": "109", "unit": "%"}, {"title": "字幕", "note": "逐字出现", "icon": "heart", "value": "116", "unit": "%"}, {"title": "B-roll", "note": "一句一镜", "icon": "star", "value": "123", "unit": "%"}, {"title": "配乐", "note": "卡点", "icon": "clock", "value": "33", "unit": "%"}, {"title": "封面", "note": "大字标题", "icon": "dollar", "value": "40", "unit": "%"}], "footnote": null};

export const OPTIONS = {"cols": 3, "badgeIndex": 4, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
