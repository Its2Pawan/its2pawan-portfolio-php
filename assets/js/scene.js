// Skills applied: 3dnativweb (scroll camera acts, fixed stage, content not canvas-dependent),
// browser-game-visuals 6 techniques: 1 procedural instancing 2 PBR textures 3 planar reflection-look
// 4 emissive bloom-look (sprite glow) 5 volumetric fake shafts/fog 6 cinematic ACES grade,
// threejs-scene-setup (pixelRatio cap, resize, loop), threejs-materials-lighting (Standard/Physical,
// hemisphere+key shadows, ACES), pbr-resources (measured-ish roughness/metalness: dielectric metalness 0,
// metal F0 ~0.9 albedo), procedural-gen (seeded RNG terrain), camera-systems (exp smoothing 1-exp(-rate*dt)),
// game-feel (eased bob/squash), motion-graphics (stagger/ease, no linear), ecc-frontend-design-direction (dark gaming).
import * as THREE from './vendor/three.module.min.js';
import {TEX} from './textures.js'; // ambientCG CC0 real PBR assets (Grass001/Rock030/Bark012/Foliage001)
const canvas=document.getElementById('scene');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let seed=1337; const rng=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
// procedural canvas textures (no hotlink): diffuse + bump maps
function canvasTex(size,draw){const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t;}
const loader=new THREE.TextureLoader();
function assetTex(uri,rx=1,ry=1,srgb=true){const t=loader.load(uri);t.wrapS=t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(rx,ry);t.anisotropy=4;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t;}
const grassTex=assetTex(TEX.grass,10,10),grassN=assetTex(TEX.grassN,10,10,false);
const rockTex=assetTex(TEX.rock,2,2),rockN=assetTex(TEX.rockN,2,2,false);
const barkTex=assetTex(TEX.bark,1,2);
const leafTex=assetTex(TEX.leaf,2,2),leafN=assetTex(TEX.leafN,2,2,false);
const metalTex=canvasTex(256,(g,s)=>{const gr=g.createLinearGradient(0,0,s,s);gr.addColorStop(0,'#64748b');gr.addColorStop(.5,'#cbd5e1');gr.addColorStop(1,'#475569');
 g.fillStyle=gr;g.fillRect(0,0,s,s);for(let i=0;i<500;i++){g.strokeStyle='rgba(255,255,255,.08)';g.beginPath();const y=rng()*s;g.moveTo(0,y);g.lineTo(s,y+rng()*8-4);g.stroke();}});
const bumpTex=canvasTex(256,(g,s)=>{g.fillStyle='#808080';g.fillRect(0,0,s,s);
 for(let i=0;i<5000;i++){const v=90+rng()*90;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(rng()*s,rng()*s,3,3);}});
bumpTex.colorSpace=THREE.NoColorSpace;
try{
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true}); // transparent over CSS gradient (layered/chroma rendering)
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0; // cinematic grade
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x101a24,10,26); // volumetric fog base
const camera=new THREE.PerspectiveCamera(42,1,.1,80);
scene.add(new THREE.HemisphereLight(0xbcd3e8,0x2a3324,.85)); // environment fill
const sun=new THREE.DirectionalLight(0xffe7c4,2.3);sun.position.set(6,10,5);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:30});scene.add(sun);
const cyan=new THREE.PointLight(0x7fb8c9,12,16);cyan.position.set(-4,3,4);scene.add(cyan);
const amber=new THREE.PointLight(0xd9a05b,9,14);amber.position.set(4,2,-3);scene.add(amber);
const world=new THREE.Group();scene.add(world);
// smooth terrain: displaced plane, smooth normals (procedural-gen seeded noise)
const tg=new THREE.PlaneGeometry(22,22,110,110);tg.rotateX(-Math.PI/2);
const pos=tg.attributes.position,colors=[];
const cGrass=new THREE.Color(0xaebfa0),cRock=new THREE.Color(0x7d838c),cSand=new THREE.Color(0xb8a888),tmp=new THREE.Color();
const height=(x,z)=>Math.sin(x*.45)*Math.cos(z*.4)*1.1+Math.sin(x*.18+z*.22)*1.6-Math.hypot(x,z)*.10+1.2;
for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),h=height(x,z);pos.setY(i,h);
 tmp.copy(h<.35?cSand:h>2.1?cRock:cGrass);colors.push(tmp.r,tmp.g,tmp.b);}
tg.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));tg.computeVertexNormals();
const terrain=new THREE.Mesh(tg,new THREE.MeshStandardMaterial({map:grassTex,normalMap:grassN,normalScale:new THREE.Vector2(.7,.7),vertexColors:true,roughness:.95,metalness:0}));
terrain.receiveShadow=true;world.add(terrain);
// planar reflection-look water: glossy transparent plane (fake planar, mobile-cheap)
const water=new THREE.Mesh(new THREE.CircleGeometry(5.4,48),
 new THREE.MeshPhysicalMaterial({color:0x0e7490,roughness:.08,metalness:.1,transparent:true,opacity:.72,clearcoat:1}));
water.rotation.x=-Math.PI/2;water.position.set(3.4,.32,3.2);world.add(water);
// instanced smooth trees (cone+sphere canopy merged look via 2 instanced meshes), rocks, grass tufts
const N=90,dummy=new THREE.Object3D();
const trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.07,.16,1.1,8),
 new THREE.MeshStandardMaterial({map:barkTex,color:0x9a8878,roughness:.95,metalness:0}),N);
// canopy geometry with vertex noise so it reads as foliage mass, not a smooth ball
function noisy(geo,amt){const pa=geo.attributes.position,v=new THREE.Vector3();
 for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i);const n=1+(Math.sin(v.x*23.7+v.y*17.3+v.z*29.1)*.5+ (rng()-.5))*amt;
  pa.setXYZ(i,v.x*n,v.y*n*.92,v.z*n);}geo.computeVertexNormals();return geo;}
const canopies=new THREE.InstancedMesh(noisy(new THREE.SphereGeometry(.68,20,16),.22),
 new THREE.MeshStandardMaterial({map:leafTex,normalMap:leafN,color:0x8fa583,roughness:.92,metalness:0}),N);
const cones=new THREE.InstancedMesh(noisy(new THREE.ConeGeometry(.6,1.7,16,5),.16),
 new THREE.MeshStandardMaterial({map:leafTex,normalMap:leafN,color:0x71856a,roughness:.92,metalness:0}),N);
// second smaller canopy layer per round tree for depth
const canopies2=new THREE.InstancedMesh(noisy(new THREE.SphereGeometry(.45,16,12),.25),
 new THREE.MeshStandardMaterial({map:leafTex,normalMap:leafN,color:0x7d9272,roughness:.92,metalness:0}),N);
for(let i=0;i<N;i++){const a=rng()*Math.PI*2,r=3.2+rng()*6.4,x=Math.cos(a)*r,z=Math.sin(a)*r,h=height(x,z),s=.8+rng()*.9;
 dummy.position.set(x,h+.35*s,z);dummy.scale.setScalar(s);dummy.rotation.set(0,rng()*7,0);dummy.updateMatrix();trunks.setMatrixAt(i,dummy.matrix);
 dummy.position.y=h+(1.15+rng()*.4)*s;dummy.updateMatrix();(i%2?canopies:cones).setMatrixAt(i,dummy.matrix);
 dummy.position.set(x+.28*s,h+1.55*s,z+.12*s);dummy.scale.setScalar(i%2?s:.001);dummy.updateMatrix();canopies2.setMatrixAt(i,dummy.matrix);
 dummy.scale.setScalar(.001);dummy.updateMatrix();(i%2?cones:canopies).setMatrixAt(i,dummy.matrix);}
[trunks,canopies,cones,canopies2].forEach(m=>{m.castShadow=true;world.add(m);});
const rocks=new THREE.InstancedMesh(new THREE.SphereGeometry(.4,14,10),
 new THREE.MeshStandardMaterial({map:rockTex,normalMap:rockN,color:0xb0b4b8,roughness:.93,metalness:0}),46);
for(let i=0;i<46;i++){const a=rng()*7,r=2+rng()*7.5,x=Math.cos(a)*r,z=Math.sin(a)*r;
 dummy.position.set(x,height(x,z)+.08,z);dummy.scale.set(.6+rng(),.45+rng()*.6,.6+rng());dummy.rotation.set(rng(),rng()*7,rng());dummy.updateMatrix();rocks.setMatrixAt(i,dummy.matrix);}
rocks.castShadow=true;world.add(rocks);
// capsule bot character, glass visor, emissive eyes + sprite glow (bloom-look)
const bot=new THREE.Group();
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.55,.75,8,20),
 new THREE.MeshStandardMaterial({map:metalTex,color:0xe2e8f0,roughness:.32,metalness:.85}));
body.position.y=1.0;body.castShadow=true;bot.add(body);
const head=new THREE.Mesh(new THREE.SphereGeometry(.58,28,22),
 new THREE.MeshStandardMaterial({color:0x0f2a44,roughness:.25,metalness:.6}));head.position.y=2.05;head.castShadow=true;bot.add(head);
const visor=new THREE.Mesh(new THREE.SphereGeometry(.5,28,22, -0.9,1.8,1.05,1.0),
 new THREE.MeshPhysicalMaterial({color:0x67e8f9,roughness:.05,metalness:0,transparent:true,opacity:.38,clearcoat:1}));
visor.position.y=2.05;visor.rotation.y=Math.PI/2;bot.add(visor);
function glowSprite(color,scale){const t=canvasTex(128,(g,s)=>{const gr=g.createRadialGradient(64,64,2,64,64,64);
 gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gr;g.fillRect(0,0,s,s);});
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,color,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
 sp.scale.setScalar(scale);return sp;}
[-.2,.2].forEach(x=>{const eye=new THREE.Mesh(new THREE.SphereGeometry(.075,14,12),
 new THREE.MeshStandardMaterial({color:0xfbbf24,emissive:0xf59e0b,emissiveIntensity:3}));
 eye.position.set(x,2.12,.5);bot.add(eye);const gl=glowSprite(0xf59e0b,.55);gl.position.copy(eye.position);bot.add(gl);});
const core=new THREE.Mesh(new THREE.SphereGeometry(.17,18,14),
 new THREE.MeshStandardMaterial({color:0x22d3ee,emissive:0x22d3ee,emissiveIntensity:2.6,roughness:.2,metalness:.2}));
core.position.set(0,1.15,.5);bot.add(core);const cg=glowSprite(0x22d3ee,1.1);cg.position.copy(core.position);bot.add(cg);
[-1,1].forEach(s=>{const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.15,.55,6,14),
 new THREE.MeshStandardMaterial({map:metalTex,color:0x94a3b8,roughness:.4,metalness:.8}));
 arm.position.set(s*.72,1.05,0);arm.rotation.z=s*.45;bot.add(arm);});
bot.position.set(0,height(0,0)+.15,0);world.add(bot);
// glass dome + floating glass/metal orbs + rings
const dome=new THREE.Mesh(new THREE.SphereGeometry(2.6,36,22,0,Math.PI*2,0,Math.PI/2),
 new THREE.MeshPhysicalMaterial({color:0xa5f3fc,roughness:.04,metalness:0,transparent:true,opacity:.16,clearcoat:1,side:THREE.DoubleSide}));
dome.position.copy(bot.position);world.add(dome);
const orbs=[];for(let i=0;i<12;i++){const glass=i%2===0;
 const o=new THREE.Mesh(new THREE.SphereGeometry(.22+rng()*.22,24,18),glass?
  new THREE.MeshPhysicalMaterial({color:0x67e8f9,roughness:.05,transparent:true,opacity:.45,clearcoat:1}):
  new THREE.MeshStandardMaterial({map:metalTex,color:0xf59e0b,roughness:.28,metalness:.9,emissive:0xf59e0b,emissiveIntensity:.35}));
 const a=i/12*Math.PI*2;o.position.set(Math.cos(a)*4.8,3.1+Math.sin(i*1.7)*.9,Math.sin(a)*4.8);
 o.userData={a,y:o.position.y};orbs.push(o);world.add(o);
 const gl=glowSprite(glass?0x22d3ee:0xf59e0b,1.0);gl.position.copy(o.position);o.userData.glow=gl;world.add(gl);}
const ring=new THREE.Mesh(new THREE.TorusGeometry(5.6,.045,12,110),
 new THREE.MeshStandardMaterial({color:0xf59e0b,emissive:0xf59e0b,emissiveIntensity:1.1,roughness:.3,metalness:.7}));
ring.rotation.x=Math.PI/2.25;ring.position.y=3;world.add(ring);
const ring2=ring.clone();ring2.scale.setScalar(.78);ring2.rotation.x=Math.PI/1.7;
ring2.material=new THREE.MeshStandardMaterial({color:0x22d3ee,emissive:0x22d3ee,emissiveIntensity:1.1,roughness:.3,metalness:.7});world.add(ring2);
// volumetric fake light shafts (additive cones) + dust particles
for(let i=0;i<4;i++){const shaft=new THREE.Mesh(new THREE.ConeGeometry(1.1+i*.35,9,20,1,true),
 new THREE.MeshBasicMaterial({color:0x7dd3fc,transparent:true,opacity:.035,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 shaft.position.set(-3+i*2.2,5.5,-2+i);shaft.rotation.z=.5;world.add(shaft);}
const pts=[];for(let i=0;i<650;i++)pts.push((rng()-.5)*20,rng()*8,(rng()-.5)*20);
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
world.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0xa5f3fc,size:.055,transparent:true,opacity:.75})));
let scroll=0,scrollSm=0,mx=0,my=0,mxSm=0,mySm=0;
addEventListener('scroll',()=>{const d=document.documentElement;
 scroll=d.scrollTop/Math.max(1,d.scrollHeight-innerHeight);},{passive:true});
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;},{passive:true});
function resize(){const r=canvas.parentElement.getBoundingClientRect();
 renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
const clock=new THREE.Clock();let prev=0;
renderer.setAnimationLoop(()=>{const t=reduced?0:clock.getElapsedTime(),dt=Math.min(.05,t-prev||.016);prev=t;
 const k=1-Math.exp(-4*dt);scrollSm+=(scroll-scrollSm)*k;mxSm+=(mx-mxSm)*k;mySm+=(my-mySm)*k; // camera-systems exp smoothing
 world.rotation.y=t*.1+scrollSm*Math.PI*1.3;
 const bob=Math.abs(Math.sin(t*2.1));bot.position.y=height(0,0)+.15+bob*.32; // game-feel eased bob + squash
 bot.scale.set(1+bob*.03,1-bob*.035,1+bob*.03);bot.rotation.y=Math.sin(t*.7)*.45+mxSm*.6;
 dome.position.y=bot.position.y-.15;
 orbs.forEach((o,i)=>{o.position.y=o.userData.y+Math.sin(t*1.3+i)*.28;o.userData.glow.position.copy(o.position);});
 ring.rotation.z=t*.25;ring2.rotation.z=-t*.32;water.material.opacity=.62+Math.sin(t*1.6)*.1;
 camera.position.set(7.5-scrollSm*2.5+mxSm*2.2,5+scrollSm*3-mySm*1.6,10.5-scrollSm*2.5);
 camera.lookAt(0,2.1,0);
 cyan.intensity=11+Math.sin(t*2)*3;amber.intensity=8+scrollSm*7;
 renderer.render(scene,camera);});
}catch(e){canvas.style.display='none';}
