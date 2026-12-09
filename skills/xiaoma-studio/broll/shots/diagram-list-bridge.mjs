import { buildScene } from './_film-diagram-scenes-b.mjs';

export const defaults = {
  items: ['写清目标', '列出步骤', '排出先后', '定下期限', '备好工具', '留出缓冲'],
  destination: '开始执行',
  symbol: '',
};

export const meta = {
  zh: '清单过渡图',
  category: '图解步骤证据',
  beats: ['steps', 'list'],
  description: '一张六项清单落位，对勾逐个点亮，一条箭头连线画向右侧（竖屏为下方）的目的地卡，目的地弹入。',
  id: 'diagram-list-bridge',
  nameEn: 'List Bridge',
  group: 'diagram',
  duration: 6.1,
};

export default function build(ctx) { return buildScene('list-bridge', ctx, defaults); }
