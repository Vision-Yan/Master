import './helix.css';

// Sweep a pleated, elliptical cross section along a closed trefoil. Transport
// its frame independently of camera motion so the warp follows the silk.
const vertex = `#version 300 es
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
}`;

// Analytic thread coverage suppresses aliasing where the weave foreshortens.
// Long narrow softboxes give the yarn a copper core and pale gold glints.
const fragment = `#version 300 es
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
}`;

function buildSculpture(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program));
  }
  gl.useProgram(program);
  const u = 320, v = 80;
  const uv = new Float32Array((u + 1) * (v + 1) * 2);
  const indices = new Uint16Array(u * v * 6);
  for (let i = 0, k = 0; i <= u; i++) {
    for (let j = 0; j <= v; j++) {
      const a = i * (v + 1) + j, b = a + v + 1;
      uv[a * 2] = Math.PI * 2 * i / u;
      uv[a * 2 + 1] = Math.PI * 2 * j / v;
      if (i < u && j < v) {
        indices[k++] = a;
        indices[k++] = b;
        indices[k++] = a + 1;
        indices[k++] = b;
        indices[k++] = b + 1;
        indices[k++] = a + 1;
      }
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  const [clock, tilt, day, count] = ['t', 'tilt', 'day', 'count'].map(name => gl.getUniformLocation(program, name));
  return (time, x, y, light, strands) => {
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(clock, time);
    gl.uniform2f(tilt, x, y);
    gl.uniform1f(day, light ? 1 : 0);
    gl.uniform1f(count, strands);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
  };
}

// Ink rendering for browsers without a GPU context. Draw once at device
// resolution and let the compositor move the object, including on scroll.
function etch(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { sin, cos, PI } = Math;
  ctx.setTransform(canvas.width / 8, 0, 0, canvas.height / 8, canvas.width / 2, canvas.height * .46);
  ctx.rotate(.44);
  const ink = ctx.createLinearGradient(-2, -3, 1, 3);
  ['#932512', '#ff843b', '#ffcd83', '#f53c0b', '#a3200b', '#ff6534', '#ffa951']
    .forEach((color, i) => ink.addColorStop(i / 6, color));
  ctx.strokeStyle = ink;
  ctx.lineWidth = .012;
  ctx.globalAlpha = .8;
  for (let i = 0; i < 100; i++) {
    ctx.beginPath();
    const v = i * PI / 50;
    for (let j = 0; j <= 360; j++) {
      const u = j * PI / 180;
      const w = .84 * cos(v) * cos(3 * u) - .44 * sin(v) * sin(3 * u);
      const x = sin(u) + (2 + w) * sin(2 * u);
      const y = -cos(u) + (2 + w) * cos(2 * u);
      ctx.lineTo(x + .22 * sin(3 * u + v), y + .22 * cos(3 * u + v));
    }
    ctx.stroke();
  }
}

export function mount({ host, reduced }) {
  let canvas, gl, draw, dirty = true, day, opacity;
  let px = 0, py = 0, strands, offset;
  const shell = document.querySelector('.hero__shell');
  const stage = shell.querySelector('.hero__stage');
  const bottom = shell.querySelector('.hero__bottom');

  function addCanvas() {
    canvas = document.createElement('canvas');
    canvas.className = 'helix-sculpture';
    opacity = offset = undefined;
    host.append(canvas);
  }
  function resize() {
    // Keep the sculpture inside the space left by the CMS copy after fonts
    // settle. Offset metrics are independent of the entrance transforms.
    if (getComputedStyle(canvas).getPropertyValue('--stacked').trim() === '1') {
      const start = stage.offsetTop + stage.offsetHeight;
      const end = bottom.offsetTop;
      canvas.style.top = (shell.offsetTop + (start + end) / 2) + 'px';
      canvas.style.maxWidth = (end - start) * 1.02 + 'px';
    } else {
      canvas.style.top = canvas.style.maxWidth = '';
    }
    const width = canvas.clientWidth;
    strands = Math.min(204, Math.max(104, Math.round(width * .35)));
    const size = Math.min(1792, Math.round(width * Math.max(1.35, devicePixelRatio)));
    if (!size || (size === canvas.width && size === canvas.height)) return;
    canvas.width = canvas.height = size;
    dirty = true;
    if (!draw) etch(canvas);
  }
  function dispose() {
    canvas.removeEventListener('webglcontextlost', fallback);
    if (gl && !gl.isContextLost()) gl.getExtension('WEBGL_lose_context')?.loseContext();
    gl = draw = null;
    canvas.remove();
    canvas.width = canvas.height = 0;
  }
  function fallback() {
    dispose();
    addCanvas();
    resize();
  }
  addCanvas();
  try {
    gl = canvas.getContext('webgl2', { antialias: true, alpha: true });
    if (gl) {
      draw = buildSculpture(gl);
      canvas.addEventListener('webglcontextlost', fallback);
    }
    resize();
  } catch {
    fallback();
  }
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  for (const element of [shell, stage, bottom]) observer?.observe(element);
  return {
    frame({ time, dt, x, y, fade, light, scroll = 0 }) {
      if (opacity !== fade) {
        opacity = fade;
        canvas.style.opacity = fade;
      }
      if (!fade) return;
      if (offset !== scroll) {
        canvas.style.translate = '0 ' + -scroll + 'px';
        offset = scroll;
      }
      if (reduced && !dirty && day === light) return;
      const ease = reduced ? 0 : 1 - Math.exp(-5 * dt);
      px += (x - px) * ease;
      py += (y - py) * ease;
      const t = reduced ? 0 : time;
      if (draw) draw(t, px, py + (reduced ? 0 : (1 - fade) * .94), light, strands);
      else canvas.style.transform = `translate(-50%, -50%) rotate(${.09 * Math.sin(t * .32) + px * .18}rad)`;
      dirty = false;
      day = light;
    },
    resize,
    destroy() {
      observer?.disconnect();
      dispose();
    },
  };
}
