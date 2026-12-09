import { buildScene } from './_film-diagram-scenes-a.mjs';

export const defaults = {
  parent: '个人知识库',
  scope: '日常工作台',
  cards: [
    { title: '收集', detail: '随手记与剪藏' },
    { title: '整理', detail: '打标签再归档' },
    { title: '回顾', detail: '每周翻一遍' },
    { title: '输出', detail: '写成文章' },
  ],
};

export const meta = {
  zh: '工作区分区图',
  category: '图解步骤证据',
  beats: ['concept', 'list'],
  description: '大标题落下，带范围标签的外框铺满画面，四张分区卡依次落位，重点描边沿外框画一圈。',
  id: 'diagram-nested-workspace',
  nameEn: 'Nested Workspace',
  group: 'diagram',
  duration: 6.2,
};

export default function build(ctx) { return buildScene('nested-workspace', ctx, defaults); }
