import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "灵感卡片归拢", "category": "产品UI", "beats": ["product-ui", "list"], "description": "闪光的标题抬起，十六张带应用标的照片卡炸开飘散，再收成一摞，结尾句逐词拼出。", "id": "ui-ideas-scattered-across", "nameEn": "Ideas Gather", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "街头"}, {"caption": "工作室"}, {"caption": "剪辑台"}, {"caption": "灯光"}, {"caption": "相机"}, {"caption": "咖啡"}], "footnote": "示例"};

export const OPTIONS = {"style": "stack", "presenter": "none", "selectIndex": 2};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
