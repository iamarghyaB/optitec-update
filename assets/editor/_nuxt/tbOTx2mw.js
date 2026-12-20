import{T as e,_ as t,f as n,u as r,w as i}from"./D6h0XVUw.js";import{Gt as a,Ut as o,y as s}from"./8MjUFR-V.js";import{n as c}from"./BZD-5ep8.js";import{i as l,s as u,t as d}from"./CLslMYLC.js";import{P as f,V as p,Y as m,an as h,bn as g,c as _,h as v,i as y,in as b,it as x,l as S,r as C,st as w,t as T,yn as E}from"./Dh7nibVE.js";import{n as D,t as O}from"./CGP3K2dS.js";var k=(e,t,n)=>e+(t-e)*n,A=(e,t,n)=>{let i=r((n-e)/(t-e),0,1);return i*i*(3-2*i)};function j(e,t,n){return n<=0?Math.min(e,t):e<=t-n?e:e>=t+n?t:t-(t+n-e)**2/(4*n)}var M=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],N=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],P=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],F=e=>P(e,1/Math.max(1e-12,Math.sqrt(M(e,e)))),I=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]],L=e=>{let t=Math.hypot(e[0],e[1],e[2],e[3]);return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]};function R(e,t){let[n,r,i,a]=e,o=P(N([n,r,i],t),2),s=N([n,r,i],o);return[t[0]+a*o[0]+s[0],t[1]+a*o[1]+s[1],t[2]+a*o[2]+s[2]]}function z(e,t,n){let[r,i,a]=[Math.cos(e/2),Math.cos(t/2),Math.cos(n/2)],[o,s,c]=[Math.sin(e/2),Math.sin(t/2),Math.sin(n/2)];return[o*i*a+r*s*c,r*s*a-o*i*c,r*i*c+o*s*a,r*i*a-o*s*c]}function B(e){let t=Math.sqrt(M(e,e));if(t<1e-9)return[0,0,0,1];let n=Math.sin(t/2)/t;return[e[0]*n,e[1]*n,e[2]*n,Math.cos(t/2)]}function ee(e,t,n){let r=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]<0?-1:1;return L([0,1,2,3].map(i=>e[i]*(1-n)+t[i]*r*n))}var te=Math.PI*(3-Math.sqrt(5)),V=.6,H=.35,U=.55,W=[.7,1.2],G=2,K=50*Math.PI/180,ne=.11/.312,re=.4;function q(e,t,n){let r=n*(Math.PI-K);if(e<0)return{rho:t-n,z:e,along:0,up:1};let i=Math.PI-Math.min(e,r)/n,a=Math.max(0,e-r),o=Math.sin(i),s=-Math.cos(i);return{rho:t+n*Math.cos(i)+a*o,z:n*Math.sin(i)+a*s,along:o,up:s}}var J=(e,t)=>{let n=t.ring/100*Math.min(e.width,e.height);return{R:n,a:n*ne}},ie=(e,t)=>Math.min(t.width/2/Math.max(1e-9,Math.abs(Math.cos(e))),t.height/2/Math.max(1e-9,Math.abs(Math.sin(e)))),Y=1.35**V-H**V,ae=e=>((e+H)**V-H**V)/Y,oe=e=>(e*Y+H**V)**(1/V)-H,se=e=>e-G*(1-Math.exp(-e/G)),ce=e=>{let t=0,n=e+G;for(let r=0;r<48;r++){let r=(t+n)/2;se(r)<e?t=r:n=r}return(t+n)/2},X=e=>O-O/U-e,Z=e=>O/(O-e);function le(e,t,n,r,i=0){let a=c(Math.imul(e+1+i*7919,2654435761)),o=e*te+(a()*2-1)*.1,s=k(W[0],W[1],a()),l=Math.cos(o),u=Math.sin(o),d=(n>=1?r.card/n:r.card)/2,f=J(t,r),p=f.R/U,m=f.a/U,h=-d-.1*m,g=m*(Math.PI-K)+d,_=q(g,p,m),v=X(m)+_.z,y=Math.PI/2-o,b=I(B([u*(Math.PI/2-K),l*(Math.PI/2-K),0]),z(0,0,y)),x=e=>r.card*e*.8,S=ie(o,t)+x(s),C=Math.hypot(t.width,t.height)/2+x(W[1]),w=U*(g-h),T=r.flight;return{n:e,angle:o,cos:l,sin:u,roll:y,half:d,near:s,R:p,a:m,from:h,off:g,leaves:b,rho:_.rho,z:v,exit:S,freeAt:ce(T*oe(w/C)),life:ce(T*oe((w+S-_.rho*Z(v))/C)),reach:C,flight:T}}var ue=(e,t,n,r,i)=>{let a=i*i,o=a*i;return(2*o-3*a+1)*e+(o-2*a+i)*t+(3*a-2*o)*n+(o-a)*r};function de(e,t){let n=e.reach*ae(se(r(t,0,e.life))/e.flight),i=U*(e.off-e.from),a,o,s=e.from+n/U,c=t<e.freeAt,l=c?0:A(e.freeAt,e.freeAt+re,t);if(c){let t=q(s,e.R,e.a);a=t.rho,o=X(e.a)+t.z}else{let t=e.exit-e.rho*Z(e.z),s=r((n-i)/t,0,1),c=e.exit/e.near,l=O-O/e.near,u=Math.hypot(c-e.rho,l-e.z);a=ue(e.rho,Math.sin(K)*u,c,c-e.rho,s),o=ue(e.z,-Math.cos(K)*u,l,l-e.z,s)}let u=Z(o),d=a*u;return{r:d,s,wrapped:c,toward:l,m:u,x:d*e.cos,y:d*e.sin}}var fe=1e3,pe=.22,me=2.6,he=620;function ge(e){let t=c(e),n=Array.from({length:4},()=>{let e=t()*2-1,n=t()*Math.PI*2,r=[Math.sqrt(1-e*e)*Math.cos(n),Math.sqrt(1-e*e)*Math.sin(n),e],i=F(N(r,Math.abs(r[0])<.9?[1,0,0]:[0,1,0])),a=2*Math.PI/he*(.7+.6*t()),o=P(r,a),s=pe*fe/a;return{k:o,along:P(N(o,i),s),swirl:P(i,me),phase:t()*Math.PI*2,beat:(1+Math.floor(t()*3))*(t()<.5?-1:1)}});return{flow:fe,toWay:1.6,gusts:.35,sway:[0,0,0,0].map(()=>t()*Math.PI*2),modes:n}}function _e(e,t){let n=2*Math.PI*t;return 1+e.gusts*(.6*Math.sin(n+e.sway[0])+.4*Math.sin(2*n+e.sway[1]))}function ve(e,t,n,r,i){let a=2*Math.PI*r,o=e.flow*e.gusts*.25,s=-e.toWay*n[0]+o*Math.sin(a+e.sway[2]),c=-e.toWay*n[1]+o*.6*Math.sin(2*a+e.sway[3]),l=0;for(let n of e.modes){let e=Math.cos(M(n.k,t)+n.phase+n.beat*a);s+=e*n.along[0],c+=e*n.along[1],l+=e*n.along[2]}return[s*i,c*i,l*i]}function ye(e,t,n,r){let i=2*Math.PI*n,a=[0,0,0];for(let n of e.modes){let e=Math.sin(M(n.k,t)+n.phase+n.beat*i)*r;a[0]+=e*n.swirl[0],a[1]+=e*n.swirl[1],a[2]+=e*n.swirl[2]}return a}var be=8,Q=480,xe=4,Se=.22,Ce=1.3,we=e=>A(0,.14,e)*(.5+.5*(1-A(.14,.7,e))),Te=34;function Ee(e){let t=new Float32Array(968),{air:n}=e,i=c(Math.imul(e.seed+1,2246822507)),a=(e=1)=>(i()*2-1)*e,o=n.flow,s=1/Q,l=F([Se*Math.cos(e.heading),-.22*Math.sin(e.heading),1]),u=[a(4e3),a(4e3),a(4e3)],d=[0,0,0],f=[0,0,0],p=[...e.from],m=[0,0,0];for(let i=0;i<=Q;i++){let a=i*s,c=we(a),h=e.t0+a*e.span,g=[u[0]+d[0],u[1]+d[1],u[2]+.35*o*a],_=ve(n,g,d,h,c),v=R(p,[0,0,1]),y=[_[0]-f[0],_[1]-f[1],_[2]-f[2]],b=.35*c*o*_e(n,h),x=F([l[0]*c,l[1]*c,l[2]]),S=[y[0]+b*x[0],y[1]+b*x[1],y[2]+b*x[2]];if(i%xe===0){let e=r(M(S,v)/(.8*o),-1,1),n=r(Math.sqrt(M(S,S))/(.8*o),0,1);t.set([d[0]*Ce,d[1]*Ce,...p,e,n],i/xe*be)}if(i===Q)break;let C=M(y,v),w=[y[0]-C*v[0],y[1]-C*v[1],y[2]-C*v[2]],T=Math.sqrt(M(w,w)),E=[0,1,2].map(e=>8*C*Math.abs(C)/o*v[e]+.8*T/o*w[e]),D=ye(n,g,h,c),O=N(v,x),k=Te*(M(x,v)<0?-1:1),A=R(p,[0,1,0]),j=Math.atan2(-A[0],A[1])-e.roll,P=-68*Math.sin(Math.atan2(Math.sin(j),Math.cos(j))/2),z=[0,1,2].map(e=>k*O[e]+(e===2?P:0)+3*(D[e]-m[e])-m[e]);f=[f[0]+E[0]*s,f[1]+E[1]*s,f[2]+E[2]*s],d=[d[0]+f[0]*s,d[1]+f[1]*s,0],m=[m[0]+z[0]*s,m[1]+z[1]*s,m[2]+z[2]*s];let B=I([m[0],m[1],m[2],0],p);p=L([p[0]+.5*s*B[0],p[1]+.5*s*B[1],p[2]+.5*s*B[2],p[3]+.5*s*B[3]])}return t}function De(e,t){let n=r(t,0,1)*120,i=Math.min(120,Math.floor(n)),a=n-i,o=t=>{let n=t*be;return{slip:[e[n],e[n+1]],q:[e[n+2],e[n+3],e[n+4],e[n+5]],press:e[n+6],rush:e[n+7]}},s=o(i);if(a===0)return s;let c=o(i+1),l=(e,t)=>e+(t-e)*a;return{slip:[l(s.slip[0],c.slip[0]),l(s.slip[1],c.slip[1])],q:ee(s.q,c.q,a),press:l(s.press,c.press),rush:l(s.rush,c.rush)}}var Oe=325,ke=.8,Ae=9,je=.5;function Me(e){let t=Math.max(1,e.aspects.length),n=n=>e.aspects[n%t]??3/4,r=t=>Math.max(...Array.from({length:e.count},(r,i)=>le(i,e.frame,n(i),{...e.look,flight:t},e.seed)).map(e=>e.life)),i=e.look.flight;for(let t=0;t<12&&r(i)>e.period*.999;t++)i*=e.period*.995/r(i);let a=ge(5+e.seed),o={...e.look,flight:i},s=Array.from({length:e.count},(r,s)=>{let l=le(s,e.frame,n(s),o,e.seed),u=s/e.count*e.period,d=c(Math.imul(s+1+e.seed*7919,3266489909));return{i:s,picture:s%t,born:u,rail:l,flight:Ee({air:a,seed:s+e.seed*101,heading:l.angle,roll:l.roll,from:l.leaves,t0:u/i,span:(l.life-l.freeAt)/i}),phase:d()*Math.PI*2}});return{period:e.period,flight:i,sheets:s}}function Ne(e,t,n,r){let i=Math.PI/Math.max(n,r),a=Math.abs(e)/n+Math.abs(t)*i*i,o=1/(je*n);if(a<=o/2)return[e,t];let s=j(a,o,o/2)/a;return[e*s,t*s]}function Pe(e,t,i){let a=[];for(let o of e.sheets){let s=n(t-o.born,e.period);if(s>=o.rail.life)continue;let c=i.backward?o.rail.life-s:s,l=de(o.rail,c),u={sheet:o,m:l.m,s:l.s,toward:l.toward,axis:Math.PI/2,phase:o.phase+s*Ae,shows:i.backward?A(0,ke,s):1};if(l.wrapped){a.push({...u,x:l.x,y:l.y,q:o.rail.leaves,bend:0,flutter:0});continue}let d=o.rail,f=De(o.flight,r((c-d.freeAt)/(d.life-d.freeAt),0,1)),p=i.card/Oe;a.push({...u,x:l.x+f.slip[0]*p*l.m,y:l.y-f.slip[1]*p*l.m,q:f.q,bend:1.5*f.press*i.curl,flutter:.045*f.rush*i.flutter})}return a}function Fe(e,t,n,r,i){let[a,o]=n,[s,c]=Ne(i.bend,i.flutter,a,o),l=Math.cos(i.axis),u=Math.sin(i.axis),d=e*l+t*u,f=-e*u+t*l,p=d,m=0,h=0;if(Math.abs(s)>1e-4){let e=a/s;h=d/e,p=e*Math.sin(h),m=e*(1-Math.cos(h))}let g=Math.PI/Math.max(a,o),_=f*g+i.phase;m+=c*Math.sin(_);let v=F([-Math.sin(h),-c*g*Math.cos(_),Math.cos(h)]),y=R(i.q,[(p*l-f*u)*r,(p*u+f*l)*r,m*r]),b=i.m,x=[i.x/b+y[0],-i.y/b+y[1],O-O/b+y[2]],S=R(i.q,[v[0]*l-v[1]*u,v[0]*u+v[1]*l,v[2]]);if(i.toward>=1)return{p:x,n:S,veil:1-i.shows};let C=i.sheet.rail,w=Math.cos(C.roll),T=Math.sin(C.roll),E=[(e*w-t*T)*r,(e*T+t*w)*r],D=[Math.cos(C.angle),-Math.sin(C.angle)],j=[-D[1],D[0]],M=i.s+E[0]*D[0]+E[1]*D[1],N=E[0]*j[0]+E[1]*j[1],P=q(M,C.R,C.a),I=[D[0]*P.rho+j[0]*N,D[1]*P.rho+j[1]*N,X(C.a)+P.z],L=F([D[0]*-P.up,D[1]*-P.up,P.along]),z=i.toward,B=k(A(0,.42*C.a*(Math.PI/2),M),1,z);return{p:[k(I[0],x[0],z),k(I[1],x[1],z),k(I[2],x[2],z)],n:F([k(L[0],S[0],z),k(L[1],S[1],z),k(L[2],S[2],z)]),veil:1-B*i.shows}}var Ie=(e,t,n)=>1/(1-n*Math.exp(-((e/t)**2)/(2*.42**2))),$=F([-.35,.5,.8]),Le=(e,t)=>t*(1-A(-.1,.8,(e[2]<0?-1:1)*(e[0]*$[0]+e[1]*$[1]+e[2]*$[2]))),Re=28;function ze(e){let{params:t,size:n,timing:r,media:i,gl:s}=e,c=a(t.cardAspect),l=i.length?i.map(e=>o(e,c,3/4)):[c??3/4],u={card:t.cardSize,ring:t.ring,flight:t.flight},d=Me({frame:n,aspects:l,count:t.count,look:u,period:Math.max(.1,r.duration),seed:t.seed}),f=J(n,u),p=Math.min(n.width,n.height),h={backward:t.way===`in`,card:t.cardSize,curl:t.curl/100,flutter:t.flutter/100},g=new b,x=D(n,{focal:O,distance:O}),E=d.sheets.map(n=>{let r=l[n.picture%l.length],a=r>=1?[1,1/r]:[r,1],o=new w(a[0],a[1],Re,Re),c=o.getAttribute(`position`),u=new v(new Float32Array(c.count),1),d=new v(new Float32Array(c.count),1);o.setAttribute(`shading`,u),o.setAttribute(`veil`,d);let f=C(a[0]/a[1],t.corner/(t.cardSize*a[0]),e.backdrop),p=i.length?i[n.picture]:void 0;p&&S(f,s.texture(p),p);let h=new m(o,f);return h.frustumCulled=!1,h.visible=!1,g.add(h),{mesh:h,material:f,drawable:p,dims:a,flat:c.array.slice(),shading:u,veil:d}}),k=Ue(s.renderer,e.backdrop),A=0;function j(){for(let e of E)e.mesh.visible=!1;Pe(d,A,h).sort((e,t)=>e.m-t.m).forEach((e,n)=>{let r=E[e.sheet.i],i=r.mesh.geometry.getAttribute(`position`);for(let n=0;n<i.count;n++){let a=Fe(r.flat[3*n],r.flat[3*n+1],r.dims,t.cardSize,e),[o,s,c]=a.p,l=O/Math.max(1e-6,O-c),u=Ie(Math.hypot(o,s)*l,p,t.lens/100);i.setXYZ(n,o*u,s*u,c),r.shading.setX(n,Le(a.n,t.shade)),r.veil.setX(n,a.veil)}i.needsUpdate=!0,r.shading.needsUpdate=!0,r.veil.needsUpdate=!0,_(r.mesh,n),r.mesh.visible=!0,y(r.material,r.drawable,s,A)}),s.renderer.render(g,x),T.value<.5&&s.renderer.getRenderTarget()===null&&k.apply(n,f,p,t.rays/100,t.edges/100)}return{duration:r.duration,seek(e){A=e,j()},dispose(){for(let e of E)e.mesh.geometry.dispose(),e.material.dispose();k.dispose()}}}var Be=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Ve=`
precision highp float;
uniform sampler2D frame;
uniform vec2 size;
uniform vec2 ring;
uniform float shorter;
uniform float near;
uniform float far;
uniform vec3 backdrop;
uniform float useBackdrop;
varying vec2 vUv;

vec4 tap(vec2 p) {
  vec2 uv = p / size;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
  return texture2D(frame, uv);
}

// red at 0, through green, to blue at 1
vec3 spectrum(float t) {
  vec3 c = clamp(abs(mod(t * 4.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return mix(vec3(1.0), c, 0.85);
}

float ease(float x) {
  x = clamp(x, 0.0, 1.0);
  return x * x * (3.0 - 2.0 * x);
}

vec4 rays(vec2 p, vec2 dir, float reach, out vec3 cover) {
  if (reach < 0.75) {
    vec4 c = tap(p);
    cover = vec3(c.a);
    return c;
  }
  vec3 colour = vec3(0.0);
  cover = vec3(0.0);
  vec3 weights = vec3(0.0);
  // each pixel starts its taps at a place of its own: the steps between them show as grain, not as bands
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float taps = clamp(ceil(reach / 3.0), 4.0, 16.0);
  for (int i = 0; i < 16; i++) {
    if (float(i) >= taps) break;
    float t = (float(i) + grain) / taps;
    vec4 c = tap(p + dir * reach * (t - 0.5));
    vec3 k = spectrum(t);
    colour += c.rgb * k;
    cover += c.a * k;
    weights += k;
  }
  cover /= weights;
  return vec4(colour / weights, 1.0);
}

void main() {
  vec2 p = vUv * size;
  vec2 c = p - 0.5 * size;
  float d = length(c);
  vec2 dir = d > 0.0 ? c / d : vec2(0.0);
  float x = (d - ring.x) / ring.y;
  float byHole = near * exp(-pow((x + 1.0) / 0.6, 2.0));
  vec2 e = abs(2.0 * vUv - 1.0);
  float byEdge = far * ease((max(e.x, e.y) - 0.8) / 0.2);
  float reach = ring.y * byHole * 0.46 + shorter * byEdge * 0.058;
  vec3 cover;
  vec4 seen = rays(p, dir, reach, cover);
  float light = exp(-pow(d / max(0.8 * (ring.x - ring.y), 1.0), 2.0));
  float a = max(cover.r, max(cover.g, cover.b));
  vec3 rgb = seen.rgb;
  if (useBackdrop > 0.5) {
    // over a flat ground: the ground where nothing covers it, the sheets lit into the ground's own colour
    rgb = mix(rgb, backdrop * cover, light) + backdrop * (a - cover);
  } else {
    rgb *= 1.0 - light;
    a *= 1.0 - light;
  }
  gl_FragColor = vec4(rgb, a);
}
`,He=/^#([0-9a-f]{6})$/i;function Ue(e,t){let n=t?He.exec(t)?.[1]:void 0,r=n?[0,2,4].map(e=>parseInt(n.slice(e,e+2),16)/255):[0,0,0],i=new h({uniforms:{frame:{value:null},size:{value:new E},ring:{value:new E},shorter:{value:1},near:{value:1},far:{value:1},backdrop:{value:new g(r[0],r[1],r[2])},useBackdrop:{value:+!!n}},vertexShader:Be,fragmentShader:Ve,blending:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),a=new m(new w(2,2),i);a.frustumCulled=!1;let o=new b;o.add(a);let s=new x(-1,1,1,-1,0,1),c=new E,l=null;return{apply(t,n,r,a,u){e.getDrawingBufferSize(c),(!l||l.image.width!==c.x||l.image.height!==c.y)&&(l?.dispose(),l=new f(c.x,c.y),l.minFilter=p,l.magFilter=p),e.copyFramebufferToTexture(l);let d=c.x/t.width,m=i.uniforms;m.frame.value=l,m.size.value.set(c.x,c.y),m.ring.value.set(n.R*d,n.a*d),m.shorter.value=r*d,m.near.value=a,m.far.value=u,e.render(o,s)},dispose(){l?.dispose(),a.geometry.dispose(),i.dispose()}}}var We=e({way:t([`out`,`in`]).default(`out`).meta({label:`Way`,group:`scene`,ui:`segmented`,order:0}),count:i().int().min(4).max(40).default(18).meta({label:`Count`,group:`scene`,step:1,order:1}),flight:i().min(3).max(20).default(9).meta({label:`Flight`,group:`scene`,unit:`s`,step:.1,order:2}),cardSize:i().min(150).max(800).default(390).meta({label:`Card size`,group:`scene`,unit:`px`,step:5,order:3}),cardAspect:d(`natural`,4),corner:i().min(0).max(200).default(0).meta({label:`Corner radius`,group:`scene`,unit:`px`,step:1,order:5}),ring:i().min(15).max(45).default(31).meta({label:`Ring`,group:`scene`,unit:`%`,step:1,order:6}),curl:i().min(0).max(200).default(100).meta({label:`Curl`,group:`scene`,unit:`%`,step:1,order:7}),flutter:i().min(0).max(200).default(100).meta({label:`Flutter`,group:`scene`,unit:`%`,step:1,order:8}),lens:i().min(0).max(50).default(20).meta({label:`Lens`,group:`scene`,unit:`%`,step:1,order:9}),rays:i().min(0).max(100).default(100).meta({label:`Rays by the hole`,group:`scene`,unit:`%`,step:1,order:10}),edges:i().min(0).max(100).default(100).meta({label:`Rays at the edges`,group:`scene`,unit:`%`,step:1,order:11}),shade:i().min(0).max(1).default(.3).meta({label:`Shade`,group:`scene`,step:.01,order:12}),seed:l(13)}),Ge=u(s,We,ze);export{Ge as default};