import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "画廊拉远", "category": "发布片场景", "beats": ["product-ui", "list"], "description": "从一张全屏照片拉远，十五张照片飞入拼成画廊板，最后衬在行动卡后变柔。", "id": "cta-camera-pulls-back", "nameEn": "Gallery Pull-back", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "机房"}, {"caption": "机架"}, {"caption": "监控墙"}, {"caption": "光纤"}, {"caption": "服务器"}, {"caption": "夜景"}], "footnote": "示例"};

export const OPTIONS = {"style": "board", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
