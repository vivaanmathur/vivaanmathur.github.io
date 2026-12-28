// Your own chapters: light porcelain, with Research inverted to dark green, then Projects and Path in oxblood.
// VSQC and Ignisia keep their brand policy palettes.
// A/B lit cloth, M the fold, a/b letters top and foot, t text, s drawn thread, c 3D threads
{
const OWN=(([A,M,a,b,t,s,c])=>({A,M,B:A,lean:.5,a,b,t,s,c}))(['#f3f5f4','#d5dcda','#0a3732','#1d7362','#10231f','#1d6457',['#1d6457','#0d2b27','#4c8f80','#2f7a6b','#7fb0a4','#17493f']]);
// the same theme inverted: deep green cloth, pale letters
const DARK={A:'#0f4d42',M:'#05271f',B:'#0f4d42',lean:.5,a:'#d3e2dc',b:'#8fc4b4',t:'#f3f7f5',s:'#a5d2c5',c:['#a5d2c5','#f3f7f5','#5fa391','#d5e9e3','#2f7a6b','#7fb0a4']};
// oxblood, dark for Projects and light (warm ivory, never pink) for Path
const OX={A:'#5e1219',M:'#2c060b',B:'#56101a',lean:.5,a:'#e6dccb',b:'#c9a98a',t:'#f8f3ea',s:'#dcc3a1',c:['#dcc3a1','#f8f3ea','#a8705a','#ece0cd','#8a3a35','#c2a07f']};
const OXL={A:'#f5f2eb',M:'#dcd6ca',B:'#f5f2eb',lean:.5,a:'#4a0c13',b:'#8c1f28',t:'#260a0c',s:'#7d1a23',c:['#7d1a23','#3d0a10','#a08a72','#5e1219','#b5a288','#8c1f28']};
const VSQC={A:'#0f2440',M:'#0f2440',B:'#0f2440',lean:.5,a:'#ffffff',b:'#d5e1ef',t:'#ffffff',s:'#d5e1ef',c:['#d5e1ef','#ffffff','#d6e9dc','#d5e1ef','#27609a','#226b47']};
const IGNISIA={A:'#25104b',M:'#180727',B:'#25104b',lean:.5,a:'#ffffff',b:'#d6ccf8',t:'#ffffff',s:'#d6ccf8',c:['#d6ccf8','#efebfc','#6a4bef','#d6ccf8','#5d32b7','#6a4bef']};
window.SCHEME=[,,VSQC,IGNISIA,,,,];
for(const i of[0,1,4,5,6])SCHEME[i]={...(i==1?DARK:i==4?OX:i==5?OXL:OWN)};
document.querySelectorAll('.world').forEach((w,i)=>{const s=SCHEME[i],e=w.style;s.bg=`linear-gradient(125deg,${s.A},${s.M} 55%,${s.B})`;e.setProperty('--g',s.bg);e.setProperty('--t',s.t);e.setProperty('--s',s.s)});
const r=document.documentElement.style;r.setProperty('--bg',SCHEME[0].bg);r.setProperty('--now',SCHEME[0].t);
}
