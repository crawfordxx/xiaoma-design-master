// B-roll 合成构建器：镜头模板（shots/*.mjs）+ 风格令牌 + 内容 JSON → 一个可独立打开的 index.html。
// 产出的页面遵守 xiaoma-studio 渲染合约：window.__ms.seek(t) 是 t 的纯函数，render.mjs / lint.mjs 直接可用。
// 时间线用 GSAP 的 paused timeline，seek 时只调 tl.time(t, false)，没有 CSS transition / setTimeout / 随机数。
import fs from 'node:fs/promises';
import fss from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import {
  themes, resolveStyleId, themeCSS,
  aspects, resolutions, safeAreas, backdropHTML,
} from './themes.mjs';

export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const sha = data => crypto.createHash('sha256').update(data).digest('hex');

function probeSize(file) {
  const run = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:stream_side_data=rotation:stream_tags=rotate', '-of', 'json', file], { encoding: 'utf8' });
  if (run.status !== 0) return null;
  try {
    const s = JSON.parse(run.stdout).streams?.[0];
    if (!s?.width) return null;
    const r = Math.abs(Number(s.tags?.rotate ?? s.side_data_list?.[0]?.rotation ?? 0)) % 180;
    return r === 90 ? { width: s.height, height: s.width } : { width: s.width, height: s.height };
  } catch { return null; }
}

// 口播窗的取景：按素材尺寸和"脸部焦点"算 object-position，让人脸落在窗口的上三分之一附近。
export function framing(size, focus, w, h, { x = 0.5, y = 0.42, zoom = 1 } = {}) {
  if (!size) return '50% 35%';
  const s = Math.max(w / size.width, h / size.height) * zoom;
  const sw = size.width * s, sh = size.height * s;
  const axis = (scaled, box, f, t) => scaled - box < 1 ? 50 : Math.min(100, Math.max(0, (scaled * f - t * box) / (scaled - box) * 100));
  return `${axis(sw, w, focus.x, x).toFixed(1)}% ${axis(sh, h, focus.y, y).toFixed(1)}%`;
}

// 自动居中 v3：字体和图片加载完后，沿整条时间线采样内容的外接框，再整体缩放进安全框并在两条轴上居中。
// 只对没有声明 noAutocentre 的镜头生效；带口播窗 / 自己排好版的镜头应当声明 noAutocentre。
function centreScript(width, height, safe) {
  return `window.__brollReady=(async()=>{const root=document.getElementById('cm-content'),stage=document.getElementById('cm-stage');if(!root||!stage||root.dataset.noAutocentre==='1')return;
 try{await document.fonts.ready;}catch(e){}
 await Promise.all([...root.querySelectorAll('img')].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r;setTimeout(r,2500);})));
 const W=${width},H=${height},side=${safe.side ?? 64},top=${safe.top},bottom=H-${safe.bottom};root.style.transform='';
 const s=stage.getBoundingClientRect(),k=s.height/H;let t=Infinity,b=-Infinity,l=Infinity,r=-Infinity;
 const box=el=>{const q=el.getBoundingClientRect();return {x0:(q.left-s.left)/k,x1:(q.right-s.left)/k,y0:(q.top-s.top)/k,y1:(q.bottom-s.top)/k};};
 const clip=(el,q)=>{for(let a=el.parentElement;a&&a!==root;a=a.parentElement){const cs=getComputedStyle(a);if(cs.overflow!=='visible'||cs.overflowX!=='visible'||cs.overflowY!=='visible'){const c=box(a);q={x0:Math.max(q.x0,c.x0),x1:Math.min(q.x1,c.x1),y0:Math.max(q.y0,c.y0),y1:Math.min(q.y1,c.y1)};}}return q;};
 const op=el=>{let o=1;for(let a=el;a&&a!==root;a=a.parentElement){const cs=getComputedStyle(a);if(cs.display==='none'||cs.visibility==='hidden')return 0;o*=+cs.opacity;}return o;};
 const visit=el=>{const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')return;const leaf=['svg','img','video','canvas'].includes(el.tagName.toLowerCase())||!el.children.length;
 if(!leaf){for(const c of el.children)visit(c);return;}if(op(el)<.05)return;const q=clip(el,box(el));
 if(q.x1-q.x0<1||q.y1-q.y0<1||(q.x1-q.x0)*(q.y1-q.y0)>W*H*.78)return;t=Math.min(t,q.y0);b=Math.max(b,q.y1);l=Math.min(l,q.x0);r=Math.max(r,q.x1);};
 for(const p of [.3,.45,.6,.75,.9,1]){tl.progress(p,true);for(const c of root.children)visit(c);}tl.progress(0,true);if(!isFinite(t))return;
 const availH=bottom-top,availW=W-2*side,cw=r-l,ch=b-t;
 const scale=Math.max(0.55,Math.min(1.45,availH*.9/ch,availW/cw)),cx=(l+r)/2,cy=(t+b)/2;
 const dx=W/2-cx,dy=(top+bottom)/2-cy;
 if(Math.abs(dx)<6&&Math.abs(dy)<6&&Math.abs(scale-1)<0.03)return;
 root.style.transformOrigin=cx.toFixed(1)+'px '+cy.toFixed(1)+'px';
 root.style.transform='translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)'+(Math.abs(scale-1)>=0.03?' scale('+scale.toFixed(3)+')':'');
 root.dataset.autofit=JSON.stringify({scale:+scale.toFixed(3),dx:+dx.toFixed(1),dy:+dy.toFixed(1)});})();`;
}

const hasChinese = value => /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/.test(JSON.stringify(value ?? ''));

// 渲染合约适配层：等字体 / 图片 / 自动居中完成后再暴露 __ms；seek 时同步所有 <video> 的时间。
function adapterScript(duration) {
  return `
const __D=${duration};
const __videos=()=>[...document.querySelectorAll('#composition video')];
const __metaReady=v=>v.readyState>=1?0:new Promise(r=>{v.addEventListener('loadedmetadata',()=>r(),{once:true});setTimeout(r,4000);});
const __seekVideo=(v,t)=>{const d=v.duration;if(!isFinite(d)||d<=0)return;const target=v.loop?(t%d):Math.min(t,Math.max(0,d-0.05));if(Math.abs(v.currentTime-target)<1/120)return;
 return new Promise(r=>{const done=()=>r();v.addEventListener('seeked',done,{once:true});v.currentTime=target;setTimeout(done,2000);});};
// GSAP 的 clearProps 只在顺序播到结尾时清掉 filter；乱序 seek 回来时可能残留 blur(0.0001px)，
// 有 filter 的文字会走合成层灰度抗锯齿、没有的走子像素抗锯齿，同一时刻两种光栅结果 → 像素差。每次 seek 后把 ≈0 的 blur 归一成 none。
const __norm=()=>{for(const el of document.querySelectorAll('#composition [style*="filter"]')){const m=/blur\(([\d.]+)px\)/.exec(el.style.filter||'');if(m&&parseFloat(m[1])<0.01)el.style.filter='none';}};
const __seek=async(t)=>{const tt=Math.max(0,Math.min(t,__D));__exportTl.time(tt,false);__norm();
 const vs=__videos();if(vs.length){await Promise.all(vs.map(__metaReady));await Promise.all(vs.map(v=>__seekVideo(v,tt)));}
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));};
(async()=>{
 try{await document.fonts.ready;}catch(e){}
 await Promise.all([...document.images].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r;setTimeout(r,2500);})));
 try{await window.__brollReady;}catch(e){}
 await __seek(0);
 window.__ms={meta:{width:${'${width}'},height:${'${height}'},fps:30,duration:__D,bpm:120},seek:__seek,tl:__exportTl};
})();`;
}

export async function createComposition({
  effect, out, assets, style = 'black-grid-white', data = {}, media, poster,
  images = {}, overrides = {}, aspect = '16:9', resolution = '1080p', focus, targetDuration = null, finish = true,
}) {
  if (!aspects[aspect]) throw new Error(`未知画幅 ${aspect}。可选 ${Object.keys(aspects).join(', ')}`);
  if (!resolutions[resolution]) throw new Error(`未知分辩率 ${resolution}。可选 ${Object.keys(resolutions).join(', ')}`);
  const styleId = resolveStyleId(style);
  const selected = themes[styleId];
  const [baseWidth, baseHeight] = aspects[aspect];
  const scale = resolutions[resolution];
  const width = Math.round(baseWidth * scale);
  const height = Math.round(baseHeight * scale);
  const id = effect.meta.id || effect.meta.slug;
  const resolved = path.resolve(out);
  await fs.mkdir(path.join(resolved, 'assets'), { recursive: true });

  // 字体与运行时：每次重新拷贝（预览项目里可能被改过）
  const fontsDest = path.join(resolved, 'assets', 'fonts');
  await fs.rm(fontsDest, { recursive: true, force: true });
  await fs.mkdir(fontsDest, { recursive: true });
  const fontFiles = (await fs.readdir(path.join(assets, 'fonts'))).filter(f => /^(inter-variable-|ibm-plex-mono-)/.test(f));
  if (finish) fontFiles.push('smiley-sans.woff2');
  for (const f of fontFiles) await fs.copyFile(path.join(assets, 'fonts', f), path.join(fontsDest, f));
  await fs.copyFile(path.join(assets, 'gsap.min.js'), path.join(resolved, 'assets', 'gsap.min.js'));
  if (finish) await fs.copyFile(path.join(assets, 'grain.png'), path.join(resolved, 'assets', 'grain.png'));
  const fontCSS = (await Promise.all(['inter.css', 'ibm-plex-mono.css', 'smiley-sans.css'].map(async file => {
    try { return (await fs.readFile(path.join(assets, 'fonts', file), 'utf8')).replace(/url\((?!data:)([^)]+)\)/g, 'url(assets/fonts/$1)'); } catch { return ''; }
  }))).join('\n');

  let mediaPath = media ? 'assets/presenter' + (path.extname(media) || '.mp4') : '';
  let posterPath = poster ? 'assets/presenter-poster' + (path.extname(poster) || '.jpg') : '';
  const imagePaths = {};
  for (const [name, input] of Object.entries(images)) {
    if (!input) continue;
    imagePaths[name] = `assets/${name}${path.extname(input)}`;
  }

  const content = { ...(effect.defaults || {}), ...data };
  const chinese = hasChinese(content);
  // 中文：macOS 用苹方，其他系统回退 Noto Sans CJK / 微软雅黑；不联网拉字体，保证离线渲染一致
  const cjkFallback = ['PingFang SC', 'Noto Sans CJK SC', 'Noto Sans SC', 'Source Han Sans SC', 'Microsoft YaHei'];

  const [fx, fy] = String(focus || '0.5,0.32').split(',').map(Number);
  const mediaSize = media ? probeSize(media) : null;
  const safe = safeAreas[aspect];
  const portraitCanvas = baseHeight > baseWidth;
  const presenterTop = portraitCanvas ? Math.round(baseHeight - safe.bottom - (aspect === '9:16' ? 540 : 420)) : null;
  const split = portraitCanvas ? { contentTop: safe.top, contentBottom: presenterTop - 24, presenterTop, presenterHeight: baseHeight - presenterTop } : null;

  // 竖屏时把口播窗放到字幕带上方，并按素材尺寸把脸部焦点对到窗口中心
  const presenterTarget = (w, h, target = {}) => {
    if (target.y !== undefined || !portraitCanvas || w / h <= 0.95 || h > baseHeight * 0.66) return target;
    const sc = mediaSize ? Math.max(w / mediaSize.width, h / mediaSize.height) : 1;
    const mh = (mediaSize?.height ?? baseHeight) * sc;
    const top = baseHeight - h;
    const faceCentre = (top + baseHeight - safe.bottom) / 2 + 0.02 * mh;
    return { ...target, y: Math.min(0.6, Math.max(0.08, (faceCentre - top) / h)) };
  };

  const ctx = {
    data: content, media: mediaPath, poster: posterPath, images: imagePaths, esc,
    theme: { ...selected, ...overrides }, style: styleId, aspect,
    width: baseWidth, height: baseHeight, portrait: portraitCanvas, safe, split, mediaSize,
    focus: { x: fx, y: fy },
    frame: (w, h, target) => framing(mediaSize, { x: fx, y: fy }, w, h, presenterTarget(w, h, target)),
  };

  const result = effect.default(ctx);
  if (!result || !result.html || !result.js || !Number.isFinite(result.duration)) {
    throw new Error(`镜头 ${id} 返回的合成结果不完整（需要 html / js / duration）`);
  }

  // 只拷贝真正被引用的素材
  const assetRefs = result.html + '\n' + (result.css || '') + '\n' + result.js;
  const placeAsset = async (src, relDest) => {
    const dest = path.join(resolved, relDest);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.rm(dest, { force: true });
    await fs.copyFile(src, dest);
  };
  if (media && assetRefs.includes(mediaPath)) await placeAsset(media, mediaPath);
  if (poster && assetRefs.includes(posterPath)) await placeAsset(poster, posterPath);
  for (const [name, relDest] of Object.entries(imagePaths)) {
    if (assetRefs.includes(relDest)) await placeAsset(images[name], relDest);
  }

  // 对齐口播时长：句子比镜头短就最多加速到 1.6×，句子更长就停在结束帧上（B-roll 要让结果停够时间）
  const nativeDuration = result.duration;
  const finalDuration = Number.isFinite(+targetDuration) && +targetDuration > 0 ? Math.round(+targetDuration * 1000) / 1000 : nativeDuration;
  const rate = Math.min(1.6, Math.max(1, nativeDuration / finalDuration));
  // 成片层（默认开）：慢推镜（以安全框底边为缩放原点，画面不会推进字幕带）、逐帧变化的胶片颗粒、暗角。
  const finishJS = finish ? `const cam=document.getElementById('cm-camera');if(cam)m.fromTo(cam,{scale:1},{scale:1.03,duration:${finalDuration},ease:'none'},0);const gr=document.getElementById('cm-grain');if(gr)m.to({},{duration:${finalDuration},ease:'none',onUpdate(){const f=Math.round(this.time()*30);gr.style.backgroundPosition=((f*83)%256)+'px '+((f*157)%256)+'px';}},0);` : '';
  const timelineExport = finalDuration === nativeDuration && !finish ? 'tl'
    : `(()=>{const m=gsap.timeline({paused:true});m.add(tl.tweenFromTo(0,${nativeDuration},{duration:${(nativeDuration / rate).toFixed(3)},ease:'none'}),0);m.set({},{},${finalDuration});${finishJS}return m;})()`;
  result.duration = finalDuration;

  const noAutocentre = result.noAutocentre ? ' data-no-autocentre="1"' : '';
  const darkStyle = selected.mode === 'dark';
  const finishCSS = finish ? `
.display{font-family:'Smiley Sans',var(--display),var(--font),sans-serif;font-weight:400;font-synthesis:none;letter-spacing:0;}
#cm-camera{position:absolute;inset:0;transform-origin:50% ${baseHeight - safe.bottom}px;}
#cm-vignette{position:absolute;inset:0;pointer-events:none;z-index:89;background:radial-gradient(125% 95% at 50% 46%,transparent 55%,rgba(0,0,0,${darkStyle ? 0.34 : 0.09}) 100%);}
#cm-grain{position:absolute;inset:-2px;pointer-events:none;z-index:90;background-image:url(assets/grain.png);background-size:256px 256px;mix-blend-mode:soft-light;opacity:${darkStyle ? 0.5 : 0.42};}
` : '';
  const inner = media && !result.wrapContent ? result.html : `<div id="cm-content"${noAutocentre}>${result.html}</div>`;
  const staged = finish ? `<div id="cm-camera">${inner}</div><div id="cm-vignette"></div><div id="cm-grain"></div>` : inner;
  const html = `<!doctype html>
<html lang="${chinese ? 'zh-CN' : 'en'}" data-style="${styleId}"><head><meta charset="utf-8"><title>${esc(effect.meta.name)} · ${esc(selected.zh || selected.name)}</title><style>${fontCSS}
${themeCSS(styleId, overrides, { cjkFallback, width: baseWidth, height: baseHeight, scale: 1 })}
${result.css || ''}${finishCSS}</style></head><body><div id="stage"><div id="composition" data-composition-id="${id}" data-start="0" data-duration="${result.duration}" data-width="${width}" data-height="${height}" data-fps="30"><div id="cm-stage" data-style="${styleId}">${backdropHTML()}${staged}</div></div></div><script src="assets/gsap.min.js"></script><script>
gsap.defaults({force3D:false});const tl=gsap.timeline({paused:true,defaults:{ease:'power3.out'}});
${result.js}
${media || result.noAutocentre ? '' : centreScript(baseWidth, baseHeight, safe)}
const __exportTl=${timelineExport};
window.__timelines=window.__timelines||{};window.__timelines[${JSON.stringify(id)}]=__exportTl;
${adapterScript(finalDuration).replace('${width}', String(baseWidth)).replace('${height}', String(baseHeight))}
</script></body></html>`;

  await fs.writeFile(path.join(resolved, 'index.html'), html);
  const meta = { id, name: effect.meta.name, style: styleId, aspect, resolution, duration: result.duration, nativeDuration, playbackRate: +rate.toFixed(3), width, height, designWidth: baseWidth, designHeight: baseHeight, fps: 30 };
  await fs.writeFile(path.join(resolved, 'build.json'), JSON.stringify({ ...meta, builtAt: new Date().toISOString(), htmlSha256: sha(html) }, null, 2));
  return { ...meta, out: resolved, html: path.join(resolved, 'index.html') };
}
