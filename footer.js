/* Frosted glass staircase footer, shared by every page */
(()=>{
const steps=[['For patients','patients.html',[['Why take part','#why'],['What to expect','#expect'],['Current trials','#trials'],['Questions','#faq']]],
['For sponsors and CROs','sponsors.html',[['What we run','#studies'],['Quality','#quality'],['Trial delivery','#delivery'],['Book a meeting','#book']]],
['Our team','team.html',[['Meet the team','#meet'],['GP practices','#gp']]]];
const html=steps.map(([h,u,l])=>`<div class="step"><a class="sh" href="${u}">${h}</a>${l.map(([n,a])=>`<a href="${u}${a}">${n}</a>`).join('')}</div>`).join('');
document.body.insertAdjacentHTML('beforeend',`<footer class="stairs"><nav aria-label="Footer">${html}<div class="step"><a class="sh" href="register.html">Take part</a><a href="trials.html">See current trials</a><a href="register.html">Register your interest</a><a href="#">Back to top</a></div></nav><div class="base"><img src="images/wordmark.svg" alt="EVIDARA" loading="lazy"><p>This site gives general information and does not replace advice from your own doctor.</p></div></footer>`);
const f=document.querySelector('.stairs');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){f.classList.add('wait');
 new IntersectionObserver(([e])=>{if(e.intersectionRatio>=.2)f.classList.add('grow');else if(!e.isIntersecting)f.classList.remove('grow')},{threshold:[0,.2]}).observe(f)}
})();
