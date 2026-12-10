import { build as arch } from './arch/launch-hero.mjs';

export const meta = {"zh": "活字标", "category": "发布片场景", "beats": ["takeaway", "product-ui"], "description": "硬件设备升上反光地面，背后巨大单词的字母里流动着材质，两次扫光后标语落位。", "id": "cta-hardware-key-pro", "nameEn": "FreeLiving Wordmark", "group": "launch-hero", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "每一句都配一个镜头", "cta": "立即试试", "logos": [{"label": "获客"}, {"label": "转化"}, {"label": "复购"}, {"label": "口碑"}, {"label": "效率"}, {"label": "成本"}], "multiplier": {"value": 12, "unit": "倍"}, "stats": [{"value": "149", "unit": "条", "label": "本月更新"}, {"value": "56", "unit": "%", "label": "完播率"}]};

export const OPTIONS = {"style": "lockup"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
