import { buildScene } from './_film-diagram-scenes-c.mjs';

export const defaults = {
  // 最多 6 个来源，每条 6 个字以内；evidenceRows 最多 3 条。
  inputs: ['用户访谈', '问卷统计', '后台数据', '客服记录', '同行观察', '行业报告'],
  processor: '交叉验证',
  evidenceTitle: '需求确实存在',
  evidenceRows: ['六成用户提到', '三类数据一致', '复访仍然成立'],
  audienceLabel: '面向决策者',
};

export const meta = {
  zh: '多源汇聚证据',
  category: '图解步骤证据',
  beats: ['concept', 'evidence'],
  description: '多个来源汇到一个结论，网络缩到角落，带素材的证据卡落位。',
  id: 'diagram-convergence-evidence',
  nameEn: 'Convergence Evidence',
  group: 'diagram',
  duration: 7.1,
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
  return buildScene('convergence-evidence', { ...ctx, data }, data);
}
