import {filmKit} from './_film-diagram-kit.mjs';
import {resolveIn,landIn,popIn,slotMedia} from './_visual-kit.mjs';
// Diagram scenes, set D. Each scene lays itself out natively per aspect from ctx.width/height/safe:
// T..B is the readable band between the top margin and the caption band, and nothing readable goes below B.
// Type is set for video: the display face carries the hero words, labels stay at 44 px or more, nothing under 24 px.
const geo=ctx=>{const W=ctx.width||1920,H=ctx.height||1080,s=ctx.safe||{top:68,bottom:168,side:80};return {W,H,T:s.top,B:H-s.bottom,S:s.side||64,P:!!ctx.portrait,A:ctx.aspect||'16:9'};};
const textW=(s,size,k=.55)=>[...String(s)].length*size*k;
const r1=v=>Math.round(v*10)/10;
const at=(x,y,w,h)=>`left:${r1(x)}px;top:${r1(y)}px;width:${r1(w)}px;height:${r1(h)}px`;
const head=(x,y,dx,dy,len=24)=>{const a=Math.atan2(dy,dx),p=a+2.6,q=a-2.6;return `M${r1(x)} ${r1(y)}L${r1(x+len*Math.cos(p))} ${r1(y+len*Math.sin(p))}M${r1(x)} ${r1(y)}L${r1(x+len*Math.cos(q))} ${r1(y+len*Math.sin(q))}`;};
// An orthogonal connector with rounded corners: down, across, down.
const elbow=(x1,y1,x2,y2,r=22)=>{if(Math.abs(x2-x1)<1)return `M${r1(x1)} ${r1(y1)}V${r1(y2)}`;const ym=(y1+y2)/2,sx=Math.sign(x2-x1),rr=Math.min(r,Math.abs(x2-x1)/2,(y2-y1)/4);return `M${r1(x1)} ${r1(y1)}V${r1(ym-rr)}Q${r1(x1)} ${r1(ym)} ${r1(x1+sx*rr)} ${r1(ym)}H${r1(x2-sx*rr)}Q${r1(x2)} ${r1(ym)} ${r1(x2)} ${r1(ym+rr)}V${r1(y2)}`;};
// A photo slot plays footage when it is given a video. A missing source renders a quiet panel instead of failing.
const PH='<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="9" width="38" height="30" rx="4"/><circle cx="17" cy="20" r="4"/><path d="M7 35l11-10 8 7 6-5 9 8"/></svg>';
const slot=(ctx,key,alt,cls)=>ctx.images?.[key]?slotMedia(ctx.images[key],{cls,alt,key}):`<div class="${cls} slot-ph" role="img" aria-label="${ctx.esc(alt)}">${PH}</div>`;
const CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.6"/></svg>';
// Theme-safe base: strokes and inverse panels follow the canvas ink, so light, dark and mixed styles all read.
const BASE=`.fd-path path{stroke:var(--canvas-ink)}.fd-path.quiet path{stroke:color-mix(in srgb,var(--canvas-ink) 22%,transparent)}.fd-path.strong path{stroke-width:7}.fd-path.accent path{stroke:var(--accent)}.slot-ph{display:grid;place-items:center;background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 26%,var(--surface-2)),var(--surface-2));color:color-mix(in srgb,var(--ink) 42%,transparent)}.slot-ph svg{width:34%;height:34%;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.tick svg{width:58%;height:58%;fill:none;stroke:currentColor;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}`;
export function buildScene(name,ctx){
 const k=filmKit(ctx),d=ctx.data,{e,A,icon,path,tween,draw,add,css}=k,{W,H,T,B,S,P}=geo(ctx);
 const A0=geo(ctx).A,pick=t=>t[A0]||t[P?'9:16':'16:9'];
 const done=dur=>({...k.finish(dur),noAutocentre:true});
 css(BASE);
 if(name==='handoff-explain'){
  // Landscape: old and new side by side, then the camera pans so the new state takes the lead and its points open
  // on the right. Portrait: old above new, the camera pans up and the points open beneath the new state.
  const L=pick({'16:9':{mode:'h',pw:560,ph:640,x0:110,x1:1250,pt:76,pf:72,row:170,ck:76,idx:28,pad:36},'4:3':{mode:'h',pw:440,ph:600,x0:80,x1:920,pt:64,pf:60,row:150,ck:64,idx:26,pad:30},'3:4':{mode:'v',pw:720,ph:440,gap:80,pt:72,pf:64,row:180,ck:68,idx:26,pad:30},'9:16':{mode:'v',pw:800,ph:560,gap:120,pt:84,pf:70,row:200,ck:78,idx:28,pad:36}});
  const points=(d.points||[]).slice(0,4),n=Math.max(1,points.length);let cam,old,nu,link,px,pw2,top,rowH;
  if(L.mode==='h'){const cy=(T+B)/2,y=cy-L.ph/2;old=[L.x0,y];nu=[L.x1,y];link=`M${L.x0+L.pw+50} ${cy}H${L.x1-50}`+head(L.x1-50,cy,1,0);cam={x:-(L.x1-L.x0)};px=L.x0+L.pw+90;pw2=W-S-px;rowH=Math.min(L.row,(B-T-40)/n);top=cy-n*rowH/2;}
  else{const x=(W-L.pw)/2,y0=T+20,y1=y0+L.ph+L.gap,cx=W/2;old=[x,y0];nu=[x,y1];link=`M${cx} ${y0+L.ph+20}V${y1-20}`+head(cx,y1-20,0,1);cam={y:-(y1-y0)};px=S+10;pw2=W-2*S-20;const t0=y0+L.ph+50,avail=B-20-t0;rowH=Math.min(L.row,avail/n);top=t0+(avail-n*rowH)/2;}
  const paper=(id,[x,y],title,i,key)=>`<div id="${id}" class="ho-paper" style="${at(x,y,L.pw,L.ph)}"><span class="ho-idx mono">${String(i+1).padStart(2,'0')}</span><strong class="ho-title display">${e(title)}</strong><figure class="ho-shot">${slot(ctx,key,title,'ho-media')}</figure></div>`;
  add(`<div id="handoff-camera" style="position:absolute;inset:0">${paper('handoff-old',old,d.oldState,0,'before-image')}${path('handoff-link',link,'strong')}${paper('handoff-new',nu,d.newState,1,'after-image')}</div>`);
  A.push(landIn('#handoff-old',.15,{y:40}));draw('handoff-link',.62,.5);A.push(landIn('#handoff-new',.95,{y:40}));
  tween('to','#handoff-camera',{...cam,duration:.8,ease:'power3.inOut'},2.0);tween('to',['#handoff-old','#handoff-link'],{opacity:0,duration:.45,ease:'power2.in'},2.05);
  points.forEach((v,i)=>{const t0=2.75+i*.3;add(`<div id="handoff-point-${i}" class="ho-point" style="${at(px,top+i*rowH,pw2,rowH)}"><i class="ho-check tick">${CHECK}</i><span>${e(v)}</span><b class="ho-rule"></b></div>`);A.push(`tl.from('#handoff-point-${i} .ho-rule',{scaleX:0,duration:.6,ease:'power2.out'},${t0.toFixed(2)});`);A.push(popIn(`#handoff-point-${i} .ho-check`,t0,{from:.3}));A.push(resolveIn(`#handoff-point-${i} span`,t0+.05,{x:30,scale:1,blur:10,dur:.55}));});
  css(`.ho-paper{position:absolute;box-sizing:border-box;display:flex;flex-direction:column;gap:${P?16:18}px;padding:${L.pad}px;background:var(--canvas-ink);color:var(--bg);border-radius:14px;box-shadow:0 44px 90px -40px rgba(0,0,0,.6);overflow:hidden}.ho-idx{font-size:${L.idx}px;letter-spacing:.1em;opacity:.62}.ho-title{font-size:${L.pt}px;line-height:1;text-wrap:balance}.ho-shot{margin:0;flex:1;min-height:0;border-radius:8px;overflow:hidden}.ho-media{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 45%}.ho-point{position:absolute;box-sizing:border-box;display:flex;align-items:center;gap:${Math.round(L.ck*.45)}px;font-size:${L.pf}px;font-weight:700;letter-spacing:-.02em;line-height:1.05;color:var(--canvas-ink)}.ho-rule{position:absolute;left:0;right:0;bottom:0;height:2px;background:color-mix(in srgb,var(--canvas-ink) 16%,transparent);transform-origin:0 50%}.ho-check{flex:none;width:${L.ck}px;height:${L.ck}px;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:var(--accent-ink)}`);
  return done(6.8);
 }
 if(name==='radial-branches'){
  // A solid hub stays fixed; spokes run from its edge to three surrounding peers (top, lower left, lower right).
  const L=pick({'16:9':{core:[960,560],cd:400,cf:72,ci:80,peers:[[960,140],[400,830],[1520,830]],dir:'row',pf:60,pi:104},'4:3':{core:[720,560],cd:360,cf:64,ci:72,peers:[[720,140],[300,830],[1140,830]],dir:'row',pf:52,pi:92},'3:4':{core:[540,660],cd:400,cf:72,ci:84,peers:[[540,220],[260,1060],[820,1060]],dir:'col',pf:56,pi:112},'9:16':{core:[540,880],cd:460,cf:80,ci:96,peers:[[540,380],[250,1340],[830,1340]],dir:'col',pf:62,pi:136}});
  const ps=(d.peers||[]).slice(0,3),[cx,cy]=L.core,bend=[0,-1,1],row=L.dir==='row';
  ps.forEach((v,i)=>{const[x,y]=L.peers[i],dx=x-cx,dy=y-cy,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,sx=cx+ux*(L.cd/2+16),sy=cy+uy*(L.cd/2+16),lw=textW(v,L.pf),tw=row?L.pi+24+lw:Math.max(L.pi,lw),th=row?Math.max(L.pi,L.pf*1.2):L.pi+18+L.pf*1.2,t=Math.min(Math.abs(ux)>.001?tw/2/Math.abs(ux):1e9,Math.abs(uy)>.001?th/2/Math.abs(uy):1e9)+18,ex=x-ux*t,ey=y-uy*t,b=Math.min(60,Math.hypot(ex-sx,ey-sy)*.2)*bend[i],qx=(sx+ex)/2-uy*b,qy=(sy+ey)/2+ux*b;
   const bw=Math.min(W-2*S,tw+40),bx=Math.max(S,Math.min(W-S-bw,x-bw/2));
   add(path('radial-route-'+i,`M${r1(sx)} ${r1(sy)}Q${r1(qx)} ${r1(qy)} ${r1(ex)} ${r1(ey)}`,d.connectorStyle==='dotted'?'dots':'')+`<div id="radial-peer-${i}" class="rb-peer${row&&x<cx-1?' rb-rev':''}" style="${at(bx,y-th/2,bw,th)}"><i class="rb-ring">${icon(['page','people','play'][i],Math.round(L.pi*.52))}</i><span>${e(v)}</span></div>`);
   const t0=.95+i*.7;draw('radial-route-'+i,t0,.5);A.push(popIn(`#radial-peer-${i} .rb-ring`,t0+.35,{from:.3}));A.push(resolveIn(`#radial-peer-${i} span`,t0+.42,{scale:1,blur:10,dur:.5,y:10}));});
  add(`<div id="radial-core" class="rb-core" style="${at(cx-L.cd/2,cy-L.cd/2,L.cd,L.cd)}"><i class="rb-core-icon">${icon('bulb',L.ci)}</i><span class="display">${e(d.center)}</span></div>`);
  A.push(`tl.from('#radial-core',{opacity:0,scale:.55,duration:.7,ease:'back.out(1.6)'},.15);`);A.push(popIn('#radial-core .rb-core-icon',.45,{from:.3}));A.push(resolveIn('#radial-core span',.45,{scale:1.1,dur:.6}));
  A.push(`tl.to('#radial-core',{scale:1.06,duration:.22,ease:'power2.out',yoyo:true,repeat:1},${(.95+ps.length*.7+.45).toFixed(2)});`);
  css(`.rb-core{position:absolute;box-sizing:border-box;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:${Math.round(L.cd*.1)}px;text-align:center;box-shadow:0 34px 70px -28px color-mix(in srgb,var(--accent) 70%,transparent)}.rb-core-icon{display:grid;place-items:center}.rb-core .fd-icon{width:${L.ci}px;height:${L.ci}px}.rb-core span{font-size:${L.cf}px;line-height:1;text-wrap:balance}.rb-peer{position:absolute;box-sizing:border-box;display:flex;flex-direction:${row?'row':'column'};align-items:center;justify-content:center;gap:${row?24:18}px;color:var(--canvas-ink);font-size:${L.pf}px;font-weight:700;letter-spacing:-.02em;line-height:1.05;text-align:center}.rb-peer.rb-rev{flex-direction:row-reverse}.rb-ring{flex:none;width:${L.pi}px;height:${L.pi}px;border-radius:50%;border:3px solid var(--canvas-ink);display:grid;place-items:center}.rb-ring .fd-icon{width:${Math.round(L.pi*.52)}px;height:${Math.round(L.pi*.52)}px}`);
  return done(6.6);
 }
 if(name==='anchored-callouts'){
  // Each callout i hangs off step i. Landscape: the steps sit side by side in the slab; callout 0 leaves step 0's top edge
  // to the upper left, callout 1 leaves step 1's bottom edge, callout 2 leaves step 2's top edge to the upper right.
  // Portrait: the slab stands on the left with one step per row, and each callout leaves its own row's right edge.
  const steps=(d.steps||[]).slice(0,3),n=Math.max(1,steps.length),calls=(d.callouts||[]).slice(0,n);
  const L=pick({'16:9':{mode:'h',stepW:340,sh:380,off:110,lh:150,lf:60,sf:88},'4:3':{mode:'h',stepW:290,sh:340,off:90,lh:140,lf:52,sf:72},'3:4':{mode:'v',sw:400,gap:90,row:300,lf:58,sf:80,lh:200},'9:16':{mode:'v',sw:440,gap:100,row:340,lf:64,sf:92,lh:240}});
  const defs=[];let slab;
  if(L.mode==='h'){const sw=n*L.stepW+40,sx=W/2-sw/2,total=L.lh+50+L.sh+60+L.lh,ly=T+(B-T-total)/2,sy=ly+L.lh+50,lyB=sy+L.sh+60;slab=[sx,sy,sw,L.sh];
   steps.forEach((_,i)=>{const scx=sx+20+L.stepW*(i+.5),spot=n===1?2:i===1?1:i===0?0:2,def={step:[sx+20+i*L.stepW,sy+20,L.stepW,L.sh-40]};
    if(spot===0){const r=scx-L.off,my=ly+L.lh/2;Object.assign(def,{lab:[S,ly,r-S,L.lh],cls:'ac-right',p:`M${scx} ${sy-10}C${scx} ${my} ${scx-20} ${my} ${r+18} ${my}`,dot:[scx,sy-10],dx:-1});}
    else if(spot===2){const x=scx+L.off,my=ly+L.lh/2;Object.assign(def,{lab:[x,ly,W-S-x,L.lh],cls:'',p:`M${scx} ${sy-10}C${scx} ${my} ${scx+20} ${my} ${x-18} ${my}`,dot:[scx,sy-10],dx:1});}
    else{const x=scx+L.off,my=lyB+L.lh/2;Object.assign(def,{lab:[x,lyB,W-S-x,L.lh],cls:'',p:`M${scx} ${sy+L.sh+10}C${scx} ${my} ${scx+20} ${my} ${x-18} ${my}`,dot:[scx,sy+L.sh+10],dx:1});}
    defs.push(def);});}
  else{const sx=S,rowH=Math.min(L.row,(B-T-120)/n),sh=n*rowH+40,sy=T+(B-T-sh)/2,lx=sx+L.sw+L.gap,lw=W-S-lx,re=sx+L.sw;slab=[sx,sy,L.sw,sh];
   steps.forEach((_,i)=>{const my=sy+20+(i+.5)*rowH,ly=my-30;defs.push({step:[sx+20,sy+20+i*rowH,L.sw-40,rowH],lab:[lx,ly-L.lh/2,lw,L.lh],cls:'',p:`M${re+10} ${my}C${re+L.gap*.55} ${my} ${re+L.gap*.35} ${ly} ${lx-16} ${ly}`,dot:[re+10,my],dx:1});});}
  add(`<div id="callout-center" class="ac-slab" style="${at(...slab)}"></div>`);
  steps.forEach((v,i)=>{const[x,y,w,h]=defs[i].step;add(`<div id="callout-step-${i}" class="ac-step${i?' sep':''}" style="${at(x,y,w,h)}"><small class="mono">${String(i+1).padStart(2,'0')}</small><span class="display">${e(v)}</span></div>`);});
  calls.forEach((v,i)=>{const{lab:[x,y,w,h],cls,p,dot}=defs[i];add(path('anchored-line-'+i,p)+`<i id="anchored-dot-${i}" class="ac-dot" style="left:${r1(dot[0]-11)}px;top:${r1(dot[1]-11)}px"></i><div id="anchored-label-${i}" class="ac-label ${cls}" style="${at(x,y,w,h)}"><span>${e(v)}</span></div>`);});
  A.push(landIn('#callout-center',.15,{y:40}));A.push(resolveIn('.ac-step span',.4,{stagger:.12,scale:1.12,dur:.55}));A.push(`tl.from('.ac-step small',{opacity:0,duration:.3,stagger:.12},.45);`);
  calls.forEach((_,i)=>{const t0=.95+i*.7;A.push(popIn('#anchored-dot-'+i,t0,{from:.2}));draw('anchored-line-'+i,t0+.05,.45);A.push(resolveIn(`#anchored-label-${i} span`,t0+.35,{x:defs[i].dx*24,scale:1,blur:12,dur:.55}));});
  css(`.ac-slab{position:absolute;background:var(--canvas-ink);border-radius:16px;box-shadow:0 40px 80px -36px rgba(0,0,0,.55)}.ac-step{position:absolute;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P?14:18}px;color:var(--bg);text-align:center;padding:12px}.ac-step small{font-size:28px;letter-spacing:.1em;opacity:.72}.ac-step span{font-size:${L.sf}px;line-height:1}.ac-step.sep{${P?'border-top':'border-left'}:2px solid color-mix(in srgb,var(--bg) 22%,transparent)}.ac-dot{position:absolute;width:22px;height:22px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 5px var(--bg)}.ac-label{position:absolute;box-sizing:border-box;display:flex;align-items:center;font-size:${L.lf}px;font-weight:700;line-height:1.08;letter-spacing:-.02em;color:var(--canvas-ink);text-wrap:balance}.ac-label.ac-right{justify-content:flex-end;text-align:right}`);
  return done(6.8);
 }
 if(name==='pipeline-package'){
  // Build the chain stage by stage and fan out the outputs. Then the camera eases back, a drawn boundary closes around
  // the whole chain as one named system, and the outcome lands outside the boundary, below it.
  const L=pick({'16:9':{mode:'h',pw:300,ph:420,gap:70,ofx:140,ow:400,oh:120,osp:160,pt:56,idx:32,of:54,oi:84,tf:80,ocd:120,ocf:76,smax:.9},
   '4:3':{mode:'h',pw:250,ph:380,gap:56,ofx:100,ow:340,oh:110,osp:145,pt:48,idx:30,of:46,oi:72,tf:68,ocd:110,ocf:64,smax:.92},
   '3:4':{mode:'v',pw:290,ph:380,gap:40,ow:290,oh:150,og:40,ogap:100,pt:50,idx:30,of:44,oi:72,tf:68,ocd:120,ocf:64,smax:.94},
   '9:16':{mode:'v',pw:290,ph:500,gap:40,ow:290,oh:170,og:40,ogap:110,pt:56,idx:32,of:48,oi:84,tf:80,ocd:150,ocf:76,smax:.94}});
  const stages=(d.stages||[]).slice(0,3),ns=Math.max(1,stages.length),outs=(d.outputs||[]).slice(0,3),no=outs.length,h=L.mode==='h';
  const paper=(id,x,y,v,i)=>`<div id="${id}" class="pk-paper" style="${at(x,y,L.pw,L.ph)}"><span class="pk-idx mono">${String(i+1).padStart(2,'0')}</span><strong>${e(v)}</strong><figure class="pk-shot">${slot(ctx,'source-'+(i+1),v,'pk-media')}</figure></div>`;
  const out=(i,x,y,v)=>`<div id="package-output-${i}" class="pk-out" style="${at(x,y,L.ow,L.oh)}"><i>${icon(['play','page','audio'][i],Math.round(L.oi*.5))}</i><span>${e(v)}</span></div>`;
  let g='',bx,by,bx2,by2;
  if(h){const total=ns*L.pw+(ns-1)*L.gap+(no?L.ofx+L.ow:0),x0=(W-total)/2,cy=(T+B)/2,y=cy-L.ph/2;
   stages.forEach((v,i)=>{const x=x0+i*(L.pw+L.gap);g+=paper('package-stage-'+i,x,y,v,i);if(i<ns-1)g+=path('package-edge-'+i,`M${x+L.pw+12} ${cy}H${x+L.pw+L.gap-12}`+head(x+L.pw+L.gap-12,cy,1,0,16));});
   const lr=x0+(ns-1)*(L.pw+L.gap)+L.pw,ox=lr+L.ofx,oys=outs.map((_,i)=>cy+(i-(no-1)/2)*L.osp);
   outs.forEach((v,i)=>{const oy=oys[i];g+=path('package-fan-'+i,`M${lr+12} ${cy}C${(lr+ox)/2} ${cy} ${(lr+ox)/2} ${oy} ${ox-12} ${oy}`)+out(i,ox,oy-L.oh/2,v);});
   bx=x0;bx2=no?ox+L.ow:lr;by=Math.min(y,no?oys[0]-L.oh/2:y);by2=Math.max(y+L.ph,no?oys[no-1]+L.oh/2:0);}
  else{const tw=ns*L.pw+(ns-1)*L.gap,x0=(W-tw)/2,chainH=L.ph+(no?L.ogap+L.oh:0),py=T+(B-T-chainH)/2,cy=py+L.ph/2;
   stages.forEach((v,i)=>{const x=x0+i*(L.pw+L.gap);g+=paper('package-stage-'+i,x,py,v,i);if(i<ns-1)g+=path('package-edge-'+i,`M${x+L.pw+6} ${cy}H${x+L.pw+L.gap-6}`+head(x+L.pw+L.gap-6,cy,1,0,13));});
   const lx=x0+(ns-1)*(L.pw+L.gap)+L.pw/2,y1=py+L.ph+12,oy=py+L.ph+L.ogap,ow0=(W-(no*L.ow+(no-1)*L.og))/2;
   outs.forEach((v,i)=>{const ox=ow0+i*(L.ow+L.og);g+=path('package-fan-'+i,elbow(lx,y1,ox+L.ow/2,oy-10))+out(i,ox,oy,v);});
   bx=Math.min(x0,no?ow0:x0);bx2=W-bx;by=py;by2=py+chainH;}
  add(`<div id="package-camera" style="position:absolute;inset:0">${g}</div>`);
  // Final frame: boundary (title + scaled chain) above, a short arrow, then the outcome row, centred in the band.
  const bw=bx2-bx,bh=by2-by,th=Math.round(L.tf*1.25),pad=36,top=26+th+10,och=L.ocd,ocw=Math.min(W-2*S,L.ocd+30+textW(d.outcome||'',L.ocf,.42)+10);
  const s=Math.min(L.smax,(W-2*S+40-2*pad)/bw,(B-T-20-(top+pad)-60-och)/bh),fw=bw*s+2*pad,fh=top+bh*s+pad,fx=(W-fw)/2,fy=T+(B-T-(fh+60+och))/2,oy=fy+fh+60;
  tween('to','#package-camera',{scale:+s.toFixed(4),x:+r1(fx+pad-bx*s),y:+r1(fy+top-by*s),transformOrigin:'0px 0px',duration:.75,ease:'power3.inOut'},2.8);
  add(path('package-frame',`M${r1(fx)} ${r1(fy+fh)}V${r1(fy)}H${r1(fx+fw)}V${r1(fy+fh)}Z`,'strong')+`<div id="package-title" class="pk-title display" style="${at(fx+pad,fy+22,fw-2*pad,th)}">${e(d.system)}</div>`+path('package-outcome-link',`M${W/2} ${r1(fy+fh+12)}V${r1(oy-12)}`+head(W/2,oy-12,0,1,18),'strong')+`<div id="package-outcome" class="pk-outcome" style="${at((W-ocw)/2,oy,ocw,och)}"><i class="pk-disc tick">${CHECK}</i><span class="display">${e(d.outcome)}</span></div>`);
  stages.forEach((_,i)=>{A.push(landIn('#package-stage-'+i,.15+i*.42,{y:40,tilt:12}));if(i<ns-1)draw('package-edge-'+i,.5+i*.42,.3);});
  outs.forEach((_,i)=>{draw('package-fan-'+i,1.35+i*.18,.4);A.push(popIn(`#package-output-${i} i`,1.55+i*.18,{from:.3}));A.push(resolveIn(`#package-output-${i} span`,1.6+i*.18,{x:h?20:0,y:h?0:12,scale:1,blur:8,dur:.45}));});
  draw('package-frame',3.35,.6);A.push(resolveIn('#package-title',3.75,{scale:1.1,dur:.55}));draw('package-outcome-link',4.05,.32);A.push(popIn('#package-outcome .pk-disc',4.3,{from:.3}));A.push(resolveIn('#package-outcome span',4.4,{x:-20,scale:1.06,dur:.6}));
  css(`.pk-paper{position:absolute;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;padding:${P?22:24}px;background:var(--surface);color:var(--ink);border:var(--border);border-radius:14px;box-shadow:0 30px 60px -30px rgba(0,0,0,.45);overflow:hidden}.pk-idx{font-size:${L.idx}px;color:color-mix(in srgb,var(--ink) 55%,transparent);letter-spacing:.06em;line-height:1}.pk-paper strong{font-size:${L.pt}px;line-height:1;font-weight:750;letter-spacing:-.03em}.pk-shot{margin:0;flex:1;min-height:0;border-radius:8px;overflow:hidden}.pk-media{display:block;width:100%;height:100%;object-fit:cover}.pk-out{position:absolute;box-sizing:border-box;display:flex;flex-direction:${h?'row':'column'};align-items:center;${h?'':'justify-content:center;text-align:center;'}gap:${h?20:14}px;font-size:${L.of}px;font-weight:700;letter-spacing:-.02em;color:var(--canvas-ink);line-height:1}.pk-out i{flex:none;width:${L.oi}px;height:${L.oi}px;border-radius:50%;border:3px solid var(--canvas-ink);display:grid;place-items:center;background:var(--bg)}.pk-out .fd-icon{width:${Math.round(L.oi*.5)}px;height:${Math.round(L.oi*.5)}px}.pk-title{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${L.tf}px;line-height:1;color:var(--canvas-ink)}.pk-outcome{position:absolute;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:30px;color:var(--canvas-ink)}.pk-outcome span{font-size:${L.ocf}px;line-height:1;white-space:nowrap}.pk-disc{flex:none;width:${L.ocd}px;height:${L.ocd}px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center}`);
  return done(7.4);
 }
 if(name==='cycle-build'){
  // Icon discs build around an ellipse that fills the readable band; each arc stops at the next node's edge and the
  // closing arc lands on a check in the middle.
  const L=pick({'16:9':{node:[340,230],disc:120,nf:56,rx:600,ck:160,cf:80},'4:3':{node:[300,220],disc:110,nf:50,rx:470,ck:140,cf:68},'3:4':{node:[340,270],disc:150,nf:58,rx:330,ck:170,cf:70,hf:88},'9:16':{node:[380,300],disc:170,nf:64,rx:330,ck:200,cf:82,hf:100}});
  // Portrait has no room beside the check, so the centre label becomes a headline above the loop.
  const hd=P&&!!d.center,hz=hd?Math.max(56,Math.min(L.hf,Math.floor((W-2*S)/([...String(d.center)].length*.46)))):0,hh=Math.round(hz*1.2),T2=hd?T+hh+48:T;
  const ns=(d.nodes||[]).slice(0,5),n=Math.max(1,ns.length),[nw,nh]=L.node,cx=W/2,cy=(T2+B)/2,rx=L.rx,ry=(B-T2-nh)/2-12,pos=a=>[cx+rx*Math.cos(a*Math.PI/180),cy+ry*Math.sin(a*Math.PI/180)],angle=i=>-90+i*360/n;
  const rects=ns.map((v,i)=>{const[x,y]=pos(angle(i)),w=Math.min(nw,Math.max(L.disc,textW(v,L.nf)+10));return [x-w/2,y-nh/2,w,nh];}),outside=([x,y],[l,t,w,hh])=>x<l-14||x>l+w+14||y<t-14||y>t+hh+14,step=.85;
  ns.forEach((v,i)=>{const a=angle(i),[x,y]=pos(a),long=[...String(v)].length>12;add(`<div id="build-node-${i}" class="cb-node${i===0?' cb-first':''}" style="${at(...rects[i])}${long?`;font-size:${Math.round(L.nf*.8)}px`:''}"><i class="cb-disc">${icon(['search','bulb','pen','book','check'][i],Math.round(L.disc*.5))}</i><span>${e(v)}</span></div>`);
   if(i===0)A.push(landIn('#build-node-0',.15,{y:30,tilt:10}));else{A.push(popIn(`#build-node-${i} .cb-disc`,.8+(i-1)*step,{from:.3}));A.push(resolveIn(`#build-node-${i} span`,.86+(i-1)*step,{scale:1,blur:10,y:10,dur:.45}));}
   if(n<2)return;const next=a+360/n,j=(i+1)%n;let s0=0,t0=0;while(s0<170&&!outside(pos(a+s0),rects[i]))s0+=.5;while(t0<170&&!outside(pos(next-t0),rects[j]))t0+=.5;const[x1,y1]=pos(a+s0),[x2,y2]=pos(next-t0);
   add(path('build-arc-'+i,`M${r1(x1)} ${r1(y1)}A${rx} ${r1(ry)} 0 0 1 ${r1(x2)} ${r1(y2)}`,i===n-1?'strong':''));draw('build-arc-'+i,.45+i*step,i===n-1?.7:.5);});
  const end=.45+(n-1)*step+.7,sc=!!d.center&&!hd,cH=L.ck+(sc?18+Math.round(L.cf*1.05):0),cW=Math.max(L.ck,sc?textW(d.center,L.cf,.42)+20:0);
  add(`<div id="cycle-closed" class="cb-center" style="${at(cx-cW/2,cy-cH/2,cW,cH)}"><i class="cb-check tick">${CHECK}</i>${sc?`<span class="display">${e(d.center)}</span>`:''}</div>`+(hd?`<div id="cycle-head" class="cb-head display" style="${at(S,T,W-2*S,hh)};font-size:${hz}px">${e(d.center)}</div>`:''));
  A.push(`tl.from('#cycle-closed .cb-check',{opacity:0,scale:.4,rotation:-40,duration:.55,ease:'back.out(2.2)'},${(end+.1).toFixed(2)});`);if(sc)A.push(resolveIn('#cycle-closed span',end+.3,{scale:1.12,dur:.6}));if(hd)A.push(resolveIn('#cycle-head',end+.3,{scale:1.12,dur:.6}));
  css(`.cb-node{position:absolute;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-size:${L.nf}px;font-weight:700;letter-spacing:-.02em;line-height:1.04;color:var(--canvas-ink);text-align:center;text-wrap:balance}.cb-disc{flex:none;width:${L.disc}px;height:${L.disc}px;border-radius:50%;border:3px solid var(--canvas-ink);display:grid;place-items:center;background:var(--bg)}.cb-disc .fd-icon{width:${Math.round(L.disc*.5)}px;height:${Math.round(L.disc*.5)}px}.cb-first .cb-disc{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}.cb-center{position:absolute;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:18px;color:var(--canvas-ink);text-align:center}.cb-check{flex:none;width:${L.ck}px;height:${L.ck}px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;box-shadow:0 26px 60px -24px color-mix(in srgb,var(--accent) 70%,transparent)}.cb-center span{font-size:${L.cf}px;line-height:1;white-space:nowrap}.cb-head{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1;color:var(--canvas-ink);white-space:nowrap}`);
  return done(Math.max(6.8,+(end+2.6).toFixed(2)));
 }
 throw new Error('Unknown diagram shot: '+name);
}
