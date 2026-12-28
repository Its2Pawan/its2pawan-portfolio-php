// Background world — 3d-game-libraries skill feasible subset (honest list):
// USED: Three.js WebGL2 renderer, GLSL ShaderMaterial sky (gradient+stars+aurora) + water,
// clean-room simplex-noise FBM heightmap terrain, InstancedMesh trees/rocks/grass tufts,
// ambientCG CC0 PBR textures (textures.js), PMREM procedural environment (HDRI-look, no .hdr file),
// ACES tone mapping, emissive sprite glow (bloom-look, no postprocessing pass),
// VSM soft shadows, antialias + pixelRatio cap (SMAA-look, no SMAA pass), LOD detail group,
// GSAP-look easing (own easing code, GSAP not vendored), adaptive pixelRatio.
// NOT used here: Babylon/PlayCanvas/Rapier/Blender/Mixamo/Substance/WebGPU/postprocessing passes —
// one page par sab load karna trash performance hoga. Fixed full-page canvas, content overlay upar.
const canvas=document.getElementById('scene');
// --- WebGL fallback: CSS aurora stage + honest tag, no blank black box / green dot ---
function webglFallback(){canvas.style.display='none';document.body.classList.add('no-webgl');
 const tag=document.querySelector('.stage-tag');
 if(tag)tag.textContent='Static preview \u00b7 WebGL unavailable on this device';}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();webglFallback();});
async function initWorld(){
let THREE,TEX;
try{THREE=await import('./vendor/three.module.min.js');({TEX}=await import('./textures.js'));}
catch(e){webglFallback();return;}
// WebGL2 check before compiling the scene
try{const probe=document.createElement('canvas');
 if(!probe.getContext('webgl2')){webglFallback();return;}}catch(e){webglFallback();return;}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile=Math.min(innerWidth,innerHeight)<720;
let seed=1337;const rng=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
// --- clean-room 2D simplex noise (simplex-noise style) + FBM ---
const P=new Uint8Array(512),perm=[...Array(256).keys()];
for(let i=255;i>0;i--){const j=(rng()*(i+1))|0;[perm[i],perm[j]]=[perm[j],perm[i]];}
for(let i=0;i<512;i++)P[i]=perm[i&255];
const GRAD=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
const F2=.5*(Math.sqrt(3)-1),G2=(3-Math.sqrt(3))/6;
function simplex(x,y){let n0=0,n1=0,n2=0;const s=(x+y)*F2,i=Math.floor(x+s),j=Math.floor(y+s);
 const t=(i+j)*G2,x0=x-(i-t),y0=y-(j-t),i1=x0>y0?1:0,j1=x0>y0?0:1;
 const x1=x0-i1+G2,y1=y0-j1+G2,x2=x0-1+2*G2,y2=y0-1+2*G2,ii=i&255,jj=j&255;
 let t0=.5-x0*x0-y0*y0;if(t0>0){t0*=t0;const g=GRAD[P[ii+P[jj]]&7];n0=t0*t0*(g[0]*x0+g[1]*y0);}
 let t1=.5-x1*x1-y1*y1;if(t1>0){t1*=t1;const g=GRAD[P[ii+i1+P[jj+j1]]&7];n1=t1*t1*(g[0]*x1+g[1]*y1);}
 let t2=.5-x2*x2-y2*y2;if(t2>0){t2*=t2;const g=GRAD[P[ii+1+P[jj+1]]&7];n2=t2*t2*(g[0]*x2+g[1]*y2);}
 return 70*(n0+n1+n2);}
function fbm(x,y,oct=4){let a=.5,f=1,sum=0,norm=0;for(let o=0;o<oct;o++){sum+=a*simplex(x*f,y*f);norm+=a;a*=.5;f*=2.03;}return sum/norm;}
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const height=(x,z)=>{const d=Math.hypot(x,z);
 const hills=1.1+fbm(x*.16+7,z*.16+3)*2.3+fbm(x*.55,z*.55,3)*.38;
 const rim=smooth(8.5,13,d)*2.6; // valley rim so background world has horizon
 return .92+(hills-.92)*smooth(2.2,7,d)+rim;};
// --- textures ---
function canvasTex(size,draw){const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t;}
const loader=new THREE.TextureLoader();
function assetTex(uri,rx=1,ry=1,srgb=true){const t=loader.load(uri);t.wrapS=t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(rx,ry);t.anisotropy=4;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t;}
const grassTex=assetTex(TEX.grass,12,12),grassN=assetTex(TEX.grassN,12,12,false);
const rockTex=assetTex(TEX.rock,2,2),rockN=assetTex(TEX.rockN,2,2,false);
const barkTex=assetTex(TEX.bark,1,2);
const leafTex=assetTex(TEX.leaf,2,2),leafN=assetTex(TEX.leafN,2,2,false);
const metalTex=canvasTex(256,(g,s)=>{const gr=g.createLinearGradient(0,0,s,s);gr.addColorStop(0,'#64748b');gr.addColorStop(.5,'#cbd5e1');gr.addColorStop(1,'#475569');
 g.fillStyle=gr;g.fillRect(0,0,s,s);for(let i=0;i<500;i++){g.strokeStyle='rgba(255,255,255,.08)';g.beginPath();const y=rng()*s;g.moveTo(0,y);g.lineTo(s,y+rng()*8-4);g.stroke();}});
try{
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
let dpr=Math.min(devicePixelRatio,isMobile?1.5:1.75);renderer.setPixelRatio(dpr);
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.VSMShadowMap; // soft blurred shadows
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x0d1622,14,38);
const camera=new THREE.PerspectiveCamera(44,1,.1,140);
// --- PMREM procedural environment (HDRI-look): gradient sky + warm/cool area lights ---
{const env=new THREE.Scene();
 const skyGeo=new THREE.SphereGeometry(10,16,12);
 const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,
  vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 vP;void main(){float h=normalize(vP).y*.5+.5;vec3 c=mix(vec3(.12,.16,.13),vec3(.45,.62,.85),pow(h,1.4));c+=vec3(1.,.75,.45)*pow(max(0.,dot(normalize(vP),normalize(vec3(.6,.55,.4)))),18.)*2.2;gl_FragColor=vec4(c,1.);}'});
 env.add(new THREE.Mesh(skyGeo,skyMat));
 const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(env,.05).texture;pm.dispose();}
scene.add(new THREE.HemisphereLight(0xbcd3e8,0x2a3324,.7));
const sun=new THREE.DirectionalLight(0xffe7c4,2.4);sun.position.set(7,11,5);sun.castShadow=true;
sun.shadow.mapSize.set(isMobile?1024:2048,isMobile?1024:2048);
sun.shadow.radius=7;sun.shadow.blurSamples=12;sun.shadow.bias=-0.0002;
Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:34});scene.add(sun);
const cyan=new THREE.PointLight(0x7fb8c9,12,18);cyan.position.set(-4,3,4);scene.add(cyan);
const amber=new THREE.PointLight(0xd9a05b,9,16);amber.position.set(4,2,-3);scene.add(amber);
// --- GLSL sky dome: gradient + stars + aurora bands ---
const skyUniforms={uTime:{value:0},uScroll:{value:0}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(64,32,20),new THREE.ShaderMaterial({
 side:THREE.BackSide,depthWrite:false,uniforms:skyUniforms,
 vertexShader:'varying vec3 vDir;void main(){vDir=normalize(position);vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;}',
 fragmentShader:`
  varying vec3 vDir;uniform float uTime;uniform float uScroll;
  float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
  void main(){
   float h=clamp(vDir.y,-.08,1.);
   vec3 col=mix(vec3(.055,.09,.14),vec3(.02,.04,.10),pow(max(h,0.),.65));
   col+=vec3(.95,.55,.25)*pow(1.-abs(h-.03),9.)*.55;               // warm horizon
   col+=vec3(.15,.45,.75)*pow(max(0.,1.-h),3.)*.35;                 // blue glow
   vec3 cell=floor(vDir*140.);float star=step(.9975,hash(cell));
   col+=star*(.55+.45*sin(uTime*2.2+hash(cell+1.)*40.))*smoothstep(.04,.35,h);
   float band=sin(vDir.x*5.5+uTime*.16+sin(vDir.z*4.-uTime*.11)*1.4);
   float aurora=smoothstep(.18,.5,h)*smoothstep(.95,.55,h)*pow(.5+.5*band,3.);
   col+=aurora*mix(vec3(.05,.75,.45),vec3(.15,.45,.95),h)*(.22+.3*uScroll); // aurora grows on scroll
   gl_FragColor=vec4(col,1.);}`}));
scene.add(sky);
const world=new THREE.Group();scene.add(world);
const detail=new THREE.Group();world.add(detail); // LOD detail group (grass/canopy2/particles)
// --- FBM heightmap terrain ---
const seg=isMobile?96:140,tg=new THREE.PlaneGeometry(30,30,seg,seg);tg.rotateX(-Math.PI/2);
const pos=tg.attributes.position,colors=[];
const cGrass=new THREE.Color(0xa9bda0),cRock=new THREE.Color(0x7d838c),cSand=new THREE.Color(0xb3a284),tmp=new THREE.Color();
for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),h=height(x,z);pos.setY(i,h);
 tmp.copy(h<.55?cSand:h>2.6?cRock:cGrass);
 const v=.92+fbm(x*.8,z*.8,2)*.14;colors.push(tmp.r*v,tmp.g*v,tmp.b*v);}
tg.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));tg.computeVertexNormals();
const terrain=new THREE.Mesh(tg,new THREE.MeshStandardMaterial({map:grassTex,normalMap:grassN,
 normalScale:new THREE.Vector2(.7,.7),vertexColors:true,roughness:.95,metalness:0,envMapIntensity:.35}));
terrain.receiveShadow=true;world.add(terrain);
// --- GLSL water: fresnel-look + ripple normals fake ---
const waterUniforms={uTime:{value:0}};
const water=new THREE.Mesh(new THREE.CircleGeometry(3.4,56),new THREE.ShaderMaterial({
 transparent:true,depthWrite:false,uniforms:waterUniforms,
 vertexShader:'varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`
  varying vec2 vUv;varying vec3 vW;uniform float uTime;
  void main(){vec2 p=vUv*14.;
   float rip=sin(p.x*2.1+uTime*1.4)*sin(p.y*1.7-uTime*1.1)+sin((p.x+p.y)*1.3+uTime*.8);
   vec3 viewDir=normalize(cameraPosition-vW);
   float fres=pow(1.-max(viewDir.y,0.),2.);
   vec3 col=mix(vec3(.015,.14,.20),vec3(.35,.75,.85),fres*.75+rip*.06);
   col+=vec3(1.,.72,.4)*pow(max(0.,rip*.5+.5),6.)*.35;             // sun sparkle
   float edge=smoothstep(1.,.86,length(vUv-.5)*2.);
   gl_FragColor=vec4(col,(.62+fres*.3)*edge);}`}));
water.rotation.x=-Math.PI/2;water.position.set(3.6,.58,3.4);world.add(water);
// --- InstancedMesh trees / rocks / grass tufts ---
const N=isMobile?64:96,dummy=new THREE.Object3D();
const trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.07,.16,1.1,8),
 new THREE.MeshStandardMaterial({map:barkTex,color:0x9a8878,roughness:.95,metalness:0,envMapIntensity:.3}),N);
function noisy(geo,amt){const pa=geo.attributes.position,v=new THREE.Vector3();
 for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i);
  const n=1+fbm(v.x*2.4+9,v.y*2.4+v.z*1.7,3)*amt;pa.setXYZ(i,v.x*n,v.y*n*.92,v.z*n);}
 geo.computeVertexNormals();return geo;}
const leafMat=(c)=>new THREE.MeshStandardMaterial({map:leafTex,normalMap:leafN,color:c,roughness:.92,metalness:0,envMapIntensity:.35});
const canopies=new THREE.InstancedMesh(noisy(new THREE.SphereGeometry(.68,20,16),.4),leafMat(0x8fa583),N);
const cones=new THREE.InstancedMesh(noisy(new THREE.ConeGeometry(.6,1.7,16,5),.3),leafMat(0x71856a),N);
const canopies2=new THREE.InstancedMesh(noisy(new THREE.SphereGeometry(.45,16,12),.45),leafMat(0x7d9272),N);
for(let i=0;i<N;i++){const a=rng()*Math.PI*2,r=3.4+rng()*8.6,x=Math.cos(a)*r,z=Math.sin(a)*r,h=height(x,z),s=.8+rng()*.95;
 dummy.position.set(x,h+.35*s,z);dummy.scale.setScalar(s);dummy.rotation.set(0,rng()*7,0);dummy.updateMatrix();trunks.setMatrixAt(i,dummy.matrix);
 dummy.position.y=h+(1.15+rng()*.4)*s;dummy.updateMatrix();(i%2?canopies:cones).setMatrixAt(i,dummy.matrix);
 dummy.position.set(x+.28*s,h+1.55*s,z+.12*s);dummy.scale.setScalar(i%2?s:.001);dummy.updateMatrix();canopies2.setMatrixAt(i,dummy.matrix);
 dummy.scale.setScalar(.001);dummy.updateMatrix();(i%2?cones:canopies).setMatrixAt(i,dummy.matrix);}
[trunks,canopies,cones].forEach(m=>{m.castShadow=m.receiveShadow=true;world.add(m);});
canopies2.castShadow=canopies2.receiveShadow=true;detail.add(canopies2); // LOD: second canopy layer
const rocks=new THREE.InstancedMesh(noisy(new THREE.SphereGeometry(.4,14,10),.35),
 new THREE.MeshStandardMaterial({map:rockTex,normalMap:rockN,color:0xb0b4b8,roughness:.93,metalness:0,envMapIntensity:.4}),52);
for(let i=0;i<52;i++){const a=rng()*7,r=2.1+rng()*9.5,x=Math.cos(a)*r,z=Math.sin(a)*r;
 dummy.position.set(x,height(x,z)+.06,z);dummy.scale.set(.6+rng(),.45+rng()*.6,.6+rng());
 dummy.rotation.set(rng(),rng()*7,rng());dummy.updateMatrix();rocks.setMatrixAt(i,dummy.matrix);}
rocks.castShadow=rocks.receiveShadow=true;world.add(rocks);
// grass tufts (LOD detail, instanced cones with leaf texture)
const GN=isMobile?280:560;
const tufts=new THREE.InstancedMesh(new THREE.ConeGeometry(.11,.52,6),
 new THREE.MeshStandardMaterial({map:leafTex,color:0x93a884,roughness:.95,metalness:0,envMapIntensity:.25}),GN);
for(let i=0;i<GN;i++){const a=rng()*Math.PI*2,r=1.6+Math.pow(rng(),.7)*10.5,x=Math.cos(a)*r,z=Math.sin(a)*r;
 dummy.position.set(x,height(x,z)+.2,z);dummy.scale.set(1,.8+rng()*1.1,1);
 dummy.rotation.set((rng()-.5)*.35,rng()*7,(rng()-.5)*.35);dummy.updateMatrix();tufts.setMatrixAt(i,dummy.matrix);}
tufts.receiveShadow=true;detail.add(tufts);
// --- bot, glass dome, orbs, rings (bloom-look sprite glow) ---
function glowSprite(color,scale){const t=canvasTex(128,(g)=>{const gr=g.createRadialGradient(64,64,2,64,64,64);
 gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gr;g.fillRect(0,0,128,128);});
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,color,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
 sp.scale.setScalar(scale);return sp;}
const bot=new THREE.Group();
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.55,.75,8,20),
 new THREE.MeshStandardMaterial({map:metalTex,color:0xe2e8f0,roughness:.3,metalness:.85,envMapIntensity:1.1}));
body.position.y=1.0;body.castShadow=body.receiveShadow=true;bot.add(body);
const head=new THREE.Mesh(new THREE.SphereGeometry(.58,28,22),
 new THREE.MeshStandardMaterial({color:0x0f2a44,roughness:.22,metalness:.6,envMapIntensity:1.2}));
head.position.y=2.05;head.castShadow=head.receiveShadow=true;bot.add(head);
const visor=new THREE.Mesh(new THREE.SphereGeometry(.5,28,22,-.9,1.8,1.05,1.0),
 new THREE.MeshPhysicalMaterial({color:0x67e8f9,roughness:.05,metalness:0,transparent:true,opacity:.38,clearcoat:1,envMapIntensity:1.4}));
visor.position.y=2.05;visor.rotation.y=Math.PI/2;bot.add(visor);
[-.2,.2].forEach(x=>{const eye=new THREE.Mesh(new THREE.SphereGeometry(.075,14,12),
 new THREE.MeshStandardMaterial({color:0xfbbf24,emissive:0xf59e0b,emissiveIntensity:3}));
 eye.position.set(x,2.12,.5);bot.add(eye);const gl=glowSprite(0xf59e0b,.55);gl.position.copy(eye.position);bot.add(gl);});
const core=new THREE.Mesh(new THREE.SphereGeometry(.17,18,14),
 new THREE.MeshStandardMaterial({color:0x22d3ee,emissive:0x22d3ee,emissiveIntensity:2.6,roughness:.2,metalness:.2}));
core.position.set(0,1.15,.5);bot.add(core);const cg=glowSprite(0x22d3ee,1.1);cg.position.copy(core.position);bot.add(cg);
[-1,1].forEach(s=>{const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.15,.55,6,14),
 new THREE.MeshStandardMaterial({map:metalTex,color:0x94a3b8,roughness:.38,metalness:.8,envMapIntensity:1}));
 arm.position.set(s*.72,1.05,0);arm.rotation.z=s*.45;arm.castShadow=true;bot.add(arm);});
const botBaseY=height(0,0)+.15;bot.position.set(0,botBaseY,0);world.add(bot);
const dome=new THREE.Mesh(new THREE.SphereGeometry(2.6,36,22,0,Math.PI*2,0,Math.PI/2),
 new THREE.MeshPhysicalMaterial({color:0xa5f3fc,roughness:.04,metalness:0,transparent:true,opacity:.15,clearcoat:1,side:THREE.DoubleSide,envMapIntensity:1.5}));
dome.position.copy(bot.position);world.add(dome);
const orbs=[];for(let i=0;i<12;i++){const glass=i%2===0;
 const o=new THREE.Mesh(new THREE.SphereGeometry(.22+rng()*.22,24,18),glass?
  new THREE.MeshPhysicalMaterial({color:0x67e8f9,roughness:.05,transparent:true,opacity:.45,clearcoat:1,envMapIntensity:1.4}):
  new THREE.MeshStandardMaterial({map:metalTex,color:0xf59e0b,roughness:.26,metalness:.9,emissive:0xf59e0b,emissiveIntensity:.35,envMapIntensity:1.1}));
 const a=i/12*Math.PI*2;o.position.set(Math.cos(a)*4.8,3.4+Math.sin(i*1.7)*.9,Math.sin(a)*4.8);
 o.userData={y:o.position.y};orbs.push(o);world.add(o);
 const gl=glowSprite(glass?0x22d3ee:0xf59e0b,1.0);gl.position.copy(o.position);o.userData.glow=gl;world.add(gl);}
const ring=new THREE.Mesh(new THREE.TorusGeometry(5.6,.045,12,110),
 new THREE.MeshStandardMaterial({color:0xf59e0b,emissive:0xf59e0b,emissiveIntensity:1.1,roughness:.3,metalness:.7,envMapIntensity:1}));
ring.rotation.x=Math.PI/2.25;ring.position.y=3.3;world.add(ring);
const ring2=new THREE.Mesh(new THREE.TorusGeometry(4.35,.04,12,100),
 new THREE.MeshStandardMaterial({color:0x22d3ee,emissive:0x22d3ee,emissiveIntensity:1.1,roughness:.3,metalness:.7,envMapIntensity:1}));
ring2.rotation.x=Math.PI/1.7;ring2.position.y=3.3;world.add(ring2);
for(let i=0;i<4;i++){const shaft=new THREE.Mesh(new THREE.ConeGeometry(1.1+i*.35,10,20,1,true),
 new THREE.MeshBasicMaterial({color:0x7dd3fc,transparent:true,opacity:.03,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 shaft.position.set(-3+i*2.2,6,-2+i);shaft.rotation.z=.5;world.add(shaft);}
const pts=[];for(let i=0;i<650;i++)pts.push((rng()-.5)*24,rng()*9,(rng()-.5)*24);
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
const dust=new THREE.Points(pg,new THREE.PointsMaterial({color:0xa5f3fc,size:.055,transparent:true,opacity:.7}));
detail.add(dust);
// --- scroll camera acts with GSAP-look easing (own code) ---
const easeInOut=(t)=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; // power3.inOut look
const acts=[ // [scroll, camX,camY,camZ, lookY, worldRot]
 [0,    9.5,6.2,13.5,2.2,0],
 [.18,  6.8,4.6,10.5,2.1,.7],
 [.45, -6.5,5.4,10.0,2.4,1.7],
 [.72, -3.5,7.6,12.5,2.0,2.8],
 [1,    4.5,8.6,14.5,1.8,3.9]];
function actAt(s){let a=acts[0],b=acts[acts.length-1];
 for(let i=0;i<acts.length-1;i++)if(s>=acts[i][0]&&s<=acts[i+1][0]){a=acts[i];b=acts[i+1];break;}
 const t=easeInOut(Math.min(1,Math.max(0,(s-a[0])/Math.max(.0001,b[0]-a[0]))));
 return a.map((v,i)=>i===0?s:v+(b[i]-v)*t);}
let scroll=0,scrollSm=0,mx=0,my=0,mxSm=0,mySm=0;
const readScroll=()=>{const d=document.documentElement;
 scroll=d.scrollTop/Math.max(1,d.scrollHeight-innerHeight);};
addEventListener('scroll',readScroll,{passive:true});readScroll();
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;},{passive:true});
function resize(){const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight);renderer.setSize(w,h,false);
 camera.aspect=w/h;camera.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
const clock=new THREE.Clock();let prev=0,slowFrames=0,detailOn=true;
renderer.setAnimationLoop(()=>{
 if(document.hidden)return;
 const t=reduced?0:clock.getElapsedTime(),dt=Math.min(.05,t-prev||.016);prev=t;
 // adaptive quality: sustained slow frames -> step pixelRatio down (mobile perf cap)
 if(dt>.034&&dpr>1){if(++slowFrames>90){dpr=Math.max(1,dpr-.25);renderer.setPixelRatio(dpr);resize();slowFrames=0;}}
 else slowFrames=Math.max(0,slowFrames-2);
 const k=1-Math.exp(-3.2*dt);scrollSm+=(scroll-scrollSm)*k;mxSm+=(mx-mxSm)*k;mySm+=(my-mySm)*k;
 const act=actAt(scrollSm);
 world.rotation.y=(reduced?0:t*.045)+act[5];
 camera.position.set(act[1]+mxSm*2.0,act[2]-mySm*1.4,act[3]);
 camera.lookAt(0,act[4],0);
 // LOD: detail group only in hero/world acts or when camera close
 const wantDetail=scrollSm<.62;
 if(wantDetail!==detailOn){detailOn=wantDetail;detail.visible=wantDetail;}
 skyUniforms.uTime.value=t;skyUniforms.uScroll.value=scrollSm;waterUniforms.uTime.value=t;
 const bob=reduced?0:Math.abs(Math.sin(t*2.1));
 bot.position.y=botBaseY+bob*.3;bot.scale.set(1+bob*.03,1-bob*.035,1+bob*.03);
 bot.rotation.y=(reduced?0:Math.sin(t*.7)*.45)+mxSm*.6;dome.position.y=bot.position.y-.15;
 orbs.forEach((o,i)=>{o.position.y=o.userData.y+(reduced?0:Math.sin(t*1.3+i)*.28);o.userData.glow.position.copy(o.position);});
 if(!reduced){ring.rotation.z=t*.22;ring2.rotation.z=-t*.3;dust.rotation.y=t*.02;}
 cyan.intensity=11+Math.sin(t*2)*3;amber.intensity=8+scrollSm*7;
 renderer.render(scene,camera);});
}catch(e){webglFallback();}
}
// Defer heavy scene compile until idle / #world near viewport; resize guards 0x0.
let started=false;
const start=()=>{if(started)return;started=true;initWorld();};
if('requestIdleCallback' in window)requestIdleCallback(start,{timeout:2500});
else setTimeout(start,350);
const worldSec=document.getElementById('world');
if(worldSec&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();start();}},
  {rootMargin:'600px 0px'});io.observe(worldSec);}
