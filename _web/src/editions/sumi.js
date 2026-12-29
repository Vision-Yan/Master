import { loadArtwork } from '../artwork.js';
import large from './sumi-art.webp';
import compact from './sumi-art-small.webp';
import water from './sumi-water.webp';
import skiff from './sumi-skiff.webp';
import './sumi.css';

export const preload = () => loadArtwork(compact, compact + ' 1600w, ' + large + ' 4096w',
  '(orientation: portrait) 91vw, 59vw', 'A ferryman crosses a misty lake beneath a vermilion sun and pine-covered mountains.');

export function mount({ artwork, navigate, reduced, content }) {
  const home = document.getElementById('home');
  const leaf = document.createElement('article');
  leaf.className = 'ink';
  leaf.innerHTML = `
    <div class="ink__text">
      <h1 translate="no" class="notranslate"><span></span> <em></em></h1>
      <p class="ink__statement"></p>
      <button type="button" class="ink__link">Selected work <span aria-hidden="true">↘</span></button>
    </div>
    <figure class="ink__print">
      <button type="button" class="ink__art" aria-label="Open Still Waters in the artwork viewer">
        <span class="ink__scene">
          <span class="ink__flock" aria-hidden="true"></span>
        </span>
        <svg class="ink__seal" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="currentColor" d="M1 2 46 1 47 46 2 47Z"/>
          <path d="M7 39V9h14v30M8 23h12M27 9v13l7 17 6-17V9M28 11h12M14 9v14" fill="none" stroke="#fff8e9" stroke-width="2.5"/>
        </svg>
      </button>
      <figcaption><i>Still Waters</i>
        <button type="button" class="ink__expand">Expand <span aria-hidden="true">↗</span></button>
      </figcaption>
    </figure>`;
  const find = selector => leaf.querySelector(selector);
  const parts = content.name.trim().split(/\s+/);
  find('h1 span').textContent = parts.shift();
  find('h1 em').textContent = parts.join(' ');
  find('.ink__statement').textContent = content.hero.description;
  find('.ink__link').onclick = () => navigate('#work');
  const art = find('.ink__art');
  const scene = find('.ink__scene');
  scene.prepend(artwork);
  const flock = find('.ink__flock');
  for (const [x,y,w] of [[0,39,14],[21,12,19],[38,24,11],[54,49,15],[87,77,10]]) {
    const bird = document.createElement('span');
    bird.style.cssText = 'left:'+x+'%;top:'+y+'%;width:'+w+'%;--beat:-'+(x*.32)+'s';
    bird.innerHTML = '<svg viewBox="0 0 32 12"><path d="M0 0 Q11 3 16 8 Q24 1 32 2 Q20 5 16 12 Q11 5 0 0"/></svg>';
    flock.append(bird);
  }
  home.append(leaf);
  const navigation = document.createElement('nav');
  navigation.className = 'ink-nav';
  navigation.setAttribute('aria-label','Chapters');
  for (const link of document.querySelectorAll('#menuNav a[data-scroll]:not([href="#home"])')) {
    const entry = document.createElement('button');
    entry.textContent = link.dataset.navLabel;
    entry.onclick = () => navigate(link.getAttribute('href'));
    navigation.append(entry);
  }
  document.getElementById('logo').after(navigation);

  // Keep the high-detail print outside the transformed scroll container. Native
  // dialog handling provides focus restoration, Escape and background inertness.
  const viewer = document.createElement('dialog');
  viewer.className = 'ink-viewer';
  viewer.setAttribute('aria-label', 'Still Waters');
  viewer.innerHTML = `<div class="ink-viewer__bar"><i>Still Waters</i>
    <button type="button" class="ink-viewer__zoom" aria-pressed="false">Zoom in</button>
    <button type="button" class="ink-viewer__close">Close ×</button></div>
    <div class="ink-viewer__surface" tabindex="0"></div>`;
  const surface = viewer.querySelector('.ink-viewer__surface');
  const zoom = viewer.querySelector('.ink-viewer__zoom');
  document.body.append(viewer);
  // Touch uses native two-axis scrolling. On desktop, drag the enlarged print
  // directly, without treating the release after a pan as another zoom click.
  let drag = null;
  surface.onpointerdown = event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !surface.classList.contains('is-zoomed')) return;
    drag = { x:event.clientX, y:event.clientY, left:surface.scrollLeft, top:surface.scrollTop };
    surface.setPointerCapture(event.pointerId);
  };
  surface.onpointermove = event => {
    if (!drag) return;
    surface.scrollLeft = drag.left + drag.x - event.clientX;
    surface.scrollTop = drag.top + drag.y - event.clientY;
  };
  surface.onlostpointercapture = () => { drag = null; };
  const setZoom = active => {
    zoom.setAttribute('aria-pressed', String(active));
    zoom.textContent = active ? 'Fit to screen' : 'Zoom in';
    surface.classList.toggle('is-zoomed', active);
    surface.scrollTo((surface.scrollWidth - surface.clientWidth)/2, (surface.scrollHeight - surface.clientHeight)/2);
  };
  zoom.onclick = () => setZoom(!surface.classList.contains('is-zoomed'));
  viewer.querySelector('.ink-viewer__close').onclick = () => viewer.close();
  viewer.onclose = () => {
    document.documentElement.classList.remove('ink-viewing');
    surface.replaceChildren();
    setZoom(false);
  };
  const openPrint = () => {
    const full = new Image();
    full.src = large;
    full.alt = artwork.alt;
    full.draggable = false;
    full.onclick = () => {
      if (!surface.classList.contains('is-zoomed')) setZoom(true);
    };
    surface.replaceChildren(full);
    viewer.showModal();
    document.documentElement.classList.add('ink-viewing');
  };
  find('.ink__expand').onclick = openPrint;

  // A click opens the original full print. Dragging across the water steers
  // the boat instead, leaving vertical panning and pinch zoom to the browser.
  let startX, dragged = false, targetX = 0, targetY = 0;
  let x = 0, y = 0, lastY = 0, lastWake = -10, time = 0, nextWave = 0;
  const boat = document.createElement('span');
  boat.className = 'ink__boat';
  const waves = [];
  if (!reduced) {
    const planes = [water, skiff].map(url => {
      const image = new Image();
      image.src = url;
      image.alt = '';
      image.draggable = false;
      return image;
    });
    // Never show blank water or a second skiff during a slow load.
    Promise.all(planes.map(image => image.decode())).then(() => {
      if (!scene.isConnected) return;
      planes[0].className = 'ink__water';
      boat.append(planes[1]);
      scene.append(planes[0], boat);
    }).catch(() => {}); // The complete static print is already in place.
    for (let i = 0; i < 4; i++) {
      const wave = document.createElement('span');
      wave.className = 'ink__wave';
      wave.innerHTML = '<svg viewBox="0 0 200 30"><path d="M55 5Q8 7 4 15Q8 24 81 25M127 25Q196 21 195 14Q190 7 138 6M73 10Q29 11 27 16Q33 21 105 21M126 20Q175 19 171 13Q163 10 115 10"/></svg>';
      scene.append(wave);
      waves.push(wave);
    }
  }
  const stir = (px, py) => {
    const wave = waves[nextWave++ % waves.length];
    wave.style.left = px + '%';
    wave.style.top = py + '%';
    wave.getAnimations().forEach(a => a.cancel());
    wave.animate([
      {opacity:0, transform:'scale(.06)'},
      {opacity:.56, offset:.14},
      {opacity:0, transform:'scale(1)'}
    ], {duration:2380, easing:'cubic-bezier(.18,.55,.44,1)'});
  };
  const point = event => {
    if (reduced || !event.isPrimary) return;
    const bounds = art.getBoundingClientRect();
    const u = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const v = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    targetX = (u - .4) * 2;
    targetY = (v - .5) * 2;
    if (event.buttons && Math.abs(event.clientX - startX) > 7) dragged = true;
    if (time - lastWake > .38 && v > .76 && u > .22 && u < .71) {
      stir(u * 100, Math.max(82, v * 100));
      lastWake = time;
    }
  };
  art.onpointerdown = event => {
    dragged = false;
    startX = event.clientX;
    point(event);
    if (!reduced && event.isPrimary) art.setPointerCapture(event.pointerId);
  };
  art.onpointermove = point;
  art.onpointerleave = art.onpointercancel = () => { targetX = targetY = 0; };
  art.onclick = event => { if (!dragged || !event.detail) openPrint(); };
  return {
    frame({ scroll, fade, dt }) {
      if (reduced || !fade || viewer.open) return;
      time += dt;
      const next = Math.round(Math.min(1, scroll / innerHeight) * 250);
      if (next !== lastY) {
        scene.style.transform = next ? 'translateY(' + next * .018 + '%) scale(' + (1 + next * .0004) + ')' : '';
        lastY = next;
      }
      const ease = 1 - Math.exp(-dt * 2.3);
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      const glide = 50 * x + Math.sin(time * .42) * 7;
      const bob = 3 * y + Math.sin(time * 1.62) * .9;
      boat.style.transform = 'translate(' + glide.toFixed(2) + '%,' + bob.toFixed(2) + '%)';
      if (time - lastWake > 2.15 && boat.isConnected) {
        stir(45.55 + glide * .2, 87.7 + bob * .12);
        lastWake = time;
      }
      if (Math.abs(x - targetX) + Math.abs(y - targetY) > .0001) {
        flock.style.translate = (x * 52).toFixed(2) + '% ' + (y * 66).toFixed(2) + '%';
      }
    },
    destroy() {
      document.documentElement.classList.remove('ink-viewing');
      viewer.remove();
      navigation.remove();
      leaf.remove();
    }
  };
}
