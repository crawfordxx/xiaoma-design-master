import { build as arch } from './arch/launch-hero.mjs';

export const meta = {"zh": "取景框搜索", "category": "发布片场景", "beats": ["product-ui"], "description": "四角取景框锁定逐字打出的搜索词，结果随即落到全屏实拍上。", "id": "reticle-search-hud-hero", "nameEn": "Reticle Search Hero", "group": "launch-hero", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "每一句都配一个镜头", "cta": "立即试试", "logos": [{"label": "响应"}, {"label": "吞吐"}, {"label": "错误率"}, {"label": "延迟"}, {"label": "成本"}, {"label": "稳定性"}], "multiplier": {"value": 12, "unit": "倍"}, "stats": [{"value": "149", "unit": "条", "label": "本月更新"}, {"value": "56", "unit": "%", "label": "完播率"}]};

export const OPTIONS = {"style": "logos"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
