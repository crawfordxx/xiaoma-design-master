import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "乱档痛点贴纸", "category": "口播叠加", "beats": ["presenter", "list"], "description": "口播人像旁配角色牌，右侧杂乱文件列表、乱撞的光标和痛点贴纸。", "id": "persona-messy-ui-pain-stickers", "nameEn": "Persona Messy Folder Stickers", "group": "card-grid", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "钩子", "note": "前 3 秒", "icon": "users", "value": "94", "unit": "%"}, {"title": "节奏", "note": "每 2 秒一变", "icon": "zap", "value": "101", "unit": "%"}, {"title": "字幕", "note": "逐字出现", "icon": "heart", "value": "108", "unit": "%"}, {"title": "B-roll", "note": "一句一镜", "icon": "star", "value": "115", "unit": "%"}, {"title": "配乐", "note": "卡点", "icon": "clock", "value": "122", "unit": "%"}, {"title": "封面", "note": "大字标题", "icon": "dollar", "value": "32", "unit": "%"}], "footnote": null};

export const OPTIONS = {"cols": 3, "badgeIndex": 0, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
