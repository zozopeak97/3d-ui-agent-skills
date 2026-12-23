import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Container, reversePainterSortStable } from '@pmndrs/uikit';

export function makeScene({ canvas, color, isActive }) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.localClippingEnabled = true;
  renderer.setTransparentSort(reversePainterSortStable);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(40, 1, .1, 50);
  camera.position.set(4.2, 2.9, 6.4);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, .15, 0);
  controls.enablePan = false;
  controls.minDistance = 4.2;
  controls.maxDistance = 11;
  controls.minPolarAngle = .45;
  controls.maxPolarAngle = Math.PI * .47;
  controls.update();
  controls.saveState();
  const group = new T.Group();
  scene.add(group);
  scene.add(new T.HemisphereLight('#ffdbc4', '#7e4c32', 2.1));
  for (const [color, power, x, y, z] of [['#d7fff2', 4, 3, 5, 3], ['#ffc492', 3, -3, 1, -2]]) {
    const light = new T.DirectionalLight(color, power);
    light.position.set(x, y, z);
    scene.add(light);
  }
  const material = new T.MeshStandardMaterial({ color: color });
  const knot = new T.Mesh(new T.TorusKnotGeometry(.86, .28, 120, 16), material);
  knot.position.y = .28;
  knot.rotation.set(.28, .2, -.2);
  group.add(knot);
  const pedestal = new T.Mesh(new T.CylinderGeometry(1.3, 1.48, .2, 48), new T.MeshStandardMaterial({ color: '#463a33', metalness: .22, roughness: .32 }));
  pedestal.position.y = -1.15;
  group.add(pedestal);
  const ring = new T.Mesh(new T.TorusGeometry(1.5, .018, 6, 64), new T.MeshBasicMaterial({ color: '#ffca90' }));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -1.06;
  group.add(ring);

  // pmndrs/uikit lays out decorative panels in the scene. The equivalents and
  // all controls live in the DOM, not in the canvas accessibility tree.
  const board = new Container({ sizeX: 1.18, sizeY: .48, backgroundColor: '#4a3328', borderRadius: 16, padding: 10, gap: 8, flexDirection: 'row' });
  board.position.set(1.33, 1.1, -.3);
  board.rotation.y = .15;
  const indicator = new Container({ flexGrow: 2, backgroundColor: color, borderRadius: 8 });
  board.add(indicator, new Container({ flexGrow: 1, backgroundColor: '#d3a375', borderRadius: 8 }));
  scene.add(board);

  let pending = 0;
  function draw() {
    if (!isActive() || pending) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      if (!isActive()) return;
      board.update(0);
      renderer.render(scene, camera);
    });
  }
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas.parentElement;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    draw();
  }
  const observer = new ResizeObserver(() => { if (isActive()) resize(); });
  observer.observe(canvas.parentElement);
  controls.addEventListener('change', draw);
  function dispose() {
    if (pending) cancelAnimationFrame(pending);
    observer.disconnect();
    controls.dispose();
    board.dispose();
    group.traverse(child => { child.geometry?.dispose(); child.material?.dispose(); });
    renderer.dispose();
  }
  return { controls, material, indicator, draw, resize, dispose };
}
