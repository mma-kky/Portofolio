// Floating tiles of the tools Makki uses, leaning toward the cursor. Loaded only when the device can run it.
import * as THREE from 'three';

// official logos, served from public/logos
const TILES = ['html5', 'css3', 'javascript', 'php', 'figma', 'github'];

function logoTexture(name) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#fbf8f1';
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  const img = new Image();
  img.onload = () => { g.drawImage(img, 56, 56, 144, 144); t.needsUpdate = true; };
  img.src = `logos/${name}.svg`;
  return t;
}

export function startScene(canvas, { still = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 12);
  scene.add(new THREE.AmbientLight(0xffffff, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-3, 5, 6);
  scene.add(key);

  const group = new THREE.Group();
  scene.add(group);
  const geo = new THREE.BoxGeometry(1, 1, 0.22, 1, 1, 1);
  const side = new THREE.MeshStandardMaterial({ color: 0xe9dcc4, roughness: 0.6 });
  const owned = [geo, side];
  const tiles = TILES.map((name, i) => {
    const tex = logoTexture(name);
    const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 });
    owned.push(tex, face);
    const m = new THREE.Mesh(geo, [side, side, side, side, face, side]);
    // a loose column to the left of the portrait, so the photo itself stays clear
    m.position.set(-2.3 - (i % 2) * 0.5, 2.7 - i * 1.05, -1 - (i % 3) * 0.6);
    m.rotation.set((Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 0.5);
    m.scale.setScalar(0.62 + (i % 3) * 0.06);
    m.userData = { base: m.position.clone(), spin: m.rotation.clone(), phase: i * 0.9 };
    group.add(m);
    return m;
  });

  const target = new THREE.Vector2(), now = new THREE.Vector2();
  const onMove = (e) => target.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);
  addEventListener('pointermove', onMove);

  const size = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  size();

  const clock = new THREE.Clock();
  const frame = () => {
    const t = clock.getElapsedTime();
    now.lerp(target, 0.06);
    group.rotation.y = now.x * 0.5;
    group.rotation.x = now.y * 0.3;
    for (const m of tiles) {
      const { base, spin, phase } = m.userData;
      m.position.y = base.y + Math.sin(t * 0.8 + phase) * 0.18;
      m.rotation.x = spin.x + Math.sin(t * 0.5 + phase) * 0.12;
      m.rotation.y = spin.y + Math.cos(t * 0.4 + phase) * 0.15 + now.x * 0.6;
    }
    renderer.render(scene, camera);
  };

  // run only while the hero is on screen and the tab is visible
  let onScreen = true;
  const sync = () => renderer.setAnimationLoop(!still && onScreen && !document.hidden ? frame : null);
  const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); });
  io.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  frame();
  sync();

  return () => {
    renderer.setAnimationLoop(null);
    io.disconnect();
    ro.disconnect();
    removeEventListener('pointermove', onMove);
    document.removeEventListener('visibilitychange', sync);
    owned.forEach((o) => o.dispose());
    renderer.dispose();
  };
}
