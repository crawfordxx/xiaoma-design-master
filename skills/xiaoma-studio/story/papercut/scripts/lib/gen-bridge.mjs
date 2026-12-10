// 生成能力的桥：图像走仓库统一入口 ../../../../../toolkit/gen.py（python3，配置见 toolkit/providers.example.toml）；
// 配乐不走外部接口：用 xiaoma-studio/engine/audio.py synth 代码合成，或把自带音轨交给 render.mjs --audio。
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
const REPO = path.resolve(new URL('.', import.meta.url).pathname, '../../../../../..');
const GEN = path.join(REPO, 'toolkit', 'gen.py');
export class Ledger { constructor() {} set() {} get() { return undefined } save() {} }
export const inputHash = () => 'local', submit = () => { throw new Error('外部任务接口已移除：图像生成请配置 toolkit/providers.toml 后走 toolkit/gen.py'); }, waitFor = () => {}, download = () => {};
export function resolveProvider() { return 'toolkit'; }
export async function generate({ kind = 'image', prompt = '', out, ref, ratio, tier = 'final' }) {
  if (kind !== 'image') throw new Error('配乐 / 其它媒体不走外部接口：配乐用 xiaoma-studio/engine/audio.py synth，或 render.mjs --audio <音轨>');
  const dest = out || path.join(os.tmpdir(), `gen-${Date.now()}.png`);
  const args = [GEN, 'image', '--prompt', prompt, '--out', dest, '--tier', tier]; if (ratio) args.push('--ratio', ratio); if (ref) args.push('--ref', ref);
  const r = spawnSync('python3', args, { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('toolkit/gen.py 失败：' + (r.stderr || r.stdout).slice(-400));
  return { files: [dest], path: dest };
}
export const studioGenerate = generate;
