"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[280,796],{6796:(e,t,n)=>{n.r(t),n.d(t,{mountObject:()=>u});var o=n(5269),i=n(9625);let a=new o.Pq0;function r(e,t,n,o,i,r){let s=2*Math.PI*i/4,l=Math.max(r-2*i,0),c=Math.PI/4;a.copy(t),a[o]=0,a.normalize();let d=.5*s/(s+l),v=1-a.angleTo(e)/c;return 1===Math.sign(a[n])?v*d:l/(s+l)+d+d*(1-v)}class s extends o.iNn{constructor(e=1,t=1,n=1,i=2,a=.1){let s=2*i+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:a},1===s)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new o.Pq0,d=new o.Pq0,v=new o.Pq0(e,t,n).divideScalar(2).subScalar(a),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,w=new o.Pq0,p=.5/s;for(let o=0,i=0;o<u.length;o+=3,i+=2)switch(c.fromArray(u,o),d.copy(c),d.x-=Math.sign(d.x)*p,d.y-=Math.sign(d.y)*p,d.z-=Math.sign(d.z)*p,d.normalize(),u[o+0]=v.x*Math.sign(c.x)+d.x*a,u[o+1]=v.y*Math.sign(c.y)+d.y*a,u[o+2]=v.z*Math.sign(c.z)+d.z*a,h[o+0]=d.x,h[o+1]=d.y,h[o+2]=d.z,Math.floor(o/m)){case 0:w.set(1,0,0),f[i+0]=r(w,d,"z","y",a,n),f[i+1]=1-r(w,d,"y","z",a,t);break;case 1:w.set(-1,0,0),f[i+0]=1-r(w,d,"z","y",a,n),f[i+1]=1-r(w,d,"y","z",a,t);break;case 2:w.set(0,1,0),f[i+0]=1-r(w,d,"x","z",a,e),f[i+1]=r(w,d,"z","x",a,n);break;case 3:w.set(0,-1,0),f[i+0]=1-r(w,d,"x","z",a,e),f[i+1]=1-r(w,d,"z","x",a,n);break;case 4:w.set(0,0,1),f[i+0]=1-r(w,d,"x","y",a,e),f[i+1]=1-r(w,d,"y","x",a,t);break;case 5:w.set(0,0,-1),f[i+0]=r(w,d,"x","y",a,e),f[i+1]=1-r(w,d,"y","x",a,t)}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}}var l=n(8899);let c=2*Math.PI;function d(e=.45,t=.23,n=1){return new o.BKk({defines:{DEBRIS:1},uniforms:{tint:{value:new o.Q1f(e,t,n)}},side:o.$EB,vertexShader:`varying vec3 vN;
      varying vec2 st;
      void main(){ vN=normalMatrix*normal; st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:l.chromeFragment})}function v(e,t,n,i){let a=new o.YJl,r=document.createElement("canvas");r.width=r.height=256;let l=r.getContext("2d");l.fillStyle=n,l.beginPath(),l.roundRect(0,0,256,44),l.fill(),l.fillStyle=t,l.textAlign="center",l.textBaseline="middle",l.font="bold 142px Arial",l.fillText(e,128,136);let c=new o.GOR(r);c.colorSpace=o.er$;let d=new o.eaF(new o.bdM(.75,.75),new o.V9B({map:c,alphaTest:.5}));return d.position.z=.102,a.add(new o.eaF(new s(.835,.835,.2,5,.086),i),d),a}function u(e,t){let n=new i.JeP({alpha:!0,antialias:!0,powerPreference:"low-power"}),a=new o.Z58,r=new o.YJl;a.add(r);let u=new o.qUd(-3.2,3.2,3.2,-3.2,.01,30);u.position.z=10;let h=d(),f="portrait"!==t,m=!0,w=!1,p=0,g=0,x=0,y=0,M=0,b=0,E=0,z="portrait"===t?function(e,t,n){let i=new o.ypk;[[129,493],[133,457],[138,433],[144,382],[149,348],[156,322],[178,299],[198,284],[218,274],[256,262],[274,236],[283,235],[280,219],[275,215],[268,191],[270,180],[273,145],[284,124],[306,107],[330,101],[351,103],[371,111],[385,126],[397,148],[397,174],[391,193],[394,221],[391,239],[387,248],[394,264],[393,272],[405,298],[423,313],[438,341],[454,391],[464,443],[441,540],[176,554],[165,528],[142,524],[134,514]].forEach(([e,t],n)=>i[n?"lineTo":"moveTo"]((e-310)/83,(311-t)/83)),i.closePath();let a=new o.MSw(i),{position:r,uv:s}=a.attributes;for(let e=0;e<r.count;e++)s.setXY(e,(83*r.getX(e)+310)/900,1-(311-83*r.getY(e))/600);let l=new o.Tap().load("/images/lava-on-stage.webp",n);l.colorSpace=o.er$;let c=new o.eaF(a,new o.V9B({map:l,side:o.$EB}));e.add(c);let d=new o.eaF(new o.tcD(2.06,144),new o.BKk({vertexShader:"varying vec2 p; void main(){p=2.*uv-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;
      void main(){ float r=length(p);
      vec3 c=mix(vec3(.83,.32,.83),vec3(.18,.13,.67),.5+.5*p.y);
      c+=vec3(.48,.59,1.)*pow(r,13.)+vec3(.64)*pow(r,100.);
      gl_FragColor=vec4(c*.87,1.); }`}));d.position.set(0,.11,-.5),e.add(d);let u=new o.YJl;for(let[e,n]of[[2.82,.083],[2.99,.012],[2.65,.018]])u.add(new o.eaF(new o.O3Y(e,n,16,192),t));u.position.y=-.41;let h=Array.from({length:10},(e,n)=>{let i=new o.eaF(new o.Gu$(n%3?.045:.123,22,14),t);return u.add(i),i});e.add(u);let f=[v("Ps","#4dc3ff","#06173c",t),v("Ai","#ffad28","#34130a",t),v("Ae","#c6b5ff","#160857",t)],m=[[-2.05,1.32,.21],[2.04,.84,-.21],[-2.33,-.88,-.19]];return e.add(...f),(e,t,n,o)=>{u.rotation.set(-1.22+.095*Math.sin(.65*e)+.06*o,.08*n,.34+.23*t+.09*Math.cos(.34*e),"ZXY"),c.position.set(-(.08*n),.045*o,0),d.position.x=.11*n,h.forEach((n,o)=>{let i=2.4*o+.26*e+1.55*t;n.position.set(2.82*Math.cos(i),2.82*Math.sin(i),0)}),f.forEach((i,a)=>{let[r,s,l]=m[a];i.position.set(r+.095*n+.08*Math.sin(e+a),s+.11*Math.cos(1.12*e+2*a)+t*(a%2?.68:-.53)-.14*o,3),i.rotation.set(.19*Math.sin(e+a)+.35*o,.36*Math.cos(.81*e+a)+.39*n,l+.08*Math.sin(.85*e)+.34*t)})}}(r,h,()=>{f=!0,B()}):function(e,t,n){let i=new o.YJl,a=[];if(e.add(i),"code"===t){for(let e of[-1,1])for(let t of[-1,1]){let a=new o.eaF(new s(1.53,.47,.6,4,.158),n);a.rotation.z=-e*t*.75,a.position.set(1.81*e,.45*t,0),i.add(a)}let e=new o.eaF(new s(.48,3.65,.6,4,.16),d(.09,.54,1));e.rotation.z=-.36,i.add(e)}else if("film"===t){let e=new o.bdM(1,1,112,12),{position:t,uv:n}=e.attributes;for(let e=0;e<t.count;e++){let o=n.getX(e),i=n.getY(e)-.5;t.setXYZ(e,(o-.5)*5.06,.69*Math.sin(o*c)+1.89*i,.83*Math.cos(o*c)+.52*i*Math.sin(o*c))}e.computeVertexNormals();let a=d(.54,.3,1);a.fragmentShader=l.chromeFragment.replace("gl_FragColor = vec4(color,1.);",`
      float edgeDistance = min(st.y,1.-st.y);
      if(edgeDistance>.024 && edgeDistance<.108 && fract(st.x*21.)<.59)discard;
      if(edgeDistance>.14 && fract(st.x*4.)>.035) {
        color=color*.36+vec3(.07,.025,.15);
      }
      gl_FragColor=vec4(color,1.);`),i.add(new o.eaF(e,a))}else if("skill"===t){let e=d(.96,.18,.63);for(let t=0;t<12;t++){let r=new o.YJl,l=new o.eaF(new s(.96,2.16,.39,5,.18),t%4==0?e:n);l.position.y=1.46,r.add(l),i.add(r),a.push(r)}}else if("core"===t){let e=d(.96,.18,.63);i.add(new o.eaF(new o.WBB(1.04,1),d(.09,.54,1)));for(let t=0;t<4;t++){let r=new o.YJl;r.add(new o.eaF(new o.O3Y(1.41+.36*t,.095,16,128),0===t?e:n)),i.add(r),a.push(r)}}else{let e=d(.09,.54,1);for(let t=0;t<25;t++){let r=new o.YJl,s=new o.eaF(new o.O3Y(1.67,.092,16,128),t%5==0?e:n);s.position.x=.78,r.add(s),i.add(r),a.push(r)}}let r="code"===t||"film"===t;return(e,n,o,s)=>{r?i.rotation.set(.18*Math.sin(.56*e)+.19*s+.55*n,.19*Math.cos(.55*e)+.23*o+.5*n,.12+.11*Math.sin(.5*e)):i.rotation.set(.25*Math.sin(.56*e)+.27*s+.73*n,.32*Math.cos(.55*e)+.39*o+1.15*n,.18+.08*Math.sin(.5*e)),a.forEach((o,i)=>{let r=.35*e+2*n;"skill"===t?o.rotation.set(.04,r+.22*i,i*c/a.length+.36*r,"ZYX"):"core"===t?o.rotation.set(r+.79*i,.82*i+.4*r,.49*i):o.rotation.set(.12,.45*Math.cos(r)+.9,i*c/a.length+r,"ZYX")})}}(r,t,h),F=Array.from({length:15},(e,t)=>{let n=new o.eaF(new o.WBB(.024+.088*Math.pow(Math.cos(21*t),6),0),h);return a.add(n),n}),P=n.domElement;function S(){let t=e.clientWidth;n.setPixelRatio(Math.min(1.65,devicePixelRatio,1200/Math.max(1,t))),n.setSize(t,t,!1)}function k(t){if(!w||"mouse"!==t.pointerType)return;let n=e.getBoundingClientRect();y=Math.tanh((t.clientX-n.left)/n.width*2-1),M=Math.tanh((t.clientY-n.top)/n.height*2-1)}function B(){w&&m&&f&&!document.hidden&&!p&&(p=requestAnimationFrame(Y))}function Y(t){if(p=0,!m||!w||document.hidden||(B(),t-g<22))return;let o=Math.min(.05,(t-g)*.001);x+=o,g=t,b+=(y-b)*o*6,E+=(M-E)*o*6;let i=e.getBoundingClientRect(),r=Math.max(-1,Math.min(1,(innerHeight-i.height-2*i.top)/(innerHeight+i.height)));z(x,r,b,E),F.forEach((e,t)=>{let n=2.4*t+.085*x+.9*r;e.position.set(Math.sin(n)*(2.55+.47*Math.sin(t)),2.78*Math.cos(n),-2),e.rotation.set(x,t,.4*x)}),n.render(a,u),e.dataset.rendered||(e.dataset.rendered="true")}function L(){m=!1,delete e.dataset.rendered}e.appendChild(P);let I=new IntersectionObserver(([e])=>{w=e.isIntersecting,B()}),N=new ResizeObserver(S);return S(),N.observe(e),I.observe(e),document.addEventListener("visibilitychange",B),document.addEventListener("pointermove",k,{passive:!0}),P.addEventListener("webglcontextlost",L),()=>{m=!1,cancelAnimationFrame(p),I.disconnect(),N.disconnect(),P.removeEventListener("webglcontextlost",L),document.removeEventListener("visibilitychange",B),document.removeEventListener("pointermove",k);let t=new Set;a.traverse(e=>{e instanceof o.eaF&&(t.add(e.geometry),t.add(e.material),e.material.map instanceof o.gPd&&t.add(e.material.map))}),t.forEach(e=>e.dispose()),n.dispose(),n.forceContextLoss(),P.remove(),delete e.dataset.rendered}}},8899:(e,t,n)=>{n.r(t),n.d(t,{chromeFragment:()=>r,mountLavaScene:()=>s});var o=n(5269),i=n(9625);let a=`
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
}`,r=`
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
}`;function s(e,t){let n=new i.JeP({alpha:!0,antialias:!0,powerPreference:"low-power"}),s=n.domElement;s.className="lava-canvas",e.appendChild(s);let l=new o.Z58,c=new o.qUd(-2,2,2,-2,.01,20);c.position.z=6;let d=[new o.Q1f(.5,.24,1),new o.Q1f(.98,.28,.57),new o.Q1f(.08,.65,1)],v=[0,0,0];v[Number(t.dataset.form)]=1;let u={clock:{value:0},weights:{value:v},tint:{value:d[Number(t.dataset.form)].clone()}},h=new o.BKk({vertexShader:a,fragmentShader:r,side:o.$EB,uniforms:u}),f=new o.BKk({vertexShader:a,fragmentShader:r,uniforms:u,defines:{DEBRIS:1}}),m=new o.eaF(function(){let e=new o.LoY,t=[],n=[];for(let e=0;e<=288;e++)for(let o=0;o<=112;o++){t.push(e/288,o/112);let i=113*e+o;e&&o&&n.push(i-112-2,i-1,i,i-112-2,i,i-112-1)}return e.setAttribute("position",new o.THS(new Float32Array(1.5*t.length),3)),e.setAttribute("uv",new o.THS(new Float32Array(t),2)),e.setIndex(n),e}(),h);m.frustumCulled=!1,l.add(m);let w=new o.YJl,p=new o.WBB(1,0),g=[[-1.53,.66,.071],[1.6,.22,.047],[1.32,1.06,.09],[-1.19,-1.21,.046],[1.42,-.8,.116],[-.82,1.5,.043],[-1.62,-.4,.035],[1.5,.94,.022],[-1.41,.83,.021],[.95,-1.38,.03]];g.forEach(([e,t,n],i)=>{let a=new o.eaF(p,f);a.position.set(e,t,Math.sin(3*i)),a.scale.set(.8*n,1.45*n,n),w.add(a)}),l.add(w);let x=0,y=!0,M=!1,b=0,E=0,z=0,F=0,P=0,S=0,k=null,B=0,Y=0,L=0,I=0,N=Number(t.dataset.form);function A(o){if(x=0,M||document.hidden||!y)return;let i=Math.min(.08,(o-b)/1e3);b=o,E+=i;let a=1-Math.exp(-(7*i)),r=Number(t.dataset.form);r!==N&&(I+=2*Math.PI,P=S=0,N=r),v.forEach((e,t)=>v[t]=e+((t===N)-e)*a*.68),u.tint.value.lerp(d[N],a),u.clock.value=E;let s=t.getBoundingClientRect();L+=(Math.min(1,Math.max(0,-s.top/s.height))-L)*a,m.rotation.x+=(.26+.2*Math.sin(.36*E)+.29*F+S+1.75*L-m.rotation.x)*a,m.rotation.y+=(-.35+.23*Math.cos(.3*E)+.43*z+P+2.7*L-m.rotation.y)*a,I*=1-.53*a,m.rotation.z=-.52+.094*E+I,m.position.y=.05*Math.sin(.84*E)-.53*L,m.scale.setScalar(1+.35*L),w.rotation.z=.047*E,w.children.forEach((e,t)=>{e.rotation.set(.5*E+t,.67*E,t+.18*E),e.position.y=g[t][1]+.076*Math.sin(E+t)}),n.render(l,c),e.dataset.ready="true",R()}function R(){x||M||!y||document.hidden||"true"===t.dataset.paused||(x=requestAnimationFrame(A))}function C(){if("true"===t.dataset.paused)return;let o=e.clientWidth;n.setPixelRatio(Math.min(devicePixelRatio,1.65,1400/Math.max(o,1))),n.setSize(o,o,!1),R()}function X(e){e.pointerId===k?(P+=(e.clientX-B)*.012,S+=(e.clientY-Y)*.012,B=e.clientX,Y=e.clientY):"mouse"===e.pointerType&&(z=e.clientX/innerWidth*2-1,F=e.clientY/innerHeight*2-1)}function J(e){e.isPrimary&&0===e.button&&(k=e.pointerId,B=e.clientX,Y=e.clientY,s.setPointerCapture(k))}function O(){k=null,z=F=0}function _(t){t.preventDefault(),M=!0,delete e.dataset.ready}function D(){M=!1,R()}let T=new ResizeObserver(C),q=new IntersectionObserver(([e])=>{y=e.isIntersecting,R()}),V=new MutationObserver(()=>{"true"===t.dataset.paused?(cancelAnimationFrame(x),x=0):C()});return V.observe(t,{attributes:!0,attributeFilter:["data-paused"]}),T.observe(e),q.observe(t),t.addEventListener("pointermove",X),t.addEventListener("pointerleave",O),s.addEventListener("pointerdown",J),s.addEventListener("lostpointercapture",O),s.addEventListener("webglcontextlost",_),s.addEventListener("webglcontextrestored",D),document.addEventListener("visibilitychange",R),C(),{dispose(){M=!0,cancelAnimationFrame(x),q.disconnect(),V.disconnect(),T.disconnect(),t.removeEventListener("pointermove",X),t.removeEventListener("pointerleave",O),s.removeEventListener("pointerdown",J),s.removeEventListener("lostpointercapture",O),s.removeEventListener("webglcontextlost",_),s.removeEventListener("webglcontextrestored",D),document.removeEventListener("visibilitychange",R),m.geometry.dispose(),p.dispose(),h.dispose(),f.dispose(),n.dispose(),s.remove(),delete e.dataset.ready}}}}}]);