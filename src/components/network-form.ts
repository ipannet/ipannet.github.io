import * as THREE from 'three';

const N = 46;

function fibonacciSphere(n: number) {
  const pts: THREE.Vector3[] = [];
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), t = g * i;
    const j = 0.86 + ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * 0.22; // stable jitter
    pts.push(new THREE.Vector3(Math.cos(t) * r * j, y * j, Math.sin(t) * r * j));
  }
  return pts;
}

export function mountNetwork(root: HTMLElement): boolean {
  const canvas = root.querySelector('canvas')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch { return false; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
  camera.position.set(0, 0, 4.6);
  const group = new THREE.Group();
  scene.add(group);

  // Nodes and the links between near neighbours
  const nodes = fibonacciSphere(N);
  const adj: number[][] = nodes.map(() => []);
  nodes.forEach((a, i) => {
    nodes.map((b, j) => ({ j, d: a.distanceTo(b) }))
      .filter((o) => o.j !== i).sort((x, y) => x.d - y.d).slice(0, 3)
      .forEach(({ j }) => { if (!adj[i].includes(j)) { adj[i].push(j); adj[j].push(i); } });
  });
  const edgePos: number[] = [];
  adj.forEach((ns, i) => ns.forEach((j) => { if (j > i) edgePos.push(...nodes[i].toArray(), ...nodes[j].toArray()); }));
  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePos, 3));
  const edgeMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.45 });
  group.add(new THREE.LineSegments(edgeGeo, edgeMat));

  const nodeMat = new THREE.MeshBasicMaterial();
  const nodeMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 10, 8), nodeMat, N);
  const m = new THREE.Matrix4();
  nodes.forEach((p, i) => { m.makeTranslation(p.x, p.y, p.z); nodeMesh.setMatrixAt(i, m); });
  group.add(nodeMesh);

  // The packet and the trail of the last few hops
  const accentMat = new THREE.MeshBasicMaterial();
  const packet = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), accentMat);
  group.add(packet);
  const TRAIL = 4;
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Array(TRAIL * 6).fill(0), 3));
  const trailMat = new THREE.LineBasicMaterial();
  const trail = new THREE.LineSegments(trailGeo, trailMat);
  group.add(trail);
  const hops: number[] = [0];
  let from = 0, to = adj[0][0], prog = 0;

  const paint = () => {
    const css = getComputedStyle(document.documentElement);
    const ink = new THREE.Color(css.getPropertyValue('--ink').trim());
    const accent = new THREE.Color(css.getPropertyValue('--line').trim());
    edgeMat.color.copy(ink); nodeMat.color.copy(ink);
    accentMat.color.copy(accent); trailMat.color.copy(accent);
  };
  paint();
  document.addEventListener('themechange', paint);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);

  const size = () => {
    const { width, height } = root.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height; camera.updateProjectionMatrix();
  };
  new ResizeObserver(size).observe(root); size();

  // Pointer turns the form; touch drags it
  const target = { x: 0.2, y: 0 }, rot = { x: 0.2, y: 0 };
  let spin = 0, dragging = false, lastX = 0;
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    target.y = (e.clientX / innerWidth - 0.5) * 1.2;
    target.x = 0.2 + (e.clientY / innerHeight - 0.5) * 0.6;
  }, { passive: true });
  canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerType === 'mouse') return;
    spin += (e.clientX - lastX) * 0.01; lastX = e.clientX;
  });
  const end = () => { dragging = false; };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);

  const updateTrail = () => {
    const a = trailGeo.getAttribute('position') as THREE.BufferAttribute;
    const recent = hops.slice(-(TRAIL + 1));
    for (let k = 0; k < TRAIL; k++) {
      const p = nodes[recent[Math.max(0, recent.length - 2 - k)] ?? from];
      const q = nodes[recent[Math.max(0, recent.length - 1 - k)] ?? from];
      a.setXYZ(k * 2, p.x, p.y, p.z); a.setXYZ(k * 2 + 1, q.x, q.y, q.z);
    }
    a.needsUpdate = true;
  };

  let raf = 0, visible = true, last = performance.now(), t = 0;
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const still = reduce.matches;
    if (!still) {
      t += dt; prog += dt * 1.6;
      if (prog >= 1) {
        prog = 0; hops.push(to); if (hops.length > 12) hops.shift();
        const choices = adj[to].filter((n) => n !== from);
        from = to; to = choices[Math.floor(Math.random() * choices.length)] ?? adj[to][0];
        updateTrail();
      }
    }
    packet.position.lerpVectors(nodes[from], nodes[to], still ? 0.5 : prog);
    rot.x += (target.x - rot.x) * 0.06;
    rot.y += (target.y + spin - rot.y) * 0.06;
    group.rotation.set(rot.x, rot.y + t * 0.1, 0);
    renderer.render(scene, camera);
    raf = visible && !still ? requestAnimationFrame(frame) : 0;
  };
  const start = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(root);
  // Under reduced motion, still respond to pointer/drag by re-rendering on demand
  addEventListener('pointermove', () => { if (reduce.matches) requestAnimationFrame(frame); }, { passive: true });
  document.addEventListener('themechange', () => requestAnimationFrame(frame));
  updateTrail();
  start();
  return true;
}
