// 镜头注册表：扫描 shots/ 下不带下划线前缀的 .mjs，读 meta 与 defaults。
import fss from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.dirname(HERE);
export const SHOTS_DIR = path.join(ROOT, 'shots');
export const ASSETS = path.join(ROOT, 'assets');
export const ENGINE = path.join(ROOT, '..', 'engine');   // xiaoma-studio 渲染器（render.mjs / lint.mjs）

export function shotIds() {
  if (!fss.existsSync(SHOTS_DIR)) return [];
  return fss.readdirSync(SHOTS_DIR).filter(f => !f.startsWith('_') && f.endsWith('.mjs')).map(f => f.replace(/\.mjs$/, '')).sort();
}

export async function loadShot(id) {
  const file = path.join(SHOTS_DIR, `${id}.mjs`);
  if (!fss.existsSync(file)) return null;
  return import(pathToFileURL(file).href);
}

export async function loadAllShots() {
  const out = [];
  for (const id of shotIds()) {
    const mod = await loadShot(id);
    out.push({ id, meta: mod.meta || {}, defaults: mod.defaults || {}, mod });
  }
  return out;
}
