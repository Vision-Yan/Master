const P=`#version 300 es
precision highp float;
layout(location=0) in vec2 uv;
uniform float t;
uniform vec2 tilt;
out vec3 pos, normal, tangent;
out vec2 thread;

mat2 turn(float a) {
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
vec3 silk(float u,float v) {
  float s=sin(u), c=cos(u), s2=sin(2.*u), c2=cos(2.*u);
  vec3 p=vec3(s+2.*s2,c-2.*c2,-1.2*sin(3.*u));
  vec3 d=normalize(vec3(c+4.*c2,-s+4.*s2,-3.6*cos(3.*u)));
  vec3 a=normalize(vec3(d.y,-d.x,0.));
  vec3 b=cross(d,a);
  float twist=2.*u+.7*sin(u+t*.38)+.42*sin(3.*u-t*.31)+.2*t;
  float wave=.98+.16*cos(3.*u+t*.34);
  vec2 section=vec2(1.03*cos(v),.4*sin(v)+.09*sin(3.*v+u+t*.42));
  section*=wave+.035*cos(6.*v+2.*u);
  section=turn(twist)*section;
  p+=a*section.x+b*section.y;
  p.yz=turn(-.27+tilt.y*.32+.23*sin(t*.24))*p.yz;
  p.xz=turn(.24+tilt.x*.46+.28*sin(t*.19))*p.xz;
  p.xy=turn(-.48+.14*cos(t*.22))*p.xy;
  return p;
}
void main() {
  float u=uv.x, v=uv.y;
  pos=silk(u,v);
  tangent=normalize(silk(u+.001,v)-pos);
  normal=normalize(cross(tangent,silk(u,v+.001)-pos));
  thread=uv;
  gl_Position=vec4(pos.xy*.234+vec2(-.024,.035),-pos.z*.15,1.-pos.z*.048);
}`,B=`#version 300 es
precision highp float;
in vec3 pos, normal, tangent;
in vec2 thread;
uniform float t, day, count;
out vec4 color;
float hash(float n) { return fract(sin(n*17.251)*2631.821); }
void main() {
  vec3 n=normalize(normal);
  if(n.z<0.) n=-n;
  vec3 f=normalize(tangent);
  vec3 v=normalize(vec3(-pos.xy*.048,1.-pos.z*.048));
  float u=thread.x;
  float w=thread.y*(count/6.2831853)+sin(2.*u+.3*t)*1.8;
  float footprint=fwidth(w);
  float id=mod(floor(w),count);
  float edge=abs(fract(w)-.5);
  float resolve=1.-smoothstep(.22,.85,footprint);
  float fiber=mix(.48,1.-smoothstep(.09,.44,edge),resolve);
  float glint=(1.-smoothstep(0.,.185,edge))*resolve;
  float yarn=mix(.83,.5+.65*hash(id),resolve);
  float fold=.78+.22*cos(thread.y*13.+u*3.+.33*t);
  float rim=pow(1.-clamp(abs(dot(n,v)),0.,1.),3.);
  float key=max(0.,dot(n,vec3(-.42,.79,.44)));
  float side=max(0.,dot(n,vec3(.89,-.41,.18)));
  float strip=dot(f,vec3(-.34,.72,.60));
  float gloss=exp(-strip*strip*38.)*(.25+.75*key);
  float shine=pow(max(dot(n,normalize(vec3(.6,.34,.8))),0.),17.);
  float depth=smoothstep(-2.1,1.7,pos.z);
  float energy=(.13+.88*key+.55*side+.92*rim+.5*gloss)*(.34+depth*.83);
  float caustic=pow(.5+.5*cos(5.*u-t*1.14+thread.y*2.),12.);
  vec3 ember=mix(vec3(1.,.138,.038),vec3(1.,.37,.075),key);
  vec3 copper=ember*energy*(.29+1.33*fiber)*fold*yarn;
  vec3 gold=vec3(1.,.63,.32)*(gloss+shine+caustic*.34+rim*.45);
  copper+=gold*(fiber*.88+glint)*(.43+depth*.78);
  copper+=vec3(.055,.012,.006);
  copper=mix(copper,copper*vec3(.9,.73,.61)+vec3(.14,.042,.018),day);
  color=vec4(copper,1.);
}`;function F(t){const o=t.createProgram();for(const[s,a]of[[t.VERTEX_SHADER,P],[t.FRAGMENT_SHADER,B]]){const r=t.createShader(s);t.shaderSource(r,a),t.compileShader(r),t.attachShader(o,r),t.deleteShader(r)}if(t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(o));t.useProgram(o);const e=320,n=80,f=new Float32Array((e+1)*(n+1)*2),i=new Uint16Array(e*n*6);for(let s=0,a=0;s<=e;s++)for(let r=0;r<=n;r++){const l=s*(n+1)+r,h=l+n+1;f[l*2]=Math.PI*2*s/e,f[l*2+1]=Math.PI*2*r/n,s<e&&r<n&&(i[a++]=l,i[a++]=h,i[a++]=l+1,i[a++]=h,i[a++]=h+1,i[a++]=l+1)}t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,f,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,i,t.STATIC_DRAW),t.enable(t.DEPTH_TEST);const[p,u,d,c]=["t","tilt","day","count"].map(s=>t.getUniformLocation(o,s));return(s,a,r,l,h)=>{t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.uniform1f(p,s),t.uniform2f(u,a,r),t.uniform1f(d,l?1:0),t.uniform1f(c,h),t.drawElements(t.TRIANGLES,i.length,t.UNSIGNED_SHORT,0)}}function M(t){const o=t.getContext("2d");if(!o)return;const{sin:e,cos:n,PI:f}=Math;o.setTransform(t.width/8,0,0,t.height/8,t.width/2,t.height*.46),o.rotate(.44);const i=o.createLinearGradient(-2,-3,1,3);["#932512","#ff843b","#ffcd83","#f53c0b","#a3200b","#ff6534","#ffa951"].forEach((p,u)=>i.addColorStop(u/6,p)),o.strokeStyle=i,o.lineWidth=.012,o.globalAlpha=.8;for(let p=0;p<100;p++){o.beginPath();const u=p*f/50;for(let d=0;d<=360;d++){const c=d*f/180,s=.84*n(u)*n(3*c)-.44*e(u)*e(3*c),a=e(c)+(2+s)*e(2*c),r=-n(c)+(2+s)*n(2*c);o.lineTo(a+.22*e(3*c+u),r+.22*n(3*c+u))}o.stroke()}}function L({host:t,reduced:o}){let e,n,f,i=!0,p,u,d=0,c=0,s,a;const r=document.querySelector(".hero__shell"),l=r.querySelector(".hero__stage"),h=r.querySelector(".hero__bottom");function A(){e=document.createElement("canvas"),e.className="helix-sculpture",u=a=void 0,t.append(e)}function x(){if(getComputedStyle(e).getPropertyValue("--stacked").trim()==="1"){const b=l.offsetTop+l.offsetHeight,w=h.offsetTop;e.style.top=r.offsetTop+(b+w)/2+"px",e.style.maxWidth=(w-b)*1.02+"px"}else e.style.top=e.style.maxWidth="";const v=e.clientWidth;s=Math.min(204,Math.max(104,Math.round(v*.35)));const m=Math.min(1792,Math.round(v*Math.max(1.35,devicePixelRatio)));!m||m===e.width&&m===e.height||(e.width=e.height=m,i=!0,f||M(e))}function T(){e.removeEventListener("webglcontextlost",E),n&&!n.isContextLost()&&n.getExtension("WEBGL_lose_context")?.loseContext(),n=f=null,e.remove(),e.width=e.height=0}function E(){T(),A(),x()}A();try{n=e.getContext("webgl2",{antialias:!0,alpha:!0}),n&&(f=F(n),e.addEventListener("webglcontextlost",E)),x()}catch{E()}const S=typeof ResizeObserver=="function"?new ResizeObserver(x):null;for(const v of[r,l,h])S?.observe(v);return{frame({time:v,dt:m,x:b,y:w,fade:y,light:R,scroll:_=0}){if(u!==y&&(u=y,e.style.opacity=y),!y||(a!==_&&(e.style.translate="0 "+-_+"px",a=_),o&&!i&&p===R))return;const z=o?0:1-Math.exp(-5*m);d+=(b-d)*z,c+=(w-c)*z;const k=o?0:v;f?f(k,d,c+(o?0:(1-y)*.94),R,s):e.style.transform=`translate(-50%, -50%) rotate(${.09*Math.sin(k*.32)+d*.18}rad)`,i=!1,p=R},resize:x,destroy(){S?.disconnect(),T()}}}export{L as mount};
