import { loadArtwork } from '../artwork.js';
import large from './cinema-art.webp';
import compact from './cinema-art-small.webp';
import './cinema.css';

export async function preload() {
  const [image] = await Promise.all([
    loadArtwork(compact, compact + ' 2100w, ' + large + ' 5376w',
      '(orientation: portrait) 153vh, max(104vw, 215vh)',
      'A solar eclipse over a mountain strait. A bright bead on the corona lights the water.'),
    document.fonts.load('1em Anton').catch(() => {})
  ]);
  return image;
}

export function mount({ artwork, reduced, navigate, content, animateTitle }) {
  const film = document.createElement('article');
  film.className = 'film';
  film.innerHTML = `
    <div class="film__shot"></div>
    <div class="film__titles">
      <h1 class="notranslate" translate="no"></h1>
      <button class="film__work" type="button">Selected work
        <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M2 14H25M15 4l10 10-10 10"/></svg>
      </button>
    </div>`;
  const title = film.querySelector('h1');
  const lines = content.hero.titleLines.slice(-2);
  title.setAttribute('aria-label', lines.join(' '));
  for (const line of lines) {
    const part = document.createElement('span');
    for (const letter of line) {
      const glyph = document.createElement('span');
      glyph.textContent = letter;
      glyph.className = 'hchar';
      part.append(glyph);
    }
    title.append(part, ' ');
  }
  const shot = film.querySelector('.film__shot');
  shot.append(artwork);
  document.getElementById('home').append(film);
  film.querySelector('.film__work').onclick = () => navigate('#work');
  const releaseTitle = animateTitle(title);
  const fields = reduced ? [] : [0, 1, 2].map(layer => {
    const field = document.createElement('i');
    field.className = 'film__embers';
    field.style.boxShadow = Array.from({length: 36}, (_, i) => {
      const x = (i*37.38+layer*7.2)%110 - 5, y = 4+(i*53.72+layer*3)%85;
      return x+'vw '+y+'vh '+(.4+layer*.9)+'px '+(.12+layer*.53)+'px #ffc882';
    }).join(',');
    shot.append(field);
    return field;
  });
  let mx = 0, my = 0, phase = 0, lastTransform;
  return {
    frame({dt, x, y, scroll, fade}) {
      if (reduced || !fade) return;
      const ease = 1 - Math.exp(-dt * 4);
      mx += (x - mx) * ease;
      my += (y - my) * ease;
      const progress = Math.min(1, scroll / innerHeight);
      // Let the image settle at rest. Only the small motes keep drifting.
      const transform = 'translate3d(' + (-mx * .9).toFixed(3) + '%,'
        + (-my * .85 + progress * 6).toFixed(3) + '%,0) scale(' + (1.032 + progress * .14).toFixed(4) + ')';
      if (lastTransform !== transform) {
        artwork.style.transform = transform;
        lastTransform = transform;
      }
      phase = (phase + dt / 29) % 1;
      fields.forEach((field, i) => {
        const t = (phase * (i + 1) + i * .32) % 1;
        field.style.transform = 'translate3d(' + (t * 5 - mx * (i + 1)).toFixed(3)
          + 'vw,' + (-t * 17 - my * (i + 1)).toFixed(3) + 'vh,0)';
        field.style.opacity = (Math.sin(t * Math.PI) * .75).toFixed(3);
      });
    },
    destroy() {
      releaseTitle?.();
      film.remove();
    }
  };
}
