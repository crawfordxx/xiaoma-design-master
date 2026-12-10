import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "九宫选一", "category": "图表数据", "beats": ["ranking", "list"], "description": "九个候选落进三乘三网格，选框扫过，胜出者浮起。", "id": "nine-grid-output-matrix", "nameEn": "Nine-Up Pick Grid", "group": "card-grid", "duration": 6.8, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "获客", "note": "内容 + 渠道", "icon": "users", "value": "91", "unit": "%"}, {"title": "转化", "note": "落地页重构", "icon": "zap", "value": "98", "unit": "%"}, {"title": "复购", "note": "会员体系", "icon": "heart", "value": "105", "unit": "%"}, {"title": "口碑", "note": "推荐率", "icon": "star", "value": "112", "unit": "%"}, {"title": "效率", "note": "交付周期", "icon": "clock", "value": "119", "unit": "%"}, {"title": "成本", "note": "单客成本", "icon": "dollar", "value": "126", "unit": "%"}], "footnote": null};

export const OPTIONS = {"cols": 3, "badgeIndex": 4, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
