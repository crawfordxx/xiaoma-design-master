import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "拖框生图", "category": "产品UI", "beats": ["product-ui", "process"], "description": "图像工具斜入画面，光标拖出选框，每框配短描述，像素块在框内拼成图。", "id": "ui-boxes-drawn-described", "nameEn": "Box to Picture", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "机房"}, {"caption": "机架"}, {"caption": "监控墙"}, {"caption": "光纤"}, {"caption": "服务器"}, {"caption": "夜景"}], "footnote": "示例"};

export const OPTIONS = {"style": "wall", "presenter": "none", "selectIndex": 2};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
