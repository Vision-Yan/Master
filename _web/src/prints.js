// Five transparent printing plates, laid over each project's editable gradient.
// Reuse the same vector drawing at navigation, preview and detail sizes.
const plates = [
  () => lines(74, i => {
    const y = i*3.9, a = Math.round(168*Math.sin(i*.042));
    return '<path d="M-8 '+y+' C125 '+(y-a)+' 174 '+(y+a)+' 222 '+(y-a*.3)+' S378 '+y+' 424 '+(y-a*.35)+'"/>';
  }),
  () => lines(33, i => '<circle cx="'+(76+i*7.4)+'" cy="'+(147-65*Math.sin(i*.14))+'" r="'+(36+i*1.65)+'" fill="url(#sphere)" stroke-width=".6"/>'),
  () => lines(25, i => '<path fill="#fffbef" stroke="none" transform="rotate('+(i*14.4)+' 200 140)" d="M202 84 203 20 226 55 207 95Z"/>'),
  () => lines(50, i => '<rect x="70" y="61" width="260" height="158" rx="56" transform="rotate('+(i*3.6)+' 200 140) scale('+(1-i*.012)+') translate('+(i*3)+' '+(i*2)+')"/>'),
  () => lines(15, row => lines(20, col => {
    const a = 180*Math.sin(row*.21 + col*.25);
    return '<path transform="translate('+(col*22)+' '+(row*20)+') rotate('+a.toFixed(1)+')" stroke-width="3" d="M-7 0H7L3 -4"/>';
  }))
];
function lines(count, draw) {
  return Array.from({length: count}, (_, i) => draw(i)).join('');
}
const cache = new Map();
export function printFor(index) {
  const id = index % plates.length;
  if (!cache.has(id)) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice">' +
      '<defs><radialGradient id="sphere" cx=".32" cy=".21" r=".78"><stop stop-color="#fff8de"/><stop offset=".35" stop-color="#ff935e"/><stop offset=".75" stop-color="#de3065"/><stop offset="1" stop-color="#280d33"/></radialGradient></defs>' +
      '<rect width="400" height="280" fill="#0c0628" opacity=".29"/><g fill="none" stroke="#fffbea" stroke-width="1.25">' +
      plates[id]() + '</g></svg>';
    cache.set(id, 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")');
  }
  return cache.get(id);
}
