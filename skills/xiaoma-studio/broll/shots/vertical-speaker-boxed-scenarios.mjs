import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "竖窗三场景卡", "category": "口播叠加", "beats": ["presenter", "list"], "description": "竖长口播人像窗旁是编号标题与三张场景卡，答案标签依次弹出。", "id": "vertical-speaker-boxed-scenarios", "nameEn": "Speaker With Scenario Cards", "group": "card-grid", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "钩子", "note": "前 3 秒", "icon": "users", "value": "47", "unit": "%"}, {"title": "节奏", "note": "每 2 秒一变", "icon": "zap", "value": "54", "unit": "%"}, {"title": "字幕", "note": "逐字出现", "icon": "heart", "value": "61", "unit": "%"}, {"title": "B-roll", "note": "一句一镜", "icon": "star", "value": "68", "unit": "%"}, {"title": "配乐", "note": "卡点", "icon": "clock", "value": "75", "unit": "%"}, {"title": "封面", "note": "大字标题", "icon": "dollar", "value": "82", "unit": "%"}], "footnote": null};

export const OPTIONS = {"cols": 3, "badgeIndex": 0, "presenter": "vertical"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
