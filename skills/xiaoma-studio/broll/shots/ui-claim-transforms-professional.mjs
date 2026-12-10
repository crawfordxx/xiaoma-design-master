import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "标题分裂入窗", "category": "产品UI", "beats": ["product-ui", "process"], "description": "标题向两侧裂开让两枚徽章卡合拢，镜头冲进产品窗，面板拼合后部署成功。", "id": "ui-claim-transforms-professional", "nameEn": "Split Headline", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "机房"}, {"caption": "机架"}, {"caption": "监控墙"}, {"caption": "光纤"}, {"caption": "服务器"}, {"caption": "夜景"}], "footnote": "示例"};

export const OPTIONS = {"style": "board", "presenter": "none", "selectIndex": 2};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
