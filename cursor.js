(()=>{if(!matchMedia('(pointer:fine)').matches)return;const d=document,h=d.documentElement,w=d.createElement('div');w.id='curw';w.setAttribute('popover','manual');w.setAttribute('aria-hidden','true');
w.innerHTML='<canvas id="curt"></canvas><div id="cur"><div id="curb"><svg viewBox="0 0 132 44" width="132" height="44"><defs><linearGradient id="pw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8DEB4"/><stop offset="1" stop-color="#D9A56C"/></linearGradient><linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F4EE"/><stop offset=".5" stop-color="#B9C0BA"/><stop offset="1" stop-color="#7F8A84"/></linearGradient><linearGradient id="pe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC2CE"/><stop offset="1" stop-color="#E88A9D"/></linearGradient></defs><polygon points="8,22 34,8 34,36" fill="url(#pw)"/><polygon points="0,22 9.5,17.4 9.5,26.6" fill="#3F4642"/><polygon points="1.5,21.4 8,18.6 8,20.4" fill="#8A938D"/><rect x="34" y="8" width="64" height="9.5" fill="#FFB08F"/><rect x="34" y="17.5" width="64" height="9" fill="#FF7A4D"/><rect x="34" y="26.5" width="64" height="9.5" fill="#C9482A"/><rect x="36" y="10" width="58" height="1.4" rx=".7" fill="#fff" opacity=".6"/><rect x="98" y="8" width="11" height="28" fill="url(#pf)"/><path d="M101 8v28M104 8v28M107 8v28" stroke="#6C7771" stroke-width=".8" opacity=".5"/><rect x="109" y="9" width="18" height="26" rx="8" fill="url(#pe)"/></svg></div></div>';
d.body.append(w);const cv=w.firstChild,g=cv.getContext('2d'),c=w.querySelector('#cur'),b=w.querySelector('#curb'),pop=()=>{if(w.showPopover){try{w.hidePopover()}catch(e){}try{w.showPopover()}catch(e){}}},fit=()=>{cv.width=innerWidth;cv.height=innerHeight};
let x=0,y=0,rx=0,ry=0,px=0,py=0,vx=0,vy=0,on=0,down=0,big=0,tr=[],ld=null;fit();addEventListener('resize',fit);
addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(!on){on=1;rx=px=x;ry=py=y;h.classList.add('cur');w.classList.add('in');pop()}
big=!!((e.target.closest&&e.target.closest('a,button,summary,label,input,textarea,select,[role=button],.mcard,.glass,.ca,.wc'))||h.dataset.hot)},{passive:true});
addEventListener('pointerdown',()=>down=1,true);addEventListener('pointerup',()=>down=0,true);
h.addEventListener('mouseleave',()=>{on=0;w.classList.remove('in');h.classList.remove('cur')});
(function f(t){requestAnimationFrame(f);if(!on)return;
const o=d.querySelector('dialog[open]');if(o!==ld){ld=o;pop()}
rx+=(x-rx)*.38;ry+=(y-ry)*.38;vx+=((rx-px)-vx)*.3;vy+=((ry-py)-vy)*.3;px=rx;py=ry;const sp=Math.hypot(vx,vy),k=Math.max;
if(Math.hypot(x-rx,y-ry)>1.2)tr.push({x:rx,y:ry,t:t});
const a=-42+k(-14,Math.min(14,vx*1.2))+(big?-8+Math.sin(t/110)*4:0)+(down?7:0),tl=k(-28,Math.min(28,-vy*1.8)),sc=big?1.12:down?.94:1;
c.style.transform=`translate3d(${rx}px,${ry}px,0)`;b.style.transform=`rotate(${a}deg) rotateX(${tl}deg) scale(${sc})`;
b.style.filter=`drop-shadow(${3+sp*.5}px ${6+sp*.5}px ${2+sp*.4}px rgba(30,50,40,.35))`;
while(tr.length&&t-tr[0].t>700)tr.shift();g.clearRect(0,0,cv.width,cv.height);g.lineCap=g.lineJoin='round';
for(let i=1;i<tr.length;i++){const p=tr[i-1],q=tr[i];if(Math.hypot(q.x-p.x,q.y-p.y)>120)continue;const m=1-(t-q.t)/700;
g.strokeStyle=`rgba(52,60,56,${.5*m})`;g.lineWidth=(down?3.4:2)*m+.6;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke();
g.strokeStyle=`rgba(52,60,56,${.22*m})`;g.lineWidth=1;g.beginPath();g.moveTo(p.x+.8,p.y-.6);g.lineTo(q.x+.8,q.y-.6);g.stroke()}})(0);})();
