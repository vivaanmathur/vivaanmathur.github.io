// Everything on the page that isn't the 3D flight: navigation, the drawn thread and the small demos.
{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)');
const NS='http://www.w3.org/2000/svg',clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const watch=(el,run)=>{let on=false,last=0;const loop=t=>{if(!on)return;run(t/1000,Math.min(.05,(t-last)/1000));last=t;if(!still.matches)requestAnimationFrame(loop)};
 new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was)requestAnimationFrame(loop)},{rootMargin:'80px'}).observe(el);return()=>{if(still.matches&&on)requestAnimationFrame(loop)}};

/* ---- navigation: a quick fade, because flying past every project would take too long */
const menu=$('#menu'),btn=$('#menuBtn'),fade=$('#fade'),worlds=$$('.world');
const shut=()=>{menu.classList.remove('open');btn.setAttribute('aria-expanded',false);btn.textContent='Menu'};
btn.onclick=()=>{const o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.textContent=o?'Close':'Menu'};
addEventListener('keydown',e=>{if(e.key=='Escape'&&menu.classList.contains('open')){shut();btn.focus()}});
$$('[data-go]').forEach(a=>a.onclick=e=>{e.preventDefault();const w=worlds[a.dataset.go],to=a.hasAttribute('data-story')?$('.story',w):w;
 fade.classList.add('on');setTimeout(()=>{shut();const y=to.getBoundingClientRect().top+scrollY+(to===w?0:innerHeight*.42);scrollTo(0,y);window.flightJump?.();try{history.replaceState(null,'',a.hash)}catch{}
  const h=$('h1,h2,h3',to);if(h){h.tabIndex=-1;h.focus({preventScroll:true});h.style.outline='none'}setTimeout(()=>fade.classList.remove('on'),90)},still.matches?0:290)});

/* ---- one thread, drawn down the page as you read */
const threads=$$('.story').map(st=>({st,svg:$('.thread',st),len:0}));
function drawThreads(){for(const t of threads){const R=t.st.getBoundingClientRect(),W=R.width,H=R.height,phone=W<860,ks=$$('.k',t.st).map(k=>{const r=k.getBoundingClientRect();return[r.top-R.top+r.height/2,+k.dataset.x,r.height]});
 const X=x=>x==.5?W/2:phone?(x<.5?7:W-7):clamp(x*W,14,W-14);let px=W/2,py=0,d=`M${px} 0`;
 const go=(y)=>{const n=Math.max(1,Math.round((y-py)/420)),s=(y-py)/n,am=phone?2:px==W/2?0:Math.min(9,px-6,W-px-6);for(let i=0;i<n;i++){const q=(i%2?-1:1)*am;d+=`C${px+q} ${py+s*(i+.33)} ${px+q} ${py+s*(i+.66)} ${px} ${py+s*(i+1)}`}py=y};
 for(const[y,kx,h]of ks){const x=X(kx),g=h*.42;go(y-g);const mx=(px+x)/2,s=x>px?1:-1,r=Math.min(h*.3,46);
  if(Math.abs(x-px)<60)d+=`C${px} ${y} ${x} ${y} ${x} ${y+g}`;
  else {const b=y+g*.45,a=r*.75,L=Math.abs(mx-px);d+=`C${px} ${y+g*.35} ${px+s*L*.25} ${b+g*.2} ${mx-s*a*1.6} ${b}C${mx+s*a*1.5} ${b-g*.28} ${mx+s*a*1.7} ${b-r*2.3} ${mx+s*a*.1} ${b-r*2.2}C${mx-s*a*1.6} ${b-r*2.1} ${mx-s*a*1.2} ${b-g*.2} ${mx+s*a*1.7} ${b-g*.02}C${mx+s*(a*1.7+L*.4)} ${b+g*.13} ${x} ${b-g*.1} ${x} ${y+g}`};px=x;py=y+g}
 const back=H-Math.min(H*.2,innerHeight*.6);if(px!=W/2){go(back);d+=`C${px} ${back+120} ${W/2} ${back+60} ${W/2} ${back+220}`;py=back+220;px=W/2}go(H);
 const id='m'+threads.indexOf(t);t.svg.innerHTML=`<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><path d="${d}" fill="none" stroke="#fff" stroke-width="10"/></mask><g mask="url(#${id})" fill="none" stroke-linecap="butt"><path d="${d}" stroke="var(--s)" stroke-width="2"/></g>`;
 t.mask=$('mask path',t.svg);t.len=t.mask.getTotalLength();t.mask.style.strokeDasharray=t.len;
 t.at=[];for(let i=0;i<=80;i++)t.at.push(t.mask.getPointAtLength(t.len*i/80).y);for(let i=1;i<=80;i++)t.at[i]=Math.max(t.at[i],t.at[i-1])}
 moveThreads()}
function moveThreads(){for(const t of threads){if(!t.len)continue;const r=t.st.getBoundingClientRect(),y=innerHeight*.72-r.top;if(still.matches||y>r.height){t.mask.style.strokeDashoffset=0;continue}if(y<0){t.mask.style.strokeDashoffset=t.len;continue}
 let i=t.at.findIndex(v=>v>y);if(i<1)i=1;const f=(y-t.at[i-1])/Math.max(1,t.at[i]-t.at[i-1]);t.mask.style.strokeDashoffset=t.len*(1-(i-1+clamp(f,0,1))/80)}}
// without the 3D flight nothing else recolours the header, so do it here
function tint(){if(!document.documentElement.classList.contains('nogl'))return;let w=worlds[0],i=0;worlds.forEach((x,n)=>{if(x.getBoundingClientRect().top<=40){w=x;i=n}});$('.top').classList.add('solid');document.documentElement.style.setProperty('--bg',SCHEME[i].bg);document.documentElement.style.setProperty('--now',SCHEME[i].t);$$('.menu a').forEach(a=>a.dataset.go==i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}
let tk=false;addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{tk=false;moveThreads();tint()})}},{passive:true});

const fit=(c,x)=>{const D=Math.min(devicePixelRatio||1,2),W=c.clientWidth,H=c.clientHeight;if(c.width!=Math.round(W*D)||c.height!=Math.round(H*D)){c.width=Math.round(W*D);c.height=Math.round(H*D)}x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);return[W,H]};
const fr=x=>x-Math.floor(x);

/* ---- VSQC: tangled threads, combed straight from wherever the pointer is */
const cc=$('#comb'),cx=cc.getContext('2d');let comb=.5,combTo=null,combAt=0;
const kc=watch(cc,t=>{const[W,H]=fit(cc,cx);if(still.matches)t=2;if(combTo!=null&&t-combAt>2.5)combTo=null;comb+=((combTo??.5+.13*Math.sin(t*.5))-comb)*(still.matches?0:.05);
 const n=W<600?22:34,Q=SCHEME[2].c,C=[Q[0],Q[4],Q[1],Q[4],Q[2],Q[3]];for(let k=0;k<n;k++){const v=k/(n-1),h=fr(Math.sin(k*12.9898)*43758.5),h2=fr(Math.sin(k*78.233)*24634.6);cx.beginPath();
  for(let i=0;i<=150;i++){const u=i/150,s=clamp((u-comb+.16)/.3,0,1),z=1-s*s*(3-2*s),a=u*(9+h*9)+h2*6.283+t*(.15+.2*h),ty=.5+.3*Math.sin(a)+.17*Math.sin(a*2.1+h*9);
   cx.lineTo(W*(u+z*.055*Math.sin(a*1.7+h2*5)),H*((.1+.8*v)*(1-z)+ty*z)+Math.sin(u*6+t+k*.3)*2*(1-z))}
  cx.strokeStyle=C[k%6];cx.lineWidth=1.6;cx.lineJoin='round';cx.stroke()}});
const pull=e=>{const r=cc.getBoundingClientRect();combTo=clamp((e.clientX-r.left)/r.width,-.2,1.1);combAt=performance.now()/1000};cc.addEventListener('pointermove',pull);cc.addEventListener('pointerdown',pull);

/* ---- Ignisia: "1,600+" in 1,600 stitches, set in the club's typeface and colours */
const fc=$('#stitched canvas'),fx=fc.getContext('2d');let pts=[],fw=0,fh=0,fp=null;
function sow(){fw=fc.clientWidth;fh=fc.clientHeight;const D=Math.min(devicePixelRatio||1,2);fc.width=Math.round(fw*D);fc.height=Math.round(fh*D);fx.setTransform(D,0,0,D,0,0);
 const o=document.createElement('canvas');o.width=fw;o.height=fh;const g=o.getContext('2d',{willReadFrequently:true});g.font='100px Instrument,Georgia,serif';const z=Math.min(fw*.98/g.measureText('1,600+').width,fh/92)*100;g.font=z+'px Instrument,Georgia,serif';g.textAlign='center';g.textBaseline='alphabetic';g.fillText('1,600+',fw/2,fh*.5+z*.3);
 const px=g.getImageData(0,0,o.width,o.height).data,inside=(x,y)=>px[((y|0)*o.width+(x|0))*4+3]>120;let lo=1,hi=60,P=[],s=0;
 for(let n=0;n<22;n++){s=(lo+hi)/2;P=[];for(let r=0,y=s*.4;y<fh;y+=s*.8,r++)for(let x=(r%2)*s*.5;x<fw;x+=s)if(inside(x,y))P.push([x,y]);if(P.length>=1600&&P.length<1640)break;P.length>1600?lo=s:hi=s}
 let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;while(P.length>1600)P.splice(Math.floor(rnd()*P.length),1);const lit=new Set();while(lit.size<50)lit.add(Math.floor(rnd()*P.length));pts=P.map(([x,y],i)=>({x,y,g:lit.has(i),r:rnd(),s}))}
const kf=watch(fc,t=>{if(fw!=fc.clientWidth||fh!=fc.clientHeight)sow();if(still.matches)t=2;fx.clearRect(0,0,fw,fh);fx.lineCap='round';for(const p of pts){let a=-.95+Math.sin(p.x/fw*9+p.y/fh*3-t*1.1)*.4,dx=0,dy=0;
 if(fp){const X=p.x-fp[0],Y=p.y-fp[1],d=Math.hypot(X,Y),q=Math.exp(-d*d/5200)*fp[2];dx=X/(d+1)*q*22;dy=Y/(d+1)*q*22;a+=q*1.6}
 const l=p.s*(.85+.25*p.r),c=Math.cos(a)*l/2,s=Math.sin(a)*l/2;fx.beginPath();fx.moveTo(p.x-c+dx,p.y-s+dy);fx.lineTo(p.x+c+dx,p.y+s+dy);fx.strokeStyle=p.g?'#ffffff':fw<600||p.r<.6?'#6a4bef':'#5d32b7';fx.lineWidth=p.g?p.s*.5:p.s*(fw<600?.52:.34);fx.stroke()}if(fp)fp[2]*=.97});
fc.addEventListener('pointermove',e=>{const r=fc.getBoundingClientRect();fp=[e.clientX-r.left,e.clientY-r.top,1]});
document.fonts?.load('100px Instrument').then(()=>{fw=0;kf()}).catch(()=>{});

/* ---- other projects, each with its own string pattern */
const WORK=[['Stella','A bedside companion for people recovering at home. A patent project, built with my team.'],['Campus OS','Learning and administration for a whole institution, in one connected system.'],['Farmer soil testing','Helps farmers test their soil and make sense of the results.'],['Drone mesh network','AI algorithms that let drones talk to each other without a central link.'],['Emotional AI','AI that picks up on how you feel from more than your words, and responds with care.'],['Sakhi','Intimate healthcare for rural women.'],['Financial twin','An AI model of how you spend, so you can see where your money is heading.']];
const MULT=[2,3,4,5,7,6,8,9,11,13,16,21,25,34];
const pat=(m,n=96)=>{let d='';for(let i=0;i<n;i++){const a=i/n*6.28318-1.5708,b=i*m/n*6.28318-1.5708;d+=`M${(50+48*Math.cos(a)).toFixed(1)} ${(50+48*Math.sin(a)).toFixed(1)}L${(50+48*Math.cos(b)).toFixed(1)} ${(50+48*Math.sin(b)).toFixed(1)}`}return d};
$('#works').innerHTML=WORK.map(([n,d],i)=>`<li><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${pat(MULT[i])}"/></svg><h4>${n}</h4><p>${d}</p></li>`).join('');
$$('#works li').forEach((li,i)=>{const p=$('path',li);let m=MULT[i],to=m,run=false;const step=()=>{m+=(to-m)*.05;p.setAttribute('d',pat(m));if(Math.abs(to-m)>.004)requestAnimationFrame(step);else{m=to;p.setAttribute('d',pat(m));run=false}};
 const go=v=>{if(still.matches)return;to=v;if(!run){run=true;step()}};li.onpointerenter=()=>go(MULT[i]+1);li.onpointerleave=()=>go(MULT[i])});

/* ---- contact */
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('hi@vivaanmathur.me');b.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents($('.mail a'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Selected, now copy'}setTimeout(()=>b.textContent='Copy address',2400)};

tint();
let rt;const relay=()=>{clearTimeout(rt);rt=setTimeout(()=>{drawThreads();kc();kf()},60)};new ResizeObserver(relay).observe($('main'));document.fonts?.ready.then(relay);relay();
const h=location.hash&&$(location.hash);if(h&&h.id!='top')requestAnimationFrame(()=>{h.scrollIntoView();window.flightJump?.()});
}
