/* Textured B-DNA, ray marched in one WebGL shader. Engraved holographic foil appears only under the pointer. */
(()=>{
const box=document.getElementById('specimen'),cv=box.querySelector('canvas'),gl=cv.getContext('webgl',{premultipliedAlpha:true,antialias:false});
if(!gl){box.classList.add('nogl');return}
const FS=`precision highp float;uniform vec2 res,mouse,tail;uniform float ph,hov;
const float R=1.,K=1.5,G=2.5,S=.42;
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float nz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 obj(vec3 p){float c=cos(ph),s=sin(ph);return vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c);}
vec2 at(float a){return R*vec2(sin(a),cos(a));}
float strand(vec3 p,float a){vec2 e=vec2(sin(a),cos(a));return length(vec2(dot(p.xz,e)-R,dot(p.xz,vec2(e.y,-e.x))*.55))-.17;}
float map(vec3 p){float a=p.y*K+ph;float d=min(strand(p,a),strand(p,a+G))*.8;
 float y=(floor(p.y/S)+.5)*S,b=y*K+ph;vec2 A=at(b),B=at(b+G),ab=B-A;float h=dot(p.xz-A,ab)/dot(ab,ab);h=h<.5?clamp(h,0.,.45):clamp(h,.55,1.);
 d=min(d,length(vec3(p.xz-A-ab*h,p.y-y))-.085);
 if(d<.09){vec3 q=obj(p);d+=(nz(q*8.)-.5)*.03+(nz(q*19.)-.5)*.011-smoothstep(.7,.9,nz(q*13.+7.))*-.014;}
 return d;}
void main(){vec2 uv=(gl_FragCoord.xy*2.-res)/res.y;
 mat2 tl=mat2(.98,.2,-.2,.98);vec3 ro=vec3(0,0,7),rd=normalize(vec3(uv,-2.));ro.xy=tl*ro.xy;rd.xy=tl*rd.xy;
 float a=dot(rd.xz,rd.xz),b=dot(ro.xz,rd.xz),c=dot(ro.xz,ro.xz)-1.75,k=b*b-a*c;if(k<0.){gl_FragColor=vec4(0);return;}
 float s=(-b-sqrt(k))/a,end=(-b+sqrt(k))/a,hit=0.,near=1.;vec3 p;
 for(int i=0;i<120;i++){p=ro+rd*s;float d=map(p);near=min(near,d);if(d<.003){hit=1.;break;}s+=d*.7;if(s>end)break;}
 float fade=smoothstep(1.,.72,abs(uv.y));
 if(hit<.5){float o=(1.-smoothstep(.003,.012,near))*.6*fade;gl_FragColor=vec4(vec3(.16,.19,.19)*o,o);return;}
 vec2 e=vec2(.005,-.005);vec3 n=normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));
 vec3 q=obj(p),L=normalize(vec3(-.65,.55,.6));
 float g=nz(q*38.),dif=max(dot(n,L),0.),f=1.-max(dot(n,-rd),0.),sp=pow(max(dot(reflect(rd,n),L),0.),18.);
 float v=.12+.82*pow(dif,.8)+.16*(n.y*.5+.5)+sp*.5-pow(f,2.5)*.45+(g-.5)*.2-smoothstep(.62,.85,nz(q*17.))*.14;
 vec3 col=vec3(smoothstep(.02,1.05,v))*vec3(.975,.99,.99);
 vec2 pa=uv-tail,ba=mouse-tail;float seg=length(pa-ba*clamp(dot(pa,ba)/max(dot(ba,ba),1e-4),0.,1.));
 float m=hov*(1.-smoothstep(.2,.42,seg+(nz(q*5.)-.5)*.16));
 if(m>0.){
  float line=smoothstep(.25,.85,sin(q.y*105.+nz(q*6.)*11.+n.x*4.)*.5+.5+(g-.5)*.7);
  vec3 foil=vec3(.025,.028,.04)+vec3(.78,.8,.84)*line*(.12+.75*dif+sp);
  float hue=f*.9+n.x*.35+n.y*.25+nz(q*2.)*.8+dot(uv-mouse,vec2(1.7,1.3));
  vec3 rb=clamp(abs(fract(hue+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);
  float band=smoothstep(.34,.82,f*.75+nz(q*3.4+3.)*.85-.12);
  foil+=rb*band*(.45+.75*line);
  col=mix(col,foil,m);}
 col=mix(col,vec3(.93,.95,.95),smoothstep(7.2,9.2,s)*.5*(1.-m*.6));
 gl_FragColor=vec4(col*fade,fade);}`;
const sh=(type,src)=>{const o=gl.createShader(type);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},pg=gl.createProgram();
gl.attachShader(pg,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pg);
if(!gl.getProgramParameter(pg,gl.LINK_STATUS)){box.classList.add('nogl');return}
gl.useProgram(pg);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pg,n),ur=U('res'),um=U('mouse'),ul=U('tail'),up=U('ph'),uh=U('hov');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let on=false,hov=0,spin=0,vel=0,drag=null,tx=0,ty=0,mx=0,my=0,lx=0,ly=0,seen=true,last=0,auto=0,raf=0;
function size(){const d=Math.min(devicePixelRatio||1,innerWidth<700?1:1.4);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(ur,cv.width,cv.height);wake()}
function frame(ms){raf=0;const dt=Math.min(.05,(ms-last)/1000);last=ms;if(!calm)auto+=dt*.28;if(drag===null){spin+=vel;vel*=.94}
 hov+=((on?1:0)-hov)*(calm?1:.1);mx+=(tx-mx)*(calm?1:.3);my+=(ty-my)*(calm?1:.3);lx+=(mx-lx)*(calm?1:.09);ly+=(my-ly)*(calm?1:.09);
 gl.uniform1f(up,auto+spin+scrollY*.003);gl.uniform1f(uh,hov);gl.uniform2f(um,mx,my);gl.uniform2f(ul,lx,ly);gl.drawArrays(gl.TRIANGLES,0,3);
 if(!calm)wake()}
function wake(){if(!raf&&seen&&!document.hidden)raf=requestAnimationFrame(frame)}
const aim=e=>{const r=cv.getBoundingClientRect();tx=((e.clientX-r.left)*2-r.width)/r.height;ty=(r.height-(e.clientY-r.top)*2)/r.height};
const foil=v=>{if(v&&hov<.05){mx=lx=tx;my=ly=ty}on=v;wake()};
box.addEventListener('pointerenter',e=>{aim(e);foil(true)});
box.addEventListener('pointerleave',()=>{if(drag===null)foil(false)});
box.addEventListener('pointerdown',e=>{aim(e);foil(true);drag=e.clientX;box.setPointerCapture(e.pointerId)});
box.addEventListener('pointermove',e=>{aim(e);if(drag!==null){vel=Math.max(-.05,Math.min(.05,(e.clientX-drag)*.01));spin+=vel;drag=e.clientX}wake()});
['pointerup','pointercancel'].forEach(n=>box.addEventListener(n,e=>{drag=null;if(e.pointerType!=='mouse')foil(false)}));
box.addEventListener('focus',()=>{if(box.matches(':focus-visible'))foil(true)});box.addEventListener('blur',()=>foil(false));
box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')vel=-.08;if(e.key==='ArrowRight')vel=.08;wake()});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()}).observe(box);
document.addEventListener('visibilitychange',wake);new ResizeObserver(size).observe(cv);
})();
