import { build as arch } from './arch/kpi-count.mjs';

export const meta = {"zh": "双机位倒计时", "category": "图表数据", "beats": ["number", "contrast"], "description": "同一段素材的广角与长焦画面并排，中间大号倒计时跳动，适合发布与截止日。", "id": "split-live-countdown-hud", "nameEn": "Split Cam Countdown HUD", "group": "kpi-count", "duration": 6.4, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "关键指标", "kpis": [{"value": 223, "unit": "条", "label": "本月更新", "note": "示例"}, {"value": 119, "unit": "%", "label": "完播率"}, {"value": 108, "unit": "%", "label": "互动率"}, {"value": 99, "unit": "%", "label": "转粉率"}], "footnote": "示例数据"};

export const OPTIONS = {"style": "strip", "presenter": "split"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
