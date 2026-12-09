import { filmKit } from './_film-diagram-kit.mjs';
import { buildScene } from './_film-diagram-scenes-a.mjs';

export const defaults = {
  inputs: ['课堂讲义', '现场录音', '访谈笔记', '项目数据', '参考书目'],
  result: '一份能讲的结论',
  status: '五路素材已对齐',
  orientation: 'horizontal',
  resultInitiallyVisible: false,
  compactOnResolve: false,
};

export const meta = {
  zh: '多源汇总图',
  category: '图解步骤证据',
  beats: ['process', 'concept'],
  description: '五路素材依次落位，连线逐条汇入右侧的结果卡，结果卡弹出后在下方亮出一句状态。',
  id: 'diagram-input-convergence',
  nameEn: 'Input Convergence',
  group: 'diagram',
  duration: 6.4,
};

// 1×1 透明图：结果卡的 output-image 槽没有内置默认图，没传图片时先用它过校验，再把图片区换成图标占位面板。
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export default function build(ctx) {
  const d = ctx.data || {};
  // 场景直接读 ctx.data.inputs（空数组会除零），这里兜底到示例内容。
  const inputs = Array.isArray(d.inputs) && d.inputs.length ? d.inputs : defaults.inputs;
  const hasImage = !!ctx.images?.['output-image'];
  const out = buildScene('input-convergence', {
    ...ctx,
    data: { ...d, inputs },
    images: hasImage ? ctx.images : { ...(ctx.images || {}), 'output-image': BLANK },
  }, defaults);
  if (!hasImage) {
    // 没传 --images output-image 时，结果卡的图片区显示图标面板（与同族镜头的缩略图占位同一种做法）。
    out.html = out.html.replace(/<figure class="fd-paper-image">[\s\S]*?<\/figure>/,
      `<figure class="fd-paper-image ic-blank">${filmKit(ctx).icon('page', 150)}</figure>`);
    out.css += '#merged .fd-paper-image{display:grid;place-items:center;background:linear-gradient(135deg,color-mix(in srgb,var(--bg) 8%,transparent),color-mix(in srgb,var(--bg) 24%,transparent));color:color-mix(in srgb,var(--bg) 62%,transparent)}#merged .fd-paper-image .fd-icon{width:34%;max-width:180px;height:auto;aspect-ratio:1}';
  }
  return out;
}
