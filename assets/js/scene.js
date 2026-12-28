
import * as THREE from 'three';
const c=document.getElementById('gl');
try{
 const r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:false});
 r.setPixelRatio(Math.min(devicePixelRatio,1.6));
 const s=new THREE.Scene(); s.fog=new THREE.FogExp2(0x05070a,.045);
 const cam=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.1,60); cam.position.z=14;
 const N=innerWidth<700?700:1400, pos=new Float32Array(N*3);
 for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*34;pos[i*3+1]=(Math.random()-.5)*22;pos[i*3+2]=(Math.random()-.5)*18}
 const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const snow=new THREE.Points(g,new THREE.PointsMaterial({color:0xdcefff,size:.09,transparent:true,opacity:.75,depthWrite:false}));
 s.add(snow);
 // subtle ice crystals: small octahedrons, instanced
 const cry=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.16),new THREE.MeshStandardMaterial({color:0xa8d8ff,roughness:.15,metalness:.1,transparent:true,opacity:.55,emissive:0x1c3d55}),40);
 const m=new THREE.Matrix4();
 for(let i=0;i<40;i++){m.makeRotationFromEuler(new THREE.Euler(Math.random()*3,Math.random()*3,0));m.setPosition((Math.random()-.5)*28,(Math.random()-.5)*18,-4-Math.random()*6);cry.setMatrixAt(i,m)}
 s.add(cry);
 s.add(new THREE.AmbientLight(0xbfd9ff,.9));
 const l=new THREE.PointLight(0xa8d8ff,30); l.position.set(6,6,6); s.add(l);
 let mx=0; addEventListener('pointermove',e=>mx=(e.clientX/innerWidth-.5));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function resize(){r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
 addEventListener('resize',resize); resize();
 let last=performance.now();
 (function loop(now){
   requestAnimationFrame(loop);
   const dt=Math.min(.05,(now-last)/1000); last=now;
   if(!reduced && !document.hidden){
     const p=g.attributes.position;
     for(let i=0;i<N;i++){let y=p.getY(i)-dt*(.35+(i%5)*.09); if(y<-11)y=11; p.setY(i,y); p.setX(i,p.getX(i)+Math.sin(now/1600+i)*dt*.12)}
     p.needsUpdate=true; cry.rotation.y+=dt*.05;
     cam.position.x+=(mx*1.6-cam.position.x)*.04; cam.lookAt(0,0,0);
   }
   r.render(s,cam);
 })(last);
}catch(e){c.style.display='none'}
