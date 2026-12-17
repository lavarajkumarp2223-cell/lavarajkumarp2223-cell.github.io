"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[280],{8899:(e,t,n)=>{n.r(t),n.d(t,{chromeFragment:()=>a,mountLavaScene:()=>s});var o=n(5269),i=n(9625);let r=`
varying vec3 vN;
varying vec2 st;
uniform vec3 weights;
uniform float clock;
const float PI = 3.14159265;
vec3 surface(float u, float v) {
  float a = u * 1.5 + 0.22 * sin(3.*u + clock*.6) + clock * .13;
  float b = v + 1.5*u;
  float w = .525 * cos(b);
  float h = .277 * sin(b) * (1. + .14*cos(4.*b));
  float r = 1.018 + .132 * sin(3.*u+clock*.3) + w*cos(a) - h*sin(a);
  float z = .31*cos(2.*u+.32*clock) + w*sin(a) + h*cos(a);
  vec3 orbit = vec3(r*cos(u),r*sin(u),z);
  float petal = cos(5.*u+clock*.44);
  r = .83 + .335*petal + .36*cos(v+.6*sin(5.*u));
  vec3 bloom = vec3(r*cos(u), r*sin(u), -.46*petal+.32*sin(v)+.1*cos(10.*u));
  float twist = 3.*u + clock*.41;
  r = .91 + .385*cos(twist) + (.25+.06*cos(v*4.))*cos(v);
  vec3 helix = vec3(r*cos(2.*u),r*sin(2.*u),.61*sin(twist)+.23*sin(v));
  return mat3(orbit,bloom,helix)*weights;
}
void main(){
  st=uv;
  #ifdef DEBRIS
    vN = normalMatrix * normal;
    vec3 p = position;
  #else
    float u = uv.x * 2.*PI;
    float v = uv.y * 2.*PI;
    vec3 p = surface(u,v);
    vec3 du = surface(u+.001,v)-surface(u-.001,v);
    vec3 dv = surface(u,v+.001)-surface(u,v-.001);
    vN = normalMatrix * normalize(cross(du,dv));
  #endif
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
}`,a=`
varying vec3 vN;
varying vec2 st;
uniform float clock;
uniform vec3 tint;
float glow(float d, float s){ return exp(-s*abs(d)); }
// Strips of light at different heights simulate a curved photographic light tent.
vec3 environment(vec3 r) {
  float y = r.y+.14*sin(4.*r.x+2.*r.z)+.08*r.z;
  float t = r.x-.5*r.y+.15*sin(6.*r.z);
  vec3 c = vec3(.023,.014,.059) + tint*.14*(r.z*.5+.5);
  c += tint*(.66*glow(y+.28,6.)+ .32*glow(y-.52,9.));
  c += vec3(.58,.69,1.) * smoothstep(.56,.69,y)*(.96-.37*r.x);
  c += vec3(.44,.21,1.)*glow(y-.56,20.);
  c += vec3(1.,.83,1.)*glow(y+.26,48.);
  c += vec3(1.,.28,.62)*glow(y+.31,32.)*(.55+.45*r.x);
  c += vec3(.38,.71,1.)*glow(t+.57,16.);
  c += vec3(.92,.94,1.)*glow(t+.64,70.);
  c += tint*glow(t-.52,10.);
  c += vec3(1.,.67,.92)*glow(t-.61,40.);
  c += vec3(.68,.51,1.)*glow(y+.88,10.);
  return c;
}
void main(){
  vec3 n = normalize(vN);
  if(n.z<0.) n=-n;
  vec3 V=vec3(0.,0.,1.);
  vec3 r=reflect(-V,n);
  float edge=pow(1.-n.z,3.);
  vec3 color=environment(r);
  vec3 inside=environment(refract(-V,n,.68)*vec3(1.,-1.,-1.));
  color+=inside*(.17+edge*.4);
  float line=(st.y+1.5*st.x)*6.283185;
  #ifndef DEBRIS
    float groove = sin(line*2.+.4*sin(st.x*12.566+clock*.36));
    float threads=sin(line*112.+sin(st.x*12.566)*3.);
    color += tint*.19*threads*glow(groove,3.)*(1.-smoothstep(.001,.006,fwidth(st.y)));
    color += vec3(.7,.7,1.) * glow(groove,130.);
    color += tint*.45 * glow(groove,13.);
  #endif
  color=mix(color,vec3(.85,.77,1.3),edge*.89);
  gl_FragColor = vec4(color,1.);
}`;function s(e,t){let n=new i.JeP({alpha:!0,antialias:!0,powerPreference:"low-power"}),s=n.domElement;s.className="lava-canvas",e.appendChild(s);let c=new o.Z58,l=new o.qUd(-2,2,2,-2,.01,20);l.position.z=6;let v=[new o.Q1f(.5,.24,1),new o.Q1f(.98,.28,.57),new o.Q1f(.08,.65,1)],d=[0,0,0];d[Number(t.dataset.form)]=1;let u={clock:{value:0},weights:{value:d},tint:{value:v[Number(t.dataset.form)].clone()}},f=new o.BKk({vertexShader:r,fragmentShader:a,side:o.$EB,uniforms:u}),m=new o.BKk({vertexShader:r,fragmentShader:a,uniforms:u,defines:{DEBRIS:1}}),p=new o.eaF(function(){let e=new o.LoY,t=[],n=[];for(let e=0;e<=288;e++)for(let o=0;o<=112;o++){t.push(e/288,o/112);let i=113*e+o;e&&o&&n.push(i-112-2,i-1,i,i-112-2,i,i-112-1)}return e.setAttribute("position",new o.THS(new Float32Array(1.5*t.length),3)),e.setAttribute("uv",new o.THS(new Float32Array(t),2)),e.setIndex(n),e}(),f);p.frustumCulled=!1,c.add(p);let h=new o.YJl,w=new o.WBB(1,0),g=[[-1.53,.66,.071],[1.6,.22,.047],[1.32,1.06,.09],[-1.19,-1.21,.046],[1.42,-.8,.116],[-.82,1.5,.043],[-1.62,-.4,.035],[1.5,.94,.022],[-1.41,.83,.021],[.95,-1.38,.03]];g.forEach(([e,t,n],i)=>{let r=new o.eaF(w,m);r.position.set(e,t,Math.sin(3*i)),r.scale.set(.8*n,1.45*n,n),h.add(r)}),c.add(h);let b=0,y=!0,x=!1,E=0,k=0,M=0,L=0,z=0,S=0,I=null,N=0,P=0,F=0,B=0,A=Number(t.dataset.form);function C(o){if(b=0,x||document.hidden||!y)return;let i=Math.min(.08,(o-E)/1e3);E=o,k+=i;let r=1-Math.exp(-(7*i)),a=Number(t.dataset.form);a!==A&&(B+=2*Math.PI,z=S=0,A=a),d.forEach((e,t)=>d[t]=e+((t===A)-e)*r*.68),u.tint.value.lerp(v[A],r),u.clock.value=k;let s=t.getBoundingClientRect();F+=(Math.min(1,Math.max(0,-s.top/s.height))-F)*r,p.rotation.x+=(.26+.2*Math.sin(.36*k)+.29*L+S+1.75*F-p.rotation.x)*r,p.rotation.y+=(-.35+.23*Math.cos(.3*k)+.43*M+z+2.7*F-p.rotation.y)*r,B*=1-.53*r,p.rotation.z=-.52+.094*k+B,p.position.y=.05*Math.sin(.84*k)-.53*F,p.scale.setScalar(1+.35*F),h.rotation.z=.047*k,h.children.forEach((e,t)=>{e.rotation.set(.5*k+t,.67*k,t+.18*k),e.position.y=g[t][1]+.076*Math.sin(k+t)}),n.render(c,l),e.dataset.ready="true",R()}function R(){b||x||!y||document.hidden||"true"===t.dataset.paused||(b=requestAnimationFrame(C))}function Y(){if("true"===t.dataset.paused)return;let o=e.clientWidth;n.setPixelRatio(Math.min(devicePixelRatio,1.65,1400/Math.max(o,1))),n.setSize(o,o,!1),R()}function _(e){e.pointerId===I?(z+=(e.clientX-N)*.012,S+=(e.clientY-P)*.012,N=e.clientX,P=e.clientY):"mouse"===e.pointerType&&(M=e.clientX/innerWidth*2-1,L=e.clientY/innerHeight*2-1)}function D(e){e.isPrimary&&0===e.button&&(I=e.pointerId,N=e.clientX,P=e.clientY,s.setPointerCapture(I))}function V(){I=null,M=L=0}function X(t){t.preventDefault(),x=!0,delete e.dataset.ready}function H(){x=!1,R()}let O=new ResizeObserver(Y),Q=new IntersectionObserver(([e])=>{y=e.isIntersecting,R()}),T=new MutationObserver(()=>{"true"===t.dataset.paused?(cancelAnimationFrame(b),b=0):Y()});return T.observe(t,{attributes:!0,attributeFilter:["data-paused"]}),O.observe(e),Q.observe(t),t.addEventListener("pointermove",_),t.addEventListener("pointerleave",V),s.addEventListener("pointerdown",D),s.addEventListener("lostpointercapture",V),s.addEventListener("webglcontextlost",X),s.addEventListener("webglcontextrestored",H),document.addEventListener("visibilitychange",R),Y(),{dispose(){x=!0,cancelAnimationFrame(b),Q.disconnect(),T.disconnect(),O.disconnect(),t.removeEventListener("pointermove",_),t.removeEventListener("pointerleave",V),s.removeEventListener("pointerdown",D),s.removeEventListener("lostpointercapture",V),s.removeEventListener("webglcontextlost",X),s.removeEventListener("webglcontextrestored",H),document.removeEventListener("visibilitychange",R),p.geometry.dispose(),w.dispose(),f.dispose(),m.dispose(),n.dispose(),s.remove(),delete e.dataset.ready}}}}}]);