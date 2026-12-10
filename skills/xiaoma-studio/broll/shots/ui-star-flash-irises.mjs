import { build as arch } from './arch/launch-hero.mjs';

export const meta = {"zh": "光谱棱镜转场", "category": "转场章节", "beats": ["transition", "concept"], "description": "夜城灯光闪成星，光圈开到放电神经元，白光过棱镜散成色带。", "id": "ui-star-flash-irises", "nameEn": "Light Spectrum", "group": "launch-hero", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "每一句都配一个镜头", "cta": "立即试试", "logos": [{"label": "抖音"}, {"label": "B 站"}, {"label": "小红书"}, {"label": "公众号"}, {"label": "视频号"}, {"label": "播客"}], "multiplier": {"value": 12, "unit": "倍"}, "stats": [{"value": "149", "unit": "条", "label": "本月更新"}, {"value": "56", "unit": "%", "label": "完播率"}]};

export const OPTIONS = {"style": "lockup"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
