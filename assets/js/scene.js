
import * as THREE from 'three';
const canvas=document.getElementById('gl');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.5:2));
renderer.toneMapping=THREE.ACESFilmicToneMapping;
const scene=new THREE.Scene(); scene.fog=new THREE.Fog(0x05070c,8,42);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,200);
camera.position.set(0,1.6,9);
scene.add(new THREE.HemisphereLight(0x8ea2ff,0x0a0c18,1.2));
const key=new THREE.DirectionalLight(0xffffff,2.2); key.position.set(4,6,6); scene.add(key);
const rim=new THREE.PointLight(0x7c5cff,60); rim.position.set(-5,2,-3); scene.add(rim);
// Hero: physical torus knot + shader shell
const hero=new THREE.Mesh(new THREE.TorusKnotGeometry(1.55,.48,220,32),
 new THREE.MeshPhysicalMaterial({color:0x8b6cff,metalness:.35,roughness:.18,clearcoat:1}));
hero.position.set(innerWidth<700?0:2.6,.2,-1); scene.add(hero);
const shell=new THREE.Mesh(new THREE.IcosahedronGeometry(3.1,3),new THREE.ShaderMaterial({
 transparent:true,side:THREE.BackSide,depthWrite:false,
 uniforms:{uTime:{value:0},uAccent:{value:new THREE.Color(0x7c5cff)},uMode:{value:0}},
 vertexShader:'varying vec3 vP; void main(){vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`precision highp float; varying vec3 vP; uniform float uTime; uniform vec3 uAccent; uniform float uMode;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){ float a=n(vP.xy*1.3+uTime*.12)*n(vP.zy*1.1-uTime*.09);
  vec3 col=uAccent*(a*1.5+.12);
  if(uMode>3.5&&uMode<4.5) col=mix(vec3(.9,.35,.12),vec3(.25,.1,.55),clamp(vP.y*.25+.5,0.,1.))*(.5+a);
  if(uMode>4.5) col*=0.03;
  gl_FragColor=vec4(col,0.9);}`}));
scene.add(shell);
// Particles: stars / rain share one Points cloud
const N=innerWidth<700?700:1600, pos=new Float32Array(N*3);
for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*36;pos[i*3+1]=(Math.random()-.5)*22;pos[i*3+2]=-Math.random()*28+4;}
const pg=new THREE.BufferGeometry(); pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
const points=new THREE.Points(pg,new THREE.PointsMaterial({color:0xbdc6ff,size:.055,transparent:true,opacity:.85}));
scene.add(points);
const grid=new THREE.GridHelper(60,60,0x7c5cff,0x1b2140); grid.position.y=-3.4; grid.visible=false; scene.add(grid);
const modes={aurora:{m:0,pts:.5,grid:false,fog:0x05070c,accent:0x7c5cff},
 stars:{m:1,pts:1,grid:false,fog:0x02030a,accent:0x3355ff},
 rain:{m:2,pts:.9,grid:false,fog:0x061018,accent:0x1e90ff},
 grid:{m:3,pts:.25,grid:true,fog:0x05070c,accent:0x00e5a0},
 sunset:{m:4,pts:.35,grid:false,fog:0x1a0b18,accent:0xff7a3c},
 void:{m:5,pts:.08,grid:false,fog:0x000000,accent:0x222244}};
let mode='aurora';
function setBg(name){ mode=name; const c=modes[name];
 shell.material.uniforms.uMode.value=c.m;
 shell.material.uniforms.uAccent.value.set(c.accent);
 rim.color.set(c.accent); hero.material.color.set(c.accent);
 points.material.opacity=c.pts; grid.visible=c.grid;
 scene.fog.color.set(c.fog); document.body.style.background='#'+c.fog.toString(16).padStart(6,'0');
 document.querySelectorAll('[data-bg]').forEach(b=>b.classList.toggle('active',b.dataset.bg===name)); }
document.querySelectorAll('[data-bg]').forEach(b=>b.addEventListener('click',()=>setBg(b.dataset.bg)));
let scrollP=0; addEventListener('scroll',()=>{const h=document.documentElement;
 scrollP=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);},{passive:true});
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
 renderer.setSize(innerWidth,innerHeight); hero.position.x=innerWidth<700?0:2.6;}
addEventListener('resize',resize); resize();
const clock=new THREE.Clock();
renderer.setAnimationLoop(()=>{ const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
 shell.material.uniforms.uTime.value=t; shell.rotation.y=t*.03;
 hero.rotation.x=t*.25; hero.rotation.y=t*.38; hero.position.y=.2+Math.sin(t*1.2)*.18;
 if(mode==='rain'){const a=pg.attributes.position; for(let i=0;i<N;i++){let y=a.getY(i)-dt*9; if(y<-11)y=11; a.setY(i,y);} a.needsUpdate=true;}
 else points.rotation.y=t*.012;
 camera.position.z=9-scrollP*5; camera.position.y=1.6-scrollP*1.1;
 camera.lookAt(hero.position.x*.55,0,-2);
 renderer.render(scene,camera); });
