import './index.css';

// A book with a circular spine. The page plane at each angle is radial,
// so drawing both halves of the book from back to front resolves visibility.
const leaves = 76;
const pages = Array.from({ length: leaves }, (_, index) => {
  const a = (index + 0.5) * Math.PI * 2 / leaves;
  return { a, c: Math.cos(a), s: Math.sin(a) };
}).sort((a, b) => a.s - b.s);

function leafPath(ctx, u, v, w, h) {
  // Project the page corners explicitly to keep the cut edge a constant
  // thickness in screen space, including when a page turns edge-on.
  const k = .945;
  ctx.beginPath();
  ctx.moveTo(-u + w * k, -v + h * k);
  ctx.lineTo(-u - w * k, -v - h * k);
  ctx.quadraticCurveTo(-u - w, -v - h, -u * k - w, -v * k - h);
  ctx.lineTo(u * k - w, v * k - h);
  ctx.quadraticCurveTo(u - w, v - h, u - w * k, v - h * k);
  ctx.lineTo(u + w * k, v + h * k);
  ctx.quadraticCurveTo(u + w, v + h, u * k + w, v * k + h);
  ctx.lineTo(-u * k + w, -v * k + h);
  ctx.quadraticCurveTo(-u + w, -v + h, -u + w * k, -v + h * k);
  ctx.closePath();
}

// Lighting stays fixed relative to each leaf. Reuse the 76 gradients
// between frames instead of allocating new color stops on every tick.
function inks(ctx, light) {
  return pages.map(({ c, s }) => {
    const key = .5 - .37 * s - .13 * c;
    const gradient = ctx.createRadialGradient(0, 0, .05, 0, 0, .42);
    const edge = light ? '#fffef9' : `hsl(227, 100%, ${57 + 23 * key}%)`;
    if (light) {
      gradient.addColorStop(0, '#233682');
      gradient.addColorStop(.55, `hsl(225, 44%, ${39 + key * 28}%)`);
      gradient.addColorStop(.87, `hsl(224, 50%, ${64 + key * 28}%)`);
      gradient.addColorStop(1, '#fffdf2');
    } else {
      gradient.addColorStop(0, '#000143');
      gradient.addColorStop(.5, `hsl(238, 100%, ${19 + key * 18}%)`);
      gradient.addColorStop(.87, `hsl(231, 100%, ${39 + key * 16}%)`);
      gradient.addColorStop(1, '#2850ff');
    }
    return { gradient, edge };
  });
}

function print(ctx, t, mx, my, palette) {
  const tilt = .69 + .095 * Math.sin(t * .36) + my * .14;
  const spin = -.68 + .1 * Math.sin(t * .22) + mx * .18;
  const face = Math.cos(tilt), side = Math.sin(tilt);
  const phase = .44 + t * .14 - mx * .38 + my * .12;
  const unit = ctx.canvas.width / 2.25;
  ctx.resetTransform();
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.translate(ctx.canvas.width / 2, ctx.canvas.height / 2);
  ctx.scale(unit, unit);
  ctx.rotate(spin);
  ctx.lineWidth = Math.max(.0028, .85 / unit);

  for (let i = 0; i < pages.length; i++) {
    const { a, c, s } = pages[i];
    const twist = a * 1.5 + phase + .13 * Math.sin(2 * a + t * .45);
    const cos = Math.cos(twist), sin = Math.sin(twist);
    const x = .66 * c, y = .66 * s * face;
    const u = .389 * cos * c, v = .389 * (cos * s * face - sin * side);
    const w = -.21 * sin * c, h = -.21 * (sin * s * face + cos * side);
    ctx.translate(x, y);
    leafPath(ctx, u, v, w, h);
    ctx.strokeStyle = palette[i].edge;
    ctx.fillStyle = palette[i].gradient;
    ctx.fill();
    ctx.stroke();
    ctx.translate(-x, -y);
  }
}

export function mount({ host, reduced }) {
  const canvas = document.createElement('canvas');
  canvas.className = 'index-book';
  host.append(canvas);
  const ctx = canvas.getContext('2d');
  const stage = document.querySelector('.hero__stage');
  const title = document.querySelector('.hero__title');
  let mx = 0, my = 0, printedLight, opacity, position, palette, bottom;
  function resize() {
    // Use offsets in the poster grid, independent of the scroll transform.
    const stacked = getComputedStyle(stage).getPropertyValue('--stacked').trim() === '1';
    const top = stacked ? 24 : 0;
    const width = stage.offsetWidth;
    const height = (stacked ? title.offsetTop : stage.offsetHeight) - top;
    const length = Math.max(1, Math.min(width * (stacked ? 1.05 : .49), height));
    canvas.style.left = stage.offsetLeft + width * (stacked ? .5 : .245) + 'px';
    const center = stage.offsetTop + top + height * .5;
    bottom = center + length * .5;
    canvas.style.top = center + 'px';
    canvas.style.width = length + 'px';
    const size = Math.min(1728, Math.ceil(length * Math.max(devicePixelRatio, 1.5)));
    if (canvas.width !== size || canvas.height !== size) {
      canvas.width = canvas.height = size;
      printedLight = undefined;
    }
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  observer.observe(title);
  return {
    resize,
    frame({ time, dt, x, y, light, fade, scroll = 0 }) {
      if (!ctx) return;
      if (scroll >= bottom) fade = 0;
      if (fade === 0 && opacity === 0) return;
      if (position !== scroll) {
        position = scroll;
        canvas.style.transform = `translate3d(-50%, calc(-50% - ${scroll}px), 0)`;
      }
      if (fade !== opacity) {
        canvas.style.opacity = fade;
        opacity = fade;
      }
      if (fade <= 0 || (reduced && printedLight === light)) return;
      if (!palette || printedLight !== light) palette = inks(ctx, light);
      const f = 1 - Math.exp(-dt * 4.6);
      mx += (x - mx) * f;
      my += (y - my) * f;
      print(ctx, reduced ? 0 : time, reduced ? 0 : mx, reduced ? 0 : my, palette);
      printedLight = light;
    },
    destroy() {
      observer.disconnect();
      canvas.remove();
      canvas.width = canvas.height = 0;
    },
  };
}
