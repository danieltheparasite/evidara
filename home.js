/* Home page: foil reveal on the headline, glow on the three paths, and the handwritten note. */
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const h=document.querySelector('.hx h1');h.dataset.t=h.textContent;
const aim=e=>{const r=h.getBoundingClientRect();h.style.setProperty('--x',e.clientX-r.left+'px');h.style.setProperty('--y',e.clientY-r.top+'px');h.classList.add('foiling')};
h.addEventListener('pointermove',aim);h.addEventListener('pointerdown',aim);
['pointerleave','pointercancel'].forEach(n=>h.addEventListener(n,()=>h.classList.remove('foiling')));
/* the light on the three doors follows the pointer through site.js */

const TX=['We are Evidara.','A clinical trials research company that cares about the data and, most importantly, about the people who make it possible.','A trial is a long run of ordinary days. A clinic visit, a diary entry, a question asked twice. We plan each one so that every person knows what is happening and why, can ask anything, and can stop whenever they choose.','Good evidence starts with care.'];
const L=document.getElementById('letter'),sheet=L.parentNode;
let lines=[],total=1,shown=0,goal=0,raf=0,width=0;
function build(){
 L.textContent='';lines=[];total=0;width=L.clientWidth;
 TX.forEach((t,pi)=>{const p=document.createElement('p');if(!pi)p.className='hello';
  const spans=t.split(' ').map(w=>{const s=document.createElement('span');s.textContent=w;p.append(s,' ');return s});L.append(p);
  const rows=[];let top;spans.forEach(s=>{if(top===undefined||Math.abs(s.offsetTop-top)>12){rows.push([]);top=s.offsetTop}rows[rows.length-1].push(s.textContent)});
  p.textContent='';
  rows.forEach(words=>{const el=document.createElement('span');el.className='ln';el.textContent=words.join(' ');
   el.style.rotate=(Math.random()*.7-.35)+'deg';el.style.marginLeft=Math.random()*7+'px';p.append(el);
   const w=el.getBoundingClientRect().width+4;lines.push({el,w});total+=w+60})});
 paint();
}
function paint(){let left=shown*total;
 lines.forEach(l=>{const x=Math.min(l.w,left);l.el.style.clipPath=x>=l.w?'none':x<=0?'inset(0 100% 0 0)':`inset(-40% calc(100% - ${x}px) -40% -14px)`;left-=l.w+60});
 sheet.classList.toggle('done',shown>.97)}
function step(){shown+=(goal-shown)*.14;if(goal-shown<.002)shown=goal;paint();raf=shown<goal?requestAnimationFrame(step):0}
/* the ink follows the scroll: a line is written as it rises past the lower part of the screen */
function scrolled(){const r=L.getBoundingClientRect();goal=Math.max(goal,Math.min(1,(innerHeight*.85-r.top)/r.height));if(!raf&&goal>shown)raf=requestAnimationFrame(step)}
Promise.race([Promise.all([document.fonts.load('24px "Nothing You Could Do"'),document.fonts.load('40px "Homemade Apple"')]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}).then(()=>{
 if(calm)shown=goal=1;
 build();scrolled();addEventListener('scroll',scrolled,{passive:true});
 addEventListener('resize',()=>{if(L.clientWidth!==width)build();scrolled()});
});
})();
