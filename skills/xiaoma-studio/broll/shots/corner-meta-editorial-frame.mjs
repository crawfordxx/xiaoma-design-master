import { build as arch } from './arch/launch-hero.mjs';

export const meta = {"zh": "角标画框", "category": "发布片场景", "beats": ["product-ui"], "description": "一段片段装进画展式画框，四角贴上品牌与规格小标。", "id": "corner-meta-editorial-frame", "nameEn": "Corner Label Gallery Frame", "group": "launch-hero", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "每一句都配一个镜头", "cta": "立即试试", "logos": [{"label": "获客"}, {"label": "转化"}, {"label": "复购"}, {"label": "口碑"}, {"label": "效率"}, {"label": "成本"}], "multiplier": {"value": 12, "unit": "倍"}, "stats": [{"value": "149", "unit": "条", "label": "本月更新"}, {"value": "56", "unit": "%", "label": "完播率"}]};

export const OPTIONS = {"style": "stamp", "device": "dashboard"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
