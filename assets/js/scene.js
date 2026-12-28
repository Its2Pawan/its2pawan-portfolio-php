
import * as THREE from './vendor/three.module.min.js';
const canvas=document.getElementById('scene');const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x17130c);scene.fog=new THREE.Fog(0x17130c,9,22);
const camera=new THREE.PerspectiveCamera(42,1,.1,60);camera.position.set(6,4.5,9);
scene.add(new THREE.HemisphereLight(0xf2ead9,0x241a10,1.6));
const sun=new THREE.DirectionalLight(0xffe2b0,3);sun.position.set(5,8,4);scene.add(sun);
const glow=new THREE.PointLight(0xe63b2e,18,12);glow.position.set(-3,2,3);scene.add(glow);
const world=new THREE.Group();scene.add(world);
// voxel island: instanced blocks (browser-game-visuals: 1 draw call)
const geo=new THREE.BoxGeometry(.92,.92,.92);
const mat=new THREE.MeshStandardMaterial({roughness:.55,metalness:.08});
const blocks=new THREE.InstancedMesh(geo,mat,220);const m=new THREE.Matrix4(),c=new THREE.Color();let n=0;
const palette=[0x2e7d4f,0x3fae62,0x8a5a33,0x6b4423,0xd9c9a3];
for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){const h=Math.max(1,4-Math.round(Math.hypot(x,z)*.75));for(let y=0;y<h&&n<220;y++){m.makeTranslation(x,y-.5,z);blocks.setMatrixAt(n,m);blocks.setColorAt(n,c.setHex(y===h-1?palette[(x+z+8)%2]:palette[2+(y%3)]));n++;}}
blocks.count=n;world.add(blocks);
// little bot character: body/head/eyes (procedural game asset)
const bot=new THREE.Group();
const body=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.3,.8),new THREE.MeshStandardMaterial({color:0xf2ead9,roughness:.35,metalness:.25}));
body.position.y=.65;bot.add(body);
const head=new THREE.Mesh(new THREE.BoxGeometry(1.25,1,1),new THREE.MeshStandardMaterial({color:0x2447ff,roughness:.3,metalness:.3}));
head.position.y=1.85;bot.add(head);
[-.28,.28].forEach(x=>{const eye=new THREE.Mesh(new THREE.BoxGeometry(.18,.18,.05),new THREE.MeshStandardMaterial({color:0xffd23f,emissive:0xffd23f,emissiveIntensity:2}));eye.position.set(x,1.9,.53);bot.add(eye);});
const antenna=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.7),new THREE.MeshStandardMaterial({color:0xe63b2e,emissive:0xe63b2e,emissiveIntensity:1.4}));
antenna.position.y=2.65;bot.add(antenna);bot.position.set(0,2.6,0);world.add(bot);
// floating cubes + particles
const cubes=[];for(let i=0;i<14;i++){const q=new THREE.Mesh(new THREE.BoxGeometry(.35,.35,.35),new THREE.MeshStandardMaterial({color:[0xe63b2e,0xffd23f,0x2447ff][i%3],roughness:.3,metalness:.4,emissive:[0xe63b2e,0xffd23f,0x2447ff][i%3],emissiveIntensity:.35}));const a=i/14*Math.PI*2;q.position.set(Math.cos(a)*4.6,2.8+Math.sin(i)*1.2,Math.sin(a)*4.6);cubes.push(q);world.add(q);}
const pgeo=new THREE.BufferGeometry(),pts=[];for(let i=0;i<500;i++)pts.push((Math.random()-.5)*18,Math.random()*9-1,(Math.random()-.5)*18);
pgeo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
world.add(new THREE.Points(pgeo,new THREE.PointsMaterial({color:0xf2ead9,size:.05,transparent:true,opacity:.8})));
const ring=new THREE.Mesh(new THREE.TorusGeometry(5.2,.05,10,90),new THREE.MeshStandardMaterial({color:0xffd23f,emissive:0xffd23f,emissiveIntensity:.8,roughness:.3,metalness:.6}));
ring.rotation.x=Math.PI/2.4;ring.position.y=2.4;world.add(ring);
let scroll=0;addEventListener('scroll',()=>{const d=document.documentElement;scroll=d.scrollTop/Math.max(1,d.scrollHeight-innerHeight);},{passive:true});
function resize(){const r=canvas.parentElement.getBoundingClientRect();renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
const clock=new THREE.Clock();
(function tick(){requestAnimationFrame(tick);const t=reduced?0:clock.getElapsedTime();
world.rotation.y=t*.12+scroll*Math.PI*1.4;world.position.y=Math.sin(t*1.2)*.15-scroll*1.2;
bot.position.y=2.6+Math.abs(Math.sin(t*2.2))*.35;bot.rotation.y=Math.sin(t*.8)*.5;
cubes.forEach((q,i)=>{q.rotation.x=t+i;q.rotation.y=t*.7+i;});
camera.position.set(6-scroll*2,4.5+scroll*2.5,9-scroll*2);camera.lookAt(0,1.8,0);
glow.color.setHSL(.02+scroll*.55,.85,.55);renderer.render(scene,camera);})();
}catch(e){canvas.style.display='none';}
