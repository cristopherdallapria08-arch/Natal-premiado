/* Natal Premiado — decoração animada: neve, presentes caindo, árvores enfeitadas e trenó.
   Não usa imagens: tudo é desenhado em código. Basta incluir no index.html:
   <script src="natal-decor.js" defer></script> */
(()=>{
const d=document,R=Math.random,C=['#ff4d4d','#ffd23f','#41d97a','#4db8ff','#ff82d8'];

const css=`
html{overflow-x:hidden}
#vbg{filter:saturate(1.1) brightness(.75)}
#xmRoot{position:fixed;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:2;overflow:hidden}
.xt{position:absolute;bottom:0;display:none;width:min(320px,calc((100vw - 1040px)/2));height:auto;transform-origin:50% 100%;will-change:transform}
@media(min-width:1300px){.xt{display:block}}
#xmL{left:0;animation:xsw 7s ease-in-out infinite alternate!important}
#xmR{right:0;animation:xswr 7s ease-in-out infinite alternate!important}
@keyframes xsw{from{transform:rotate(-.8deg)}to{transform:rotate(.8deg)}}
@keyframes xswr{from{transform:scaleX(-1) rotate(-.8deg)}to{transform:scaleX(-1) rotate(.8deg)}}
.xb{animation:xtw 1.8s ease-in-out var(--dl,0s) infinite alternate!important}
.xh{animation:xtg 1.8s ease-in-out var(--dl,0s) infinite alternate!important}
.xp{animation:xtg 2.4s ease-in-out infinite alternate!important}
@keyframes xtw{from{opacity:.3}to{opacity:1}}
@keyframes xtg{from{opacity:.08}to{opacity:.4}}
.xs{position:absolute;top:7vh;left:0;width:clamp(220px,26vw,420px);display:none;will-change:transform}
.xs svg{display:block;width:100%;overflow:visible;animation:xbob 2.4s ease-in-out infinite alternate!important}
.xs:before{content:"";position:absolute;right:97%;top:58%;width:75%;height:8px;border-radius:8px;background:linear-gradient(to left,rgba(255,214,120,.85),rgba(255,214,120,0))}
@keyframes xbob{from{transform:translateY(-8px) rotate(-1.5deg)}to{transform:translateY(8px) rotate(1.5deg)}}
.xd line{stroke:#6e4526;stroke-width:5;stroke-linecap:round}
.xl{transform-box:fill-box;transform-origin:50% 0}
.xl.a{animation:xga .45s ease-in-out infinite alternate!important}
.xl.b{animation:xgb .45s ease-in-out infinite alternate!important}
@keyframes xga{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
@keyframes xgb{from{transform:rotate(24deg)}to{transform:rotate(-24deg)}}
.xf{position:absolute;top:0;opacity:.92;animation:xfall var(--du,20s) linear var(--dd,0s) infinite!important;will-change:transform}
.xf svg{display:block;width:100%}
@keyframes xfall{from{transform:translate3d(0,-14vh,0) rotate(0)}to{transform:translate3d(var(--dx),114vh,0) rotate(var(--r))}}
`;

const bulbs=(y0,hw,n,sag,off)=>{
  let s=`<path d="M${150-hw} ${y0}Q150 ${y0+2*sag} ${150+hw} ${y0}" stroke="#ffe9a8" stroke-width="1.4" fill="none" opacity=".7"/>`;
  for(let i=0;i<n;i++){
    const u=i/(n-1),x=150-hw+2*hw*u,y=y0+sag*Math.sin(Math.PI*u),c=C[(i+off)%5],dl=((i*7+off*3)%10)/6;
    s+=`<circle class="xh" cx="${x}" cy="${y}" r="8" fill="${c}" opacity=".25" style="--dl:${dl}s"/><circle class="xb" cx="${x}" cy="${y}" r="3.2" fill="${c}" style="--dl:${dl}s"/>`;
  }
  return s;
};

const tree=id=>`<svg id="${id}" class="xt" viewBox="0 0 300 520" aria-hidden="true">
<defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23a060"/><stop offset="1" stop-color="#0b4a2b"/></linearGradient></defs>
<path d="M0 520Q10 500 40 488Q75 470 150 474Q225 470 260 488Q290 500 300 520Z" fill="#eaf6ff"/>
<rect x="138" y="440" width="24" height="40" fill="#5b3a1e"/>
<path d="M150 250L30 430Q150 460 270 430Z" fill="url(#${id}g)"/>
<path d="M150 160L55 320Q150 345 245 320Z" fill="url(#${id}g)"/>
<path d="M150 80L80 210Q150 232 220 210Z" fill="url(#${id}g)"/>
<g fill="#f4fbff">
<path d="M150 250L108 313Q129 325 150 313Q171 325 192 313Z"/>
<path d="M150 160L117 216Q133.5 227 150 216Q166.5 227 183 216Z"/>
<path d="M150 80L122 132Q136 142 150 132Q164 142 178 132Z"/>
</g>
${bulbs(172,44,5,12,0)}${bulbs(270,62,6,16,2)}${bulbs(388,84,8,18,1)}
<circle class="xp" cx="150" cy="68" r="26" fill="#ffd23f" opacity=".3"/>
<path d="M150 52L155 63L167 64L158 72L161 84L150 77L139 84L142 72L133 64L145 63Z" fill="#ffd23f"/>
<rect x="52" y="448" width="48" height="44" rx="4" fill="#d62839"/><rect x="72" y="448" width="8" height="44" fill="#ffd23f"/><rect x="52" y="466" width="48" height="8" fill="#ffd23f"/><path d="M76 448C62 432 56 448 76 448C96 432 90 448 76 448Z" fill="#ffd23f"/>
<rect x="196" y="458" width="38" height="34" rx="4" fill="#2a7fff"/><rect x="211" y="458" width="8" height="34" fill="#fff"/><rect x="196" y="471" width="38" height="7" fill="#fff"/><path d="M215 458C203 446 198 458 215 458C227 446 232 458 215 458Z" fill="#fff"/>
<rect x="234" y="470" width="30" height="22" rx="3" fill="#2fbf71"/><rect x="245" y="470" width="7" height="22" fill="#ffd23f"/>
</svg>`;

const deer=(x,y,lead)=>`<g class="xd" transform="translate(${x} ${y})">
<g class="xl a"><line x1="-18" y1="8" x2="-24" y2="36"/></g><g class="xl b"><line x1="-8" y1="8" x2="-6" y2="36"/></g>
<g class="xl b"><line x1="14" y1="8" x2="20" y2="36"/></g><g class="xl a"><line x1="24" y1="8" x2="32" y2="36"/></g>
<ellipse rx="30" ry="13" fill="#8a5a33"/><ellipse cx="6" cy="4" rx="20" ry="8" fill="#a8744a"/>
<path d="M20-6L38-26L48-20L30 4Z" fill="#8a5a33"/>
<ellipse cx="46" cy="-24" rx="12" ry="8" fill="#8a5a33" transform="rotate(25 46 -24)"/>
${lead?'<circle cx="57" cy="-19" r="9" fill="#ff2d2d" opacity=".35"/>':''}<circle cx="57" cy="-19" r="3.6" fill="${lead?'#ff2d2d':'#3b2a1a'}"/>
<circle cx="48" cy="-27" r="1.8" fill="#fff"/>
<path d="M44-31L40-48M40-48L33-52M40-48L42-58M49-32L53-50M53-50L60-53M53-50L53-60" stroke="#d9b382" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<circle cx="-31" cy="-4" r="4.5" fill="#fff"/></g>`;

const sleigh=`<div class="xs"><svg viewBox="0 0 420 150" aria-hidden="true">
<path d="M158 92L205 88M265 88L315 82" stroke="#ffd23f" stroke-width="2" fill="none"/>
${deer(235,88,0)}${deer(345,82,1)}
<ellipse cx="42" cy="52" rx="20" ry="22" fill="#8b5e34"/><rect x="36" y="30" width="12" height="6" rx="2" fill="#ffd23f"/>
<circle cx="92" cy="56" r="18" fill="#c1121f"/><circle cx="92" cy="32" r="11" fill="#ffd7b5"/>
<path d="M83 36Q92 56 101 36Z" fill="#fff"/>
<path d="M80 28Q90 -2 108 24Z" fill="#c1121f"/><rect x="79" y="26" width="28" height="6" rx="3" fill="#fff"/><circle cx="109" cy="22" r="5" fill="#fff"/>
<path d="M20 62C20 100 40 118 70 118L135 118C150 118 158 108 158 96L158 82C140 88 120 82 110 62Z" fill="#c1121f"/>
<path d="M24 72C28 100 44 111 70 111L135 111" stroke="#ffd23f" stroke-width="3" fill="none"/>
<path d="M8 128Q80 142 160 126Q174 123 170 110" stroke="#ffd23f" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M50 118V133M120 118V130" stroke="#ffd23f" stroke-width="3"/>
</svg></div>`;

const gifts=root=>{
  const n=innerWidth<700?3:6,cols=['#d62839','#2a7fff','#2fbf71','#9b5de5','#ff8c00','#e63946'];
  for(let i=0;i<n;i++){
    const g=d.createElement('div'),c=cols[i%cols.length],s=26+R()*18;
    g.className='xf';
    g.style.cssText=`left:${4+R()*80}%;width:${s}px;--du:${(16+R()*12).toFixed(1)}s;--dd:${(-R()*24).toFixed(1)}s;--dx:${((R()*2-1)*Math.min(80,innerWidth*.04))|0}px;--r:${(R()<.5?-1:1)*((180+R()*180)|0)}deg`;
    g.innerHTML=`<svg viewBox="0 0 40 40"><rect x="4" y="16" width="32" height="22" rx="3" fill="${c}"/><rect x="2" y="10" width="36" height="8" rx="2" fill="${c}" style="filter:brightness(1.25)"/><rect x="17" y="10" width="6" height="28" fill="#ffd23f"/><path d="M20 10C8-2 6 10 20 10C32-2 32 10 20 10Z" fill="#ffd23f"/></svg>`;
    root.appendChild(g);
  }
};

const snow=()=>{
  const c=d.createElement('canvas');
  c.id='xmSnow';
  c.style.cssText='position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:2';
  d.body.appendChild(c);
  const x=c.getContext('2d'),sp=d.createElement('canvas');
  sp.width=sp.height=32;
  const sx=sp.getContext('2d'),g=sx.createRadialGradient(16,16,0,16,16,16);
  g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');
  sx.fillStyle=g;sx.fillRect(0,0,32,32);
  const dpr=Math.min(devicePixelRatio||1,2);
  let W,H,F=[];
  const mk=top=>{const z=R();return{x:R()*W,y:top?-10:R()*H,z,r:1.5+z*z*5,v:18+z*55,ph:R()*6.28,sw:.4+R()*.9,a:.35+z*.6}};
  const rs=()=>{
    W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
    const n=Math.min(190,Math.round(W*H/9500));
    while(F.length<n)F.push(mk());
    F.length=Math.min(F.length,n);
  };
  rs();addEventListener('resize',rs);
  let t0=performance.now();
  const f=t=>{
    const dt=Math.min(.05,(t-t0)/1000);t0=t;
    const wd=Math.sin(t/4000)*14;
    x.clearRect(0,0,W,H);
    for(const s of F){
      s.y+=s.v*dt;
      s.x+=(Math.sin(t/1000*s.sw+s.ph)*14+wd)*dt*(.4+s.z);
      if(s.y>H+10)Object.assign(s,mk(true));
      if(s.x>W+10)s.x=-10;
      if(s.x<-10)s.x=W+10;
      x.globalAlpha=s.a;
      x.drawImage(sp,s.x-s.r,s.y-s.r,s.r*2,s.r*2);
    }
    requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
};

const fly=()=>{
  const s=d.querySelector('.xs');
  if(!s||!s.animate)return;
  const go=()=>{
    s.style.display='block';
    const a=s.animate([{transform:'translateX(-125%)'},{transform:'translateX(calc(100vw + 125%))'}],{duration:Math.max(8000,(innerWidth+500)*6),easing:'linear'});
    a.onfinish=()=>{s.style.display='none';setTimeout(go,26000)};
  };
  setTimeout(go,1500);
};

const start=()=>{
  if(d.getElementById('xmRoot'))return;
  ['treno','arvE','arvD'].forEach(i=>{const e=d.getElementById(i);if(e)e.remove()});
  const st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
  const root=d.createElement('div');
  root.id='xmRoot';
  root.innerHTML=tree('xmL')+tree('xmR')+sleigh;
  d.body.appendChild(root);
  try{gifts(root)}catch(e){}
  try{snow()}catch(e){}
  try{fly()}catch(e){}
};
const safe=()=>{try{start()}catch(e){console.warn('natal-decor:',e)}};
d.readyState==='loading'?d.addEventListener('DOMContentLoaded',safe):safe();
})();
