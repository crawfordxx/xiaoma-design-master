import { build as arch } from './arch/steps-flow.mjs';

export const meta = {"zh": "日志实况双屏", "category": "产品UI", "beats": ["process", "product-ui"], "description": "左侧步骤日志逐条打勾，右侧同步长出应用界面，最后停在单击。", "id": "checklog-live-preview-split", "nameEn": "Agent Log and Live Preview", "group": "steps-flow", "duration": 6.6, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "四步走", "steps": [{"title": "定选题", "note": "一句话说清", "icon": "search"}, {"title": "写钩子", "note": "前 3 秒留人", "icon": "users"}, {"title": "拍口播", "note": "一镜到底", "icon": "zap"}, {"title": "剪成片", "note": "字幕 + B-roll", "icon": "trendingUp"}], "footnote": "示例"};

export const OPTIONS = {"style": "nodes", "orientation": "h", "current": 2, "presenter": "split"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
