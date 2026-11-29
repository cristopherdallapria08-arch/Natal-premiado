/* Natal Premiado — decoração animada: neve, presentes caindo, árvores enfeitadas e trenó.
   Não usa imagens: tudo é desenhado em código. Basta incluir no index.html:
   <script src="natal-decor.js" defer></script> */
(()=>{
const d=document,R=Math.random,C=['#ff4d4d','#ffd23f','#41d97a','#4db8ff','#ff82d8'];

const css=`
#vbg{filter:saturate(1.1) brightness(.75)}
#xmRoot{position:fixed;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:2;overflow:hidden}
.xt{position:absolute;bottom:0;display:none;width:min(320px,calc((100vw - 1040px)/2));height:auto;filter:drop-shadow(0 0 26px rgba(0,0,0,.55));transform-origin:50% 100%}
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
.xs{position:absolute;top:7vh;left:0;width:clamp(220px,26vw,420px);transform:translateX(-120%);animation:xfly 40s linear infinite!important;will-change:transform}
.xs svg{display:block;width:100%;overflow:visible;filter:drop-shadow(0 8px 16px rgba(0,0,0,.45));animation:xbob 2.4s ease-in-out infinite alternate!important}
.xs:before{content:"";position:absolute;right:97%;top:58%;width:75%;height:7px;border-radius:7px;background:linear-gradient(to left,rgba(255,214,120,.85),rgba(255,214,120,0));filter:blur(3px)}
@keyframes xfly{0%{transform:translateX(-120%)}38%,100%{transform:translateX(calc(100vw + 30px))}}
@keyframes xbob{from{transform:translateY(-8px) rotate(-1.5deg)}to{transform:translateY(8px) rotate(1.5deg)}}
.xd line{stroke:#6e4526;stroke-width:5;stroke-linecap:round}
.xl{transform-box:fill-box;transform-origin:50% 0}
.xl.a{animation:xga .45s ease-in-out infinite alternate!important}
.xl.b{animation:xgb .45s ease-in-out infinite alternate!important}
@keyframes xga{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
@keyframes xgb{from{transform:rotate(24deg)}to{transform:rotate(-24deg)}}
.xn{filter:drop-shadow(0 0 6px #ff3030)}
.xf{position:absolute;top:0;opacity:.92;filter:drop-shadow(0 4px 8px rgba(0,0,0,.4));animation:xfall var(--du,20s) linear var(--dd,0s) infinite!important;will-change:transform}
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
<rect x="138" y="440"
