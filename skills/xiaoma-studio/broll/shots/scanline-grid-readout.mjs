import { build as arch } from './arch/card-grid.mjs';

export const meta = {"zh": "扫描线逐行锁定", "category": "图解步骤证据", "beats": ["steps", "process"], "description": "一道光束在条纹网格上逐行扫过，最后锁定其中一行，适合讲分步流程。", "id": "scanline-grid-readout", "nameEn": "Scanline Row Readout", "group": "card-grid", "duration": 6.8};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "几个方向", "cards": [{"title": "获客", "note": "内容 + 渠道", "icon": "users", "value": "78", "unit": "%"}, {"title": "转化", "note": "落地页重构", "icon": "zap", "value": "85", "unit": "%"}, {"title": "复购", "note": "会员体系", "icon": "heart", "value": "92", "unit": "%"}, {"title": "口碑", "note": "推荐率", "icon": "star", "value": "99", "unit": "%"}, {"title": "效率", "note": "交付周期", "icon": "clock", "value": "106", "unit": "%"}, {"title": "成本", "note": "单客成本", "icon": "dollar", "value": "113", "unit": "%"}], "footnote": null};

export const OPTIONS = {"style": "grid", "cols": 3, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
