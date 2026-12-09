import {filmKit} from './_film-diagram-kit.mjs';
import {resolveIn,landIn,popIn,slotMedia} from './_visual-kit.mjs';
// Every scene sits directly on the canvas grid and is laid out natively per aspect from ctx.width/height/safe.
// T..B is the readable band between the top margin and the caption safe area and S is the side margin; nothing
// readable leaves that frame. Each scene builds in, plays one main move, then rests on the finished frame.
const geo=ctx=>{const W=ctx.width||1920,H=ctx.height||1080,s=ctx.safe||{top:68,bottom:168,side:80};return {W,H,T:s.top,B:H-s.bottom,S:s.side??80,P:!!ctx.portrait,A:ctx.aspect||'16:9'};};
const textW=(s,size)=>[...String(s)].reduce((n,c)=>n+(/[^\x00-\xff]/.test(c)?1:.5),0)*size;
// Ring arcs that start and end just outside each node's rectangle, on an ellipse (rx, ry) around (cx, cy).
const ringArcs=(cx,cy,rx,ry,angles,rects,pad=16)=>{const n=angles.length,pos=a=>[cx+rx*Math.cos(a*Math.PI/180),cy+ry*Math.sin(a*Math.PI/180)],out=([x,y],[l,t,w,h])=>x<l-pad||x>l+w+pad||y<t-pad||y>t+h+pad;
 return angles.map((a,i)=>{const next=a+360/n,j=(i+1)%n;let s=0,e=0;while(s<170&&!out(pos(a+s),rects[i]))s+=.5;while(e<170&&!out(pos(next-e),rects[j]))e+=.5;if(a+s>=next-e-2){s=Math.max(0,(next-a)/2-1);e=s;}const[x1,y1]=pos(a+s),[x2,y2]=pos(next-e);return `M${x1.toFixed(1)} ${y1.toFixed(1)}A${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;});};
// User data wins; an empty or missing list falls back to the template defaults.
const list=(v,fb,max)=>(Array.isArray(v)&&v.length?v:(Array.isArray(fb)?fb:[])).slice(0,max);
const px=v=>Math.round(v);
const rect=r=>`left:${px(r[0])}px;top:${px(r[1])}px;width:${px(r[2])}px;height:${px(r[3])}px`;
// Text and strokes on the canvas use --canvas-ink; cards use --ink on --surface (or the inverse). All 16 styles stay legible.
const BASE=`.fd-text,.fd-box span{overflow-wrap:normal;word-break:normal}.fd-text{color:var(--canvas-ink)}.fd-text.muted{color:color-mix(in srgb,var(--canvas-ink) 62%,transparent)}.fd-text.display{font-weight:400;letter-spacing:0;line-height:1.02}.fd-path path{stroke:var(--canvas-ink)}.fd-path.quiet path{stroke:color-mix(in srgb,var(--canvas-ink) 18%,transparent);stroke-width:3}.fd-path.acc path{stroke:var(--accent)}.fd-path.strong path{stroke-width:8}.fd-fallback{display:grid;place-items:center;background:linear-gradient(135deg,var(--surface),var(--surface-2));color:var(--muted)}.fd-fallback .fd-icon{width:38%;height:38%}`;
export function buildScene(name,ctx,defs={}){
 const k=filmKit(ctx),d=ctx.data||{},{e,icon,image,text,box,glyph,paper,path,tween,draw,reveal,add,css}=k,{W,H,T,B,S,P,A}=geo(ctx),go=s=>k.A.push(s);
 const done=dur=>({...k.finish(dur),noAutocentre:true});
 // A photo slot plays footage when it gets a video file; with no source it shows a quiet token panel with an icon.
 const media=(key,alt,cls,kind='play')=>{const src=ctx.images?.[key];return src?slotMedia(src,{cls,alt,key}):`<div class="${cls} fd-fallback" role="img" aria-label="${e(alt)}">${icon(kind,96)}</div>`;};
 if(name==='milestone-detail'){
  const L={'16:9':{m:250,name:58,nameH:120,top:110,r:88,detail:56,dW:700,gap:122},'4:3':{m:170,name:52,nameH:110,top:96,r:84,detail:52,dW:560,gap:120},'3:4':{m:120,name:50,nameH:120,top:90,r:84,detail:62,dW:600,gap:240},'9:16':{m:110,name:60,nameH:150,top:150,r:104,detail:74,dW:640,gap:300}}[A];
  const ms=d.milestones.slice(0,5),n=ms.length,a=Math.max(0,Math.min(n-1,d.activeIndex)),step=(W-2*L.m)/(n-1||1),xs=ms.map((_,i)=>n>1?L.m+i*step:W/2),ax=xs[a],r=L.r;
  const nameW=Math.min(400,n>1?step-16:700),nameSize=Math.min(L.name,Math.floor(nameW/4.4)),nameTop=T+L.top,ay=nameTop+L.nameH+28+r/2;
  add(path('milestone-track',`M${xs[0]} ${ay}H${xs[n-1]}`,'strong'));draw('milestone-track',.16,.7);
  ms.forEach((v,i)=>{add(box('milestone-'+i,xs[i]-r/2,ay-r/2,r,r,String(i+1).padStart(2,'0'),i===a?'fd-round fd-focus ms-node':i<a?'fd-round ms-node ms-done':'fd-round ms-node ms-next')+text('milestone-name-'+i,xs[i]-nameW/2,nameTop,nameW,L.nameH,v,nameSize,i>a?'center muted ms-name':'center ms-name'));reveal('milestone-'+i,.36+i*.13,{scale:.7,y:0,duration:.23});reveal('milestone-name-'+i,.4+i*.13,{y:-20,duration:.3});});
  const details=d.details.slice(0,4),nd=details.length,side=ax>W*.6?-1:1,dH=Math.round(L.detail*2.3),dStart=ay+r/2+90,gap=nd>1?Math.min(L.gap,(B-20-dH/2-dStart)/(nd-1)):0,dW=Math.min(L.dW,side>0?W-40-(ax+66):ax-66-40),yLast=dStart+(nd-1)*gap;
  add(path('milestone-stem',`M${ax} ${ay+r/2}V${yLast}`));draw('milestone-stem',1.5,.5);
  details.forEach((v,i)=>{const y=dStart+i*gap,x=side>0?ax+66:ax-66-dW;add(path('detail-link-'+i,`M${ax} ${y}h${side*46}`)+text('detail-'+i,x,y-dH/2,dW,dH,v,L.detail,side>0?'':'ms-right'));draw('detail-link-'+i,1.85+i*.32,.22);reveal('detail-'+i,2.03+i*.32,{x:side*20,y:0,duration:.28});});
  css(`.ms-node{font:400 ${Math.round(r*.32)}px var(--mono);letter-spacing:.02em}.ms-done{background:var(--ink);color:var(--bg);border-color:var(--ink)}.ms-next{color:var(--muted)}.ms-right{justify-content:flex-end;text-align:right}.ms-name{align-items:flex-end}`);
  return k.finish(6.6);
 }
 if(name==='cycle-traversal'){
  // Activity travels the loop node by node while the round log beside it lights each step; then it resets and runs
  // the next round. Landscape keeps the loop beside the log; portrait stacks round label, loop and log.
  const nodes=list(d.nodes,defs.nodes,5),n=Math.max(1,nodes.length),f=n>=5?.84:n===4?.92:1;
  const rounds=list(d.rounds,defs.rounds,3),statuses=list(d.statuses,defs.statuses,n),ns=statuses.length;
  const nf=px((P?60:52)*f),ic=px((P?110:96)*f),nw=px((P?300:280)*f),nh=px((P?230:200)*f),roundF=P?128:120,roundH=px(roundF*1.08),stF=56,rowH=P?112:124,chip=P?72:70;
  let cx,cy,rx,ry,logX,logW,head,rowTop;
  if(!P){const r1=px(W*.58);cx=(S+r1)/2;cy=(T+B)/2;ry=(B-T-40-nh)/2;rx=Math.min((r1-S-nw)/2,ry*1.35);logX=r1+60;logW=W-S-logX;head=T+(B-T-(roundH+44+ns*rowH))/2;rowTop=head+roundH+44;}
  else{logX=S+8;logW=W-2*S-8;head=T+10;rowTop=B-10-ns*rowH;const t1=head+roundH+40,b1=rowTop-40;ry=(b1-t1-nh)/2;cy=(t1+b1)/2;cx=W/2;rx=Math.min((W-2*S-nw)/2,ry*1.4);}
  const angles=nodes.map((_,i)=>-90+i*360/n),pos=a=>[cx+rx*Math.cos(a*Math.PI/180),cy+ry*Math.sin(a*Math.PI/180)];
  const rects=angles.map((a,i)=>{const[x,y]=pos(a),w=Math.min(nw,Math.max(ic+20,textW(nodes[i],nf)*1.15+10));return [x-w/2,y-nh/2,w,nh];}),arcDs=ringArcs(cx,cy,rx,ry,angles,rects,18);
  const kinds=['bulb','pen','check','archive','book'],step=.66,drawD=.58,span=Math.max(2.5,n*step+.5),t0=.7,lit=(r,i)=>t0+r*span+i*step+drawD-.08;
  angles.forEach((_,i)=>add(path('cy-base-'+i,arcDs[i],'quiet')));
  rounds.forEach((_,r)=>angles.forEach((_,i)=>add(path(`cy-route-${r}-${i}`,arcDs[i],'acc strong'))));
  angles.forEach((a,i)=>{const[x,y]=pos(a);add(`<div id="cy-node-${i}" class="cy-node" style="${rect([x-nw/2,y-nh/2,nw,nh])}">${icon(kinds[i],ic)}<span>${e(nodes[i])}</span></div>`);});
  rounds.forEach((v,r)=>add(text('cy-round-'+r,logX,head,logW,roundH,v,roundF,'display cy-round')));
  statuses.forEach((v,i)=>{const no=String(i+1).padStart(2,'0');add(`<div id="cy-st-${i}" class="cy-st${i?'':' first'}" style="${rect([logX,rowTop+i*rowH,logW,rowH])}"><span class="cy-chip">${no}<i class="cy-on">${no}</i></span><span class="cy-st-t">${e(v)}</span></div>`);});
  go(popIn('.cy-node',.12,{stagger:.12,from:.6,dur:.5}));
  angles.forEach((_,i)=>draw('cy-base-'+i,.25+i*.1,.5));
  go(resolveIn('#cy-round-0',.3,{dur:.6}));
  go(resolveIn('.cy-st',.45,{stagger:.1,dur:.5,x:-20,blur:10,scale:1.02}));
  rounds.forEach((_,r)=>{
   if(r){const z=+(t0+r*span-.4).toFixed(2);tween('to',`[id^="cy-route-${r-1}-"]`,{opacity:0,duration:.25},z);tween('to','.cy-on',{opacity:0,duration:.2},z);tween('to','.cy-st-t',{opacity:.36,duration:.2},z);go(`tl.to('#cy-round-${r-1}',{opacity:0,filter:'blur(12px)',duration:.25,ease:'power2.in'},${z});`);go(resolveIn('#cy-round-'+r,+(z+.15).toFixed(2),{dur:.55}));}
   angles.forEach((_,i)=>{const a0=+(t0+r*span+i*step).toFixed(2);draw(`cy-route-${r}-${i}`,a0,drawD);
    go(`tl.fromTo('#cy-node-${(i+1)%n}',{scale:1},{scale:1.07,duration:.16,ease:'power2.out',yoyo:true,repeat:1,immediateRender:false},${(a0+drawD-.05).toFixed(2)});`);
    if(i<ns){const L=+lit(r,i).toFixed(2);go(`tl.fromTo('#cy-st-${i} .cy-on',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.35,ease:'back.out(2.4)',immediateRender:false},${L});`);tween('to',`#cy-st-${i} .cy-st-t`,{opacity:1,duration:.25},L);}
   });
  });
  const lastLit=lit(rounds.length-1,Math.max(0,ns-1))+.35;
  css(BASE+`.cy-node{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-size:${nf}px;font-weight:650;letter-spacing:-.02em;line-height:1.05;text-align:center;color:var(--canvas-ink)}.cy-node .fd-icon path{stroke-width:5.5}.cy-round{align-items:flex-end;white-space:nowrap}.cy-st{position:absolute;display:flex;align-items:center;gap:${P?28:26}px;border-top:2px solid color-mix(in srgb,var(--canvas-ink) 14%,transparent)}.cy-st.first{border-top:0}.cy-chip{position:relative;flex:none;box-sizing:border-box;display:grid;place-items:center;width:${chip}px;height:${chip}px;border-radius:50%;border:2.5px solid color-mix(in srgb,var(--canvas-ink) 30%,transparent);font:500 ${px(chip*.42)}px var(--mono);color:color-mix(in srgb,var(--canvas-ink) 60%,transparent)}.cy-on{position:absolute;inset:-2.5px;display:grid;place-items:center;border-radius:50%;background:var(--accent);color:var(--accent-ink);font-style:normal;opacity:0}.cy-st-t{font-size:${stF}px;font-weight:650;letter-spacing:-.02em;white-space:nowrap;color:var(--canvas-ink);opacity:.36}`);
  return done(Math.max(7.8,Math.ceil(lastLit/.7*10)/10));
 }
 if(name==='additive-equation'){
  // Footage terms land one by one with plus signs, '=' resolves them into one highlighted result, then values count in.
  // Landscape reads as one equation row; portrait puts the terms in a row, then '=' and the result beneath.
  const parts=list(d.components,defs.components,3),n=Math.max(1,parts.length),kinds=['play','grid','bulb'];
  const labF=P?50:56,valF=P?46:50,labH=px(labF*1.2),valH=px(valF*1.2),opF=P?72:96,eqF=P?100:96,terms=[],ops=[];
  let eq,res,resLab,resF;
  if(!P){const OW=96,RW=Math.min(540,px(W*.29)),TW=(W-2*S-14-n*OW-RW)/n,tw=Math.min(px(TW-10),420),th=px(tw*.75),rh=px(RW*.75);resF=88;const rlabH=px(resF*1.06*2),top=T+(B-T-(rh+28+px(resF*1.06)))/2,cyT=top+rh/2;
   for(let i=0;i<n;i++){const x=S+i*(TW+OW);terms.push({tile:[x+(TW-tw)/2,cyT-th/2,tw,th],lab:[x,cyT+th/2+22,TW,labH],val:[x,cyT+th/2+22+labH+8,TW,valH]});if(i<n-1)ops.push([x+TW,cyT-opF*.6,OW,px(opF*1.2)]);}
   eq=[S+n*TW+(n-1)*OW,cyT-eqF*.6,OW,px(eqF*1.2)];res=[W-S-14-RW,top,RW,rh];resLab=[W-S-14-RW,top+rh+28,RW,rlabH];}
  else{const OW=64,TW=(W-2*S-(n-1)*OW)/n,tw=Math.min(px(TW-6),420),th=px(tw*.75),rw=Math.min(W-2*S,760),rh=px(rw*.75);resF=112;const termH=th+18+labH+8+valH,eqH=px(eqF*1.1),rlabH=px(resF*1.08),top=T+(B-T-(termH+30+eqH+30+rh+26+rlabH))/2;
   for(let i=0;i<n;i++){const x=S+i*(TW+OW);terms.push({tile:[x+(TW-tw)/2,top,tw,th],lab:[x,top+th+18,TW,labH],val:[x,top+th+18+labH+8,TW,valH]});if(i<n-1)ops.push([x+TW,top+th/2-opF*.6,OW,px(opF*1.2)]);}
   const ey=top+termH+30;eq=[S,ey,W-2*S,eqH];res=[(W-rw)/2,ey+eqH+30,rw,rh];resLab=[S,ey+eqH+30+rh+26,W-2*S,rlabH];}
  terms.forEach((t,i)=>{const v=parts[i]||{};add(`<div id="eq-tile-${i}" class="eq-tile" style="${rect(t.tile)}">${media('term-image-'+(i+1),v.label||'','eq-img',kinds[i])}</div>`+text('eq-lab-'+i,...t.lab,v.label||'',labF,'center eq-lab')+text('eq-val-'+i,...t.val,v.value||'',valF,'center muted eq-val'));});
  ops.forEach((o,i)=>add(text('eq-plus-'+i,...o,'+',opF,'center eq-op')));
  add(text('eq-equals',...eq,'=',eqF,'center eq-op'));
  add(`<div id="eq-ring" class="eq-ring" style="${rect([res[0]-14,res[1]-14,res[2]+28,res[3]+28])}"></div><div id="eq-res-tile" class="eq-tile eq-res" style="${rect(res)}">${media('result-image',d.result,'eq-img','check')}</div>`+text('eq-res-lab',...resLab,d.result,resF,'center display eq-res-lab'));
  const tAt=i=>+(.15+i*.45).toFixed(2),eqAt=+(tAt(n-1)+.5).toFixed(2);
  terms.forEach((_,i)=>{go(landIn('#eq-tile-'+i,tAt(i),{dur:.8,y:40,tilt:12}));go(resolveIn('#eq-lab-'+i,+(tAt(i)+.2).toFixed(2),{dur:.6,blur:12}));});
  ops.forEach((_,i)=>go(popIn('#eq-plus-'+i,+(tAt(i)+.42).toFixed(2),{dur:.4})));
  go(popIn('#eq-equals',eqAt,{dur:.4}));
  if(!d.resultInitiallyVisible){go(landIn('#eq-res-tile',+(eqAt+.22).toFixed(2),{dur:.9,y:50,tilt:12}));go(resolveIn('#eq-res-lab',+(eqAt+.55).toFixed(2),{dur:.7}));}
  go(`tl.from('#eq-ring',{opacity:0,scale:1.1,duration:.5,ease:'power3.out'},${(eqAt+.9).toFixed(2)});`);
  // Values arrive once the equation reads; a leading number counts up, any prefix or unit is kept.
  terms.forEach((_,i)=>{const v=parts[i]||{},a=+(eqAt+1.25+i*.15).toFixed(2);go(resolveIn('#eq-val-'+i,a,{dur:.5,blur:8,scale:1.04}));
   const m=/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(String(v.value??''));
   if(m){const num=parseFloat(m[2].replace(/,/g,'')),dec=(m[2].split('.')[1]||'').length,fmt=m[2].includes(',')?`o.v.toLocaleString('en-US',{minimumFractionDigits:${dec},maximumFractionDigits:${dec}})`:`o.v.toFixed(${dec})`;
    go(`(()=>{const el=document.getElementById('eq-val-${i}'),o={v:0};tl.to(o,{v:${num},duration:.8,ease:'power2.out',onUpdate:()=>{el.textContent=${JSON.stringify(m[1])}+${fmt}+${JSON.stringify(m[3])};}},${a});})();`);}
  });
  css(BASE+`.eq-tile{position:absolute;overflow:hidden;border-radius:${P?20:18}px;background:var(--surface);box-shadow:0 28px 60px -30px rgba(0,0,0,.5)}.eq-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.eq-res .eq-img{object-position:50% 70%}.eq-ring{position:absolute;box-sizing:border-box;border:6px solid var(--accent);border-radius:${P?30:28}px}.eq-lab{font-weight:650;letter-spacing:-.02em;white-space:nowrap}.eq-val{font-weight:560;font-variant-numeric:tabular-nums}.eq-op{font-family:var(--mono);font-weight:400;color:color-mix(in srgb,var(--canvas-ink) 50%,transparent)}.eq-res-lab{align-items:flex-start;text-wrap:balance}`);
  return done(6.6);
 }
 if(name==='timeline-nodes'){
  // Progress travels along one track; each milestone lights up and resolves its date as the line reaches it.
  // Landscape runs the track across the frame; portrait runs it down the left with dates reading to the right.
  const ms=list(d.milestones,defs.milestones,5),n=Math.max(1,ms.length),pip=!!(d.presenter&&ctx.media),ps=P?220:200;
  const step=n>1?Math.min(.8,2.4/(n-1)):0,t0=.95,at=i=>+(t0+i*step).toFixed(2),maxLen=Math.max(4,...ms.map(v=>String(v?.date??'').length)),R=P?18:17,pts=[];
  let base,prog;
  if(!P){
   const colW=Math.min(560,(W-2*S)/n),dateF=Math.min(168,Math.floor(colW/(maxLen*.47))),dateH=px(dateF*1.08),capF=60,capH=px(capF*1.18*2);
   let ty=T+(B-T-(dateH+36+2*R+36+capF*1.18))/2+dateH+36+R;if(pip)ty=Math.max(ty,T+10+ps+40+dateH+36+R);
   const x0=n>1?S+colW/2:W/2,stp=n>1?(W-2*S-colW)/(n-1):0;
   ms.forEach((v,i)=>{const x=x0+i*stp;pts.push([x,ty]);add(text('tl-date-'+i,x-colW/2,ty-R-36-dateH,colW,dateH,v?.date??'',dateF,'center display tl-date')+text('tl-cap-'+i,x-colW/2,ty+R+36,colW,capH,v?.caption??'',capF,'center muted tl-cap'));});
   base=`M${px(pts[0][0]-80)} ${px(ty)}H${px(pts[n-1][0]+80)}`;prog=`M${px(pts[0][0])} ${px(ty)}H${px(pts[n-1][0])}`;
  }else{
   const tx=S+44,dx=tx+64,cw=W-dx-S-(pip?ps+30:0),dateF=Math.min(180,Math.floor(cw/(maxLen*.47))),capF=66,ih=dateF*1.05+10+capF*1.18,sp=n>1?Math.min(460,(B-T-60-ih)/(n-1)):0,top0=T+(B-T-((n-1)*sp+ih))/2;
   ms.forEach((v,i)=>{const y=top0+i*sp;pts.push([tx,y+dateF*.53]);add(text('tl-date-'+i,dx,y,cw,px(dateF*1.05),v?.date??'',dateF,'display tl-date')+text('tl-cap-'+i,dx,y+dateF*1.05+10,cw,px(capF*1.18*2),v?.caption??'',capF,'muted tl-cap'));});
   base=`M${tx} ${px(pts[0][1]-90)}V${px(pts[n-1][1]+90)}`;prog=`M${tx} ${px(pts[0][1])}V${px(pts[n-1][1])}`;
  }
  add(path('tl-base',base,'quiet')+(n>1?path('tl-prog',prog,'acc strong'):''));
  pts.forEach(([x,y],i)=>add(`<div id="tl-node-${i}" class="tl-node" style="${rect([x-R,y-R,2*R,2*R])}"><i id="tl-fill-${i}" class="tl-fill"></i></div>`));
  // Optional presenter picture-in-picture: a round window in the top-right corner, face framed by ctx.frame.
  if(pip){add(`<div id="timeline-presenter-frame" style="position:absolute;left:${W-S-ps}px;top:${T+10}px;width:${ps}px;height:${ps}px;border-radius:50%;overflow:hidden"><video id="timeline-presenter" src="${e(ctx.media)}" muted playsinline data-start="0" data-duration="6.6" data-track-index="1" style="width:100%;height:100%;object-fit:cover;object-position:${ctx.frame?ctx.frame(ps,ps):'50% 30%'}"></video></div>`);go(popIn('#timeline-presenter-frame',.16,{from:.8,dur:.5}));}
  draw('tl-base',.12,.7);
  go(popIn('.tl-node',.3,{stagger:.1,dur:.4}));
  if(n>1)go(`tl.fromTo('#tl-prog',{strokeDashoffset:1},{strokeDashoffset:0,duration:${((n-1)*step).toFixed(2)},ease:'none'},${t0});`);
  ms.forEach((_,i)=>{go(`tl.from('#tl-fill-${i}',{scale:0,opacity:0,duration:.4,ease:'back.out(2.4)'},${at(i)});`);go(resolveIn('#tl-date-'+i,+(at(i)-.08).toFixed(2),{dur:.6,y:14}));go(resolveIn('#tl-cap-'+i,+(at(i)+.1).toFixed(2),{dur:.55,blur:10,scale:1.02}));});
  css(BASE+`.tl-date{align-items:flex-end;white-space:nowrap}.tl-cap{align-items:flex-start;font-weight:560;letter-spacing:-.015em}.tl-node{position:absolute;box-sizing:border-box;border-radius:50%;border:3px solid var(--canvas-ink);background:var(--bg)}.tl-fill{position:absolute;inset:-3px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 9px color-mix(in srgb,var(--accent) 22%,transparent)}`);
  return done(6.6);
 }
 if(name==='funnel-absorption'){
  // Scattered clips hover over the funnel mouth, drop through it one by one and come out as one result.
  const ins=list(d.inputs,defs.inputs,7),n=Math.max(1,ins.length),cx=W/2;
  const cols=P&&n>3?Math.ceil(n/2):n,rowsN=Math.ceil(n/cols),gap=P?32:40,tw=Math.min(P?270:260,(W-2*S-(cols-1)*gap)/cols),th=px(tw*.75),labF=P?52:48,labH=px(labF*1.2),gh=th+12+labH,rowGap=P?26:0;
  const SW=P?130:140,pillH=P?120:100,thumbW=P?112:96,resF=P?120:110,recF=P?52:44,cF=P?110:96;
  const tilesH=rowsN*gh+(rowsN-1)*rowGap,rh=px(resF*1.12),recH=px(recF*1.3),lower=16+pillH+18+rh+8+recH;
  // Landscape: one row of tiles sits on the funnel rim. Portrait: the funnel starts behind the first row and grows tall,
  // so the finished frame is filled by the funnel rather than by the space the tiles left.
  let y0,fT,FH,FW;
  if(!P){FW=Math.min(1560,W-2*S-80);FH=340;const overlap=px(gh*.42);y0=T+Math.max(4,(B-T-(tilesH-overlap+FH+lower))/2);fT=y0+tilesH-overlap;}
  else{FW=W-2*S;y0=T+10;fT=y0+px(gh*.4);FH=Math.min(800,B-20-lower-fT);}
  const fB=fT+FH,py=fB+16,ry=py+pillH+18,cy2=ry+rh+8,dy=[0,18,6,22,2,14,8],tilt=[-4,3,-2,4,-3,2,-1],kinds=['play','play','play','play','page','book','play'],seats=[];
  add(`<svg id="fa-funnel" class="fa-funnel" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="M${px(cx-FW/2)} ${px(fT)}H${px(cx+FW/2)}L${px(cx+SW/2)} ${px(fT+FH*.8)}V${px(fB)}H${px(cx-SW/2)}V${px(fT+FH*.8)}Z"/></svg>`);
  add(text('fa-count',cx-420,fT+FH*.34-cF*.6,840,px(cF*1.2),`${ins.length} ${d.countLabel??defs.countLabel??''}`.trim(),cF,'center display'));
  ins.forEach((v,i)=>{const r=Math.floor(i/cols),m=Math.min(cols,n-r*cols),j=i-r*cols,x=cx-(m*tw+(m-1)*gap)/2+j*(tw+gap),y=y0+r*(gh+rowGap)+dy[i]*(P?1.2:1);seats.push([x,y]);
   add(`<div id="fa-in-${i}" class="fa-in" style="${rect([x,y,tw,gh])}"><div class="fa-tilt" style="transform:rotate(${tilt[i]}deg)"><div class="fa-tile">${media('input-image-'+(i+1),v,'fa-img',kinds[i])}</div><span class="fa-lab">${e(v)}</span></div></div>`);});
  add(`<div class="fa-pill-row" style="top:${px(py)}px;width:${W}px;height:${pillH}px"><div id="fa-proc" class="fa-pill"><span class="fa-thumb">${media('output-image',d.processor,'fa-thumb-img','play')}</span><b>${e(d.processor)}</b></div></div>`);
  add(text('fa-result',S,ry,W-2*S,rh,d.result,resF,'center display')+text('fa-recipient',S,cy2,W-2*S,recH,d.recipient,recF,'center muted'));
  go(landIn('.fa-in',.12,{stagger:.1,dur:.75,y:40,tilt:12}));
  go(`tl.from('#fa-funnel',{opacity:0,y:-24,duration:.6,ease:'power3.out'},.45);`);
  go(popIn('#fa-proc',1,{dur:.5,from:.6}));
  seats.forEach(([x,y],i)=>tween('to','#fa-in-'+i,{x:px(cx-x-tw/2),y:px(fB-26-y-gh/2),scale:.06,opacity:0,duration:.72,ease:'power3.in'},+(1.5+i*.1).toFixed(2)));
  const land=+(1.5+(n-1)*.1+.66).toFixed(2);
  go(`tl.fromTo('#fa-proc',{scale:1},{scale:1.07,duration:.16,ease:'power2.out',yoyo:true,repeat:1,immediateRender:false},${land});`);
  go(resolveIn('#fa-count',+(land+.1).toFixed(2),{dur:.7}));
  go(`tl.from('#fa-result',{opacity:0,y:-50,scale:.92,filter:'blur(14px)',duration:.7,ease:'expo.out',clearProps:'filter'},${(land+.25).toFixed(2)});`);
  go(resolveIn('#fa-recipient',+(land+.8).toFixed(2),{dur:.6,blur:10,scale:1.02}));
  css(BASE+`.fa-funnel{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.fa-funnel path{fill:color-mix(in srgb,var(--canvas-ink) 6%,transparent);stroke:color-mix(in srgb,var(--canvas-ink) 26%,transparent);stroke-width:3;stroke-linejoin:round}.fa-in{position:absolute}.fa-tilt{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;gap:12px}.fa-tile{position:relative;flex:none;width:100%;height:${th}px;border-radius:${P?18:14}px;overflow:hidden;background:var(--surface);box-shadow:0 22px 44px -22px rgba(0,0,0,.5)}.fa-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.fa-img[data-image-slot="input-image-5"],.fa-img[data-image-slot="input-image-6"]{object-position:50% 70%}.fa-lab{font-size:${labF}px;font-weight:650;letter-spacing:-.02em;line-height:1.2;white-space:nowrap;color:var(--canvas-ink)}.fa-pill-row{position:absolute;left:0;display:flex;justify-content:center}.fa-pill{display:flex;align-items:center;gap:${P?22:18}px;height:100%;box-sizing:border-box;padding:0 ${P?42:36}px 0 ${P?14:12}px;border-radius:999px;background:var(--ink);color:var(--surface);box-shadow:0 26px 60px -28px rgba(0,0,0,.5)}.fa-thumb{position:relative;flex:none;width:${thumbW}px;height:${px(thumbW*.75)}px;border-radius:999px;overflow:hidden}.fa-thumb-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 70%;display:block}.fa-pill b{font-size:${P?56:48}px;font-weight:700;letter-spacing:-.02em;white-space:nowrap}`);
  return done(6.5);
 }
 if(name==='convergence-evidence'){
  // Phase one: source labels converge on the finding disc. Phase two: that network tucks into a corner as a compact
  // graphic (labels fade, dots, routes and disc stay) while the evidence card lands in the open space beside it.
  const ins=list(d.inputs,defs.inputs,6),n=Math.max(1,ins.length),notes=list(d.evidenceRows,defs.evidenceRows,3);
  const colR=P?0:Math.min(600,px(W*.31)),F=P?56:58,rowH=Math.min(P?170:132,(B-T-40)/n),top=T+(B-T-n*rowH)/2,yc=i=>top+i*rowH+rowH/2;
  const xr=P?S+400:S+Math.min(560,px(W*.3)),xd=xr+30,D=P?180:210,dcx=P?W-S-140:W-S-px(colR*.55),dcy=(T+B)/2-(P?40:46),pF=P?56:72,labW=P?280:Math.min(520,colR),labH=px(pF*1.12*(P?2:1)),ex=dcx-D/2-14;
  let h='';
  ins.forEach((v,i)=>{const y=yc(i);h+=text('ev-in-'+i,S,y-rowH/2,xr-S,rowH,v,F,'ev-in')+`<i class="ev-dot" style="left:${px(xd-12)}px;top:${px(y-12)}px"></i>`+path('ev-route-'+i,`M${px(xd+14)} ${px(y)}C${px(xd+14+(ex-xd)*.45)} ${px(y)} ${px(ex-(ex-xd)*.35)} ${px(dcy)} ${px(ex)} ${px(dcy)}`);});
  h+=`<div id="ev-disc" class="ev-disc" style="${rect([dcx-D/2,dcy-D/2,D,D])}">${icon('search',px(D*.46))}</div>`+text('ev-proc',dcx-labW/2,dcy+D/2+20,labW,labH,d.processor,pF,'center display ev-proc');
  add(`<div id="evidence-network" style="position:absolute;inset:0">${h}</div>`);
  const bx=xd-12,by=Math.min(yc(0)-12,dcy-D/2),bw=dcx+D/2-bx,bh=Math.max(yc(n-1)+12,dcy+D/2)-by;
  const net=P?[S,T+10,330,330]:[W-S-colR,T+24,colR,300],aud=P?[S+370,T+10,W-2*S-370,330]:[W-S-colR,T+370,colR,B-T-390],sheet=P?[S,T+372,W-2*S,B-T-382]:[S,T+12,W-2*S-colR-50,B-T-24];
  const sc=Math.min(net[2]/bw,net[3]/bh),tx=net[0]+(net[2]-bw*sc)/2-bx*sc,ty=net[1]+(net[3]-bh*sc)/2-by*sc;
  add(`<div id="ev-sheet" class="ev-sheet" style="${rect(sheet)}"><div id="ev-title" class="ev-title display">${e(d.evidenceTitle)}</div><div class="ev-body"><div id="ev-media" class="ev-media">${media('evidence-image',d.evidenceTitle,'ev-img','people')}</div><div class="ev-notes">${notes.map((v,i)=>`<p class="ev-note"><b>${String(i+1).padStart(2,'0')}</b><span>${e(v)}</span></p>`).join('')}</div></div></div>`);
  add(`<div id="ev-aud" class="ev-aud" style="${rect(aud)}">${icon('people',P?120:150)}<span>${e(d.audienceLabel)}</span></div>`);
  go(resolveIn('.ev-in',.12,{stagger:.1,x:-24,dur:.6}));
  go(popIn('.ev-dot',.3,{stagger:.1,dur:.4}));
  ins.forEach((_,i)=>draw('ev-route-'+i,+(.55+i*.12).toFixed(2),.6));
  go(popIn('#ev-disc',1.12,{dur:.5}));
  go(resolveIn('#ev-proc',1.32,{dur:.6}));
  go(`tl.fromTo('#ev-disc',{scale:1},{scale:1.08,duration:.18,ease:'power2.out',yoyo:true,repeat:1,immediateRender:false},1.78);`);
  tween('to','.ev-in, #ev-proc',{opacity:0,duration:.3,ease:'power2.in'},2.25);
  tween('to','#evidence-network',{scale:+sc.toFixed(4),x:+tx.toFixed(1),y:+ty.toFixed(1),transformOrigin:'0px 0px',duration:.75,ease:'power3.inOut'},2.3);
  go(landIn('#ev-sheet',2.6,{dur:.85,y:60,tilt:10}));
  go(`tl.from('#ev-media',{opacity:0,scale:1.08,duration:.8,ease:'power3.out'},2.7);`);
  go(resolveIn('#ev-title',2.78,{dur:.7}));
  go(resolveIn('.ev-note',3.02,{stagger:.12,x:-20,dur:.55,blur:10,scale:1.02}));
  go(popIn('#ev-aud .fd-icon',3.5,{dur:.5}));
  go(resolveIn('#ev-aud span',3.65,{dur:.6}));
  css(BASE+`.ev-in{justify-content:flex-end;text-align:right;font-weight:620}.ev-dot{position:absolute;width:24px;height:24px;border-radius:50%;background:var(--canvas-ink)}.ev-disc{position:absolute;display:grid;place-items:center;border-radius:50%;background:var(--accent);color:var(--accent-ink);box-shadow:0 0 0 14px color-mix(in srgb,var(--accent) 18%,transparent)}.ev-disc .fd-icon path{stroke-width:7}.ev-proc{align-items:flex-start}.ev-sheet{position:absolute;box-sizing:border-box;display:flex;flex-direction:column;gap:${P?26:30}px;padding:${P?40:46}px;background:var(--ink);color:var(--surface);border-radius:calc(var(--radius) * 1.2);box-shadow:0 40px 90px -36px rgba(0,0,0,.55);overflow:hidden}.ev-title{flex:none;font-size:${P?96:100}px;line-height:1.02;text-wrap:balance}.ev-body{flex:1;min-height:0;display:${P?'flex;flex-direction:column;gap:26px':'grid;grid-template-columns:440px minmax(0,1fr);gap:40px'}}.ev-media{position:relative;overflow:hidden;min-height:0;${P?'flex:1;':''}border-radius:calc(var(--radius) * .8);background:color-mix(in srgb,var(--surface) 12%,transparent)}.ev-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%;display:block}.ev-notes{flex:none;min-width:0;display:flex;flex-direction:column;justify-content:center}.ev-note{display:flex;align-items:baseline;gap:20px;margin:0;padding:${P?18:24}px 0;font-size:48px;font-weight:650;letter-spacing:-.02em;line-height:1.12;border-top:2px solid color-mix(in srgb,var(--surface) 22%,transparent)}.ev-note:first-child{border-top:0}.ev-note b{flex:none;font:500 28px var(--mono);letter-spacing:.04em;opacity:.72}.ev-aud{position:absolute;display:flex;${P?'flex-direction:row;align-items:center;gap:28px;text-align:left':'flex-direction:column;align-items:center;justify-content:center;gap:24px;text-align:center'};color:var(--canvas-ink)}.ev-aud .fd-icon{flex:none}.ev-aud span{font-size:52px;font-weight:650;letter-spacing:-.02em;line-height:1.08;text-wrap:balance}`);
  return done(7.1);
 }
 throw new Error('Unknown diagram shot: '+name);
}
