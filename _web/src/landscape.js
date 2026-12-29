import './landscape.css';

// Keep the decoded plate only while mounted. A cancelled edition change
// must never replace the artwork for a more recent selection.
export function landscape(src, kind) {
  let loading;
  const preload = () => {
    if (loading) return loading;
    const plate = new Image();
    plate.alt = '';
    plate.className = 'landscape__plate';
    plate.src = src;
    loading = plate.decode().then(() => plate).catch(error => {
      loading = null;
      throw error;
    });
    return loading;
  };
  function mount({ host, reduced }) {
    const stage = document.createElement('div');
    stage.className = 'landscape';
    host.append(stage);
    loading.then(plate => { stage.prepend(plate); });
    loading = null;

    const isInk = kind === 'sumi';
    if (isInk) {
      const flock = document.createElement('div');
      flock.className = 'swifts';
      for (const [x, y, size, angle] of [[0,50,17,12],[22,7,12,-16],[44,31,19,-4],[55,58,11,2],[79,5,13,6],[100,42,7,-18]]) {
        const bird = document.createElement('span');
        bird.style.cssText = 'left:'+x+'%;top:'+y+'%;width:'+size+'px;rotate:'+angle+'deg;--phase:'+(-x*.27)+'s';
        bird.innerHTML = '<svg viewBox="0 0 28 12"><path d="M0 2Q10 3 14 8Q19 1 28 0Q19 4 14 12Q9 5 0 2Z"/></svg>';
        flock.append(bird);
      }
      stage.append(flock);
    } else if (!reduced) {
      // Two depth planes for the drifting sparks, independent of the camera.
      for (let i = 0; i < 2; i++) {
        const field = document.createElement('i');
        field.className = 'embers';
        const motes = Array.from({length: 52}, () => {
          const size = Math.random();
          return Math.random()*100 + 'vw ' + Math.random()*82 + 'vh ' + size*1.6 + 'px ' + size*.7 + 'px #ffcb8c';
        });
        field.style.boxShadow = motes.join(',');
        stage.append(field);
      }
    }
    let mx = 0, my = 0, lastTransform, opacity;
    return {
      frame({x, y, dt, scroll, fade}) {
        if (opacity !== fade) {
          stage.style.opacity = fade;
          stage.hidden = fade === 0;
          opacity = fade;
        }
        if (reduced || !fade) return;
        const damping = 1 - Math.exp(-dt*3.4);
        mx += (x - mx)*damping;
        my += (y - my)*damping;
        const z = Math.min(1, scroll / innerHeight);
        const transform = 'translate3d('+(-mx*.65).toFixed(3)+'%,'+(-my*.8-z*5).toFixed(3)+'%,0) scale('+(1.026+z*.125).toFixed(4)+')';
        if (transform !== lastTransform) stage.style.transform = lastTransform = transform;
      },
      destroy(){ stage.remove(); }
    };
  }
  return {preload, mount};
}
