import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "照片环绕", "category": "转场章节", "beats": ["transition", "chapter"], "description": "字标出现在两叠翻动照片之间，穿入绕标题旋转的照片环，最后落到语音面板。", "id": "flow-brand-introduction-surrounded", "nameEn": "Photo Orbit", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "机房"}, {"caption": "机架"}, {"caption": "监控墙"}, {"caption": "光纤"}, {"caption": "服务器"}, {"caption": "夜景"}], "footnote": "示例"};

export const OPTIONS = {"style": "board"};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
