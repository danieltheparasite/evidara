/* Slide to confirm: vanilla port of slide-confirm.tsx. The real button or link stays in the page and is clicked on commit. */
(()=>{
document.querySelectorAll('[data-slide],form .btn,.grid .card .btn,#go').forEach(src=>{
 const label=src.dataset.slide||'Slide to '+(src.id==='go'?'request my call':src.closest('form')?'continue':'register interest');
 const el=document.createElement('div');el.className='sld';
 el.innerHTML=`<i class="sld-wash"></i><span class="sld-say">${label}</span><button type="button" class="sld-grip" aria-label="${label}. Press Enter to confirm"><span class="sld-arrow" aria-hidden="true">&#8594;</span><span class="sld-done" aria-hidden="true">&#10003; Confirmed</span></button>`;
 src.style.display='none';src.after(el);
 const g=el.querySelector('.sld-grip'),wash=el.querySelector('.sld-wash'),say=el.querySelector('.sld-say');
 let x=0,start=null,busy=false;
 const travel=()=>el.clientWidth-56;
 const set=v=>{x=v;g.style.transform=`translateX(${v}px)`;wash.style.width=v+48+'px';say.style.opacity=Math.max(0,1-v/(travel()*.55))};
 const reset=()=>{el.classList.remove('done','drag');g.style.width='';g.style.left='';set(0);busy=false};
 const commit=()=>{if(busy)return;busy=true;el.dispatchEvent(new CustomEvent('evpop',{bubbles:true}));el.classList.remove('drag');el.classList.add('done');g.style.transform='translateX(0)';g.style.left='4px';g.style.width='calc(100% - 8px)';
  setTimeout(()=>{src.click();setTimeout(reset,900)},650)};
 let moved=false;
 g.addEventListener('pointerdown',e=>{if(busy)return;moved=false;start=e.clientX-x;el.classList.add('drag');
  const move=ev=>(moved=moved||Math.abs(ev.clientX-start)>4,set(Math.max(0,Math.min(travel(),ev.clientX-start))));
  const up=ev=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);el.classList.remove('drag');
   if(ev.type==='pointerup'&&x>=travel()-1){g.style.transition='none';g.style.left=4+x+'px';g.style.transform='translateX(0)';void g.offsetWidth;g.style.transition='';commit()}else set(0)};
  addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
 g.addEventListener('click',e=>{if(e.detail===0||!moved)commit()});
});
})();
