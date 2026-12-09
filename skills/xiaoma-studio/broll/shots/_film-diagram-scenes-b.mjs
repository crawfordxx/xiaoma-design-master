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
const label=v=>typeof v==='string'?v:String(v?.label??'');
// The destination glyph follows the destination wording; anything unmatched gets a neutral arrow.
const destinationKind=v=>{const t=String(v||'').toLowerCase();for(const [re,kind] of [[/video|watch|play|record|film|stream/,'play'],[/learn|read|book|study|lesson|course/,'book'],[/goal|target|outcome|aim|focus/,'target'],[/done|finish|complete|ready|ship|check/,'check'],[/write|draft|note|edit/,'pen'],[/team|people|meet|class|audience/,'people'],[/idea|insight|think/,'bulb'],[/search|find|research|explore/,'search'],[/archive|store|save/,'archive']])if(re.test(t))return kind;return 'arrow';};
const arrowIcon=size=>`<svg class="fd-icon" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><path d="M50 12A38 38 0 1 0 50 88A38 38 0 1 0 50 12 M30 50H68 M53 35L68 50L53 65"/></svg>`;
const tick=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.6" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const BASE=`.fd-text,.fd-box span{overflow-wrap:normal;word-break:normal}.fd-path path{stroke-width:5}.fd-path.quiet path{stroke:var(--muted);stroke-width:3}.fd-path.accent path{stroke:var(--accent);stroke-width:6}
.fd-card{background:var(--surface);color:var(--ink);border:var(--border);border-radius:var(--radius);box-shadow:var(--shadow)}
.fd-ink{background:var(--ink);color:var(--bg);border-radius:var(--radius);box-shadow:var(--shadow)}
.fd-accent{background:var(--accent);color:var(--accent-ink);border-radius:var(--radius);box-shadow:var(--shadow)}
.fd-num{font-family:var(--mono);font-variant-numeric:tabular-nums;color:var(--muted);letter-spacing:.04em}`;
export function buildScene(name,ctx,defs={}){
 const k=filmKit(ctx),d=ctx.data||{},{e,icon,image,text,box,path,draw,add,css}=k,portrait=!!ctx.portrait,go=s=>k.A.push(s);
 const done=dur=>({...k.finish(dur),noAutocentre:true});
 css(BASE);
 if(name==='quadrant-positioning'){
  // A full plot fills the safe region; items keep their literal x/y positions inside it. One item (focusIndex)
  // receives an accent ring once every item has landed.
  const L=pick(ctx,{'16:9':{side:120,gw:360,gh:132,label:52,icon:66,axis:46,row:true},'4:3':{side:64,gw:320,gh:124,label:46,icon:58,axis:40,row:true},'3:4':{side:56,gw:280,gh:220,label:48,icon:86,axis:40},'9:16':{side:56,gw:290,gh:240,label:52,icon:96,axis:44}});
  const R=area(ctx,L.side,16),px0=R.x0,px1=R.x1,py0=R.top,py1=R.bottom,cx=(px0+px1)/2,cy=(py0+py1)/2,ah=L.axis*1.4;
  const hor=list(d.horizontal,defs.horizontal,2),ver=list(d.vertical,defs.vertical,2),items=list(d.items,defs.items,6),focus=Math.min(items.length-1,Math.max(0,Math.round(Number(d.focusIndex??0))||0));
  add(path('axis-x',`M${px0} ${cy}H${px1}m-26 -15l26 15l-26 15`)+path('axis-y',`M${cx} ${py1}V${py0}m-15 26l15 -26l15 26`));
  draw('axis-x',.16,.6);draw('axis-y',.3,.55);
  const lw=Math.min(560,(px1-px0)/2-40);
  add(text('axis-left',px0,cy+14,lw,ah,hor[0]??'',L.axis,'muted')+text('axis-right',px1-lw,cy+14,lw,ah,hor[1]??'',L.axis,'muted')+text('axis-top',cx+28,py0,lw,ah,ver[1]??'',L.axis)+text('axis-bottom',cx+28,py1-ah,lw,ah,ver[0]??'',L.axis,'muted'));
  go(resolveIn('#axis-left,#axis-right,#axis-top,#axis-bottom',.62,{dur:.5,blur:10,stagger:.06}));
  // Item centres map into the plot inset by half a chip, so every chip stays inside the safe region.
  const mx=L.gw/2+8,my=L.gh/2+8,kinds=['search','check','book','pen','bulb','archive'];let ring='';
  const P=items.map(v=>{const fx=Math.min(1,Math.max(0,Number(v?.x)||0)),fy=Math.min(1,Math.max(0,Number(v?.y)||0));return [px0+mx+(px1-px0-2*mx)*fx,py1-my-(py1-py0-2*my)*fy];});
  // Chips that would touch are nudged apart along the axis that needs the smaller move, staying inside the plot.
  const gx=L.gw+40,gy=L.gh+40;for(let it=0;it<12;it++)for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++){const dx=P[b][0]-P[a][0],dy=P[b][1]-P[a][1],ox=gx-Math.abs(dx),oy=gy-Math.abs(dy);if(ox<=0||oy<=0)continue;
   if(ox/gx<oy/gy){const s=(dx>=0?1:-1)*ox/2;P[a][0]-=s;P[b][0]+=s;}else{const s=(dy>=0?1:-1)*oy/2;P[a][1]-=s;P[b][1]+=s;}
   for(const q of [P[a],P[b]]){q[0]=Math.min(px1-mx,Math.max(px0+mx,q[0]));q[1]=Math.min(py1-my,Math.max(py0+my,q[1]));}}
  items.forEach((v,i)=>{const [ix,iy]=P[i],x=ix-L.gw/2,y=iy-L.gh/2;
   add(box('plot-'+i,x,y,L.gw,L.gh,`${icon(kinds[i%6],L.icon)}<span>${e(label(v))}</span>`,'fd-card q-chip'+(i===focus?' q-focus':'')));go(popIn('#plot-'+i,(.95+i*.3).toFixed(2),{from:.55,dur:.5}));
   if(i===focus)ring=`<div id="q-ring" class="q-ring" style="left:${x-14}px;top:${y-14}px;width:${L.gw+28}px;height:${L.gh+28}px"></div>`;});
  add(ring);const tf=1.35+items.length*.3;go(`tl.from('#q-ring',{opacity:0,scale:1.35,duration:.5,ease:'expo.out'},${tf.toFixed(2)});tl.to('#plot-${focus}',{scale:1.06,duration:.22,ease:'power2.out',yoyo:true,repeat:1},${(tf+.1).toFixed(2)});`);
  css(`#axis-right{justify-content:flex-end;text-align:right}.q-chip{font-size:${L.label}px;font-weight:700;letter-spacing:-.02em;gap:${L.row?20:14}px;${L.row?'flex-direction:row;padding:0 26px;':'padding:18px;'}}.q-chip .fd-icon{width:${L.icon}px;height:${L.icon}px}.q-chip span{white-space:nowrap}.q-focus .fd-icon{color:var(--accent)}.q-ring{position:absolute;border:6px solid var(--accent);border-radius:calc(var(--radius) + 12px);pointer-events:none}`);
  return done(6.4);
 }
 if(name==='decompose-scan'){
  // The question is the headline; its parts line up below and an accent scanner steps across them, then the
  // person in the round frame asks which part comes first. Landscape: parts in a row. Portrait: parts in a column.
  const L=pick(ctx,{'16:9':{side:120,qf:104,qh:130,ph:170,part:52,num:28,bh:236,bw:1000,cd:300,copy:58},'4:3':{side:64,qf:88,qh:120,ph:160,part:44,num:26,bh:230,bw:820,cd:270,copy:50},'3:4':{side:56,qf:88,qh:200,step:104,part:50,num:26,bh:250,cd:250,copy:46,stack:true},'9:16':{side:56,qf:100,qh:230,step:124,part:58,num:28,bh:270,cd:300,copy:52,stack:true}});
  const R=area(ctx,L.side,16),parts=list(d.parts,defs.parts,6),n=Math.max(1,parts.length);
  add(`<h1 id="big-question" class="display" style="position:absolute;left:${R.x0}px;top:${R.top}px;width:${R.w}px;height:${L.qh}px"><span class="bq-in">${words(d.problem??defs.problem,e)}</span></h1>`);
  go(resolveIn('#big-question .dq-w',.12,{dur:.6,stagger:.08,scale:1.12,y:12}));
  let scan,bx,by,bw,cxp,cyp,step,ph;
  if(!L.stack){
   const py=R.top+L.qh+36;step=R.w/n;const w=step-28;ph=L.ph;
   parts.forEach((v,i)=>{add(box('part-'+i,R.x0+i*step,py,w,ph,`<small class="fd-num">${String(i+1).padStart(2,'0')}</small><span>${e(label(v))}</span>`,'fd-card part'));});
   add(`<div id="scan-ring" class="scan-ring" style="left:${R.x0-9}px;top:${py-9}px;width:${w+18}px;height:${ph+18}px"></div>`);scan={x:step};
   bw=Math.min(L.bw,R.w-L.cd-40);const rowTop=py+ph+48,rowH=R.bottom-rowTop;cyp=rowTop+(rowH-L.cd)/2;bx=R.cx-(bw+40+L.cd)/2;by=cyp+(L.cd-L.bh)/2;cxp=bx+bw+40;
  }else{
   const top=R.top+L.qh+30;cxp=R.x1-L.cd;cyp=R.bottom-L.cd;bw=R.w-L.cd-28;by=cyp+(L.cd-L.bh)/2;bx=R.x0;
   const bottom=cyp-44;step=Math.min(L.step,(bottom-top)/n);ph=step-16;const y0=top+(bottom-top-step*n)/2;
   parts.forEach((v,i)=>{add(box('part-'+i,R.x0,y0+i*step,R.w,ph,`<small class="fd-num">${String(i+1).padStart(2,'0')}</small><span>${e(label(v))}</span>`,'fd-card part row'));});
   add(`<div id="scan-ring" class="scan-ring" style="left:${R.x0-9}px;top:${y0-9}px;width:${R.w+18}px;height:${ph+18}px"></div>`);scan={y:step};
  }
  go(landIn('.part',.55,{stagger:.08,dur:.7,y:34}));
  go(popIn('#scan-ring',1.2,{from:.8,dur:.35}));parts.forEach((_,i)=>{if(i)go(`tl.to('#scan-ring',{${scan.x?'x':'y'}:${(i*(scan.x||scan.y)).toFixed(1)},duration:.26,ease:'power2.inOut'},${(1.25+i*.42).toFixed(2)});`);});
  // The balloon body and tail are drawn for this aspect's balloon size; the tail points right, at the person.
  const bh=L.bh,bb=bh-50,r=34,tail=`M${r} 0H${bw-r}Q${bw} 0 ${bw} ${r}V${bb-r}Q${bw} ${bb} ${bw-r} ${bb}H${bw*.9}L${bw+26} ${bh}L${bw*.72} ${bb}H${r}Q0 ${bb} 0 ${bb-r}V${r}Q0 0 ${r} 0Z`;
  add(`<div id="scan-question" style="position:absolute;left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px"><svg viewBox="0 0 ${bw} ${bh}" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"><path d="${tail}" fill="var(--ink)"/></svg>${text('scan-copy',40,14,bw-80,bb-28,d.question??defs.question??'',L.copy,'center')}</div>`);
  add(`<div id="thinking-character" class="scan-face" style="left:${cxp}px;top:${cyp}px;width:${L.cd}px;height:${L.cd}px">${ctx.images?.['thinking-character']?image('thinking-character','Person thinking','scan-character'):icon('people',Math.round(L.cd*.44))}</div>`);
  const end=1.45+n*.42;go(landIn('#thinking-character',end,{dur:.7,y:30,tilt:0,scale:.9}));go(landIn('#scan-question',end+.2,{dur:.7,y:26,tilt:8}));
  css(`#big-question{margin:0;display:flex;align-items:center;justify-content:${L.stack?'flex-start':'center'};font-size:${L.qf}px;line-height:1.02;color:var(--canvas-ink)}.bq-in{display:block;text-wrap:balance;text-align:${L.stack?'left':'center'}}.part{font-size:${L.part}px;font-weight:700;letter-spacing:-.02em;gap:10px}.part.row{flex-direction:row;justify-content:flex-start;gap:30px;padding:0 34px}.part small{font-size:${L.num}px}.scan-ring{position:absolute;border:6px solid var(--accent);border-radius:calc(var(--radius) + 8px);box-shadow:0 0 0 6px color-mix(in srgb,var(--accent) 22%,transparent);pointer-events:none}#scan-copy{color:var(--bg);font-weight:700}.scan-face{position:absolute;display:grid;place-items:center;color:var(--muted);border-radius:50%;overflow:hidden;background:linear-gradient(135deg,var(--surface-2),var(--surface));border:6px solid var(--surface);box-shadow:var(--shadow)}.scan-character{display:block;width:100%;height:100%;object-fit:cover;object-position:62% 40%}`);
  return done(7.2);
 }
 if(name==='list-bridge'){
  // One bounded checklist, an equation-style bridge, one destination. Landscape: list left, destination right.
  // Portrait: list on top, bridge down, destination below. The bridge drawing is the main move.
  const L=pick(ctx,{'16:9':{side:120,lw:720,row:136,item:56,tk:54,pad:44,dw:520,dh:460,label:76,icon:132,disc:108,sym:60},'4:3':{side:64,lw:600,row:128,item:50,tk:48,pad:40,dw:440,dh:420,label:66,icon:116,disc:96,sym:54},'3:4':{side:56,row:112,item:52,tk:48,pad:36,dh:300,label:72,icon:110,disc:96,sym:54},'9:16':{side:56,row:136,item:60,tk:56,pad:44,dh:380,label:86,icon:136,disc:108,sym:60}});
  const R=area(ctx,L.side),items=list(d.items,defs.items,6),n=Math.max(1,items.length),dest=d.destination??defs.destination??'',kind=destinationKind(dest),dIcon=size=>kind==='arrow'?arrowIcon(size):icon(kind,size);
  const sym=String(d.symbol??'').trim(),turn=portrait&&/^(>|->|→|»|›)$/.test(sym);
  let lx,ly,lw,lh,dx,dy,dw,dh,bridge,sx,sy;
  if(!portrait){
   const row=Math.min(L.row,(R.h-2*L.pad)/n);lw=L.lw;lh=n*row+2*L.pad;lx=R.x0;ly=R.cy-lh/2;
   dw=L.dw;dh=Math.min(L.dh,R.h);dx=R.x1-dw;dy=R.cy-dh/2;const b0=lx+lw+34,b1=dx-34;
   bridge=`M${b0} ${R.cy}H${b1}m-26 -17l26 17l-26 17`;sx=(b0+b1)/2;sy=R.cy;
  }else{
   dh=L.dh;dw=R.w;lw=R.w;const row=Math.min(L.row,(R.h-dh-220-2*L.pad)/n);lh=n*row+2*L.pad;
   const gap=Math.min(360,R.h-lh-dh),y0=R.top+(R.h-lh-gap-dh)/2;lx=R.x0;ly=y0;dx=R.x0;dy=y0+lh+gap;const b0=ly+lh+30,b1=dy-30;
   bridge=`M${R.cx} ${b0}V${b1}m-17 -26l17 26l17 -26`;sx=R.cx;sy=(b0+b1)/2;
  }
  add(`<div id="list-frame" class="fd-card lb-list" style="left:${lx}px;top:${ly}px;width:${lw}px;height:${lh}px">${items.map((v,i)=>`<div id="bridge-item-${i}" class="lb-row"><span class="lb-tick">${tick}</span><span class="lb-text">${e(label(v))}</span></div>`).join('')}</div>`);
  add(path('bridge',bridge));
  if(sym)add(`<div id="bridge-symbol" class="lb-sym" style="left:${sx-L.disc/2}px;top:${sy-L.disc/2}px;width:${L.disc}px;height:${L.disc}px"><span>${e(sym)}</span></div>`);
  add(`<div id="destination" class="fd-accent lb-dest${portrait?' row':''}" style="left:${dx}px;top:${dy}px;width:${dw}px;height:${dh}px">${dIcon(L.icon)}<span class="display">${e(dest)}</span></div>`);
  go(landIn('#list-frame',.1,{dur:.85}));go(resolveIn('.lb-text',.32,{dur:.55,stagger:.12,blur:10,x:-18,scale:1.04}));go(popIn('.lb-tick',.9,{stagger:.18,from:.3}));
  draw('bridge',1.75,.55);if(sym)go(popIn('#bridge-symbol',2.05,{from:.3,dur:.45}));
  go(landIn('#destination',2.3,{dur:.8,y:40,tilt:10,scale:.9}));go(resolveIn('#destination .display',2.5,{dur:.6,scale:1.1}));
  go(`tl.to('#destination',{scale:1.035,duration:.22,ease:'power2.out',yoyo:true,repeat:1},3.35);`);
  css(`.lb-list{position:absolute;display:flex;flex-direction:column;justify-content:center;padding:${L.pad}px ${L.pad}px}.lb-row{flex:1;min-height:0;display:flex;align-items:center;gap:28px;font-size:${L.item}px;font-weight:700;letter-spacing:-.02em;line-height:1.05;border-bottom:2px solid var(--rule)}.lb-row:last-child{border-bottom:0}.lb-text{white-space:nowrap}.lb-tick{flex:none;width:${L.tk}px;height:${L.tk}px;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:var(--accent-ink)}.lb-tick svg{width:64%;height:64%}.lb-sym{position:absolute;border-radius:50%;background:var(--ink);color:var(--bg);display:grid;place-items:center;font-size:${L.sym}px;font-weight:800;line-height:1;box-shadow:var(--shadow)}${turn?'.lb-sym span{transform:rotate(90deg)}':''}.lb-dest{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;padding:36px;text-align:center}.lb-dest.row{flex-direction:row;gap:44px;text-align:left}.lb-dest .fd-icon{flex:none;width:${L.icon}px;height:${L.icon}px}.lb-dest .fd-icon path{stroke-width:6}.lb-dest .display{font-size:${L.label}px;line-height:1.02;text-wrap:balance}`);
  return done(6.1);
 }
 if(name==='branch-reveal'){
  // Landscape: roots on top, a bus, leaves in one row. Portrait: each root heads a column whose trunk drops
  // down its left edge and branches into a stacked list of leaves. Each route draws, then its leaf lands.
  const L=pick(ctx,{'16:9':{side:120,rw:720,rh:150,root:84,leafH:250,leaf:56,num:56,relay:36},'4:3':{side:64,rw:600,rh:140,root:72,leafH:230,leaf:48,num:48,relay:32},'3:4':{side:56,rh:160,root:80,row:200,leaf:56,num:44,relay:32},'9:16':{side:56,rh:190,root:92,row:240,leaf:64,num:52,relay:36}});
  const R=area(ctx,L.side),roots=list(d.roots,defs.roots,2),branches=list(d.branches,defs.branches,6),nr=Math.max(1,roots.length),nb=Math.max(1,branches.length),anyRelay=branches.some(v=>v?.relay);
  const rootOf=(v,i)=>Math.min(nr-1,Math.max(0,v?.rootIndex??Math.floor(i*nr/nb)));
  const rootIn=i=>go(resolveIn('#root-'+i,(.12+i*.14).toFixed(2),{dur:.7,scale:1.1,y:d.rootShift?40:0}));
  const leafHtml=(v,i)=>`<b class="br-num display">${String(i+1).padStart(2,'0')}</b><span>${e(label(v))}</span>`;
  const dotted=d.connectorStyle==='dotted'?'dots':'';
  if(!portrait){
   const rw=nr===1?L.rw:Math.min(L.rw,R.w/2-60),centers=nr===1?[R.cx]:[R.x0+R.w*.25,R.x0+R.w*.75],rb=R.top+L.rh,leafTop=R.bottom-L.leafH,relayY=leafTop-150,bus=rb+((anyRelay?relayY:leafTop)-rb)*.45;
   roots.forEach((v,i)=>{add(box('root-'+i,centers[i]-rw/2,R.top,rw,L.rh,`<span class="display">${e(label(v))}</span>`,'fd-ink br-root'));rootIn(i);});
   const step=R.w/nb,w=step-32,fs=nb>4?Math.round(L.leaf*.84):L.leaf;
   branches.forEach((v,i)=>{const x=R.x0+i*step+16,cx=x+w/2,rx=centers[rootOf(v,i)];add(path('route-'+i,`M${rx} ${rb+8}V${bus}H${cx}V${v?.relay?relayY-8:leafTop-10}`,dotted));draw('route-'+i,(.6+i*.4).toFixed(2),.5);
    if(v?.relay){add(text('relay-'+i,x,relayY,w,96,v.relay,L.relay,'center muted')+path('relay-link-'+i,`M${cx} ${relayY+100}V${leafTop-10}`));go(resolveIn('#relay-'+i,(1.0+i*.4).toFixed(2),{dur:.4,blur:8}));draw('relay-link-'+i,(1.25+i*.4).toFixed(2),.3);}
    add(box('leaf-'+i,x,leafTop,w,L.leafH,leafHtml(v,i),'fd-card leaf'));go(landIn('#leaf-'+i,((v?.relay?1.5:1.0)+i*.4).toFixed(2),{dur:.75,y:40}));});
   css(`.leaf{font-size:${fs}px}`);
  }else{
   const gap=36,colW=(R.w-gap*(nr-1))/nr,rb=R.top+L.rh,top=rb+44,cols=roots.map((_,c)=>branches.map((v,i)=>({v,i})).filter(o=>rootOf(o.v,o.i)===c)),most=Math.max(1,...cols.map(c=>c.length)),row=Math.min(L.row,(R.bottom-top)/most);
   roots.forEach((v,c)=>{const x=R.x0+c*(colW+gap);add(box('root-'+c,x,R.top,colW,L.rh,`<span class="display">${e(label(v))}</span>`,'fd-ink br-root'));rootIn(c);
    // A relay sits as a small label above its leaf: trunk, relay, short link down, leaf.
    const tx=x+36,lx=x+86,rh=anyRelay?L.relay*1.5:0;
    cols[c].forEach(({v,i},j)=>{const y=top+j*row,ly=y+10+rh+(rh?18:0),lh=row-20-rh-(rh?18:0),cy=v?.relay?y+10+rh/2:ly+lh/2;add(path('route-'+i,`M${tx} ${rb+8}V${cy}H${lx-10}`,dotted));draw('route-'+i,(.6+i*.4).toFixed(2),.5);
     if(v?.relay){add(text('relay-'+i,lx,y+10,x+colW-lx,rh,v.relay,L.relay,'muted')+path('relay-link-'+i,`M${lx+24} ${y+12+rh}V${ly-4}`));go(resolveIn('#relay-'+i,(1.0+i*.4).toFixed(2),{dur:.4,blur:8}));draw('relay-link-'+i,(1.25+i*.4).toFixed(2),.3);}
     add(box('leaf-'+i,lx,ly,x+colW-lx,lh,leafHtml(v,i),'fd-card leaf row'));go(landIn('#leaf-'+i,((v?.relay?1.5:1.0)+i*.4).toFixed(2),{dur:.75,y:30}));});});
   css(`.leaf{font-size:${nr>1?Math.round(L.leaf*.78):L.leaf}px}.leaf .br-num{font-size:${nr>1?Math.round(L.num*.8):L.num}px}`);
  }
  css(`.br-root{padding:12px 30px}.br-root .display{font-size:${L.root}px;line-height:1.02;text-align:center}.leaf{font-weight:700;letter-spacing:-.02em;gap:14px;line-height:1.05}.leaf.row{flex-direction:row;justify-content:flex-start;gap:30px;padding:0 34px;text-align:left}.br-num{font-size:${L.num}px;line-height:1;color:var(--accent)}.fd-path.dots path{stroke-dasharray:.005 .012}`);
  return done(7);
 }
 if(name==='sequence-lanes'){
  // Three lanes span the safe region; messages step down it at even intervals. The first message carries the
  // accent; a short wait note appears between the request and the answer, then clears.
  const L=pick(ctx,{'16:9':{side:110,hw:440,hh:128,head:54,hicon:64,msg:50,mh:84,wait:36,ww:470},'4:3':{side:56,hw:380,hh:120,head:48,hicon:58,msg:46,mh:80,wait:34,ww:450},'3:4':{side:56,hw:320,hh:180,head:48,hicon:70,msg:46,mh:104,wait:32,ww:420,col:true},'9:16':{side:56,hw:330,hh:206,head:52,hicon:84,msg:48,mh:112,wait:36,ww:450,col:true}});
  // Header cards sit inside the safe sides: the outer lanes are inset by half a header width.
  const R=area(ctx,L.side,16),people=list(d.participants,defs.participants,3),np=people.length,hw=Math.min(L.hw,(R.w-48)/3),xs=people.map((_,i)=>np>1?R.x0+hw/2+i*(R.w-hw)/(np-1):R.cx),laneTop=R.top+L.hh+14,kinds=['people','bulb','archive'];
  people.forEach((v,i)=>{add(box('participant-'+i,xs[i]-hw/2,R.top,hw,L.hh,`${icon(kinds[i%3],L.hicon)}<span>${e(label(v))}</span>`,'fd-card seq-head'));add(path('lane-'+i,`M${xs[i]} ${laneTop}V${R.bottom}`,'quiet'));draw('lane-'+i,.3,.6);});
  go(landIn('.seq-head',.1,{dur:.75,stagger:.1,y:30}));
  const lane=i=>xs[Math.min(people.length-1,Math.max(0,Number(i)||0))];
  // Each label box is sized from its text (one line whenever it fits the safe width) and centred over its arrow.
  const messages=list(d.messages,defs.messages,4),n=messages.length,M=messages.map(v=>{const txt=label(v),est=txt.length*L.msg*.58+56,fits=est<=R.w;return {txt,est,fits,h:fits?L.mh:Math.round(L.msg*2.2+20)};});
  const first=laneTop+(M[0]?.h??L.mh)+34,step=n>1?(R.bottom-26-first)/(n-1):0,ys=messages.map((_,i)=>first+i*step);
  messages.forEach((v,i)=>{const {txt,est,fits,h}=M[i],y=ys[i],from=lane(v?.from),to=lane(v?.to),sign=Math.sign(to-from)||1,time=.62+i*.95+(i>1?.7:0),span=Math.abs(to-from),w=Math.round(Math.min(R.w,Math.max(240,span-36,est))),x=Math.round(Math.max(R.x0,Math.min(R.x1-w,(from+to)/2-w/2)));add(path('message-'+i,`M${from} ${y}H${to-sign*8}m${-sign*22} -14l${sign*22} 14l${-sign*22} 14`,i===0?'accent':'')+box('message-copy-'+i,x,y-h-10,w,h,e(txt),(i===0?'fd-accent msg':'fd-card msg')+(fits?' one':'')));draw('message-'+i,time.toFixed(2),.45);go(resolveIn('#message-copy-'+i,(time+.22).toFixed(2),{dur:.45,blur:10,scale:1.05}));});
  // The wait note sits on the lane the second message reaches, between that arrow and the next label.
  const wl=messages[1]?lane(messages[1].to):xs[xs.length-1],wy=ys[1]!==undefined&&ys[2]!==undefined?(ys[1]+ys[2]-L.mh-10)/2:(ys[0]??first)+step/2,wh=L.wait*2.2,wx=Math.max(R.x0,Math.min(R.x1-L.ww,wl-L.ww/2));
  add(box('wait',wx,wy-wh/2,L.ww,wh,`${icon('search',Math.round(L.wait*1.2))}<span>${e(d.waitLabel??defs.waitLabel??'')}</span>`,'wait'));go(popIn('#wait',2.2,{from:.6}));go(`tl.to('#wait',{opacity:0,scale:.9,duration:.2},3.15);`);
  css(`.seq-head{flex-direction:${L.col?'column':'row'};font-size:${L.head}px;font-weight:700;letter-spacing:-.02em;gap:${L.col?12:22}px;padding:6px}.seq-head .fd-icon{width:${L.hicon}px;height:${L.hicon}px}.msg{font-size:${L.msg}px;font-weight:700;letter-spacing:-.015em;line-height:1.05;padding:8px 22px;border-radius:12px;text-wrap:balance}.msg.one{white-space:nowrap}.wait{font-size:${L.wait}px;flex-direction:row;gap:14px;background:var(--surface);color:var(--muted);border:2px dashed var(--muted);border-radius:999px}.wait .fd-icon{width:${Math.round(L.wait*1.2)}px;height:${Math.round(L.wait*1.2)}px}`);
  return done(7.3);
 }
 if(name==='tier-pyramid'){
  // The pyramid stands on the left and builds from its base up; each tier's note sits level with it on the
  // right, joined by a leader line. Tier labels shrink to fit their band, never breaking inside a word.
  const L=pick(ctx,{'16:9':{side:110,top:110,base:470,gap:76,label:72,note:60,maxStep:250},'4:3':{side:56,top:96,base:400,gap:60,label:64,note:50,maxStep:250},'3:4':{side:56,top:96,base:290,gap:44,label:60,note:44,maxStep:320},'9:16':{side:56,top:100,base:290,gap:44,label:64,note:46,maxStep:380}});
  // The pyramid and its notes are centred as one group; the note column is as wide as the longest note.
  const R=area(ctx,L.side),tiers=list(d.tiers,defs.tiers,4),n=Math.max(1,tiers.length),step=Math.min(L.maxStep,R.h/n),top=R.cy-step*n/2,noteW=Math.max(...tiers.map(v=>String(v?.note??'').length))*L.note*.5,gx=Math.max(R.x0,R.cx-(2*L.base+L.gap+Math.min(noteW,R.w-2*L.base-L.gap))/2),px=gx+L.base,half=i=>L.top+i*(L.base-L.top)/n,nx=px+L.base+L.gap,nw=R.x1-nx;
  tiers.forEach((v,i)=>{const y1=top+i*step,y2=y1+step-10,ym=(y1+y2)/2,l1=px-half(i),r1=px+half(i),l2=px-half(i+1),r2=px+half(i+1),hm=(half(i)+half(i+1))/2,tone=i===0?'var(--ink)':i===1?'var(--accent)':'var(--surface)',ink=i===0?'var(--bg)':i===1?'var(--accent-ink)':'var(--ink)';
   const lab=String(v?.label??''),fs=Math.round(Math.min(L.label,(2*hm-48)/(Math.max(4,lab.length)*.5),(step-10)*.42)),nh=Math.min(step-16,L.note*2.5);
   add(`<svg id="tier-svg-${i}" class="fd-path tier-svg" viewBox="0 0 ${R.W} ${R.H}" aria-hidden="true"><path d="M${l1} ${y1}H${r1}L${r2} ${y2}H${l2}Z" style="fill:${tone};stroke:var(--ink);stroke-width:2;stroke-dasharray:none"/></svg>`+text('tier-label-'+i,px-hm,y1,2*hm,y2-y1,lab,fs,'center display tier-label')+path('tier-lead-'+i,`M${px+hm+16} ${ym}H${nx-20}`,'quiet')+text('tier-note-'+i,nx,ym-nh/2,nw,nh,v?.note??'',L.note,'tier-note'));
   css(`#tier-label-${i}{color:${ink}}`);const t=.15+(n-1-i)*.3;go(`tl.from('#tier-svg-${i}',{opacity:0,y:${i===n-1?60:-70},duration:.6,ease:'expo.out'},${t.toFixed(2)});`);go(resolveIn('#tier-label-'+i,(t+.25).toFixed(2),{dur:.5,scale:1.12}));
   draw('tier-lead-'+i,(1.4+i*.42).toFixed(2),.35);go(resolveIn('#tier-note-'+i,(1.55+i*.42).toFixed(2),{dur:.55,x:-20,blur:10}));});
  css(`.tier-label{white-space:nowrap;line-height:1}.tier-note{font-weight:700;letter-spacing:-.02em;line-height:1.08;color:var(--canvas-ink)}`);
  return done(6.8);
 }
 throw new Error('Unknown diagram shot: '+name);
}
// Headline words as spans so they can resolve one after another.
function words(text,e){return String(text??'').split(/\s+/).filter(Boolean).map(w=>`<span class="dq-w" style="display:inline-block;white-space:pre">${e(w)} </span>`).join('');}
