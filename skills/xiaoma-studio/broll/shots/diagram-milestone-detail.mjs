import { buildScene } from './_film-diagram-scenes-c.mjs';

export const defaults = {
  milestones: ['需求', '设计', '开发', '联调', '发布'],
  activeIndex: 3,
  details: ['接口全部对齐', '数据链路打通', '遗留问题清零', '具备提测条件'],
};

export const meta = {
  zh: '里程碑节点详解',
  category: '图解步骤证据',
  beats: ['timeline', 'steps'],
  description: '编号里程碑沿轨道排开，当前节点高亮，竖线向下牵出四条详情。',
  id: 'diagram-milestone-detail',
  nameEn: 'Milestone Detail',
  group: 'diagram',
  duration: 6.6,
};

// 用户数据覆盖示例内容：空数组或缺失项回退到示例，保证满额版式不塌。
function fill(raw) {
  const out = { ...defaults };
  for (const [k, v] of Object.entries(raw || {})) {
    if (Array.isArray(defaults[k])) out[k] = Array.isArray(v) && v.length ? v : defaults[k];
    else if (v !== undefined && v !== null) out[k] = v;
  }
  return out;
}

export default function build(ctx) {
  const data = fill(ctx.data);
  // 场景按画幅原生排版，关掉自动居中；该分支用的是 finish() 而不是 done()，这里补上 noAutocentre。
  return { ...buildScene('milestone-detail', { ...ctx, data }, data), noAutocentre: true };
}
