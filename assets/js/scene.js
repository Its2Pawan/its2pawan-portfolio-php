/* Its2Pawan — 3dnativWeb scroll scene, clean-room procedural model.
   Techniques (external-memory skills): browser-game-visuals (instancing,
   PBR values, emissive, fake volumetric fog/shafts, ACES grade),
   pbr-resources (metal F0-ish base, roughness discipline),
   motion-graphics (stagger/ease choreography, one hero motion).
   Content never depends on WebGL: fail = gradient fallback, text stays. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* reveal: animation-only enhancement, base state visible */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* nav + scroll progress */
const nav = document.getElementById('topNav');
let targetP = 0;
function onScroll() {
  const h = document.documentElement;
  targetP = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
  nav.classList.toggle('scrolled', h.scrollTop > 24);
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) document.querySelectorAll('[data-nav]').forEach(a =>
    a.classList.toggle('active', a.dataset.nav === '#' + e.target.id));
}), { rootMargin: '-38% 0px -55% 0px' });
document.querySelectorAll('section[id]').forEach(s => navIO.observe(s));

/* scroll acts: accent + camera + model pose morph (coffee-reel flavour) */
const ACTS = [
  { accent: 0x2dd4bf, fog: 0x0e1110, x: 2.9,  y: 0.1, z: -1.4, cam: [0, 1.5, 9.2],  rot: -0.35 },
  { accent: 0x22d3ee, fog: 0x0b1214, x: -3.2, y: 0.3, z: -2.2, cam: [0.6, 1.2, 8.2], rot: 0.5 },
  { accent: 0x2dd4bf, fog: 0x0c1210, x: 3.1,  y: 0.0, z: -2.6, cam: [-0.5, 1.1, 7.8], rot: 1.25 },
  { accent: 0xe8a33d, fog: 0x14100a, x: -3.0, y: 0.4, z: -2.2, cam: [0.4, 1.4, 8.4], rot: 2.0 },
  { accent: 0x2dd4bf, fog: 0x0b1114, x: 0,    y: 0.6, z: -3.2, cam: [0, 1.2, 9.0],  rot: 2.75 },
];

let THREE;
try { THREE = await import('three'); } catch { document.body.classList.add('no-webgl'); }
if (THREE) { try { initScene(THREE); } catch { document.body.classList.add('no-webgl'); } }

function initScene(THREE) {
  const canvas = document.getElementById('gl');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const mobile = () => innerWidth < 820;
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile() ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;      // cinematic grade
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0e1110, 9, 34);               // fake volumetric depth
  const camera = new THREE.PerspectiveCamera(46, innerWidth / innerHeight, 0.1, 120);
  camera.position.set(0, 1.5, 9.2);

  /* light rig: warm key + cool fill + accent rim */
  scene.add(new THREE.HemisphereLight(0xbfd8d2, 0x141210, 0.85));
  const key = new THREE.DirectionalLight(0xfff1dd, 2.4); key.position.set(5, 7, 6); scene.add(key);
  const rim = new THREE.PointLight(0x2dd4bf, 30); rim.position.set(-6, 2.5, -3); scene.add(rim);
  const fill = new THREE.PointLight(0x9fd8ff, 8); fill.position.set(-4, -2, 5); scene.add(fill);

  /* PBR materials — values, not guesses (pbr-resources) */
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xa7b0b2, metalness: 0.9, roughness: 0.38 }); // brushed metal
  const panelMat = new THREE.MeshPhysicalMaterial({ color: 0x2c3531, metalness: 0.1, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x2dd4bf, metalness: 0, roughness: 0.15, transparent: true, opacity: 0.32, emissive: 0x2dd4bf, emissiveIntensity: 0.25 });
  const glowMat  = new THREE.MeshStandardMaterial({ color: 0x0b2e29, emissive: 0x2dd4bf, emissiveIntensity: 2.2, roughness: 0.4 });

  /* --- procedural model: server tower (hosting/bots) + orbit rings --- */
  const model = new THREE.Group(); scene.add(model);
  const tower = new THREE.Group(); model.add(tower);
  const unitGeo = new THREE.BoxGeometry(1.7, 0.34, 1.15);
  const slotGeo = new THREE.BoxGeometry(1.34, 0.055, 0.03);
  const dotGeo  = new THREE.SphereGeometry(0.035, 10, 10);
  for (let i = 0; i < 7; i++) {
    const y = -1.25 + i * 0.42;
    const unit = new THREE.Mesh(unitGeo, i % 2 ? panelMat : frameMat);
    unit.position.y = y; unit.rotation.y = (i - 3) * 0.045; tower.add(unit);
    const slot = new THREE.Mesh(slotGeo, glowMat);
    slot.position.set(-0.08, y, 0.59); slot.rotation.y = unit.rotation.y; tower.add(slot);
    for (let d = 0; d < 3; d++) {
      const dot = new THREE.Mesh(dotGeo, glowMat);
      dot.position.set(0.62 + d * 0.12, y + 0.09, 0.59); tower.add(dot);
    }
  }
  /* side rails */
  [-0.92, 0.92].forEach(x => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 3.15, 0.09), frameMat);
    rail.position.set(x, 0.02, 0.52); tower.add(rail);
    const rail2 = rail.clone(); rail2.position.z = -0.52; tower.add(rail2);
  });
  /* beacon core on top */
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), glassMat);
  core.position.y = 1.95; tower.add(core);
  const coreInner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 0), glowMat);
  coreInner.position.y = 1.95; tower.add(coreInner);

  /* orbit rings + floating glass panels */
  const rings = [];
  [[2.05, 0.016, 1.15, 0.4], [2.45, 0.012, -0.7, 1.1]].forEach(([r, tube, rx, rz]) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 10, 140), glowMat);
    ring.rotation.set(rx, 0, rz); model.add(ring); rings.push(ring);
  });
  const panels = [];
  for (let i = 0; i < 6; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.035), glassMat);
    p.userData = { ph: i / 6 * Math.PI * 2, r: 2.25, sp: 0.22 + (i % 3) * 0.05, y: Math.sin(i * 2.1) * 0.9 };
    model.add(p); panels.push(p);
  }
  /* glow floor disc (fake reflection pool) + faint grid */
  const disc = new THREE.Mesh(new THREE.CircleGeometry(2.6, 48),
    new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.10, depthWrite: false }));
  disc.rotation.x = -Math.PI / 2; disc.position.y = -1.78; model.add(disc);
  const grid = new THREE.GridHelper(46, 46, 0x2dd4bf, 0x22302c);
  grid.position.y = -1.8; grid.material.transparent = true; grid.material.opacity = 0.16; scene.add(grid);

  /* instanced particles — one draw call (browser-game-visuals #1) */
  const N = mobile() ? 260 : 520;
  const inst = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.045),
    new THREE.MeshStandardMaterial({ color: 0xd8e6e0, metalness: 0.4, roughness: 0.35, emissive: 0x2dd4bf, emissiveIntensity: 0.35 }), N);
  const dummy = new THREE.Object3D(), seeds = [];
  for (let i = 0; i < N; i++) seeds.push({
    x: (Math.random() - 0.5) * 30, y: (Math.random() - 0.5) * 16,
    z: -Math.random() * 22 + 3, s: 0.5 + Math.random(), ph: Math.random() * 6.28 });
  scene.add(inst);

  /* fake light shaft — additive cone, honest fake volumetric */
  const shaft = new THREE.Mesh(new THREE.ConeGeometry(2.6, 7, 32, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.022,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  shaft.position.set(2.9, 3.4, -1.4); shaft.rotation.z = 0.32; scene.add(shaft);

  const cur = { accent: new THREE.Color(ACTS[0].accent), fog: new THREE.Color(ACTS[0].fog),
    x: ACTS[0].x, y: ACTS[0].y, z: ACTS[0].z, rot: ACTS[0].rot, cam: new THREE.Vector3(...ACTS[0].cam) };
  const tmp = new THREE.Color(), tmp2 = new THREE.Color();
  const damp = (a, b, l, dt) => a + (b - a) * (1 - Math.exp(-l * dt));
  let scrollP = 0;

  function resize() {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile() ? 1.5 : 2));
  }
  addEventListener('resize', resize); resize();

  let running = true;
  document.addEventListener('visibilitychange', () => running = !document.hidden);
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    if (!running) return;
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
    scrollP = damp(scrollP, targetP, reduced ? 30 : 4.2, dt);
    const f = Math.min(ACTS.length - 1.001, Math.max(0, scrollP * (ACTS.length - 1)));
    const i = Math.floor(f), k = f - i, A = ACTS[i], B = ACTS[Math.min(i + 1, ACTS.length - 1)];
    const L = (a, b) => a + (b - a) * k, l = reduced ? 30 : 3.0;
    cur.accent.lerp(tmp.set(A.accent).lerp(tmp2.set(B.accent), k), 1 - Math.exp(-l * dt));
    cur.fog.lerp(tmp.set(A.fog).lerp(tmp2.set(B.fog), k), 1 - Math.exp(-l * dt));
    const mx = mobile() ? 2.0 : L(A.x, B.x), my = mobile() ? L(A.y, B.y) + 2.0 : L(A.y, B.y);
    cur.x = damp(cur.x, mx, l, dt); cur.y = damp(cur.y, my, l, dt);
    cur.z = damp(cur.z, mobile() ? L(A.z, B.z) - 2.4 : L(A.z, B.z), l, dt);
    cur.rot = damp(cur.rot, L(A.rot, B.rot), l, dt);
    cur.cam.x = damp(cur.cam.x, L(A.cam[0], B.cam[0]), l, dt);
    cur.cam.y = damp(cur.cam.y, L(A.cam[1], B.cam[1]), l, dt);
    cur.cam.z = damp(cur.cam.z, mobile() ? L(A.cam[2], B.cam[2]) * 1.18 : L(A.cam[2], B.cam[2]), l, dt);

    model.position.set(cur.x, cur.y + (reduced ? 0 : Math.sin(t * 1.1) * 0.12), cur.z);
    model.scale.setScalar(mobile() ? 0.58 : 1);
    tower.rotation.y = cur.rot + (reduced ? 0 : Math.sin(t * 0.35) * 0.08);
    if (!reduced) {
      core.rotation.y += dt * 0.9; core.rotation.x += dt * 0.5;
      coreInner.rotation.y -= dt * 1.4;
      rings[0].rotation.z += dt * 0.25; rings[1].rotation.z -= dt * 0.18;
      panels.forEach(p => {
        const a = p.userData.ph + t * p.userData.sp;
        p.position.set(Math.cos(a) * p.userData.r, p.userData.y + Math.sin(t * 1.3 + p.userData.ph) * 0.16, Math.sin(a) * p.userData.r * 0.55);
        p.rotation.y = -a + Math.PI / 2;
      });
      for (let j = 0; j < N; j++) {
        const s = seeds[j];
        dummy.position.set(s.x, s.y + Math.sin(t * 0.7 + s.ph) * 0.35, s.z);
        dummy.rotation.set(t * 0.4 + s.ph, t * 0.3, 0);
        dummy.scale.setScalar(s.s); dummy.updateMatrix();
        inst.setMatrixAt(j, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    }
    glowMat.emissive.copy(cur.accent);
    glassMat.emissive.copy(cur.accent); glassMat.color.copy(cur.accent);
    rim.color.copy(cur.accent); disc.material.color.copy(cur.accent);
    shaft.material.color.copy(cur.accent);
    shaft.position.x = cur.x;
    scene.fog.color.copy(cur.fog);
    document.body.style.background = '#' + cur.fog.getHexString();
    document.documentElement.style.setProperty('--accent', '#' + cur.accent.getHexString());
    camera.position.copy(cur.cam);
    camera.lookAt(cur.x * 0.4, 0.1, -2);
    renderer.render(scene, camera);
  });
}
