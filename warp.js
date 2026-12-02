(()=>{
const {RM,icon,esc}=EV,host=document.getElementById('warp'),it=[...host.querySelectorAll('article')],N=it.length,BG=['#EAF3D6','#DDEEF8','#D9EAB8','#EFF7FC'],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
host.classList.add('gl');host.setAttribute('role','region');host.setAttribute('aria-roledescription','carousel');host.setAttribute('aria-label','Why participate');host.tabIndex=0;
const cs=it.map((a,i)=>{const c=document.createElement('div');c.className='wc';c.style.background=BG[i%4];c.innerHTML=icon(['vial','shield','helix','clipboard'][i%4])+`<h3>${esc(a.querySelector('h3').textContent)}</h3><p>${esc(a.querySelector('p').textContent)}</p>`;host.append(c);return c});
const dots=document.createElement('div');dots.className='dots';host.after(dots);
const pw=host.closest('.pinwrap');let P=0,T=0,drag=null;
const go=i=>{i=cl(i,0,N-1);T=i;if(pw){const r=pw.getBoundingClientRect();scrollTo({top:scrollY+r.top+i/(N-1)*(pw.offsetHeight-innerHeight)+1,behavior:RM?'auto':'smooth'})}};
const db=cs.map((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Show card '+(i+1));b.onclick=()=>go(i);dots.append(b);return b});
if(pw)addEventListener('scroll',()=>{if(drag)return;const r=pw.getBoundingClientRect();T=cl(-r.top/Math.max(1,pw.offsetHeight-innerHeight),0,1)*(N-1)},{passive:true});
host.onpointerdown=e=>{drag={x:e.clientX,p:P};host.setPointerCapture(e.pointerId)};
host.onpointermove=e=>{if(!drag)return;P=T=cl(drag.p-(e.clientX-drag.x)/(cs[0].offsetWidth*1.05),0,N-1)};
host.onpointerup=()=>{if(!drag)return;drag=null;go(Math.round(P))};
host.onkeydown=e=>{if(e.key=='ArrowRight')go(Math.round(T)+1);if(e.key=='ArrowLeft')go(Math.round(T)-1)};
(function f(){requestAnimationFrame(f);P+=(T-P)*(RM?1:.12);const st=cs[0].offsetWidth*1.08;
 cs.forEach((c,i)=>{const d=i-P,a=Math.min(2,Math.abs(d));c.style.transform=`translate(-50%,-50%) translateX(${d*st}px) rotate(${d*3.5}deg) scale(${1-a*.12})`;c.style.opacity=1-a*.3;c.style.zIndex=10-Math.round(a*4);c.setAttribute('aria-hidden',a>.6)});
 db.forEach((b,i)=>b.classList.toggle('on',i===Math.round(P)))})();
})();
