/* Questions: pick a topic or search, one answer at a time. */
(()=>{
const box=document.querySelector('.fa'),qs=[...box.querySelectorAll('.q')],tabs=[...document.querySelectorAll('.ft button')],find=document.getElementById('fq'),none=document.getElementById('none'),wide=matchMedia('(min-width:800px)');
const open=q=>qs.forEach(x=>{const on=x===q;x.setAttribute('aria-expanded',on);x.nextElementSibling.hidden=!on});
function show(list){qs.forEach(q=>q.hidden=!list.includes(q));none.hidden=list.length>0;open(wide.matches?list[0]:null)}
function topic(t){find.value='';box.classList.remove('s');tabs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));show(qs.filter(q=>q.dataset.t===t))}
tabs.forEach(b=>b.onclick=()=>topic(b.dataset.t));
qs.forEach(q=>q.onclick=()=>open(q.getAttribute('aria-expanded')==='true'&&(!wide.matches||box.classList.contains('s'))?null:q));
find.oninput=()=>{const v=find.value.trim().toLowerCase();if(!v)return topic('0');box.classList.add('s');tabs.forEach(b=>b.setAttribute('aria-pressed',false));show(qs.filter(q=>(q.textContent+q.nextElementSibling.textContent).toLowerCase().includes(v)));open(null)};
topic('0');
})();
