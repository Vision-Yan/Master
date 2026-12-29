import { loadArtwork } from '../artwork.js';
import large from './cinema-art.webp';
import compact from './cinema-art-small.webp';
import './cinema.css';

const duration = 24;
export async function preload() {
  const [image] = await Promise.all([
    loadArtwork(compact, compact + ' 2100w, ' + large + ' 5376w',
      '(orientation: portrait) 120vh, max(108vw, 172vh)',
      'A solar eclipse over a mountain strait. A bright bead on the corona lights the water.'),
    document.fonts.load('1em Anton').catch(() => {})
  ]);
  return image;
}

export function mount({ artwork, reduced, navigate }) {
  const film = document.createElement('article');
  film.className = 'film';
  film.innerHTML = `
    <div class="film__screen">
      <div class="film__shot"></div>
      <div class="film__titles">
        <div class="film__slate"><i></i><span></span></div>
        <h1></h1>
        <button class="film__work" type="button">Selected work
          <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M2 14H25M15 4l10 10-10 10"/></svg>
        </button>
      </div>
      <span class="film__tag">Solstice</span>
    </div>
    <div class="film__transport">
      <button type="button" class="film__play"><i></i></button>
      <span class="film__time" aria-hidden="true">00:00</span>
      <div class="film__track">
        <i></i>
        <input type="range" min="0" max="24" step="0.05" value="0" aria-label="Scene time, in seconds">
      </div>
      <span class="film__length">00:24</span>
      <button class="film__next" type="button">About <span aria-hidden="true">↓</span></button>
    </div>`;
  const find = selector => film.querySelector(selector);
  const text = id => document.getElementById(id).textContent;
  const lines = Array.from(document.querySelectorAll('#heroTitle .line'), item => item.textContent);
  find('.film__slate span').textContent = lines.shift();
  for (const line of lines) {
    const part = document.createElement('span');
    part.textContent = line;
    find('h1').append(part, ' ');
  }
  const credit = document.createElement('div');
  credit.className = 'film-credit';
  credit.append(text('authorName'), document.createElement('i'), text('authorRole'));
  document.getElementById('logo').after(credit);
  const statement = document.createElement('p');
  statement.className = 'film-description';
  statement.textContent = text('heroDescription');
  document.querySelector('.about__main').append(statement);
  const shot = find('.film__shot');
  shot.append(artwork);
  document.getElementById('home').append(film);
  find('.film__work').onclick = () => navigate('#work');
  find('.film__next').onclick = () => navigate('#about');

  // Camera, embers and scrubber follow the same seekable 24-second loop.
  const fields = [0, 1, 2].map(layer => {
    const field = document.createElement('i');
    field.className = 'film__embers';
    field.style.boxShadow = Array.from({length: 36}, (_, i) => {
      const x = (i*37.38+layer*7.2)%110 - 5, y = 4+(i*53.72+layer*3)%85;
      return x+'vw '+y+'vh '+(.4+layer*.9)+'px '+(.12+layer*.53)+'px #ffc882';
    }).join(',');
    shot.append(field);
    return field;
  });
  const play = find('.film__play'), scrub = find('input'), marker = find('.film__track i');
  const clock = find('.film__time');
  let playing = !reduced, seeking = false, time = 0, prev = -1, mx = 0, my = 0;
  function label() {
    play.setAttribute('aria-label', playing ? 'Pause scene' : 'Play scene');
    play.classList.toggle('is-playing',playing);
  }
  label();
  play.onclick = () => { playing = !playing; label(); };
  scrub.oninput = () => { time = scrub.valueAsNumber; render(); };
  scrub.onpointerdown = event => {
    scrub.setPointerCapture(event.pointerId);
    seeking = true;
  };
  scrub.onlostpointercapture = () => { seeking = false; };
  function render() {
    const p = time / duration, angle = p * 2 * Math.PI;
    const scale = 1.014 + .042 * (1-Math.cos(angle));
    const dx = Math.sin(angle)*.52 + mx*.48, dy = my*.45;
    artwork.style.transform = 'translate3d('+ dx.toFixed(3)+'%,'+dy.toFixed(3)+'%,0) scale('+scale.toFixed(5)+')';
    for (let i = 0; i < fields.length; i++) {
      const t = (p * (i+1) + i*.32) % 1;
      fields[i].style.transform = 'translate3d('+ (t*5).toFixed(3) +'vw,'+ (-t*17).toFixed(3)+'vh,0)';
      fields[i].style.opacity = (Math.sin(t*Math.PI)*.78).toFixed(3);
    }
    marker.style.transform = 'scaleX('+p+')';
    if (!seeking) scrub.value = time;
    const seconds = Math.floor(time);
    if (seconds !== prev) {
      clock.textContent = '00:' + String(seconds).padStart(2,'0');
      prev = seconds;
    }
  }
  render();
  return {
    frame({dt, x, y, fade}){
      if (!playing || !fade || seeking) return;
      const factor = 1 - Math.exp(-dt*3);
      mx += (x-mx)*factor;
      my += (y-my)*factor;
      time = (time+dt)%duration;
      render();
    },
    destroy() { film.remove(); credit.remove(); statement.remove(); }
  };
}
