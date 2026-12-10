import { build as arch } from './arch/steps-flow.mjs';

export const meta = {"zh": "改动轨迹时间线", "category": "产品UI", "beats": ["steps", "timeline"], "description": "改动堆叠成实时日志，点开一条，分步轨迹沿时间线播放后落结语。", "id": "ui-changes-agent-work", "nameEn": "Agent Trace", "group": "steps-flow", "duration": 6.6};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "四步走", "steps": [{"title": "接入 SDK", "note": "三行代码", "icon": "search"}, {"title": "配置密钥", "note": "两种鉴权", "icon": "users"}, {"title": "灰度发布", "note": "5% 流量", "icon": "zap"}, {"title": "全量上线", "note": "观察一周", "icon": "trendingUp"}], "footnote": "示例"};

export const OPTIONS = {"style": "nodes", "orientation": "v", "current": 2, "presenter": "none"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
