/* Its2Pawan — scroll-morph scene (coffee-reel flavor morph, clean-room).
   Scroll = master timeline: har section ek "flavor" hai — accent, fog, hero
   position/scale/color aur floating orbs smoothly morph hote hain (lerp/damp).
   Picker se manual background, Auto = scroll morph wapas. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rootStyle = document.documentElement.style;

/* ---------- kinetic headings: letter split + stagger ---------- */
document.querySelectorAll('[data-kinetic]').forEach(el => {
  let i = 0;
  const walk = node => {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const word = document.createElement('span'); word.className = 'word';
          [...part].forEach(ch => {
            const s = document.createElement('span');
            s.className = 'ch'; s.style.setProperty('--i', i++); s.textContent = ch;
            word.append(s);
          });
          frag.append(word);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && child.tagName !== 'BR') walk(child);
    });
  };
  walk(el);
});

/* ---------- reveal + stagger containers + counters ---------- */
const revealIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); revealIO.unobserve(e.target);
  e.target.querySelectorAll?.('.stats strong').forEach(countUp);
  if (e.target.classList.contains('stats')) e.target.querySelectorAll('strong').forEach(countUp);
}), { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
document.documentElement.classList.add('js');
document.querySelectorAll('.reveal,.kinetic,.chips,.links').forEach(el => {
  revealIO.observe(el);
  const r = el.getBoundingClientRect();
  if (r.top < innerHeight && r.bottom > 0) el.classList.add('in');
});
setTimeout(()=>document.querySelectorAll('.hero .reveal,.hero .kinetic').forEach(el=>el.classList.add('in')),900);
function countUp(el) {
  const end = parseInt(el.textContent, 10); if (!end || reduced) return;
  const t0 = performance.now();
  const tick = t => { const p = Math.min(1, (t - t0) / 1100);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}

/* ---------- nav: scrolled state, progress, active section ---------- */
const nav = document.getElementById('topNav'), bar = document.getElementById('progressBar');
let scrollP = 0, targetP = 0;
function onScroll() {
  const h = document.documentElement;
  targetP = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
  nav.classList.toggle('scrolled', h.scrollTop > 24);
  bar.style.width = (targetP * 100).toFixed(2) + '%';
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  document.querySelectorAll('[data-nav]').forEach(a =>
    a.classList.toggle('active', a.dataset.nav === '#' + e.target.id));
}), { rootMargin: '-38% 0px -55% 0px' });
document.querySelectorAll('section[id]').forEach(s => navIO.observe(s));

/* ---------- flavor acts: one per section (scroll morph targets) ---------- */
const ACTS = [
  { accent:0x2dd4bf, fog:0x0c0f0e, hero:[3.15,.25,-1.2], scale:.92,    cam:[0,1.6,9],   spin:.38, pts:.5,  grid:false, mode:0 },
  { accent:0x22d3ee, fog:0x081014, hero:[-3.1,.4,-2], scale:.82,  cam:[.6,1.2,7.6],spin:.55, pts:1,   grid:false, mode:1 },
  { accent:0x2dd4bf, fog:0x0a1210, hero:[3,.1,-2.4],  scale:.9,   cam:[-.5,1,7.2], spin:.7,  pts:.3,  grid:true,  mode:3 },
  { accent:0xf5a524, fog:0x171008, hero:[-2.9,.5,-2], scale:.95,  cam:[.4,1.4,7.8],spin:.3,  pts:.4,  grid:false, mode:4 },
  { accent:0x2dd4bf, fog:0x08121a, hero:[0,.7,-3],    scale:1.12, cam:[0,1.1,8.4], spin:.45, pts:.9,  grid:false, mode:2 },
];
const MODES = {
  aurora:{accent:0x2dd4bf,fog:0x0c0f0e,pts:.5,grid:false,mode:0},
  stars:{accent:0x22d3ee,fog:0x081014,pts:1,grid:false,mode:1},
  rain:{accent:0x2dd4bf,fog:0x08121a,pts:.9,grid:false,mode:2},
  grid:{accent:0x2dd4bf,fog:0x0c0f0e,pts:.25,grid:true,mode:3},
  sunset:{accent:0xf5a524,fog:0x171008,pts:.35,grid:false,mode:4},
  void:{accent:0x5c665f,fog:0x000000,pts:.08,grid:false,mode:5},
};
let manual = null; // null = auto scroll morph
const pickerBtns = document.querySelectorAll('[data-bg]');
pickerBtns.forEach(b => b.addEventListener('click', () => {
  manual = b.dataset.bg === 'auto' ? null : b.dataset.bg;
  pickerBtns.forEach(x => { const on = x === b;
    x.classList.toggle('active', on); x.setAttribute('aria-pressed', on); });
}));

/* ---------- WebGL scene (graceful fallback) ---------- */
let THREE;
try { THREE = await import('three'); } catch { document.body.classList.add('no-webgl'); }
if (THREE) initScene(THREE);

function initScene(THREE) {
  const canvas = document.getElementById('gl');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias:true, powerPreference:'high-performance' }); }
  catch { document.body.classList.add('no-webgl'); return; }
  const mobile = () => innerWidth < 760;
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile() ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x05070c, 8, 42);
  const camera = new THREE.PerspectiveCamera(48, innerWidth/innerHeight, .1, 200);
  camera.position.set(0, 1.6, 9);
  scene.add(new THREE.HemisphereLight(0x8ea2ff, 0x0a0c18, 1.2));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4,6,6); scene.add(key);
  const rim = new THREE.PointLight(0x2dd4bf, 26); rim.position.set(-5,2,-3); scene.add(rim);

  const hero = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.55, .48, mobile() ? 140 : 220, 28),
    new THREE.MeshPhysicalMaterial({ color:0xd7e6f2, metalness:.35, roughness:.28, clearcoat:.7, emissive:0x2dd4bf, emissiveIntensity:.05 }));
  scene.add(hero);
  const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(3.4, 3), new THREE.ShaderMaterial({
    transparent:true, side:THREE.BackSide, depthWrite:false,
    uniforms:{ uTime:{value:0}, uAccent:{value:new THREE.Color(0x2dd4bf)}, uMode:{value:0} },
    vertexShader:'varying vec3 vP; void main(){vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`precision highp float; varying vec3 vP; uniform float uTime; uniform vec3 uAccent; uniform float uMode;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float a=n(vP.xy*1.3+uTime*.12)*n(vP.zy*1.1-uTime*.09);
        vec3 col=uAccent*(a*1.05+.08);
        if(uMode>3.5&&uMode<4.5) col=mix(vec3(.96,.65,.14),vec3(.08,.35,.32),clamp(vP.y*.25+.5,0.,1.))*(.5+a);
        if(uMode>4.5) col*=0.04;
        gl_FragColor=vec4(col,0.30);}`}));
  scene.add(shell);

  /* floating ingredient orbs (coffee-reel style) orbiting the hero */
  const orbs = [];
  const orbGeo = new THREE.SphereGeometry(.21, 24, 24);
  for (let i = 0; i < (mobile() ? 7 : 12); i++) {
    const m = new THREE.Mesh(orbGeo, new THREE.MeshPhysicalMaterial({
      color:0x2dd4bf, metalness:.2, roughness:.3, clearcoat:.7,
      emissive:0x2dd4bf, emissiveIntensity:.35 }));
    m.userData = { r: 2.5 + Math.random()*1.5, sp: .25 + Math.random()*.5,
                   ph: Math.random()*Math.PI*2, y: (Math.random()-.5)*2.4, s: .6 + Math.random()*.9 };
    m.scale.setScalar(m.userData.s); scene.add(m); orbs.push(m);
  }

  const N = mobile() ? 700 : 1600, pos = new Float32Array(N*3);
  for (let i = 0; i < N; i++) { pos[i*3]=(Math.random()-.5)*36; pos[i*3+1]=(Math.random()-.5)*22; pos[i*3+2]=-Math.random()*28+4; }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(pg, new THREE.PointsMaterial({
    color:0xbdc6ff, size:.055, transparent:true, opacity:.5 }));
  scene.add(points);
  const grid = new THREE.GridHelper(60, 60, 0x2dd4bf, 0x1b2140);
  grid.position.y = -3.4; grid.visible = false; scene.add(grid);

  const cur = { accent:new THREE.Color(ACTS[0].accent), fog:new THREE.Color(ACTS[0].fog),
    hero:new THREE.Vector3(...ACTS[0].hero), cam:new THREE.Vector3(...ACTS[0].cam),
    scale:1, spin:.38, pts:.5 };
  const tmpA = new THREE.Color(), tmpB = new THREE.Color();
  const damp = (a, b, l, dt) => a + (b - a) * (1 - Math.exp(-l * dt));

  function targets() {
    if (manual) { const m = MODES[manual];
      return { accent:m.accent, fog:m.fog, hero:ACTS[0].hero, cam:ACTS[0].cam,
               scale:1, spin:.4, pts:m.pts, grid:m.grid, mode:m.mode, rain:manual==='rain' }; }
    const f = Math.min(ACTS.length - 1.001, Math.max(0, scrollP * (ACTS.length - 1)));
    const i = Math.floor(f), t = f - i, A = ACTS[i], B = ACTS[Math.min(i+1, ACTS.length-1)];
    const L = (a, b) => a + (b - a) * t;
    tmpA.set(A.accent).lerp(tmpB.set(B.accent), t);
    const fogC = new THREE.Color(A.fog).lerp(new THREE.Color(B.fog), t);
    return { accent:tmpA.getHex(), fog:fogC.getHex(),
      hero:A.hero.map((v,k)=>L(v,B.hero[k])), cam:A.cam.map((v,k)=>L(v,B.cam[k])),
      scale:L(A.scale,B.scale), spin:L(A.spin,B.spin), pts:L(A.pts,B.pts),
      grid:(t < .5 ? A.grid : B.grid), mode:(t < .5 ? A.mode : B.mode), rain:false };
  }

  function resize() {
    camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile() ? 1.5 : 2));
  }
  addEventListener('resize', resize); resize();

  let running = true;
  document.addEventListener('visibilitychange', () => running = !document.hidden);
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    if (!running) return;
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
    scrollP = damp(scrollP, targetP, reduced ? 30 : 4.5, dt);
    const tg = targets(), l = reduced ? 30 : 3.2;
    cur.accent.lerp(tmpA.set(tg.accent), 1 - Math.exp(-l*dt));
    cur.fog.lerp(tmpA.set(tg.fog), 1 - Math.exp(-l*dt));
    const hx = mobile() ? 1.3 : tg.hero[0];
    const hy = mobile() ? tg.hero[1] + 1.5 : tg.hero[1];
    cur.hero.x = damp(cur.hero.x, hx, l, dt);
    cur.hero.y = damp(cur.hero.y, hy, l, dt);
    cur.hero.z = damp(cur.hero.z, mobile() ? tg.hero[2]-1.3 : tg.hero[2], l, dt);
    cur.cam.x = damp(cur.cam.x, tg.cam[0], l, dt);
    cur.cam.y = damp(cur.cam.y, tg.cam[1], l, dt);
    cur.cam.z = damp(cur.cam.z, mobile() ? tg.cam[2]*1.22 : tg.cam[2], l, dt);
    cur.scale = damp(cur.scale, tg.scale * (mobile() ? .55 : .88), l, dt);
    cur.spin = damp(cur.spin, tg.spin, l, dt);
    cur.pts = damp(cur.pts, tg.pts, l, dt);

    hero.position.set(cur.hero.x, cur.hero.y + (reduced ? 0 : Math.sin(t*1.2)*.16), cur.hero.z);
    hero.scale.setScalar(cur.scale);
    if (!reduced) { hero.rotation.y += dt * cur.spin; hero.rotation.x += dt * cur.spin * .62; }
    hero.material.color.copy(cur.accent).lerp(tmpA.set(0xffffff), .86);
    hero.material.emissive.copy(cur.accent);
    rim.color.copy(cur.accent);
    shell.material.uniforms.uTime.value = t;
    shell.material.uniforms.uAccent.value.copy(cur.accent);
    shell.material.uniforms.uMode.value = tg.mode;
    shell.rotation.y = t * .03;
    scene.fog.color.copy(cur.fog);
    document.body.style.background = '#' + cur.fog.getHexString();
    rootStyle.setProperty('--accent', '#' + cur.accent.getHexString());
    points.material.opacity = cur.pts;
    grid.visible = tg.grid;
    orbs.forEach((m, i) => {
      const u = m.userData, a = u.ph + (reduced ? 0 : t * u.sp);
      m.position.set(hero.position.x + Math.cos(a)*u.r*cur.scale,
                     hero.position.y + u.y + (reduced ? 0 : Math.sin(t*1.4 + i)*.22),
                     hero.position.z + Math.sin(a)*u.r*.55);
      m.material.color.copy(cur.accent).lerp(tmpA.set(0xffffff), .45);
      m.material.emissive.copy(cur.accent);
    });
    if (tg.rain && !reduced) {
      const a = pg.attributes.position;
      for (let i = 0; i < N; i++) { let y = a.getY(i) - dt*9; if (y < -11) y = 11; a.setY(i, y); }
      a.needsUpdate = true;
    } else if (!reduced) points.rotation.y = t * .012;
    camera.position.copy(cur.cam);
    camera.lookAt(hero.position.x * .45, .1, -2);
    renderer.render(scene, camera);
  });
}
