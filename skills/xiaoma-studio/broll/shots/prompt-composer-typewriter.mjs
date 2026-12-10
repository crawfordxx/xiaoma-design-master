import { build as arch } from './arch/list-reveal.mjs';

export const meta = {"zh": "提示框打字发送", "category": "口播叠加", "beats": ["process", "product-ui"], "description": "提示框逐字打出请求，光标点发送，角上挂着摄像头小圆窗。", "id": "prompt-composer-typewriter", "nameEn": "Prompt Box Typewriter", "group": "list-reveal", "duration": 6.6, "needsPresenter": true};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "要点", "items": [{"label": "接入 SDK", "note": "三行代码", "status": "是"}, {"label": "配置密钥", "note": "两种鉴权"}, {"label": "灰度发布", "note": "5% 流量", "status": "否"}, {"label": "全量上线", "note": "观察一周"}], "footnote": "来源：示例"};

export const OPTIONS = {"style": "pills", "presenter": "circle"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
