(()=>{
const c=document.createElement('canvas');c.id='lq';c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:-1;display:block';document.body.prepend(c);
const gl=c.getContext('webgl',{antialias:false,alpha:false});if(!gl){c.remove();return}
const fs=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.+3.7;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r.y*1.3;float T=t*.045;
vec2 q=vec2(fbm(uv+T),fbm(uv+vec2(5.2,1.3)-T));
vec2 w=vec2(fbm(uv+3.*q+vec2(1.7,9.2)+T*1.5),fbm(uv+3.*q+vec2(8.3,2.8)-T*1.2));
float f=fbm(uv+3.*w);
vec3 c=mix(vec3(.965,.980,.925),vec3(.86,.93,.76),smoothstep(.25,.75,f));
c=mix(c,vec3(.80,.89,.96),smoothstep(.4,.85,q.x)*.65);
c=mix(c,vec3(.88,.94,.98),smoothstep(.45,.9,w.y)*.6);
c=mix(c,vec3(.88,.94,.78),smoothstep(.5,.95,f*q.y*2.)*.45);
gl_FragColor=vec4(c,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);
if(!gl.getProgramParameter(p,gl.LINK_STATUS)){c.remove();return}
gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const a=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
const ur=gl.getUniformLocation(p,'r'),ut=gl.getUniformLocation(p,'t'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function rs(){c.width=Math.max(2,innerWidth*.5|0);c.height=Math.max(2,innerHeight*.5|0);gl.viewport(0,0,c.width,c.height);gl.uniform2f(ur,c.width,c.height)}
addEventListener('resize',rs);rs();
function f(ms){if(!document.hidden){gl.uniform1f(ut,RM?8:ms/1000+8);gl.drawArrays(gl.TRIANGLES,0,3)}if(!RM)requestAnimationFrame(f)}
requestAnimationFrame(f);
})();
