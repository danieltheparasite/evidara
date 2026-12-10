/* Our team page. Add, edit or reorder people in TEAM below. Set photo to an image path to replace the initials placeholder. */
(()=>{
const TEAM=[
{name:'Cris Cotoi',photo:'images/cris-cotoi.webp',roles:['Chief Executive Officer','Clinical Research Associate','Registered Nurse','Study Coordinator'],
 bio:"Cris combines nursing experience with expertise in clinical research and sponsor-side monitoring. As CEO and CoFounder, he leads the research site's strategy and operations, including study start-up, sponsor and CRO relationships, feasibility and business development. He also supports study coordination and participant care. His work is guided by patient safety, scientific integrity and operational excellence, with a focus on delivering high-quality, compliant research."},
{name:'Manuel Francis',photo:'images/manuel-francis.webp',roles:['Creative Director','Registered Nurse','Participant Recruitment & Social Media','Business Development & Sponsor Relations'],
 bio:"Manuel combines clinical nursing experience with creative direction, communications and business development. He helps shape how studies are presented, supports participant recruitment and builds awareness of research opportunities through engaging social media. He also contributes to identifying potential sponsors, presenting the site's capabilities and coordinating sponsor relationships. His focus is on clear communication and building strong connections between participants, research teams and industry partners."},
{name:'Daniel Robinson',photo:'images/daniel-robinson.webp',roles:['Computer Science Engineer','Website & Digital Administration','Data Coordination & GDPR Support','Newsletter & Social Media'],
 bio:"Daniel supports the organisation's website, digital administration and communications. He develops and maintains the website, manages data responsibly with GDPR requirements in mind, and coordinates newsletters and social media. Through social media, he shares updates on developments in relevant research fields, raises awareness of research opportunities and encourages community engagement."},
{name:'Kira Prechtl',photo:'images/kira-prechtl.webp',roles:['Research Nurse','Registered Nurse','Patient Coordinator','VR Therapist','Doula','Clinical Research Operations & Quality Coordinator'],
 bio:"Kira brings together nursing, patient coordination, VR therapy and doula experience. She supports participants with care and clear communication, while helping the team follow study protocols and maintain consistent processes. Her compassionate, organised approach helps create a welcoming research environment where participants feel informed and supported throughout their research journey."}];
const esc=EV.esc,grid=document.getElementById('team-grid');
const shot=p=>p.photo?`<img class="shot" src="${esc(p.photo)}" alt="Portrait of ${esc(p.name)}" width="640" height="800" loading="lazy">`:`<span class="shot ph" role="img" aria-label="No photo yet, initials ${esc(p.initials||'')}">${esc(p.initials||p.name.split(' ').map(w=>w[0]).join(''))}</span>`;
const tags=p=>p.roles.map(r=>`<span class="role">${esc(r)}</span>`).join('');
grid.innerHTML=TEAM.map((p,i)=>`<li class="mc rv"><button type="button" class="mcard" data-i="${i}" aria-haspopup="dialog" aria-expanded="false">${shot(p)}<span class="nm">${esc(p.name)}</span><span class="roles">${tags(p)}</span><span class="rd">Read bio</span></button></li>`).join('');
document.querySelectorAll('.mc.rv').forEach(e=>e.classList.add('in'));
const dlg=document.createElement('dialog');dlg.className='bio';dlg.setAttribute('aria-labelledby','bio-t');
dlg.innerHTML='<button type="button" class="bio-x" aria-label="Close">&times;</button><div class="bio-in"></div>';document.body.append(dlg);
const box=dlg.querySelector('.bio-in');let opener=null;
grid.addEventListener('click',e=>{const b=e.target.closest('.mcard');if(!b)return;const p=TEAM[b.dataset.i];opener=b;
 box.innerHTML=`${shot(p)}<div><h2 id="bio-t">${esc(p.name)}</h2><div class="roles">${tags(p)}</div><p>${esc(p.bio)}</p></div>`;
 b.setAttribute('aria-expanded','true');document.documentElement.style.overflow='hidden';dlg.showModal()});
dlg.querySelector('.bio-x').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener('close',()=>{document.documentElement.style.overflow='';if(opener){opener.setAttribute('aria-expanded','false');opener.focus()}});
})();
