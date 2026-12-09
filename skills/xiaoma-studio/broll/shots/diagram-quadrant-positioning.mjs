import { buildScene } from './_film-diagram-scenes-b.mjs';

export const defaults = {
  horizontal: ['不紧急', '紧急'],
  vertical: ['不重要', '重要'],
  items: [
    { label: '马上救火', x: 0.8, y: 0.89 },
    { label: '做复盘', x: 0.2, y: 0.89 },
    { label: '今日截止', x: 0.8, y: 0.63 },
    { label: '学新技能', x: 0.2, y: 0.63 },
    { label: '替人跑腿', x: 0.8, y: 0.12 },
    { label: '刷消息', x: 0.2, y: 0.12 },
  ],
  focusIndex: 0,
};

export const meta = {
  zh: '四象限定位图',
  category: '图解步骤证据',
  beats: ['contrast', 'chart'],
  description: '横竖两条坐标轴画出并亮出四个方向标签，六张事项卡按各自位置弹出，其中一张被重点圈标出。',
  id: 'diagram-quadrant-positioning',
  nameEn: 'Quadrant Positioning',
  group: 'diagram',
  duration: 6.4,
};

// 3:4 画幅上下半区更矮，上面两行卡按默认坐标会被挤到压住横轴；这个画幅改用更靠两侧、更靠上下的坐标。
const POS_34 = [[0.9, 0.98], [0.1, 0.98], [0.9, 0.66], [0.1, 0.66], [0.9, 0.143], [0.1, 0.143]];

export default function build(ctx) {
  const d = ctx.data || {};
  // 只在用户没自己给 items（builder 原样带入的示例数组）时替换坐标。
  const items = ctx.aspect === '3:4' && d.items === defaults.items
    ? defaults.items.map((v, i) => ({ ...v, x: POS_34[i][0], y: POS_34[i][1] }))
    : d.items;
  return buildScene('quadrant-positioning', { ...ctx, data: { ...d, items } }, defaults);
}
