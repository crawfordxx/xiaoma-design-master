import { build as arch } from './arch/launch-hero.mjs';

export const meta = {"zh": "屏幕隧道", "category": "转场章节", "beats": ["transition", "product-ui"], "description": "镜头穿过发光屏幕隧道到达字标，线路连到多台设备，最后打开成播放器。", "id": "flow-neon-tunnel-stream", "nameEn": "Screen Tunnel", "group": "launch-hero", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "快不等于清楚", "sub": "每一句都配一个镜头", "cta": "立即试试", "logos": [{"label": "抖音"}, {"label": "B 站"}, {"label": "小红书"}, {"label": "公众号"}, {"label": "视频号"}, {"label": "播客"}], "multiplier": {"value": 12, "unit": "倍"}, "stats": [{"value": "149", "unit": "条", "label": "本月更新"}, {"value": "56", "unit": "%", "label": "完播率"}]};

export const OPTIONS = {"style": "lockup"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
