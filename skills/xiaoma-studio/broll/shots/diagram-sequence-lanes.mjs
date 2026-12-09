import { buildScene } from './_film-diagram-scenes-b.mjs';

export const defaults = {
  participants: ['提出方', '协调人', '执行方'],
  messages: [
    { label: '提出需求', from: 0, to: 1 },
    { label: '拆成任务', from: 1, to: 2 },
    { label: '回报进度', from: 2, to: 1 },
    { label: '交付验收', from: 1, to: 0 },
  ],
  waitLabel: '等执行反馈',
};

export const meta = {
  zh: '泳道时序图',
  category: '图解步骤证据',
  beats: ['process', 'timeline'],
  description: '三条泳道立起，四条消息箭头在三条泳道之间折返画出并亮出标签，中间闪出一条等待提示后消失。',
  id: 'diagram-sequence-lanes',
  nameEn: 'Sequence Lanes',
  group: 'diagram',
  duration: 7.3,
};

export default function build(ctx) { return buildScene('sequence-lanes', ctx, defaults); }
