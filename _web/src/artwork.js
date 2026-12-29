// Let the browser resolve viewport size and device scale before fetching.
// The prepared image belongs only to this selection, including when cancelled.
export async function loadArtwork(src, alternatives, sizes, alt) {
  const image = new Image();
  image.alt = alt;
  image.decoding = 'async';
  image.fetchPriority = 'high';
  image.draggable = false;
  image.sizes = sizes;
  image.srcset = alternatives;
  image.src = src;
  await image.decode();
  return image;
}
