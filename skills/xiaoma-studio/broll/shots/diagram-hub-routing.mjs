import { buildScene } from './_film-diagram-scenes-a.mjs';

export const defaults = {
  hub: '素材中枢',
  inputs: ['课程表', '讲义', '录音', '笔记', '问答'],
  outputs: ['周报', '课件', '复盘', '清单'],
  reverseOrder: false,
  presenter: false,
};

export const meta = {
  zh: '中枢分发图',
  category: '图解步骤证据',
  beats: ['process', 'concept'],
  description: '五路输入在左（竖屏在上）依次落位，连线汇入中间的中枢卡，再向右（竖屏向下）分出四路产出。',
  id: 'diagram-hub-routing',
  nameEn: 'Hub Routing',
  group: 'diagram',
  duration: 6.4,
};

export default function build(ctx) { return buildScene('hub-routing', ctx, defaults); }
