import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "模型环绕标志", "category": "发布片场景", "beats": ["takeaway", "product-ui"], "description": "两段主张逐词搭起，六枚模型芯片绕行后被吸入星形标志，再与标语落位。", "id": "cta-closing-claim-symbol", "nameEn": "Model Orbit Logo", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "街角"}, {"caption": "咖啡馆"}, {"caption": "展览"}, {"caption": "夜色"}, {"caption": "书店"}, {"caption": "地铁"}], "footnote": "示例"};

export const OPTIONS = {"style": "fan", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
