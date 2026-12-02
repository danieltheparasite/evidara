(()=>{
const {mesh,MESH,pop,esc,RM}=EV,cy=document.getElementById('cyl');let cs=[...cy.children];if(cs.length<10)cs=cs.concat(cs.map(c=>c.cloneNode(true)));const n=cs.length,ring=document.createElement('div');ring.className='cring';
cs.forEach((c,i)=>{c.style.background=['#EAF3D6','#DDEEF8','#D9EAB8','#EFF7FC'][i%4];c.insertAdjacentHTML('afterbegin',EV.icon(['clipboard','calendar','shield','helix','calendar','shield','vial'][i%7]));c.style.animationDelay=i*.08+'s';ring.append(c)});cy.append(ring);
let rot=0,vel=0,drag=false,sx=0,moved=0,hov=false,Rd=250;
const lay=()=>{Rd=Math.round((cs[0].offsetWidth+36)/2/Math.tan(Math.PI/n));cs.forEach((c,i)=>c.style.transform=`rotateY(${i*360/n}deg) translateZ(${Rd}px)`)};lay();addEventListener('resize',lay);
cy.onpointerdown=e=>{drag=true;sx=e.clientX;moved=0;vel=0};
addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-sx;sx=e.clientX;moved+=Math.abs(d);rot+=d*.3;vel=d*.3*60});
addEventListener('pointerup',e=>{if(!drag)return;drag=false;if(moved<6){const c=e.target.closest&&e.target.closest('.ca');if(c)pop(esc(c.querySelector('h3').textContent),esc(c.dataset.more),c.dataset.bg)}});
cy.onpointerenter=()=>hov=true;cy.onpointerleave=()=>hov=false;
cy.onkeydown=e=>{if(e.key=='ArrowRight')vel=-140;if(e.key=='ArrowLeft')vel=140};
let ly=scrollY;addEventListener('scroll',()=>{rot-=(scrollY-ly)*.22;ly=scrollY},{passive:true});
let last=performance.now();(function f(t){requestAnimationFrame(f);const dt=Math.min(.05,(t-last)/1000);last=t;
 if(!drag){vel+=((RM||hov?0:-8)-vel)*Math.min(1,dt*2.5);rot+=vel*dt}
 ring.style.transform=`translateZ(${-Rd}px) rotateY(${rot}deg)`})(last);
})();
