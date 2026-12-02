(()=>{
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LOGO='<svg width="26" height="30" viewBox="0 0 26 30" fill="none" aria-hidden="true"><path d="M5 2C23 9 23 21 5 28" stroke="#6F9A3F" stroke-width="3" stroke-linecap="round"/><path d="M21 2C3 9 3 21 21 28" stroke="#6AA6CB" stroke-width="3" stroke-linecap="round"/><circle cx="13" cy="15" r="2.6" fill="#FF7A4D"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ld=f=>{const s=document.createElement('script');s.src=f;document.head.append(s)};
/* mesh gradients (6 x 7 colour grids from the original cards) */
const MESH=[
'022852 031e3f 031934 021831 021b36 022246 022345 020e1e 01040f 000416 020b31 021c57 01172f 01010c 03001d 0a0f4c 112383 0b36af 021142 050b47 0c2e8f 165bd4 1675fd 167bff 03288e 0438af 0d66e7 107eec 30afff 71dcff 0356e8 0259ec 0945b0 001a49 3f7c9d d4ffff 0365ff 0256ea 052a87 00001f 1f4c7b 9ee7ff',
'4c2d5f 3b2245 3e285b 33204f 381844 572571 644096 4f3688 8358f6 8d54f3 5e20ac 6e24b7 482e6d 261b48 825bf6 d48cff d07bff b359ff 2d1837 140a1b 2c1d66 3a2383 693bca 8b42ef 411c5b 300753 3b006e 500f79 7e31c1 9541f3 44245a 3f0c69 6f15b9 d17cff e2a3ff a668ff 4b2f60 4d2172 6819aa 9b48dc 965dc9 7745c4',
'ff623e f57337 e49435 fba03f ef6b36 f14c36 f29a3e a0a92e a2ba36 fffe65 ffd852 f2863b a5b12e 46821d 6a6127 b88b44 b6bd41 c4b838 7e9f27 3b5a19 412c10 0d1700 255b0c 98ad28 a5b232 3e7c1e 002800 00300f 5b9745 c1b833 f3983b b3b431 6fa31f 9bc976 edd896 fd8c3d ff5f3b ff7d47 ffa880 ffc1d8 ff8d99 ff5438',
'48001c 400119 41011d 4b021e 47021a 480019 7e0036 8c0033 4b0120 10000c 1f010b 390116 e84396 ff568c dc433c 0e0705 090004 2f0213 ff9fd9 ff6f90 a53625 190d05 050002 2f0110 ff67b5 b11348 000000 11000c 3e021b 8a0c31 e31771 5d0027 3a0021 620030 640627 dc184a c10b5f 920245 ab054f 910041 650226 c01240'];
function mesh(str,w,h){const s=document.createElement('canvas');s.width=6;s.height=7;const x=s.getContext('2d'),im=x.createImageData(6,7);
 str.split(' ').forEach((c,i)=>{const n=parseInt(c,16);im.data.set([n>>16,(n>>8)&255,n&255,255],i*4)});x.putImageData(im,0,0);
 const o=document.createElement('canvas');o.width=w;o.height=h;const g=o.getContext('2d');g.imageSmoothingQuality='high';if('filter' in g)g.filter=`blur(${w/14}px)`;g.drawImage(s,-w*.12,-h*.12,w*1.24,h*1.24);return o}
/* pop-up */
function pop(h,b,bg,cls){const o=document.createElement('div');o.className='ov';
 o.innerHTML=`<div class="pop ${cls||''}" role="dialog" aria-modal="true" aria-label="${h}"><button class="x" aria-label="Close">&times;</button>${bg?`<div class="ph" style="background-image:url(${bg})"></div>`:''}<h3>${h}</h3><p>${b}</p></div>`;
 const k=e=>{if(e.key=='Escape')close()},close=()=>{o.classList.remove('in');document.removeEventListener('keydown',k);setTimeout(()=>o.remove(),260)};
 o.onclick=e=>{if(e.target===o||e.target.classList.contains('x'))close()};document.addEventListener('keydown',k);document.body.append(o);requestAnimationFrame(()=>o.classList.add('in'));o.querySelector('.x').focus()}
const O='#2B4A38',ST=`stroke="${O}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const CHK=(d,c)=>`<path d="${d}" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
 TUBE=(d,c)=>`<path d="${d}" fill="none" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
 ICONS={
 helix:[[47,19,74],[35,31,85],[35,69,85],[47,81,74]].map(([a,y,b])=>`<path d="M${a} ${y}H${b}" stroke="${O}" stroke-width="7" stroke-linecap="round"/><path d="M${a} ${y}H${b}" stroke="#FF7A4D" stroke-width="3" stroke-linecap="round"/>`).join('')+TUBE('M44 6C96 24 96 40 60 50S24 76 76 94','#8DBB57')+TUBE('M76 6C24 24 24 40 60 50S96 76 44 94','#6FA8D3'),
 clipboard:`<rect x="28" y="16" width="64" height="76" rx="8" fill="#FFFBF2" ${ST}/><rect x="44" y="8" width="32" height="16" rx="6" fill="#A3CDE8" ${ST}/><path d="M42 44h36M42 58h36M42 72h18" fill="none" ${ST}/>`+CHK('M68 76l7 7 14-16','#FF7A4D'),
 calendar:`<rect x="16" y="20" width="88" height="70" rx="8" fill="#FFFBF2" ${ST}/><path d="M16 28a8 8 0 0 1 8-8h72a8 8 0 0 1 8 8v14H16z" fill="#A3CDE8" ${ST}/><path d="M38 12v16M82 12v16" fill="none" stroke="${O}" stroke-width="6" stroke-linecap="round"/>`+[[28,52],[48,52],[68,52],[28,70],[48,70]].map(([x,y])=>`<rect x="${x}" y="${y}" width="14" height="12" rx="3" fill="#C4DD98" stroke="${O}" stroke-width="2.5"/>`).join('')+`<rect x="68" y="70" width="14" height="12" rx="3" fill="#FF7A4D" stroke="${O}" stroke-width="2.5"/>`,
 shield:`<path d="M60 8l34 12v26c0 24-17 38-34 46C43 84 26 70 26 46V20z" fill="#A3CDE8" ${ST}/>`+CHK('M44 50l11 11 21-24','#FFFFFF'),
 vial:`<path d="M50 10v58a10 10 0 0 0 20 0V10" fill="#FFFBF2" ${ST}/><path d="M50 44h20v24a10 10 0 0 1-20 0z" fill="#C4DD98" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M44 10h32" fill="none" ${ST}/><circle cx="58" cy="60" r="3" fill="#FF7A4D" stroke="${O}" stroke-width="2"/><circle cx="64" cy="69" r="2.2" fill="#FF7A4D" stroke="${O}" stroke-width="2"/>`,
 drop:`<path d="M60 10C60 10 32 44 32 64a28 28 0 0 0 56 0C88 44 60 10 60 10z" fill="#A3CDE8" ${ST}/><path d="M46 66a14 14 0 0 0 10 12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`};
function icon(n){return `<svg viewBox="0 0 120 100" aria-hidden="true">${ICONS[n]||ICONS.helix}</svg>`}
window.EV={mesh,MESH,pop,esc,RM,icon};
/* header, footer, liquid background */
const T=new URLSearchParams(location.search).get('t')||'a clinical trial',cur=location.pathname.split('/').pop();
const nav=[['patients.html','For patients'],['sponsors.html','For sponsors and CROs'],['team.html','Our team']].map(([h,l])=>`<a href="${h}"${cur===h?' aria-current="page"':''}>${l}</a>`).join('');
document.body.insertAdjacentHTML('afterbegin',`<header class="top"><a class="brand" href="index.html">${LOGO}<span>EVIDARA</span></a><nav aria-label="Main">${nav}<a class="cta btn" href="register.html" style="padding:10px 20px">Take part</a></nav></header>`);
document.body.insertAdjacentHTML('beforeend','<footer class="foot"><p>EVIDARA, clinical trials research.</p><p>This site gives general information and does not replace advice from your own doctor.</p></footer>');
ld('liquid.js');ld('fog.js');
document.querySelectorAll('[data-trial]').forEach(e=>e.textContent=T);
/* forms */
document.querySelectorAll('form[data-next]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();location.href=f.dataset.next+'?t='+encodeURIComponent(T)}));
document.querySelectorAll('form[data-done]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.btn');if(b)b.classList.add('busy');
 setTimeout(()=>{f.outerHTML='<div class="card done"><svg class="ok" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 15-17"/></svg><h3>Thank you</h3><p>'+f.dataset.done+'</p></div>'},RM?0:1100)}));
/* buttons: magnetic, light follow, ripple */
const bt=e=>e.target.closest&&e.target.closest('.btn');
document.addEventListener('pointermove',e=>{const b=bt(e);if(!b)return;const r=b.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;b.style.setProperty('--mx',x+'px');b.style.setProperty('--my',y+'px');if(!RM)b.style.transform=`translate(${(x/r.width-.5)*9}px,${(y/r.height-.5)*9}px)`});
document.addEventListener('pointerout',e=>{const b=bt(e);if(b&&!b.contains(e.relatedTarget))b.style.transform=''});
document.addEventListener('click',e=>{const b=bt(e);if(!b)return;const r=b.getBoundingClientRect(),s=document.createElement('i');s.className='rip';s.style.cssText=`left:${e.clientX-r.left}px;top:${e.clientY-r.top}px`;b.append(s);setTimeout(()=>s.remove(),700)});
/* sponsors widgets */
document.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!='true')));
const sg=document.getElementById('seg');
if(sg){const bs=[...sg.querySelectorAll('button')],th=sg.querySelector('i');bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.classList.remove('on'));b.classList.add('on');th.style.transform=`translateX(${i*100}%)`})}
const pp=document.getElementById('pp');
if(pp){const po=document.getElementById('po'),up=()=>{po.textContent=pp.value;pp.style.setProperty('--p',(pp.value-pp.min)/(pp.max-pp.min)*100+'%')};pp.oninput=up;up()}
/* calendar */
const cal=document.getElementById('cal');
if(cal){const days=[],BZ=[1,2,5,8,9,12],d=new Date(),TM=['09:30','11:00','13:00','14:30','16:00'];
 while(days.length<14){d.setDate(d.getDate()+1);if(d.getDay()%6)days.push(new Date(d))}
 const f=(x,o)=>x.toLocaleDateString('en',o);let sd=-1,st=-1;
 cal.innerHTML=`<h3>Choose a day</h3><div class="pick" id="dd">${days.map((x,i)=>BZ.includes(i)?`<button type="button" class="busy" disabled aria-label="${f(x,{weekday:'long',day:'numeric',month:'long'})}, fully booked"><b>${f(x,{weekday:'short'})}</b> ${f(x,{day:'numeric',month:'short'})} <small>full</small></button>`:`<button type="button"><b>${f(x,{weekday:'short'})}</b> ${f(x,{day:'numeric',month:'short'})}</button>`).join('')}</div><p class="small">Crossed-out days are fully booked.</p><h3>Choose a time</h3><div class="pick" id="tt">${TM.map(t=>`<button type="button">${t}</button>`).join('')}</div><label for="ph">Phone number for your call</label><input id="ph" type="tel" autocomplete="tel"><p id="err" role="alert"></p><button class="btn" id="go" type="button">Request my call</button>`;
 const grp=(id,set)=>{const bs=[...cal.querySelectorAll('#'+id+' button:not(:disabled)')];bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.classList.remove('on'));b.classList.add('on');set(i,b)})};grp('dd',(i,b)=>sd=[...cal.querySelectorAll('#dd button')].indexOf(b));grp('tt',i=>st=i);
 cal.querySelector('#go').onclick=()=>{const ph=cal.querySelector('#ph').value.trim();
  if(sd<0||st<0||ph.length<6){cal.querySelector('#err').textContent='Please choose a day, a time and enter your phone number.';return}
  cal.innerHTML=`<div class="done"><svg class="ok" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 15-17"/></svg><h3>Your call request is in</h3><p>A recruiter will phone you on ${f(days[sd],{weekday:'long',day:'numeric',month:'long'})} at ${TM[st]} to talk about <b>${esc(T)}</b>.</p><a class="btn" href="patients.html">Back to patients</a></div>`}}
/* liquid glass tiles */
document.querySelectorAll('.glass').forEach(g=>{
 g.addEventListener('pointermove',e=>{const r=g.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;g.style.setProperty('--mx',x*100+'%');g.style.setProperty('--my',y*100+'%');if(!RM){g.style.setProperty('--ry',(x-.5)*10+'deg');g.style.setProperty('--rx',(.5-y)*10+'deg')}});
 g.addEventListener('pointerleave',()=>{g.style.setProperty('--rx','0deg');g.style.setProperty('--ry','0deg')});
 const open=()=>pop(esc(g.querySelector('h3').textContent),esc(g.dataset.more||''),null,'glass');g.addEventListener('click',open);g.addEventListener('keydown',e=>{if(e.key=='Enter')open()})});
/* FAQ circle */
const rg=document.getElementById('ring');
if(rg){const ds=[...document.querySelectorAll('#faqlist details')],n=ds.length;
 rg.innerHTML='<div class="mid"><div>Questions we hear most</div></div>';
 const ns=ds.map(d=>{const b=document.createElement('button');b.className='rn';b.type='button';b.textContent=d.dataset.s;b.onclick=()=>pop(esc(d.querySelector('summary').textContent),esc(d.querySelector('p').textContent));rg.append(b);return b});
 let ang=0,sp=0,inR=false,onN=false;rg.onpointerenter=()=>inR=true;rg.onpointerleave=()=>inR=false;ns.forEach(b=>{b.onpointerenter=()=>onN=true;b.onpointerleave=()=>onN=false});
 let last=performance.now();(function f(t){requestAnimationFrame(f);const dt=Math.min(.05,(t-last)/1000);last=t;sp+=((!RM&&inR&&!onN?7:0)-sp)*Math.min(1,dt*2);ang+=sp*dt;const W=rg.clientWidth,Rr=W*.38;
  ns.forEach((b,i)=>{const a=(ang+i*360/n-90)*Math.PI/180;b.style.left=W/2+Rr*Math.cos(a)+'px';b.style.top=W/2+Rr*Math.sin(a)+'px'})})(last)}
if(new URLSearchParams(location.search).get('m')&&cal){document.querySelector('h1').textContent='Book a meeting';document.querySelector('.lead').textContent='Pick a free day and time. UK hours overlap with both the US East Coast and Europe.';document.querySelectorAll('.prog,.wrap>.small').forEach(e=>e.remove())}
/* scroll reveal and counters */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('in');const n=e.target.querySelector('[data-n]');if(n&&!RM){const to=+n.dataset.n,t0=performance.now();(function u(t){const p=Math.min(1,(t-t0)/1400);n.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(u)})(t0)}}),{threshold:.2});
document.querySelectorAll('.rv').forEach(e=>RM?e.classList.add('in'):io.observe(e));
/* what to expect: scroll-driven steps */
const ex=document.querySelector('#expect .steps');
if(ex){const li=[...ex.children],N=li.length,T=li.map(l=>[l.querySelector('b').textContent,l.querySelector('span').textContent]),run=document.createElement('div');run.className='xrun';
 run.innerHTML=`<div class="xstage"><div class="xrail" role="tablist">${T.map((t,i)=>`<button type="button" role="tab"><b>${i+1}</b>${esc(t[0])}</button>`).join('')}</div><div class="xcard" aria-live="polite"><div class="xn"></div><h3></h3><p></p><small></small></div></div>`;ex.replaceWith(run);
 const bs=[...run.querySelectorAll('.xrail button')],cd=run.querySelector('.xcard'),rail=run.querySelector('.xrail');let cur=-1;
 const set=i=>{if(i===cur)return;cur=i;bs.forEach((b,k)=>{b.classList.toggle('on',k===i);b.classList.toggle('done',k<i);b.setAttribute('aria-selected',k===i)});rail.style.setProperty('--f',i/(N-1));cd.classList.remove('sw');void cd.offsetWidth;cd.classList.add('sw');
  cd.querySelector('.xn').textContent=i+1;cd.querySelector('h3').textContent=T[i][0];cd.querySelector('p').textContent=T[i][1];cd.querySelector('small').textContent='Step '+(i+1)+' of '+N+(i<N-1?'. Keep scrolling for the next step.':'. That is the whole journey.')};
 const upd=()=>{const r=run.getBoundingClientRect(),p=Math.max(0,Math.min(.999,-r.top/Math.max(1,r.height-innerHeight*.8)));set(Math.floor(p*N))};
 bs.forEach((b,i)=>b.onclick=()=>{const r=run.getBoundingClientRect();scrollTo({top:scrollY+r.top+(i+.5)/N*(r.height-innerHeight*.8),behavior:RM?'auto':'smooth'})});
 addEventListener('scroll',upd,{passive:true});upd()}
if(document.getElementById('warp'))ld('warp.js');
if(document.getElementById('cyl'))ld('cyl.js');
})();
