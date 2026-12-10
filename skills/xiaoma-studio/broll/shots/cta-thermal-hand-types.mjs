import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "手势拼字", "category": "发布片场景", "beats": ["takeaway", "transition"], "description": "手部片段两侧弹出文字，光圈打开后四个字母逐拍落下，收成标语和开始按钮。", "id": "cta-thermal-hand-types", "nameEn": "Hand-Spelled CTA", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "街头"}, {"caption": "工作室"}, {"caption": "剪辑台"}, {"caption": "灯光"}, {"caption": "相机"}, {"caption": "咖啡"}], "footnote": "示例"};

export const OPTIONS = {"style": "fan", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
