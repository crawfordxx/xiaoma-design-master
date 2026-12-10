import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "云海提示词条", "category": "产品UI", "beats": ["product-ui", "process"], "description": "云海之上的玻璃提示条自行敲入请求，特写追着光标，发送键飞回，三张海报升起。", "id": "ui-prompt-types-itself", "nameEn": "Cloud Prompt Bar", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "机房"}, {"caption": "机架"}, {"caption": "监控墙"}, {"caption": "光纤"}, {"caption": "服务器"}, {"caption": "夜景"}], "footnote": "示例"};

export const OPTIONS = {"style": "wall", "presenter": "none", "selectIndex": 2};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
