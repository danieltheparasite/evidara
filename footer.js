/* Frosted glass staircase footer, shared by every page */
(()=>{
const steps=[['For patients','patients.html',[['Why take part','#why'],['What to expect','#expect'],['Current trials','#trials'],['Questions','#faq']]],
['For sponsors and CROs','sponsors.html',[['What we run','#studies'],['Quality','#quality'],['Trial delivery','#delivery'],['Book a meeting','#book']]],
['Our team','team.html',[['Meet the team','#meet'],['GP practices','#gp']]]];
const html=steps.map(([h,u,l])=>`<div class="step"><a class="sh" href="${u}">${h}</a>${l.map(([n,a])=>`<a href="${u}${a}">${n}</a>`).join('')}</div>`).join('');
document.body.insertAdjacentHTML('beforeend',`<footer class="stairs"><nav aria-label="Footer">${html}<div class="step"><a class="sh" href="specialise.html">About Evidara</a><a href="specialise.html">What we specialise in</a><a href="partners.html">Credibility and our partners</a><a href="media.html">Media and press</a><a href="blogs.html">Blogs</a></div><div class="step"><a class="sh" href="register.html">Take part</a><a href="trials.html">See current trials</a><a href="register.html">Register your interest</a><a href="#">Back to top</a></div></nav><div class="base"><img src="images/wordmark.svg" alt="EVIDARA" loading="lazy"><p>This site gives general information and does not replace advice from your own doctor.</p><nav class="legal" aria-label="Legal and contact"><a href="privacy.html">Privacy notice</a><a href="cookies.html">Cookies</a><a href="accessibility.html">Accessibility</a><a href="contact.html">Contact</a></nav></div></footer>`);
const f=document.querySelector('.stairs');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){f.classList.add('wait');
 new IntersectionObserver(([e])=>{if(e.intersectionRatio>=.2)f.classList.add('grow');else if(!e.isIntersecting)f.classList.remove('grow')},{threshold:[0,.2]}).observe(f)}
})();
/* Contact and company details. Fill these in once: every highlighted placeholder updates. */
(()=>{
const INFO={email:'',phone:'',address:'',legal:'',ico:'',providers:''};
document.querySelectorAll('[data-info]').forEach(e=>{const k=e.dataset.info,v=INFO[k];if(!v)return;const n=document.createElement(k==='email'?'a':'span');n.textContent=v;if(k==='email')n.href='mailto:'+v;e.replaceWith(n)});
})();
/* "More" menu in the header, on every page */
(()=>{
const top=document.querySelector('.top'),cta=top&&top.querySelector('nav .cta');if(!cta)return;
const here=location.pathname.split('/').pop();
const list=[['specialise.html','What we specialise in'],['partners.html','Credibility and our partners'],['media.html','Media and press'],['blogs.html','Blogs'],['contact.html','Contact']];
const b=document.createElement('button');b.type='button';b.className='more-b';b.textContent='More';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','more-m');
const m=document.createElement('div');m.id='more-m';m.className='more-m';m.hidden=true;
m.innerHTML=list.map(([h,l])=>`<a href="${h}"${h===here?' aria-current="page"':''}>${l}</a>`).join('');
if(list.some(([h])=>h===here))b.classList.add('here');
cta.before(b);b.after(m);
const set=o=>{m.hidden=!o;b.setAttribute('aria-expanded',o)};
b.onclick=()=>set(m.hidden);
document.addEventListener('click',e=>{if(e.target!==b&&!m.contains(e.target))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){set(false);b.focus()}});
})();
