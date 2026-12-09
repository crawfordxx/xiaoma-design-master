import { buildScene } from './_film-diagram-scenes-b.mjs';

export const defaults = {
  tiers: [
    { label: '愿景', note: '为什么做' },
    { label: '目标', note: '做成什么样' },
    { label: '策略', note: '选哪条路线' },
    { label: '动作', note: '这周做什么' },
  ],
};

export const meta = {
  zh: '层级金字塔图',
  category: '图解步骤证据',
  beats: ['ranking', 'concept'],
  description: '金字塔从底层往上逐层叠起，每层亮出名称，引线连到右侧（竖屏为同排）的说明文字。',
  id: 'diagram-tier-pyramid',
  nameEn: 'Tier Pyramid',
  group: 'diagram',
  duration: 6.8,
};

export default function build(ctx) { return buildScene('tier-pyramid', ctx, defaults); }
