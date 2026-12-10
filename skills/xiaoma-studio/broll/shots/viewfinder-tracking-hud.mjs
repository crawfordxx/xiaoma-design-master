import { build as arch } from './arch/ui-window.mjs';

export const meta = {"zh": "取景器锁定", "category": "动态文字", "beats": ["presenter", "concept"], "description": "画面套上相机取景器，十字框搜寻后锁定主体。", "id": "viewfinder-tracking-hud", "nameEn": "Viewfinder Subject Lock", "group": "ui-window", "duration": 7, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"url": "studio.example.com", "footnote": "演示示意", "callouts": [{"label": "这里改筛选", "x": 0.14, "y": 0.18}], "kpis": [{"label": "本月播放", "value": "12", "unit": "万"}, {"label": "完播率", "value": "56", "unit": "%"}, {"label": "互动率", "value": "9", "unit": "%"}, {"label": "涨粉效率", "value": "3.4", "unit": "倍"}]};

export const OPTIONS = {"content": "dashboard", "callouts": true, "presenter": "rounded"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
