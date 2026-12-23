const canvas = document.querySelector('#scene');
const flat = document.querySelector('#flat');
const studio = document.querySelector('.studio');
const status = document.querySelector('#status');
const toggle = document.querySelector('#toggle');
const materialReadout = document.querySelector('#material-readout');
const pill = document.querySelector('#mode-pill');
const [left, right, reset] = ['left', 'right', 'reset'].map(id => document.getElementById(id));
const cameraButtons = [left, right, reset];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const finishes = {
  mint: ['Mint alloy', '#aff7df', .32, .2],
  violet: ['Violet ceramic', '#b0a2ff', .18, .06],
  copper: ['Copper glass', '#ffac89', .46, .14],
};
let id = document.querySelector('input[name="material"]:checked').value;
let active = false;
let view;
let loading = false;

function updateNotice(message = '') {
  status.textContent = `${active ? '3D' : 'Flat'} preview. ${finishes[id][0]} selected.${message ? ` ${message}` : ''}`;
}

function selectMaterial(next) {
  if (!Object.hasOwn(finishes, next)) return;
  id = next;
  const [name, color, metalness, roughness] = finishes[id];
  studio.dataset.material = id;
  materialReadout.textContent = name.toUpperCase();
  if (view) {
    view.material.setValues({ color, metalness, roughness });
    view.indicator.setProperties({ backgroundColor: color });
    view.draw();
  }
  updateNotice();
}

document.querySelector('#materials').addEventListener('change', event => selectMaterial(event.target.value));

function setView(enabled, notice = '') {
  active = Boolean(enabled && view);
  canvas.hidden = !active;
  flat.hidden = active;
  toggle.setAttribute('aria-pressed', String(active));
  for (const button of cameraButtons) button.disabled = !active;
  pill.textContent = active ? 'WEBGL 3D' : 'FLAT';
  updateNotice(notice);
  if (active) view.resize();
}


function retireScene(message) {
  const old = view;
  view = undefined;
  setView(false, message);
  old?.dispose();
}

toggle.hidden = false;
for (const button of cameraButtons) button.hidden = false;
setView(false);

toggle.addEventListener('click', async () => {
  if (loading) return;
  if (view) { setView(!active); return; }
  loading = true;
  toggle.setAttribute('aria-busy', 'true');
  updateNotice('Loading 3D preview.');
  try {
    const { makeScene } = await import('./scene.js');
    view = makeScene({ canvas, color: finishes[id][1], isActive: () => active });
    setView(true);
    selectMaterial(id);
  } catch {
    retireScene('3D is unavailable. Material controls still work.');
    toggle.disabled = true;
  } finally {
    loading = false;
    toggle.removeAttribute('aria-busy');
  }
});
left.addEventListener('click', () => { view?.controls.rotateLeft(Math.PI / 12); updateNotice('View rotated left.'); });
right.addEventListener('click', () => { view?.controls.rotateLeft(-Math.PI / 12); updateNotice('View rotated right.'); });
reset.addEventListener('click', () => { view?.controls.reset(); updateNotice('Camera reset.'); });
motion.addEventListener('change', event => { if (event.matches && !loading) setView(false); });
canvas.addEventListener('webglcontextlost', event => {
  event.preventDefault();
  retireScene('Graphics connection lost. Reload to try 3D again.');
  toggle.disabled = true;
});
window.addEventListener('pagehide', event => { if (!event.persisted) retireScene(''); });
