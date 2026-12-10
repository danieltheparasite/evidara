/* The patient steps fill in as you scroll. Buttons no longer jump or burst: their feedback is the calm holographic hover in style.css. */
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ol=document.querySelector('.steps');
if(ol){const fill=()=>{const r=ol.getBoundingClientRect(),p=calm?1:Math.max(0,Math.min(1,(innerHeight*.62-r.top)/r.height));ol.style.setProperty('--p',p);[...ol.children].forEach(li=>li.classList.toggle('on',p>0&&li.offsetTop<=p*r.height))};addEventListener('scroll',fill,{passive:true});fill()}
})();
