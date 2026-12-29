import './editions.css';

const catalogue = [
  ['orbit', 'Orbit', 'Particle field'],
  ['helix', 'Helix', 'Woven light'],
  ['index', 'Index', 'Paper sculpture'],
  ['cinema', 'Solstice', 'Motion picture'],
  ['sumi', 'Sumi', 'Ink on paper']
];
const modules = import.meta.glob('./editions/*.js');
const themes = {orbit:['#010209','#ece7dd'], helix:['#0b0b0b','#f3f2ed'], index:['#f5f3ec','#102dda'], cinema:['#0d0d0e','#f4f0e7'], sumi:['#f6f3ea','#191b1b']};
const root = document.documentElement;
const host = document.getElementById('editionArt');
const list = document.getElementById('styleList');
const status = document.getElementById('styleStatus');
let scene, current, pending = 0;
export function readSetting(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
export function saveSetting(key, value) {
  try { localStorage.setItem(key, value); } catch { /* private browsing */ }
}
export function updateChrome(light) {
  document.querySelector('meta[name="theme-color"]').content = themes[current || 'orbit'][Number(light)];
  document.getElementById('themeToggle').setAttribute('aria-pressed', String(light));
}
export function resizeEdition() { scene?.resize?.(); }
export function drawEdition(state) {
  if (root.classList.contains('menu-covered')) return true;
  if (current === 'orbit') return root.classList.contains('no-gl');
  scene?.frame?.(state);
  return true;
}
export function cancelEdition() {
  pending++;
  list.removeAttribute('aria-busy');
  status.textContent = '';
}
export async function initEditions({reduced, startOrbit, changed, close, navigate}) {
  const preview = document.getElementById('stylePreview');
  const showPreview = id => {
    for (const plate of preview.children) plate.classList.toggle('is-active', plate.dataset.style === id);
  };
  list.addEventListener('pointerleave', () => showPreview(current));
  list.addEventListener('focusout', () => showPreview(current));
  document.getElementById('openStyles').addEventListener('click', () => showPreview(current));
  const buttons = catalogue.map(([id, name, medium], index) => {
    const plate = document.createElement('div');
    plate.dataset.style = id;
    preview.append(plate);
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.style = id;
    button.innerHTML = '<span aria-hidden="true" class="swatch">0' + (index + 1) + '</span><span class="style-name">' + name +
      '</span><span class="style-medium">' + medium +
      '</span><i aria-hidden="true"></i>';
    button.addEventListener('click', () => select(id, true));
    button.addEventListener('pointerenter', () => showPreview(id));
    button.addEventListener('focus', () => showPreview(id));
    list.append(button);
    return button;
  });
  async function select(id, interactive = false) {
    const request = ++pending;
    if (id === current) { close(); return; }
    list.setAttribute('aria-busy','true');
    status.textContent = interactive ? 'Loading ' + catalogue.find(c => c[0] === id)[1] + '…' : '';
    try {
      const mod = id === 'orbit' ? null : await modules['./editions/' + id + '.js']();
      if (request !== pending) return;
      const artwork = await mod?.preload?.();
      if (request !== pending) return;
      scene?.destroy?.();
      scene = null;
      host.replaceChildren();
      root.dataset.edition = id;
      if (mod) scene = mod.mount({host, reduced, artwork, navigate});
      else startOrbit();
      current = id;
      resizeEdition();
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.style === current)));
      document.getElementById('fxBtn').hidden = current !== 'orbit' || root.classList.contains('no-gl');
      if (interactive) {
        saveSetting('mf-style', current);
        const url = new URL(location.href);
        url.searchParams.set('style', current);
        history.replaceState(history.state, '', url);
      }
      changed(interactive);
      status.textContent = '';
      if (interactive) close();
    } catch (error) {
      if (request !== pending) return;
      console.warn('Unable to display style:', error);
      if (!current || root.dataset.edition !== current) {
        current = null;
        if (id !== 'orbit') await select('orbit');
      }
      status.textContent = 'Style unavailable. Please try again.';
    } finally {
      if (request === pending) list.removeAttribute('aria-busy');
    }
  }
  const requested = new URLSearchParams(location.search).get('style') || readSetting('mf-style');
  await select(catalogue.some(([id]) => id === requested) ? requested : 'orbit');
}
