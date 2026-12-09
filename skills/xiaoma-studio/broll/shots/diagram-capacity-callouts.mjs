import { buildScene } from './_film-diagram-scenes-a.mjs';

export const defaults = {
  leftTitle: '靠脑子记',
  rightTitle: '写进清单',
  rows: ['回三条消息', '写周报', '备下周课件', '回访客户', '整理笔记', '约评审时间', '更新进度表'],
  callouts: ['第四条起漏', '七条全装下'],
};

export const meta = {
  zh: '容量对照图',
  category: '图解步骤证据',
  beats: ['contrast', 'list'],
  description: '同一份七条清单同时填进两个容器，小的只装下三条就停，大的越填越长，两条标注引线指向多出来的那几行。',
  id: 'diagram-capacity-callouts',
  nameEn: 'Capacity Callouts',
  group: 'diagram',
  duration: 6.8,
};

export default function build(ctx) { return buildScene('capacity-callouts', ctx, defaults); }
