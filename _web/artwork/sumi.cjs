/**
 * 云岫 · Cloud Mountain. Original procedural landscape for the Sumi edition.
 *
 * Run "node artwork/sumi.cjs" in the web project, with Playwright and Chrome
 * available. NODE_PATH may point to an existing Playwright install. No raster
 * input, fonts, web requests or rescaling. Each sheet is drawn at final size.
 * For a proof: node artwork/sumi.cjs 1280 proof.webp
 * For the interactive lake and skiff: node artwork/sumi.cjs --layers
 *
 * All distances use 1280 x 1000 design units. Fixed seeds keep the major
 * elements in register when changing the resolution or adding brushwork.
 */
const { chromium } = require('playwright');
const { writeFileSync } = require('node:fs');
const { resolve } = require('node:path');

function render({ width, layers }) {
  const height = width * 25 / 32;
  const k = width / 1280;
  const paper = document.createElement('canvas');
  paper.width = width;
  paper.height = height;
  let g = paper.getContext('2d', { alpha: false, willReadFrequently: true });
  g.scale(k, k);
  g.lineCap = g.lineJoin = 'round';
  g.fillStyle = 'white';
  g.fillRect(0, 0, 1280, 1000);

  let seed = 15731;
  function random() {
    seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
    return seed / 4294967296;
  }
  const { sin, cos, PI, floor, min, max, abs, sqrt, exp } = Math;
  const rand = (a, b) => a + (b - a) * random();
  const bell = () => random() + random() + random() - 1.5;
  const sat = x => x < 0 ? 0 : x > 1 ? 1 : x;
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);
  const ease = (a, b, x) => smooth(sat((x - a) / (b - a)));
  const lattice = Float32Array.from({ length: 1 << 20 }, () => 2 * random() - 1);
  function n(x, y) {
    const X = floor(x), Y = floor(y);
    const u = smooth(x - X), v = smooth(y - Y);
    const a = X & 1023, b = (X + 1) & 1023;
    const c = (Y & 1023) << 10, d = ((Y + 1) & 1023) << 10;
    return mix(mix(lattice[c + a], lattice[c + b], u), mix(lattice[d + a], lattice[d + b], u), v);
  }
  function wash(x, y) {
    return n(x, y) + .53 * n(2.14 * x + 3, 2.08 * y) + .28 * n(4.6 * x, y * 4.21) + .15 * n(x * 9.1, y * 8.4);
  }
  function path(points, opacity, size, color = '#000') {
    g.globalAlpha = sat(opacity);
    g.beginPath();
    g.moveTo(...points[0]);
    for (let i = 1; i < points.length; i++) g.lineTo(...points[i]);
    if (size) {
      g.lineWidth = size;
      g.strokeStyle = color;
      g.stroke();
    } else {
      g.fillStyle = color;
      g.fill();
    }
  }
  function spot(x, y, w, h, opacity, angle = 0, color = '#000') {
    if (w <= 0 || h <= 0) return;
    g.globalAlpha = sat(opacity);
    g.beginPath();
    g.ellipse(x, y, w, h, angle, 0, PI * 2);
    g.fillStyle = color;
    g.fill();
  }
  function ridge(x, p) {
    if (x < p[0][0]) return p[0][1];
    for (let j = 1; j < p.length; j++) {
      if (x <= p[j][0]) return mix(p[j-1][1], p[j][1], (x - p[j-1][0]) / (p[j][0] - p[j-1][0]));
    }
    return p[p.length-1][1];
  }

  spot(351, 238, 108, 108, 1, 0, '#cf452e');

  // Each face of the mountain has a folded elevation map. The orientation
  // controls the pooling of the wash and the density of the dry brushwork.
  function mountain(p, ink, mist, base, lean, rough, trees = 0) {
    const id = rand(5, 900);
    const top = min(...p.map(a => a[1]));
    const start = max(0, floor((top - rough * 2 - 10) * k));
    const end = min(height, floor((base + 75) * k));
    const pixels = g.getImageData(0, start, width, end - start);
    const a = pixels.data;
    const H = new Float32Array(8001);
    const skyline = new Float32Array(width).fill(2000);
    const ground = x => skyline[min(width - 1, max(0, floor(x*k)))];
    for (let i = 0; i < H.length; i++) {
      const u = i / 4 - 360;
      H[i] = ridge(u, p) + rough * (.75 * wash(u / 30, id) + .29 * wash(u / 5, id + 3) + .08 * n(u, id + 7));
    }
    for (let row = start; row < end; row++) {
      const y = row / k;
      for (let col = 0; col < width; col++) {
        const x = col / k;
        const j = (x + (y-top)*lean + 360) * 4 | 0;
        if (y < H[j] - 130) continue;
        const q = x + (y - top) * lean + rough * (.75 * n(x / 117 + id, y / 102) + .35 * n(x / 49, y / 38 + id) + .103 * n(x / 12, y / 10));
        const idx = (q + 360) * 4 | 0;
        const d = y - H[idx];
        if (d < -2) continue;
        const edge = sat(d * k + .65);
        const air = ease(base, mist, y + 22 * wash(x * .005 + id, y * .014) + 9 * n(x * .013, y * .041));
        if (air < .005) continue;
        if (d > 0 && skyline[col] > y) skyline[col] = y;
        const v = q + 9 * wash(q * .01 + id, y * .005) + 1.5 * n(q / 14, y / 13) + .64 * n(q / 3, y / 4);
        const layer = wash(v / 58 + id, y / 95);
        const f = wash(v / 17, y / 48 + id);
        const r = wash(v / 4.7 + id, y / 20);
        const l = n(v * .85 + id, y * .16);
        const slope = (H[idx+76] - H[idx-76]) * .016 + (H[idx+16] - H[idx-16]) * .021;
        const light = sat(.5 + slope * .52 + .24 * f);
        const fissure = max(0, 1 - 7 * abs(f * .57 + r * .32 + l * .09));
        const detail = n(x * .95 + id, y * .81);
        let tone = .36 + light * .46 + layer * .26 + f * .16 + r * .105 + l * .08 + detail * .065;
        tone += .23 * fissure + .15 * exp(-d * .08) - .15 * ease(60, 450, d);
        const value = 255 * (1 - sat(tone * ink) * air);
        const i = ((row - start) * width + col) * 4;
        const opacity = edge * min(1, air * 2.1);
        a[i] = mix(a[i], value, opacity);
        a[i+1] = mix(a[i+1], value, opacity);
        a[i+2] = mix(a[i+2], value, opacity);
      }
    }
    g.putImageData(pixels, 0, start);

    if (!trees) return;
    // Moss and brush settle in slanting ledges on the lit rock faces.
    const keep = seed;
    for(let j = 0; j < 370; j++) {
      const x = rand(-10,1290), y = rand(top,mist+50);
      const q = x+(y-top)*lean, i = (q+360)*4|0;
      if (y < H[i]+16 || y > mist+16 || H[i] < top-15) continue;
      if (wash(q/62,id+y/69) < .18 || H[i-15] > y || H[i+15] > y) continue;
      const scale = trees * rand(.1,.57);
      const inclination = rand(-.72,.26);
      for (let j=0;j<46;j++) {
        const off = bell()*scale*3.2;
        const b = x+off, c=y+off*inclination + bell()*scale*1.53;
        const z = scale * rand(.13,.44);
        if (c - z > ground(b)) spot(b,c,z,z*rand(.44,.99),ink*rand(.09,.58),rand(-.61,.2));
      }
    }
    seed = keep;
    for (let i = 0; i < 2400; i++) {
      const x = rand(-20,1300);
      const y = H[(x + 360) * 4 | 0];
      if (y > base || y < top - 20) continue;
      const u = x - (y - top) * lean;
      const patch = sat(.49 + wash(x / 51, id + 8) * .56);
      const h = trees * rand(.28, 1.4) * patch;
      if (h < 1.2) continue;
      const strength = ink * ease(base, mist, y) * rand(.3, .86);
      const Y = max(y, ground(u)+1) + rand(0, trees * 2);
      path([[u,Y+1],[u + h*.09, Y-h]],strength, h * .063);
      for (let z = 0; z < 6; z++) {
        const X = u + bell() * .28 * h, V = Y - h * rand(.29, 1);
        const w = h * rand(.09,.25), z = h * rand(.045,.11), angle = bell() * .7;
        spot(X, V, w, z, strength * .58, angle);
        if (w > .55) {
          path([[u+h*.052,V+z],[X,V]],strength*.88,h*.043);
          spot(X+w*.53,V+angle*w*.62-z*.4,w*.67,z*.75,strength*.59,angle*.4);
          spot(X-w*.39,V-angle*w*.34-z*.42,w*.65,z*.77,strength*.68,-angle);
        }
      }
    }
  }

  mountain([[-10,410],[62,354],[136,370],[176,320],[235,356],[278,312],[308,291],[348,331],[414,338],[476,288],[513,273],[605,307],[732,221],[1060,315],[1200,242],[1280,287]], .21, 305, 540, 0, 14);
  mountain([[-10,478],[88,392],[166,452],[275,394],[367,419],[443,350],[499,304],[523,318],[551,267],[589,309],[729,310],[900,387],[1050,299],[1150,268],[1240,327],[1320,298]], .34, 332, 592, -.03, 17, 4);

  // The central wall and the near spurs.
  mountain([[-50,1000],[321,790],[402,556],[518,472],[556,384],[605,356],[627,271],[675,293],[704,215],[731,202],[787,317],[820,497],[1100,800]], .52, 335, 638, -.09, 17, 7);
  mountain([[0,1120],[398,770],[587,555],[678,413],[709,291],[735,304],[774,196],[812,180],[829,113],[870,92],[895,108],[927,245],[961,232],[999,317],[1022,308],[1113,561],[1239,481],[1300,512]], .94, 337, 625, .072, 19, 10);
  mountain([[-20,524],[65,493],[135,451],[172,477],[205,530],[254,519],[301,549],[374,621],[399,678],[600,813]], .48, 490, 722, -.12, 15, 5);
  mountain([[0,900],[277,710],[430,615],[523,555],[575,562],[623,495],[693,444],[718,369],[752,356],[771,393],[797,487],[838,498],[907,616],[951,721],[1330,957]], .84, 463, 742, .05, 14, 9);
  mountain([[0,1300],[661,921],[817,658],[881,570],[918,506],[964,485],[984,434],[1034,388],[1054,348],[1083,329],[1110,397],[1170,441],[1245,422],[1290,340]], .95, 486, 753, -.12, 21, 13);
  mountain([[-30,559],[57,570],[154,611],[171,640],[237,647],[290,691],[341,714],[385,795],[450,918],[1300,900]], .76, 606, 787, .05, 11, 9);
  mountain([[0,1100],[462,850],[608,732],[703,701],[782,645],[893,585],[926,581],[989,624],[1056,609],[1130,547],[1230,503],[1300,486]], .84, 581, 810, -.01, 10, 10);

  // Scratch the wet wash into fine uneven hatching and pools of dry ink.
  function brush(x1, y1, x2, y2, thickness, ink, endWidth = .12, color = '#000') {
    const dx = x2 - x1, dy = y2 - y1;
    const d = sqrt(dx*dx + dy*dy);
    if (d < .01) return;
    const nx = -.5 * thickness * dy / d, ny = .5 * thickness * dx / d;
    const left = [], right = [];
    const steps = max(3, Math.ceil(d / 3));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = x1 + dx * t, y = y1 + dy * t;
      const wobble = .09 * bell();
      const w = mix(1, endWidth, t) + .16 * bell();
      left.push([x + nx * (w + wobble), y + ny * (w + wobble)]);
      right.push([x - nx * (w - wobble), y - ny * (w - wobble)]);
    }
    path(left.concat(right.reverse()), ink, null, color);
  }

  function twig(x, y, span, ink) {
    for (let i = 0; i < 12; i++) {
      const a = rand(-PI * 1.09, PI * .1);
      const r = rand(.42, 1) * span;
      const px = x + cos(a)*r, py = y + sin(a)*r;
      const w = .09 + span*rand(.029,.064);
      const nx = -sin(a)*w, ny = cos(a)*w;
      path([[x+nx,y+ny],[px,py],[x-nx,y-ny]],ink*rand(.39,.99));
    }
  }

  function pad(x, y, size, ink) {
    const lean = rand(-.18,.18);
    for (let j = 0; j < 7; j++) {
      const off = rand(-.86,.86);
      spot(x + size * off, y + size * (bell()*.18 + off*lean + off*off*.2), size*rand(.13,.31), size*rand(.073,.16), ink*rand(.09,.31), lean);
    }
    for (let j = 0; j < 46; j++) {
      const off = rand(-.97,.97);
      const u = x + size * off;
      const spread = size * (.95 - abs(off)*.47);
      const v = y + spread*bell()*.26 + size*(off*lean + off*off*.18);
      const s = size * rand(.13,.29);
      if(s>1.1) {
        path([[x + size*off*.41, y+.14*size],[u,v]],ink*.79,size*.021);
        twig(u,v,s,ink);
      }
      else spot(u, v, s, s * .73, ink*.9);
    }
  }

  // Old pines branch horizontally, with bare crooked wood visible between
  // the flat sprays of paired needles. Each is built from its own seed.
  function pine(x, y, height, lean, ink) {
    const h = height, d = h * rand(.036, .068);
    const knots = [[x, y]];
    const count = 9;
    for (let i = 1; i <= count; i++) {
      const t = i / count;
      const u = x + h * (lean * (t + .065*sin(t*12)) + .045 * bell());
      const v = y - h * (t + .044*bell());
      const [px,py] = knots[i-1];
      const w = d * (1.28 - t);
      brush(px, py, u, v, w, ink, .9);
      spot(px,py,w*.57,w*.54,ink);
      if (h > 64) {
        for (let j=0; j<5; j++) {
          const r = rand(-.5,.54)*w;
          path([[px+r,py],[mix(px,u,.57)+r+.09*w,mix(py,v,.57)],[u+r*.94,v]],rand(.07,.2),rand(.06,.15)*w, j%3===0?'#fff':'#000');
        }
      }
      knots.push([u,v]);
    }
    for (let i = 2; i <= count; i++) {
      const [px,py] = knots[i];
      const t = i / count;
      const dir = i%2 ? -1 : 1;
      const span = dir * h * rand(.24,.42) * (1.08 - t*.52);
      const a = px + span * .46, b = py + h * rand(-.085,.048);
      const u = px + span, v = b - h * rand(.018,.095);
      brush(px,py,a,b, d * (.62 - .34*t), ink, .55);
      brush(a,b,u,v,d * .28,ink,.31);
      spot(a,b,.17*d,.17*d,ink);
      if(h>85) {
        const checkpoint = seed;
        const bx=mix(px,a,.64), by=mix(py,b,.64);
        const ex=bx+.28*span, ey=by-h*rand(.027,.08);
        brush(bx,by,ex,ey,d*.11,ink);
        brush(ex,ey,ex+span*.23,ey-h*.024,d*.082,ink);
        brush(ex,ey,ex-span*.035,ey-h*.039,d*.064,ink);
        if (i===4 || i===7) pad(ex,ey-h*.04,h*.082, ink*.91);
        seed = checkpoint;
      }
      for(let j=0; j<4; j++) {
        const q = rand(.06,1);
        const ex = a + q * (u-a), ey = b + q * (v-b);
        const fx = ex + span * rand(-.14,.16), fy = ey - h * rand(.015,.085);
        brush(ex,ey,fx,fy,d * .15,ink);
        if (i !== 2 || j === 0) pad(fx,fy,h*rand(.056,.13),ink);
      }
      pad(u,v,h*rand(.055,.109),ink);
    }
    const [u,v] = knots[count];
    pad(u,v, h*.12,ink);
    pad(u-h*.1,v+h*.014,h*.13,ink);
  }

  // Brush texture of the shoals and boulders.
  function rock(x,y,w,h,ink) {
    const head = x + w*rand(-.34,.28);
    const edge = [[x-w*.5,y], [x-w*.41,y-.51*h], [head-.12*w,y-.97*h], [head+.13*w,y-h], [x+.44*w,y-h*rand(.22,.83)], [x+w*.51,y]];
    path(edge, .92, null, '#fff');
    path(edge, ink*rand(.64,.9));
    path([edge[2],edge[3],edge[4],edge[5],[head-.05*w,y],[head-.06*w,y-.54*h]],ink*.63);
    for(let i=0;i<15;i++) {
      const b = rand(0,.86), q = rand(-.21,.21);
      const a = head + q*w + (x-head)*b;
      const v = y - .95*h*(1-b);
      brush(a,v,a+q*w*.38,y-rand(.04,.6)*h*(1-b),w*rand(.01,.067),ink*rand(.12,.64),.15,random()<.26?'#fff':'#000');
    }
    path(edge,ink*.63, .28 + w*.009);
    const saved = seed;
    if (h > 8) {
      for (let m = 0; m < 118; m++) {
        const u = rand(-.38,.38), v = rand(.12,.94);
        const b = mix(head,x,v) + w*u*sqrt(v), c = y - (1-v)*h;
        brush(b,c,b+u*w*rand(-.08,.2),c+h*rand(.03,.24),rand(.18,2.1),ink*rand(.09,.44),.25,random()<.25?'#fff':'#000');
      }
    }

    seed = saved;
    brush(x-w*.61,y,x+w*.76,y+rand(0,.7),.75+h*.048,ink*.93);
  }
  function shore(x,y,w,h,ink) {
    const rise = u => h * (1 - u*u) * (.72 + .31 * wash(u*3.5,x));
    for(let j=0;j<90;j++) {
      const q = rand(-.99,.99);
      const u = x + q*w;
      const v = y - max(0,rise(q));
      if(j%8===0) pine(u, v+3, h*rand(.26,1.47),rand(-.26,.26), ink * .84);
      else pad(u, v + rand(-1,5), h*rand(.05,.39),ink * .88);
    }
    for(let j=0;j<66;j++) {
      const q = j/33 - 1;
      const u = x + q*w;
      rock(u,y+rand(-1,1),w*rand(.08,.31), abs(rise(q))*rand(.67,1.32)+1,ink);
    }
    for (let j=0;j<38;j++) {
      const u = x+rand(-w,w), v=y+rand(0,9);
      brush(u,v,u+rand(6,w*.55),v,rand(.22,1.35),ink * rand(.14,.46));
    }
  }

  // Lift pigment along horizontal bands to form drifting vapour.
  function cloud(x,y,w,h,amount) {
    const y0=max(0, floor((y-h*1.9)*k)), y1=min(height,floor((y+h*1.9)*k));
    const src = g.getImageData(0,y0,width,y1-y0);
    const a = src.data;
    for(let r=y0;r<y1;r++) {
      for(let c=max(0, floor((x-w)*k)); c<min(width,(x+w)*k); c++) {
        const u=c/k, v=r/k;
        const d=abs(v-y+h*.28*wash(u*.009,v*.021)+h*.18*n(u*.015,v*.085))/h;
        const fog=amount*ease(1,0,abs(u-x)/w)*ease(1,0,d)*sat(.75+.37*wash(u/54,v/7));
        const i=((r-y0)*width+c)*4;
        a[i]=mix(a[i],255,fog);
        a[i+1]=mix(a[i+1],255,fog);
        a[i+2]=mix(a[i+2],255,fog);
      }
    }
    g.putImageData(src,0,y0);
  }
  cloud(412,469,463,56,.62);
  cloud(731,508,419,49,.61);
  cloud(1204,475,417,61,.38);
  cloud(500,624,638,47,.72);
  cloud(949,575,382,48,.6);
  cloud(190,556,224,20,.38);

  // The far bank, with a five-storey pagoda partially screened by trees.
  function pagoda(x, y, size, ink) {
    g.save();
    g.translate(x, y);
    g.scale(size,size);
    for(let j = 0; j < 5; j++) {
      const top = -11*j, w = 14.7 - j*1.64, e = top - 11;
      path([[-w*.58,top],[-w*.58,e],[w*.58,e],[w*.58,top]],1,null,'#fff');
      path([[-w*.58,top],[-w*.58,e],[w*.58,e],[w*.58,top]],.32*ink);
      path([[w*.12,top],[w*.12,e],[w*.57,e],[w*.57,top]],ink*.78);
      for(let i=-3; i<=3; i++) {
        const q=i*w*.16;
        path([[q,e],[q,top]],ink*.89,i===0?1.4:.64);
      }
      const z = j===4 ? -11 : -6;
      path([[-w*1.12,e-3],[-w*.81,e-1],[-w*.35,e+z],[w*.35,e+z],[w*.84,e-1],[w*1.12,e-3],[w*.88,e+.5],[0,e+2],[-w*.83,e+.4]], ink*.97);
      path([[-w*.84,e],[0,e+1.2],[w*.84,e]],ink*.52,.55,'#fff');
      path([[-w*1.11,e-3],[-w*.89,e-1.2],[-w*.28,e+z-1],[w*.32,e+z-1],[w*.88,e-1.2],[w*1.11,e-3]],ink*.8,.88);
      path([[-w*.73,top-1.5],[w*.77,top-1.5]],ink,.85);
    }
    brush(0,-65,0,-82,2,ink,.33);
    for(let j=0;j<5;j++) spot(0,-67-j*1.65,2.3-j*.33,.6,ink);
    g.restore();
  }
  pagoda(171,727,.95,.67);
  pine(142,729,38,.09,.58);
  pine(188,737,28,.12,.58);
  pine(194,737,31,.15,.57);
  seed = 3110341887;
  shore(58,736,208,24,.49);
  shore(937,758,209,14,.29);
  shore(1230,764,286,46,.56);
  shore(1032,795,156,19,.55);
  shore(21,792,181,23,.7);

  // Shattered reflections. The mirror plane is stretched horizontally,
  // broken up by very fine ripples and lost in mist towards the middle.
  {
    const from = floor(k*500);
    const image = g.getImageData(0,from,width,height-from);
    const a = image.data;
    for(let r=floor(744*k);r<height;r++) {
      const y = r/k;
      for(let u=0;u<width;u++) {
        const x = u/k;
        const left = x < 425;
        const level = left ? (x<204 ? 793 : 739) : (x>879 && x<1194 ? 795 : 764);
        if(y < level) continue;
        const d = y-level;
        const wobble = wash(x*.011,y*.41);
        const p = floor(x*k + k*min(42,d*.55)*wobble);
        const q = floor((level - d*.97 + 9*wobble + 7*n(x*.009,y*1.7))*k)-from;
        if(p<0 || p>=width || q<0)continue;
        const i = ((r-from)*width+u)*4;
        const m = a[(q*width+p)*4];
        const seam = left ? abs(x-204) : min(abs(x-879),abs(x-1194));
        const strength = (.22 + .2 * wobble - .0011*d) * ease(0,36,seam);
        const value = mix(a[i],m,max(0,strength));
        a[i]=a[i+1]=a[i+2]=value;
      }
    }
    g.putImageData(image,0,from);
  }
  for (let j=0;j<1580;j++) {
    const y = rand(748,1040), x = rand(-30,1300);
    const air = ease(729,841,y)*(.6 + .39 * n(y*.1, x*.01));
    brush(x, y, x+rand(4,89), y+bell(), rand(.18,1.38), air * rand(.04,.16));
  }

  function skiff(x,y) {
    g.save();
    g.translate(x,y);
    // Reflected hull and awning.
    for (let i=0;i<280;i++) {
      const u=bell()*45;
      const v=rand(1,2+max(1,28-abs(u)*.4));
      brush(u-7,v,u+rand(0,15),v+.25*bell(),rand(.2,1.4),rand(.06,.45)*(1-v/31));
    }
    for (let j=0;j<52;j++) {
      const u=bell()*66, v=rand(0,9);
      brush(u,v,u+rand(-1,29),v+bell()*.6,rand(.1,.85),rand(.08,.46));
    }
    path([[-64,-12],[-42,-7],[-13,-5],[22,-6],[46,-8],[60,-12],[56,-6],[46,-1],[29,.2],[-34,0],[-49,-2],[-58,-7]],.96);
    path([[-61,-11],[-31,-7],[10,-6.5],[44,-8.5],[60,-11]],.67,.85);
    path([[-55,-8],[-29,-4],[24,-4.5],[52,-7]],.66,.5,'#fff');
    // Bamboo canopy and its dark opening.
    path([[-41,-7],[-39,-16],[-35,-22],[-29,-24],[-6,-23],[0,-21],[5,-15],[7,-5]],.76);
    for(let i=0;i<43;i++) {
      const u=-39+i*.76;
      path([[u,-7],[u+1,-14.3],[u+3,-19.6],[u+6,-22]],rand(.13,.6),rand(.14,.29),i%3===1?'#fff':'#000');
    }
    for(let i=0;i<5;i++) {
      const u=-39+i*7.6;
      path([[u,-7],[u+1,-14],[u+3.8,-20.5],[u+7,-23]],rand(.33,.63),.78,'#000');
      path([[u+.64,-7],[u+1.9,-14],[u+4.5,-20.5],[u+7,-23]],rand(.33,.63),.42,'#fff');
    }
    path([[-8,-5],[-7,-14],[-4,-19],[0,-20],[5,-16],[7,-6]],.93);
    // Ferryman with woven hat, one knee bent, hands on a pole.
    path([[17,-5],[20,-14],[18.6,-14],[20,-18],[22,-25],[24,-27],[27,-27],[30,-24],[29,-18],[31,-13],[33,-12],[32.2,-12],[35,-7],[37,-6],[32,-6],[26,-11],[24,-6]],.98);
    path([[22,-23],[19,-18],[16,-11],[19,-12],[17,-9],[26,-10],[32,-13],[31,-15],[27,-22]],.95);
    path([[23,-16],[26,-16.6],[30,-17]],.53,.29,'#fff');
    path([[26,-13],[29,-13.6]],.53,.6,'#fff');
    path([[24,-26],[24,-30.8],[29,-30],[30.3,-28.2],[29,-28],[29,-26],[27,-25]],.92);
    path([[17,-31],[26,-35],[36,-29],[30,-29],[24,-29.4]],.97);
    path([[20,-31],[27,-30],[33,-30]],.63,.38,'#fff');
    path([[26,-24],[33,-21],[38,-22],[35,-19],[32,-18],[27,-19]],.98);
    path([[24,-22],[28,-18],[36,-18.8]],.87,1.7);
    path([[17,-31],[16,-29],[13,-30]],.8,.43);
    brush(19,-40,71,12,1.02,.95,.58);
    brush(57,12,91,12.3,.78,.58);
    brush(67,13.7,80,13.86,.62,.29);
    path([[23,-25],[21,-19],[23,-17]],.67,.65,'#fff');
    brush(-47,-9,-73,-3,1.38,.84,.46);
    g.restore();
  }
  seed = 3136689898;
  if (!layers) skiff(512,865);

  // The framing pines and the two banks, cropped like a handscroll.
  seed = 3150659206;
  pine(1223,907,288,-.46,.95);
  pine(1140,923,166,-.54,.93);
  pine(1291,863,237,-.12,.93);
  pine(1060,972,99,-.38,.9);
  pine(114,1002,120,.42,.92);
  pine(17,969,184,.26,.98);
  pine(-15,941,130,.2,.86);
  mountain([[-30,883],[9,913],[44,941],[68,957],[126,941],[164,961],[179,971],[218,974],[283,1016],[565,1170],[894,1009],[945,999],[984,972],[1037,941],[1101,931],[1148,892],[1178,881],[1225,879],[1261,847],[1322,828]],1.3,1050,1330,.11,7,6);
  mountain([[-10,926],[26,942],[100,971],[126,995],[188,985],[258,1012],[824,1154],[960,1010],[1048,967],[1105,966],[1173,932],[1210,923],[1300,877]],1.47,1080,1330,-.24,8,3);

  // A single ink/paper palette keeps the grey washes warm.
  const image = g.getImageData(0, 0, width, height);
  const px = image.data;
  const original = new Uint8ClampedArray(px);
  seed = 8733;
  for (let i = 0; i < px.length; i += 4) {
    const X = i / 4 % width, Y = floor(i / 4 / width);
    const x = X / k, y = Y / k;
    // An open nib leaves pigment at the edge of a stroke. Displace the
    // fibres by less than a needle width, preserving the unfiltered detail.
    const jitter = .7 * n(x*.83, y*.62) + .33*n(x*2.3,y*2.87);
    const u = min(width-1,max(0,Math.round(X + k*(.39*jitter + .31*n(x*.35,y*.13)))));
    const v = min(height-1,max(0,Math.round(Y + k*(.42*jitter + .24*n(x*.15,y*.31)))));
    const src = (v*width+u)*4;
    const grain = random() + random() - 1;
    const density = original[src+1] / 255;
    const dry = sat(1-density) * max(0, n(x*1.07,y*1.15) + 1.5*grain - .91);
    const tooth = grain * (4 + 7 * (1-density)) + 2.2 * wash(x * .64, y * .46) + 2.2 * wash(x / 63, y / 51) + dry * 24;
    px[i] = 15 + original[src] * .906 + tooth;
    px[i+1] = 18 + density * 225 + tooth;
    px[i+2] = 17 + original[src+2] * .85 + tooth;
  }
  g.putImageData(image, 0, 0);
  if (layers) {
    // Both planes occupy (30%,80%) to (50%,92%) of the original sheet.
    // Render open water with the same paper grain, then paint the entire
    // skiff, reflection and pole independently on a transparent sheet.
    const plane = document.createElement('canvas');
    plane.width = Math.round(256 * k);
    plane.height = Math.round(120 * k);
    const lake = g.getImageData(Math.round(384*k),800*k,plane.width,plane.height);
    g = plane.getContext('2d');
    g.putImageData(lake,0,0);
    const water = plane.toDataURL('image/webp', .94).split(',')[1];
    g.clearRect(0,0,plane.width,plane.height);
    g.scale(k,k);
    g.lineCap = g.lineJoin = 'round';
    seed = 3136689898;
    skiff(128,65);
    return {water, skiff:plane.toDataURL('image/webp', .98).split(',')[1]};
  }
  return paper.toDataURL('image/webp', .907).split(',')[1];
}

(async function generate() {
  const [, , size, destination] = process.argv;
  const layers = size === '--layers';
  if (!layers && size && (!destination || !Number.isInteger(+size / 32) || +size <= 0 || +size > 8192)) {
    throw new Error('Supply a width divisible by 32 (32–8192) and a destination WebP path.');
  }
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage();
    if (layers) {
      const planes = await page.evaluate(render, {width:4096, layers});
      for (const [name, data] of Object.entries(planes)) {
        const file = resolve(__dirname,'../src/editions/sumi-' + name + '.webp');
        const image = Buffer.from(data,'base64');
        writeFileSync(file, image);
        console.log(name, image.length, file);
      }
      return;
    }
    const targets = size ? [[+size, destination]] : [
      [1600, resolve(__dirname,'../src/editions/sumi-art-small.webp')],
      [4096, resolve(__dirname,'../src/editions/sumi-art.webp')],
    ];
    for (const [width, file] of targets) {
      const data = await page.evaluate(render, {width});
      const image = Buffer.from(data, 'base64');
      if (image.toString('ascii', 8, 12) !== 'WEBP') throw new Error('WebP export failed.');
      writeFileSync(file, image);
      console.log(width, image.length, file);
    }
  } finally {
    await browser.close();
  }
})();
