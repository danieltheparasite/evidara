(()=>{const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,$=id=>document.getElementById(id),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const k=document.createElement('canvas');k.id='cl';k.setAttribute('aria-hidden','true');document.body.prepend(k);
const hex=h=>{h=h.replace('#','');return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]};
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const PALS={sky:{t:['#FBF6EA','#EDE9DA','#C6DBE8','#9DC3DA'],o:'#7FACC9'},lilac:{t:['#FFF4EE','#F6DCD8','#DDD0EC','#B9ADDC'],o:'#A194CC'},mint:{t:['#F8FBEF','#DEEDDF','#BCDCCD','#92C3B3'],o:'#76AD9C'},peach:{t:['#FFF7EA','#FCE2CD','#F4C6B6','#E5ABA0'],o:'#D6948A'}};
function genSprite(seed,style,pal,w,h){
 const R=rng(seed),n=8+(R()*5|0),base=h*.8,puffs=[];let i,x,y;
 for(i=0;i<n;i++){const t=(i+.5)/n,prof=Math.pow(Math.sin(Math.PI*t),.7),r=h*(.13+.27*prof*(.55+.65*R()));puffs.push({x:w*(.05+.9*t)+(R()-.5)*w*.04,y:base-r*(.7+.3*R()),r})}
 for(i=0;i<3;i++){const q=puffs[(1+R()*(n-2))|0];puffs.push({x:q.x+(R()-.5)*q.r,y:q.y-q.r*(.5+.5*R()),r:q.r*(.55+.3*R())})}
 const c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d'),img=cx.createImageData(w,h),d=img.data,mask=new Uint8Array(w*h),val=new Float32Array(w*h),tones=PALS[pal].t.map(hex),oc=hex(PALS[pal].o);
 for(y=0;y<h;y++)for(x=0;x<w;x++){let best=0,bi=-1;
  for(i=0;i<puffs.length;i++){const pf=puffs[i],v0=1-Math.hypot(x-pf.x,y-pf.y)/pf.r;if(v0>best){best=v0;bi=i}}
  const wob=Math.sin(x*.21)*1.2+Math.sin(x*.07+seed)*2;if(bi<0||y>base+wob)continue;
  const pp=puffs[bi],dy=(y-pp.y)/pp.r,dx=(x-pp.x)/pp.r;
  val[y*w+x]=.62-.42*dy-.18*dx+.25*Math.min(1,best*2.2)-.35*Math.pow(Math.max(0,(y-base*.55)/(base*.45)),1.6)+(R()-.5)*.06;mask[y*w+x]=1}
 for(y=0;y<h;y++)for(x=0;x<w;x++){const k=y*w+x;if(!mask[k])continue;
  const edge=x===0||y===0||x===w-1||y===h-1||!mask[k-1]||!mask[k+1]||!mask[k-w]||!mask[k+w];let col;
  if(edge)col=oc;else{const vv=cl(val[k],0,1)*3;let th;
   if(style===0)th=(BAY[((y>>1)&3)*4+((x>>1)&3)]+.5)/16;else if(style===1)th=(((y&3)+.5)/4)*.9+(R()<.05?.4:0);else th=.55*(BAY[(y&3)*4+(x&3)]+.5)/16+.45*R();
   const lo=Math.floor(vv),lvl=cl(lo+((vv-lo)>th?1:0),0,3);col=tones[3-lvl]}
  d[k*4]=col[0];d[k*4+1]=col[1];d[k*4+2]=col[2];d[k*4+3]=255}
 cx.putImageData(img,0,0);return{cv:c,mask,w,h}}
const CONF=[[1,'sky',150,76,3,.9,.05,.04,7],[0,'lilac',120,64,3,.6,.60,.34,5],[2,'sky',140,70,3,1,.30,.70,9],[0,'mint',110,58,2,.35,.86,.08,3],[1,'peach',130,66,3,.7,.02,.52,6],[2,'mint',150,74,3,.5,.74,.82,4],[0,'sky',160,78,3,.95,.46,.02,8],[1,'lilac',120,62,2,.4,.20,.88,3]];
const cc=$('cl'),cg=cc.getContext('2d'),clouds=[],mouse={x:-999,y:-999};let CW=0,CH=0,cdpr=1,hc=null;
function cloudInit(){CW=innerWidth;CH=innerHeight;cdpr=Math.min(2,devicePixelRatio||1);cc.width=Math.round(CW*cdpr);cc.height=Math.round(CH*cdpr);if(clouds.length)return;
 const small=CW<700;CONF.slice(0,small?5:8).forEach(([style,pal,w,h,px,depth,x,y,v],i)=>{const o={style,pal,px:small?Math.max(2,px-1):px,depth,v,w,h,x:x*CW,y:y*CH,ox:0,oy:0,hv:0,rect:null,seed:101+i*37};o.spr=genSprite(o.seed,style,pal,w,h);clouds.push(o)});clouds.sort((a,b)=>a.depth-b.depth)}
function cloudFrame(dt){cg.setTransform(1,0,0,1,0,0);cg.clearRect(0,0,cc.width,cc.height);cg.imageSmoothingEnabled=false;const sy=scrollY||0;
 clouds.forEach(c=>{const cw=c.spr.w*c.px,ch=c.spr.h*c.px;
  if(!RM){c.x+=c.v*dt*(.6+.4*c.depth);if(c.x>CW+20)c.x=-cw-20}
  const par=RM?0:sy*c.depth*.18,Hh=CH+ch,y=(((c.y-par+ch)%Hh)+Hh)%Hh-ch,bx=c.x+c.ox,by=y+c.oy;
  if(!RM){const dx=bx+cw/2-mouse.x,dy=by+ch/2-mouse.y,dist=Math.hypot(dx,dy),Rr=200+cw*.3;let tx=0,ty=0;
   if(dist<Rr&&dist>1){const f=Math.pow(1-dist/Rr,2)*90*c.depth;tx=dx/dist*f;ty=dy/dist*f}
   c.ox=lerp(c.ox,tx,1-Math.exp(-dt*3));c.oy=lerp(c.oy,ty,1-Math.exp(-dt*3))}
  c.hv=lerp(c.hv,hc===c?1:0,1-Math.exp(-dt*9));const sc=1+.07*c.hv,dw=cw*sc,dh=ch*sc,x0=bx-(dw-cw)/2,y0=by-(dh-ch)/2;
  c.rect={x:x0,y:y0,w:dw,h:dh};cg.globalAlpha=.5+.3*c.depth;const sp=Math.max(1,Math.round(c.px*cdpr*sc));
  cg.drawImage(c.spr.cv,Math.round(x0*cdpr),Math.round(y0*cdpr),c.spr.w*sp,c.spr.h*sp)});cg.globalAlpha=1}
function cloudAt(x,y){for(let i=clouds.length-1;i>=0;i--){const c=clouds[i],r=c.rect;if(!r)continue;
 if(x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h){const sx=Math.floor((x-r.x)/r.w*c.spr.w),sy=Math.floor((y-r.y)/r.h*c.spr.h);if(c.spr.mask[sy*c.spr.w+sx])return c}}return null}

addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});addEventListener('resize',cloudInit);cloudInit();
let last=performance.now();(function f(t){requestAnimationFrame(f);if(document.hidden)return;const dt=Math.min(.05,(t-last)/1000);last=t;cloudFrame(dt)})(last);
window.EVC={at:cloudAt,hot:x=>{hc=x}};
})();
