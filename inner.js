/* Highlights the section being read in each index, with no clicks needed. */
(()=>{
const navs=[...document.querySelectorAll('[data-spy]')].map(n=>({n,links:[...n.children]}));
let raf=0;
const run=()=>{raf=0;navs.forEach(({n,links})=>{let on=links[0];links.forEach(a=>{const t=document.querySelector(a.hash);if(!t.hidden&&t.getBoundingClientRect().top<innerHeight*.45)on=a});
 if(on.classList.contains('on'))return;links.forEach(a=>a.classList.toggle('on',a===on));
 n.scrollTo({left:on.offsetLeft-n.clientWidth/2+on.offsetWidth/2,behavior:'smooth'})})};
addEventListener('scroll',()=>{raf=raf||requestAnimationFrame(run)},{passive:true});run();
})();
