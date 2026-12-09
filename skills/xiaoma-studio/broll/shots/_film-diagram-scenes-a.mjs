import {filmKit} from './_film-diagram-kit.mjs';
import {resolveIn,landIn,popIn} from './_visual-kit.mjs';
// Diagram shots drawn directly on the canvas grid. Every coordinate comes from the design canvas of the
// requested aspect (ctx.width x ctx.height) and stays inside the safe frame, above the caption band.
// Each shot keeps one per-aspect table; portrait restacks what landscape places side by side.
// Shared look: nodes are theme cards, strokes are heavy ink, the accent marks the one active element,
// and every shot builds, plays one main move, then rests on the finished frame.
const area=(ctx,side,pad=20)=>{const W=ctx.width||1920,H=ctx.height||1080,s=ctx.safe||{top:68,bottom:168},top=s.top+pad,bottom=H-s.bottom-pad;return {W,H,side,x0:side,x1:W-side,w:W-2*side,top,bottom,h:bottom-top,cx:W/2,cy:(top+bottom)/2};};
const pick=(ctx,table)=>table[ctx.aspect]||table['16:9'];
// User data wins; an empty or missing list falls back to the template defaults.
const list=(v,fb,max)=>(Array.isArray(v)&&v.length?v:(Array.isArray(fb)?fb:[])).slice(0,max);
const label=v=>typeof v==='string'?v:String(v?.label??v?.title??'');
const BASE=`.fd-text,.fd-box span{overflow-wrap:normal;word-break:normal}.fd-path path{stroke-width:5}.fd-path.quiet path{stroke:var(--muted);stroke-width:3}.fd-path.accent path{stroke:var(--accent);stroke-width:7}
.fd-card{background:var(--surface);color:var(--ink);border:var(--border);border-radius:var(--radius);box-shadow:var(--shadow)}
.fd-num{font-family:var(--mono);font-variant-numeric:tabular-nums;color:var(--muted);letter-spacing:.04em}`;
export function buildScene(name,ctx,defs={}){
 const k=filmKit(ctx),d=ctx.data||{},{e,icon,image,text,box,glyph,paper,path,tween,draw,reveal,add,css}=k,portrait=!!ctx.portrait,go=s=>k.A.push(s);
 const done=dur=>({...k.finish(dur),noAutocentre:true});
 css(BASE);
 if(name==='pipeline-fanout'){
  // Footage cards chain across the middle, compact to the top as one header, then fan out to the outputs below.
  const L=pick(ctx,{'16:9':{side:120,pw:420,ph:340,gap:80,scale:.6,ow:360,oh:190,title:52,label:52,icon:84},'4:3':{side:64,pw:360,ph:300,gap:52,scale:.6,ow:300,oh:180,title:46,label:46,icon:76},'3:4':{side:56,pw:290,ph:360,gap:49,scale:.64,row:180,title:46,label:52,icon:84},'9:16':{side:56,pw:290,ph:430,gap:49,scale:.66,row:220,title:48,label:58,icon:96}});
  const R=area(ctx,L.side,16),ins=list(d.inputs,defs.inputs,3),outs=list(d.outputs,defs.outputs,5),n=Math.max(1,ins.length),m=Math.max(1,outs.length);
  const pw=Math.min(L.pw,(R.w-(n-1)*L.gap)/n),chainW=n*pw+(n-1)*L.gap,x0=R.cx-chainW/2,cy0=R.cy;let h='';
  ins.forEach((v,i)=>{const x=x0+i*(pw+L.gap),key='source-'+(i+1),media=ctx.images?.[key]?image(key,label(v),'pf-media'):`<div class="pf-fallback">${icon('play',90)}</div>`;
   h+=`<div id="source-${i}" class="fd-card pf-card" style="left:${x}px;top:${cy0-L.ph/2}px;width:${pw}px;height:${L.ph}px"><b class="pf-title">${e(label(v))}</b><figure class="pf-shot">${media}</figure></div>`;
   if(i<n-1)h+=path('chain-'+i,`M${x+pw+12} ${cy0}H${x+pw+L.gap-12}m-18 -13l18 13l-18 13`);});
  add(`<div id="source-chain" style="position:absolute;inset:0">${h}</div>`);
  go(landIn('.pf-card',.12,{dur:.8,stagger:.16,y:40}));ins.forEach((_,i)=>{if(i<n-1)draw('chain-'+i,(.6+i*.2).toFixed(2),.3);});
  const dy=R.top+L.scale*L.ph/2-cy0,fb=R.top+L.scale*L.ph;
  go(`tl.to('#source-chain',{scale:${L.scale},y:${dy.toFixed(1)},transformOrigin:'${R.cx}px ${cy0}px',duration:.75,ease:'power3.inOut'},1.6);`);
  const kinds=['play','people','pen','check','book'];
  if(!portrait){
   const colW=R.w/m,w=Math.min(L.ow,colW-28),oy=R.bottom-L.oh,by=fb+(oy-fb)*.45;
   outs.forEach((v,i)=>{const cx=R.x0+(i+.5)*colW,q=Math.abs(cx-R.cx)<1?`V${by}`:`V${by-46}Q${R.cx} ${by} ${cx+(cx>R.cx?-46:46)} ${by}H${cx}`;add(path('branch-'+i,`M${R.cx} ${fb+12}${q}V${oy-10}`)+box('result-'+i,cx-w/2,oy,w,L.oh,`${icon(kinds[i%5],L.icon)}<span>${e(label(v))}</span>`,'fd-card pf-out'));draw('branch-'+i,(2.45+i*.14).toFixed(2),.45);go(landIn('#result-'+i,(2.8+i*.14).toFixed(2),{dur:.7,y:34}));});
  }else{
   // Portrait: one trunk drops down the left and branches into a stacked list of outputs.
   const start=fb+70,avail=R.bottom-start,row=Math.min(L.row,avail/m),top=start+(avail-row*m)/2,tx=R.x0+30,gx=R.x0+96;
   outs.forEach((v,i)=>{const y=top+i*row,cy=y+row/2;add(path('branch-'+i,`M${R.cx} ${fb+12}V${start-30}H${tx}V${cy}H${gx-12}`)+box('result-'+i,gx,y+10,R.x1-gx,row-20,`${icon(kinds[i%5],Math.round(row*.4))}<span>${e(label(v))}</span>`,'fd-card pf-out row'));draw('branch-'+i,(2.45+i*.14).toFixed(2),.45);go(landIn('#result-'+i,(2.8+i*.14).toFixed(2),{dur:.7,y:26}));});
  }
  css(`.pf-card{position:absolute;display:flex;flex-direction:column;gap:14px;padding:18px;overflow:hidden}.pf-title{flex:none;font-size:${L.title}px;font-weight:800;letter-spacing:-.02em;line-height:1.05;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pf-shot{margin:0;flex:1;min-height:0;border-radius:calc(var(--radius) * .6);overflow:hidden;background:linear-gradient(135deg,var(--surface-2),color-mix(in srgb,var(--accent) 18%,var(--surface)))}.pf-media{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 50%}.pf-fallback{width:100%;height:100%;display:grid;place-items:center;color:var(--muted)}.pf-out{font-size:${L.label}px;font-weight:700;letter-spacing:-.02em;gap:16px;line-height:1.05}.pf-out .fd-icon{width:${L.icon}px;height:${L.icon}px;color:var(--accent)}.pf-out.row{flex-direction:row;justify-content:flex-start;gap:34px;padding:0 34px}.pf-out.row .fd-icon{width:auto;height:52%}`);
  return done(6.8);
 }
 if(name==='input-convergence'){
  // Landscape honours the requested orientation; portrait always stacks the inputs above the result.
  const vertical=portrait||d.orientation==='vertical',inputs=d.inputs.slice(0,5),n=inputs.length,kinds=['page','audio','search','bulb','book'];
  const L=pick(ctx,vertical?{'16:9':{side:150,ih:170,pw:470,ph:330,label:40,status:40,title:46},'4:3':{side:56,ih:170,pw:440,ph:320,label:36,status:38,title:44},'3:4':{side:48,ih:200,pw:700,ph:530,label:36,status:46,title:58},'9:16':{side:48,ih:260,pw:860,ph:640,label:40,status:52,title:66}}:{'16:9':{side:170,iw:500,pw:540,ph:410,label:44,status:42,title:50},'4:3':{side:56,iw:400,pw:480,ph:380,label:38,status:40,title:46}});
  const R=area(ctx,L.side),sh=L.status*1.6;let rx,ry;
  if(vertical){
   const colW=R.w/n,busY=R.top+L.ih+(portrait?62:44);rx=R.cx-L.pw/2;ry=busY+(portrait?66:44);
   inputs.forEach((v,i)=>{const cx=R.x0+(i+.5)*colW;add(glyph('in-'+i,cx-colW/2+8,R.top,colW-16,L.ih,v,kinds[i%5]));reveal('in-'+i,.16+i*.16,{y:-24});add(path('merge-'+i,`M${cx} ${R.top+L.ih+10}V${busY}H${R.cx}V${ry-12}`));draw('merge-'+i,.72+i*.12,.68);});
   css(`.fd-glyph{font-size:${L.label}px;gap:18px;padding:8px}.fd-glyph .fd-icon{width:${Math.round(L.ih*.38)}px;height:${Math.round(L.ih*.38)}px}`);
  }else{
   const step=Math.min(150,R.h/n),y0=R.cy-step*n/2,gh=Math.min(116,step-14);rx=R.x1-L.pw;ry=R.cy-(L.ph+sh+20)/2;const ex=rx-20,ey=ry+L.ph/2;
   inputs.forEach((v,i)=>{const y=y0+i*step+(step-gh)/2,sx=R.x0+L.iw+20,sy=y+gh/2;add(glyph('in-'+i,R.x0,y,L.iw,gh,v,kinds[i%5]));reveal('in-'+i,.16+i*.16,{x:-28,y:0});add(path('merge-'+i,`M${sx} ${sy}C${sx+(ex-sx)*.58} ${sy} ${sx+(ex-sx)*.43} ${ey} ${ex} ${ey}`));draw('merge-'+i,.72+i*.12,.68);});
   css(`.fd-glyph{flex-direction:row;justify-content:flex-start;gap:28px;font-size:${L.label}px;text-align:left}.fd-glyph .fd-icon{width:68px;height:68px}`);
  }
  add(paper('merged',rx,ry,L.pw,L.ph,d.result,0,'output-image'));if(!d.resultInitiallyVisible)reveal('merged',1.65,{scale:.87,y:0,duration:.32,ease:'expo.out'});
  add(text('resolved-status',rx-40,ry+L.ph+20,L.pw+80,sh,d.status,L.status,'center light'));reveal('resolved-status',2.28,{clipPath:'inset(0 100% 0 0)',x:0,y:0});
  if(d.compactOnResolve)tween('to','.fd-stage',{scale:.94,transformOrigin:`50% ${R.cy}px`,duration:.72,ease:'power2.inOut'},3.7);
  css(`#merged strong{font-size:${L.title}px}`);return k.finish(6.4);
 }
 if(name==='hub-routing'){
  // Landscape: inputs left, hub centre, outputs right. Portrait: inputs on top, hub, outputs below.
  // Outputs carry a footage thumbnail; the hub carries its own picture.
  const L=pick(ctx,{'16:9':{side:110,gw:400,gh:150,hw:460,hh:440,ow:460,oh:178,label:50,hub:66,icon:76,pip:190},'4:3':{side:56,gw:320,gh:136,hw:380,hh:390,ow:380,oh:160,label:44,hub:58,icon:66,pip:170},'3:4':{side:56,gh:190,hw:540,hh:400,oh:290,label:44,hub:62,icon:76,pip:170},'9:16':{side:56,gh:220,hw:660,hh:480,oh:350,label:48,hub:74,icon:88,pip:190}});
  const R=area(ctx,L.side,16),left=list(d.inputs,defs.inputs,5),right=list(d.outputs,defs.outputs,4),pip=d.presenter&&ctx.media?L.pip:0,inKinds=['page','audio','pen','play','book'],outKinds=['play','check','book','people'];
  const early=side=>(side==='input')!==!!d.reverseOrder;
  const thumb=(i,alt)=>{const key='output-'+(i+1);return ctx.images?.[key]?`<figure class="hub-thumb">${image(key,alt,'hub-shot')}</figure>`:`<figure class="hub-thumb hub-empty">${icon(outKinds[i%4],56)}</figure>`;};
  const hubHtml=`<figure class="hub-figure${ctx.images?.['hub-image']?'':' hub-empty'}">${ctx.images?.['hub-image']?image('hub-image',label(d.hub),'hub-shot'):icon('grid',120)}</figure><span class="display">${e(label(d.hub??defs.hub))}</span>`;
  const inTime=i=>early('input')?.25+i*.12:2.1+i*.18,outTime=i=>early('output')?.25+i*.12:2.1+i*.2,linkTime=(side,i)=>(early(side)?.5:1.75)+i*.2;
  // Node widths follow the longest label (about .56em per character), capped at 30% of the safe width;
  // a label that still does not fit gets a smaller font instead of overflowing its card.
  const chars=arr=>Math.max(4,...arr.map(v=>label(v).length)),maxW=R.w*.3,thumbW=Math.round((L.oh-32)*4/3);
  const inGw=Math.min(maxW,Math.max(L.gw||0,52+L.icon+26+chars(left)*L.label*.56+8)),outGw=Math.min(maxW,Math.max(L.ow||0,42+thumbW+26+chars(right)*L.label*.56+8));
  const inFs=Math.min(L.label,Math.floor((inGw-52-L.icon-26-8)/(chars(left)*.56))),outFs=Math.min(L.label,Math.floor((outGw-42-thumbW-26-8)/(chars(right)*.56)));
  let hx,hy;
  if(!portrait){
   hx=R.cx-L.hw/2;hy=R.cy-L.hh/2;add(box('hub',hx,hy,L.hw,L.hh,hubHtml,'fd-card hub'));
   for(const [arr,side] of [[left,'input'],[right,'output']]){const top=side==='output'&&pip?R.top+pip+20:R.top,span=R.bottom-top,gh=side==='input'?L.gh:L.oh,gw=side==='input'?inGw:outGw,step=Math.min(side==='input'?220:230,span/Math.max(1,arr.length)),y0=top+(span-step*arr.length)/2;
    arr.forEach((v,i)=>{const x=side==='input'?R.x0:R.x1-gw,y=y0+i*step+(step-gh)/2,my=y+gh/2,inner=side==='input'?`${icon(inKinds[i%5],L.icon)}<span>${e(label(v))}</span>`:`${thumb(i,label(v))}<span>${e(label(v))}</span>`;
     add(box(side+'-'+i,x,y,gw,gh,inner,'fd-card hub-node '+side));
     const off=side==='input'?(hx-x-gw)*.45:(x-hx-L.hw)*.45,p=side==='input'?`M${x+gw+10} ${my}C${x+gw+10+off} ${my} ${hx-14-off} ${R.cy} ${hx-14} ${R.cy}`:`M${hx+L.hw+14} ${R.cy}C${hx+L.hw+14+off} ${R.cy} ${x-10-off} ${my} ${x-10} ${my}`;add(path(side+'-link-'+i,p));draw(side+'-link-'+i,linkTime(side,i).toFixed(2),.55);
     go(side==='input'?resolveIn('#input-'+i,inTime(i).toFixed(2),{dur:.5,x:-24,blur:10}):landIn('#output-'+i,outTime(i).toFixed(2),{dur:.7,y:30}));});}
   css(`.hub-node{flex-direction:row;justify-content:flex-start;text-align:left;gap:26px;padding:0 26px}.hub-node.input .fd-icon{width:${L.icon}px;height:${L.icon}px}.hub-node.output{padding:16px 26px 16px 16px}.hub-node.output .hub-thumb{height:100%;aspect-ratio:4/3}.hub-node.input span{font-size:${inFs}px}.hub-node.output span{font-size:${outFs}px}`);
  }else{
   const gap=(R.h-L.gh-L.hh-L.oh)/2;hy=R.top+L.gh+gap;hx=R.cx-L.hw/2;const oy=hy+L.hh+gap;add(box('hub',hx,hy,L.hw,L.hh,hubHtml,'fd-card hub'));
   // With a presenter window, the input row shortens to leave the top-right corner free.
   for(const [arr,side] of [[left,'input'],[right,'output']]){const colW=(R.w-(side==='input'&&pip?pip+24:0))/Math.max(1,arr.length),gh=side==='input'?L.gh:L.oh,y=side==='input'?R.top:oy;
    arr.forEach((v,i)=>{const cx=R.x0+(i+.5)*colW,inner=side==='input'?`${icon(inKinds[i%5],Math.round(L.gh*.38))}<span>${e(label(v))}</span>`:`${thumb(i,label(v))}<span>${e(label(v))}</span>`;
     add(box(side+'-'+i,cx-colW/2+8,y,colW-16,gh,inner,'fd-card hub-node '+side));
     const p=side==='input'?`M${cx} ${y+gh+10}C${cx} ${hy-gap*.35} ${R.cx} ${y+gh+gap*.35} ${R.cx} ${hy-14}`:`M${R.cx} ${hy+L.hh+14}C${R.cx} ${oy-gap*.35} ${cx} ${hy+L.hh+gap*.35} ${cx} ${oy-10}`;add(path(side+'-link-'+i,p));draw(side+'-link-'+i,linkTime(side,i).toFixed(2),.55);
     go(side==='input'?resolveIn('#input-'+i,inTime(i).toFixed(2),{dur:.5,y:-20,blur:10}):landIn('#output-'+i,outTime(i).toFixed(2),{dur:.7,y:30}));});}
   const tile=n=>(R.w/Math.max(1,n))-16-32,pin=pip?(R.w-pip-24)/Math.max(1,left.length)-48:tile(left.length);
   css(`.hub-node{gap:14px;padding:16px}.hub-node.input .fd-icon{width:${Math.round(L.gh*.38)}px;height:${Math.round(L.gh*.38)}px}.hub-node.output .hub-thumb{width:100%;flex:1;min-height:0}.hub-node.input span{font-size:${Math.min(L.label,Math.floor(pin/(chars(left)*.56)))}px}.hub-node.output span{font-size:${Math.min(L.label,Math.floor(tile(right.length)/(chars(right)*.56)))}px}`);
  }
  go(landIn('#hub',.12,{dur:.85,y:40,scale:.9}));go(resolveIn('#hub .display',.4,{dur:.6,scale:1.1}));go(`tl.to('#hub',{scale:1.04,duration:.24,ease:'power2.out',yoyo:true,repeat:1},3.45);`);
  // Optional presenter picture-in-picture in the top-right corner; the layout above leaves that corner free.
  if(pip){const pos=typeof ctx.frame==='function'?ctx.frame(pip,pip):'50% 30%';add(`<div id="hub-presenter-frame" style="position:absolute;left:${R.x1-pip}px;top:${R.top}px;width:${pip}px;height:${pip}px;border-radius:50%;overflow:hidden;border:4px solid var(--surface);box-shadow:var(--shadow)"><video id="hub-presenter" src="${e(ctx.media)}" muted playsinline data-start="0" data-duration="6.4" data-track-index="1" style="width:100%;height:100%;object-fit:cover;object-position:${pos}"></video></div>`);go(popIn('#hub-presenter-frame',.2,{from:.7}));}
  css(`.hub-node{font-size:${L.label}px;font-weight:700;letter-spacing:-.02em;line-height:1.05}.hub-node span{white-space:nowrap}.hub{gap:22px;padding:24px;border:5px solid var(--accent)}.hub .display{font-size:${L.hub}px;line-height:1.02;text-align:center}.hub-figure{margin:0;width:100%;flex:1;min-height:0;border-radius:calc(var(--radius) * .6);overflow:hidden}.hub-thumb{margin:0;flex:none;border-radius:calc(var(--radius) * .5);overflow:hidden}.hub-shot{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 50%}.hub-empty{display:grid;place-items:center;color:var(--muted);background:linear-gradient(135deg,var(--surface-2),color-mix(in srgb,var(--accent) 16%,var(--surface)))}`);
  return done(6.4);
 }
 if(name==='capacity-callouts'){
  // Two stores fill from the same list: the small one stops after three rows, the larger one keeps every row.
  // Landscape: side by side on one baseline, each title right above its store. Portrait: small store above the
  // larger one, with the callouts in the column beside the larger store.
  const L=pick(ctx,{'16:9':{side:110,lw:430,rw:520,gap:90,title:80,th:96,step:100,font:50,callout:52,cw:440,cgap:120},'4:3':{side:56,lw:350,rw:420,gap:56,title:66,th:88,step:92,font:44,callout:46,cw:380,cgap:90},'3:4':{side:56,sw:540,title:66,th:84,step:86,font:44,callout:44,cw:400,cgap:60},'9:16':{side:56,sw:560,title:80,th:96,step:98,font:48,callout:46,cw:380,cgap:60}});
  const R=area(ctx,L.side,16),rows=list(d.rows,defs.rows,7),nL=Math.min(3,rows.length),nR=Math.max(1,rows.length),pad=20;
  const store=(left,x,y,w,step)=>{const id=left?'store-left':'store-right',m=left?nL:nR,rh=Math.round(step*.82),h=pad*2+m*step-(step-rh);
   add(`<div id="${id}" class="cap-store ${left?'cap-scratch':'fd-card'}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`);
   rows.slice(0,m).forEach((v,i)=>{const rid=(left?'short-':'long-')+i;add(`<div id="${rid}" class="cap-row ${left?'short':'long'}" style="left:${x+24}px;top:${y+pad+i*step}px;width:${w-48}px;height:${rh}px">${!left&&rowsAt.includes(i)?`<i id="${rid}-hl" class="cap-hl"></i>`:''}<b></b><span>${e(label(v))}</span></div>`);go(resolveIn('#'+rid,(.45+i*(left?.24:.3)).toFixed(2),{dur:.45,blur:8,x:-18,scale:1.03}));});
   return {x,y,w,h,step,rh};};
  let right,step;const titleCls='display cap-title',calls=list(d.callouts,defs.callouts,2),rowsAt=calls.map((_,i)=>Math.min(nR-1,(nR>nL?nL:0)+i)),cwFit=Math.min(L.cw,Math.max(4,...calls.map(v=>label(v).length))*L.callout*.52+12);
  if(!portrait){
   step=Math.min(L.step,(R.h-L.th-16-pad*2)/nR);const tw=L.lw+L.gap+L.rw+L.cgap+cwFit,lx=Math.max(R.x0,(R.W-tw)/2),rx=lx+L.lw+L.gap,hR=pad*2+nR*step-step*.18,hL=pad*2+nL*step-step*.18;
   add(text('left-title',lx,R.bottom-hL-16-L.th,L.lw,L.th,d.leftTitle??defs.leftTitle??'',L.title,titleCls)+text('right-title',rx,R.bottom-hR-16-L.th,L.rw,L.th,d.rightTitle??defs.rightTitle??'',L.title,titleCls));
   store(true,lx,R.bottom-hL,L.lw,step);right=store(false,rx,R.bottom-hR,L.rw,step);
  }else{
   step=Math.min(L.step,(R.h-2*(L.th+12)-36-pad*4)/(nL+nR));const hL=pad*2+nL*step-step*.18,hR=pad*2+nR*step-step*.18,total=2*(L.th+12)+hL+36+hR,y0=R.top+Math.max(0,(R.h-total)/2);
   add(text('left-title',R.x0,y0,L.sw,L.th,d.leftTitle??defs.leftTitle??'',L.title,titleCls));store(true,R.x0,y0+L.th+12,L.sw,step);
   const ry=y0+L.th+12+hL+36;add(text('right-title',R.x0,ry,L.sw,L.th,d.rightTitle??defs.rightTitle??'',L.title,titleCls));right=store(false,R.x0,ry+L.th+12,L.sw,step);
  }
  go(resolveIn('#left-title,#right-title',.15,{dur:.6,stagger:.12,scale:1.1}));go(landIn('#store-left,#store-right',.25,{dur:.8,stagger:.1,y:30}));
  // Each callout anchors to a row only the larger store holds (the rows after the small store's last one).
  // The row gets a marker sweep, then a level leader line runs out to its callout.
  const cx=right.x+right.w,tx=cx+L.cgap,tw=Math.min(cwFit+20,R.x1-tx);
  const anchors=rowsAt.map(r=>right.y+pad+r*right.step+right.rh/2);
  calls.forEach((v,i)=>{const ay=anchors[i],r=rowsAt[i];go(`tl.from('#long-${r}-hl',{scaleX:0,duration:.45,ease:'expo.out'},${(2.6+i*.55).toFixed(2)});`);
   add(`<i id="callout-dot-${i}" class="cap-dot" style="left:${cx-18}px;top:${ay-9}px"></i>`+path('callout-line-'+i,`M${cx} ${ay}H${tx-18}`,'accent')+text('callout-'+i,tx,ay-L.callout*.75,tw,L.callout*1.5,label(v),L.callout,'cap-call'));
   go(popIn('#callout-dot-'+i,(2.75+i*.55).toFixed(2),{dur:.3}));draw('callout-line-'+i,(2.8+i*.55).toFixed(2),.35);go(resolveIn('#callout-'+i,(3.05+i*.55).toFixed(2),{dur:.5,x:-16,blur:10}));});
  css(`.cap-store{position:absolute}.cap-scratch{border:3px dashed var(--muted);border-radius:var(--radius)}.cap-title{color:var(--canvas-ink);line-height:1}.cap-row{position:absolute;display:flex;align-items:center;gap:20px;font-size:${Math.min(L.font,Math.round(step*.5))}px;font-weight:700;letter-spacing:-.02em}.cap-row b{position:relative;flex:none;width:10px;height:${Math.round(step*.48)}px;border-radius:5px;background:var(--accent)}.cap-row.short b{background:var(--muted)}.cap-row span{position:relative;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cap-hl{position:absolute;left:-14px;right:-14px;top:-4px;bottom:-4px;border-radius:12px;background:color-mix(in srgb,var(--accent) 18%,transparent);transform-origin:0 50%}.cap-dot{position:absolute;width:18px;height:18px;border-radius:50%;background:var(--accent);z-index:2}.cap-call{color:var(--accent);font-weight:800;letter-spacing:-.02em;line-height:1.05;white-space:nowrap}`);
  return done(6.8);
 }
 if(name==='scope-emphasis'){
  // The level trail sits on top, the nested scopes fill the middle, the benefit and caution sit underneath.
  // The accent outline drawing around the inner scope is the main move.
  const L=pick(ctx,{'16:9':{side:130,lvl:60,lh:92,cap:36,icap:48,ix:56,item:50,icon:70,chip:150,ben:80,bh:96,cau:44,ch:62},'4:3':{side:56,lvl:52,lh:84,cap:32,icap:44,ix:40,item:44,icon:62,chip:140,ben:68,bh:88,cau:40,ch:56},'3:4':{side:56,lvl:56,lh:92,cap:34,icap:46,ix:34,item:52,icon:70,chip:150,ben:72,bh:170,cau:42,ch:90},'9:16':{side:56,lvl:64,lh:104,cap:38,icap:50,ix:36,item:60,icon:84,chip:180,ben:88,bh:200,cau:46,ch:100}});
  const R=area(ctx,L.side,16),levels=list(d.levels,defs.levels,3),colW=R.w/3;
  levels.forEach((v,i)=>{add(text('level-'+i,R.x0+i*colW,R.top,colW,L.lh,label(v),L.lvl,'center lvl'+(i===1?' on':'')));if(i<levels.length-1){const lx=R.x0+(i+1)*colW;add(path('level-link-'+i,`M${lx-14} ${R.top+L.lh/2-16}l16 16l-16 16`,'quiet'));draw('level-link-'+i,(.4+i*.15).toFixed(2),.24);}});
  go(resolveIn('.lvl',.12,{dur:.55,stagger:.12,blur:10}));
  // A short accent mark under the active level.
  add(`<div id="level-mark" style="position:absolute;left:${R.x0+colW*1.5-70}px;top:${R.top+L.lh-2}px;width:140px;height:9px;border-radius:5px;background:var(--accent)"></div>`);go(`tl.from('#level-mark',{scaleX:0,duration:.4,ease:'expo.out'},1.5);`);
  const cy=R.bottom-L.ch-8-L.bh,oy=R.top+L.lh+26,oh=cy-24-oy,ox=R.x0,ow=R.w;
  const ix=ox+L.ix,iy=oy+L.cap*2.1,iw=ow-2*L.ix,ih=oh-L.cap*2.1-(portrait?L.ix:34);
  add(`<div id="outer" class="sc-outer" style="left:${ox}px;top:${oy}px;width:${ow}px;height:${oh}px"></div>`+text('outer-caption',ox+32,oy+10,ow-64,L.cap*1.7,levels[0]??'',L.cap,'muted sc-cap')+`<div id="inner" class="fd-card sc-inner" style="left:${ix}px;top:${iy}px;width:${iw}px;height:${ih}px"></div>`+text('inner-caption',ix+32,iy+12,iw-64,L.icap*1.5,levels[1]??'',L.icap,'sc-icap'));
  go(landIn('#outer',.3,{dur:.8,y:24,tilt:6}));go(landIn('#inner',.5,{dur:.8,y:30}));go(resolveIn('#outer-caption,#inner-caption',.75,{dur:.5,stagger:.12,blur:8}));
  const items=list(d.items,defs.items,4),n=Math.max(1,items.length),kinds=['search','pen','check','book'],it=iy+L.icap*1.5+24,itH=iy+ih-24-it;
  items.forEach((v,i)=>{let x,y,w,h;if(!portrait){w=(iw-64-(n-1)*24)/n;h=Math.min(L.chip,itH);x=ix+32+i*(w+24);y=it+(itH-h)/2;}else{const rh=Math.min(L.chip+24,itH/n);w=iw-64;h=rh-20;x=ix+32;y=it+(itH-rh*n)/2+i*rh;}add(box('scope-item-'+i,x,y,w,h,`${icon(kinds[i%4],L.icon)}<span>${e(label(v))}</span>`,'sc-item'));});
  go(landIn('.sc-item',.95,{dur:.7,stagger:.14,y:24}));
  add(path('scope-focus',`M${ix-8} ${iy+70}V${iy-8}H${ix+iw+8}V${iy+ih+8}H${ix-8}V${iy+70}`,'accent'));draw('scope-focus',1.75,.8);
  add(text('benefit',R.x0,cy,R.w,L.bh,d.benefit??defs.benefit??'',L.ben,'center display sc-ben')+text('caution',R.x0,cy+L.bh+8,R.w,L.ch,d.caution??defs.caution??'',L.cau,'center muted sc-cau'));go(resolveIn('#benefit',2.7,{dur:.65,scale:1.1,y:10}));go(resolveIn('#caution',3.25,{dur:.45,blur:8}));
  css(`.lvl{color:var(--muted);font-weight:700;letter-spacing:-.02em}.lvl.on{color:var(--canvas-ink)}.sc-outer{position:absolute;border:3px dashed var(--muted);border-radius:calc(var(--radius) + 10px)}.sc-cap{font-weight:600;letter-spacing:.02em}.sc-icap{font-weight:800;letter-spacing:-.02em;color:var(--ink)}.sc-inner{position:absolute}.sc-item{flex-direction:row;gap:24px;font-size:${L.item}px;font-weight:700;letter-spacing:-.02em;color:var(--ink);background:color-mix(in srgb,var(--ink) 6%,transparent);border-radius:calc(var(--radius) * .7)${portrait?';justify-content:flex-start;padding-left:40px':''}}.sc-item .fd-icon{width:${L.icon}px;height:${L.icon}px;color:var(--accent)}.sc-ben{color:var(--canvas-ink);line-height:1.02}.sc-cau{font-weight:600}`);
  return done(6.6);
 }
 if(name==='nested-workspace'){
  // A large title, then the workspace frame filling the safe region, its scope tag on the top edge. Landscape
  // cells run in columns, portrait in rows. The accent frame drawing around the cells is the main move.
  const L=pick(ctx,{'16:9':{side:120,title:104,th:124,scope:42,cell:84,detail:46,icon:112},'4:3':{side:56,title:92,th:112,scope:38,cell:70,detail:40,icon:96},'3:4':{side:56,title:96,th:120,scope:40,cell:68,detail:40,icon:94},'9:16':{side:56,title:108,th:136,scope:46,cell:80,detail:46,icon:116}});
  const R=area(ctx,L.side,16),fy=R.top+L.th+30,fh=R.bottom-fy,fx=R.x0,fw=R.w,sh=Math.round(L.scope*1.9);
  add(`<h1 id="workspace-title" class="display" style="position:absolute;left:${fx}px;top:${R.top}px;width:${fw}px;height:${L.th}px">${(String(d.parent??defs.parent??'')).split(/\s+/).filter(Boolean).map(w=>`<span class="nw-w" style="display:inline-block;white-space:pre">${e(w)} </span>`).join('')}</h1>`);
  add(`<div id="parent-frame" class="fd-card nw-frame" style="left:${fx}px;top:${fy}px;width:${fw}px;height:${fh}px"></div>`);
  add(`<div id="scope-title" class="nw-scope" style="left:${fx+44}px;top:${fy-sh/2}px;height:${sh}px">${e(d.scope??defs.scope??'')}</div>`);
  const cards=list(d.cards,defs.cards,4),n=Math.max(1,cards.length),ct=fy+sh/2+40,cb=R.bottom-34,kinds=['search','pen','check','archive'];
  cards.forEach((c,i)=>{const html=`${icon(kinds[i%4],L.icon)}<div><strong class="display">${e(c?.title??'')}</strong><p>${e(c?.detail??'')}</p></div>`;if(!portrait){const w=(fw-88)/n;add(box('workspace-'+i,fx+44+i*w,ct,w-24,cb-ct,html,'workspace-cell'+(i?' sep':'')));}else{const rh=(cb-ct)/n;add(box('workspace-'+i,fx+44,ct+i*rh,fw-88,rh-16,html,'workspace-cell row'+(i?' sep':'')));}});
  go(resolveIn('.nw-w',.12,{dur:.6,stagger:.09,scale:1.12,y:12}));go(landIn('#parent-frame',.35,{dur:.85,y:30,tilt:6}));go(landIn('.workspace-cell',.7,{dur:.7,stagger:.22,y:30}));
  add(path('workspace-frame',`M${fx+fw*.5} ${fy}H${fx+fw-6}V${fy+fh-6}H${fx+6}V${fy}H${fx+fw*.5}`,'accent'));draw('workspace-frame',1.75,.9);go(popIn('#scope-title',2.35,{from:.5,dur:.5}));
  css(`#workspace-title{margin:0;display:flex;align-items:center;font-size:${L.title}px;line-height:1;color:var(--canvas-ink)}.nw-frame{position:absolute}.nw-scope{position:absolute;display:flex;align-items:center;padding:0 ${Math.round(L.scope*.8)}px;border-radius:999px;background:var(--accent);color:var(--accent-ink);font-size:${L.scope}px;font-weight:800;letter-spacing:-.01em;z-index:3;box-shadow:var(--shadow)}.workspace-cell{align-items:flex-start;justify-content:center;text-align:left;padding:34px 40px;gap:34px}.workspace-cell.sep{border-left:2px solid var(--rule)}.workspace-cell.row{flex-direction:row;align-items:center;padding:10px 20px;gap:40px}.workspace-cell.row.sep{border-left:0;border-top:2px solid var(--rule)}.workspace-cell .fd-icon{width:${L.icon}px;height:${L.icon}px;color:var(--accent)}.workspace-cell strong{display:block;font-size:${L.cell}px;line-height:1}.workspace-cell p{margin-top:${portrait?10:18}px;font-size:${L.detail}px;font-weight:600;line-height:1.2;color:var(--muted)}`);
  return done(6.2);
 }
 throw new Error('Unknown diagram shot: '+name);
}
