import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "章节推入卡组", "category": "图解步骤证据", "beats": ["chapter", "list"], "description": "巨型章节号与标题切到三张图卡，镜头推向其中一张。", "id": "cards-chapter-stack", "nameEn": "Chapter to Stacked Detail", "group": "card-grid", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "钩子", "note": "前 3 秒", "icon": "users", "value": "33", "unit": "%"}, {"title": "节奏", "note": "每 2 秒一变", "icon": "zap", "value": "40", "unit": "%"}, {"title": "字幕", "note": "逐字出现", "icon": "heart", "value": "47", "unit": "%"}, {"title": "B-roll", "note": "一句一镜", "icon": "star", "value": "54", "unit": "%"}, {"title": "配乐", "note": "卡点", "icon": "clock", "value": "61", "unit": "%"}, {"title": "封面", "note": "大字标题", "icon": "dollar", "value": "68", "unit": "%"}], "footnote": null};

export const OPTIONS = {"style": "grid", "cols": 3, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
