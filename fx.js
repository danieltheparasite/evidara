/* nav glide, and the holographic light that follows the pointer on buttons */
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nav=document.querySelector('.top nav');
if(nav){const pill=document.createElement('i');pill.className='glide';nav.prepend(pill);
 nav.querySelectorAll('a:not(.cta):not([aria-current])').forEach(a=>{const go=()=>Object.assign(pill.style,{left:a.offsetLeft+'px',top:a.offsetTop+'px',width:a.offsetWidth+'px',height:a.offsetHeight+'px',opacity:1});a.addEventListener('pointerenter',go);a.addEventListener('focus',go);a.addEventListener('blur',()=>pill.style.opacity=0)});
 nav.addEventListener('pointerleave',()=>pill.style.opacity=0)}
/* buttons: the holographic light follows the pointer. CSS eases it toward the pointer, so it glides rather than snaps. */
{const LIT='.btn,.sld,.doors a';let raf=0,tgt=null,px=50,py=50;
 const aim=e=>{const b=e.target.closest&&e.target.closest(LIT);if(!b)return;const r=b.getBoundingClientRect();if(!r.width||!r.height)return;
  tgt=b;px=Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100));py=Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100));
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;tgt.style.setProperty('--px',px.toFixed(1)+'%');tgt.style.setProperty('--py',py.toFixed(1)+'%')})};
 ['pointerover','pointermove','pointerdown'].forEach(n=>document.addEventListener(n,aim,{passive:true}))}
})();
