import { build as arch } from './arch/media-collage.mjs';

export const meta = {"zh": "卡片收束收件箱", "category": "发布片场景", "beats": ["product-ui", "transition"], "description": "十二张卡片墙亮起，塌成四点后变成同一收件箱的未读标。", "id": "grid-cards-dot-collapse", "nameEn": "Agent Inbox", "group": "media-collage", "duration": 7};

// 示例内容 = 字段说明书；生成时用 --data 换成自己的，一个示例字都不要留。
export const defaults = {"title": "同款照片", "photos": [{"caption": "街头"}, {"caption": "工作室"}, {"caption": "剪辑台"}, {"caption": "灯光"}, {"caption": "相机"}, {"caption": "咖啡"}], "footnote": "示例"};

export const OPTIONS = {"style": "wall", "selectIndex": 1};

export default function build(ctx) {
  return arch(ctx, { ...OPTIONS, data: { ...defaults, ...(ctx.data || {}) }, P: ctx.portrait });
}
