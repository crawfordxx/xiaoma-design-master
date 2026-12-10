import { build as arch } from './arch/launch-hero.mjs';

export const meta = {"zh": "终端体素吉祥物", "category": "发布片场景", "beats": ["product-ui"], "description": "终端敲入命令，光标变成体素吉祥物上线，适合智能体发布。", "id": "terminal-voxel-mascot-spawn", "nameEn": "Terminal Voxel Spawn", "group": "launch-hero", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "每一句都配一个镜头", "cta": "立即试试", "logos": [{"label": "获客"}, {"label": "转化"}, {"label": "复购"}, {"label": "口碑"}, {"label": "效率"}, {"label": "成本"}], "multiplier": {"value": 12, "unit": "倍"}, "stats": [{"value": "149", "unit": "条", "label": "本月更新"}, {"value": "56", "unit": "%", "label": "完播率"}]};

export const OPTIONS = {"style": "cta"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
