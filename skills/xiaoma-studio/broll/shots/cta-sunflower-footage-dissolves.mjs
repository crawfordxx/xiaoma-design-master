import { build as arch } from './arch/launch-hero.mjs';

export const meta = {"zh": "吉祥物开窗", "category": "发布片场景", "beats": ["product-ui", "takeaway"], "description": "吉祥物在深色网格上自己画出来，身后圆角窗打开到风景画面，品牌名与标语落位。", "id": "cta-sunflower-footage-dissolves", "nameEn": "Mascot Window", "group": "launch-hero", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "每一句都配一个镜头", "cta": "立即试试", "logos": [{"label": "响应"}, {"label": "吞吐"}, {"label": "错误率"}, {"label": "延迟"}, {"label": "成本"}, {"label": "稳定性"}], "multiplier": {"value": 12, "unit": "倍"}, "stats": [{"value": "149", "unit": "条", "label": "本月更新"}, {"value": "56", "unit": "%", "label": "完播率"}]};

export const OPTIONS = {"style": "lockup"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
