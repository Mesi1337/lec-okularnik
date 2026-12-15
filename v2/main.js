import * as THREE from './three.module.js';
const $=id=>document.getElementById(id);
const R=Math.random;
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
document.body.prepend(renderer.domElement);
const scene=new THREE.Scene();
/* niebo */
{const c=document.createElement('canvas');c.width=2;c.height=256;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);
 gr.addColorStop(0,'#2f7fd8');gr.addColorStop(.55,'#8cc8f5');gr.addColorStop(1,'#e8f4ff');g.fillStyle=gr;g.fillRect(0,0,2,256);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;scene.background=t}
scene.fog=new THREE.Fog(0xcfe8ff,60,260);
const cam=new THREE.PerspectiveCamera(58,1,.1,600);
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
/* światło */
scene.add(new THREE.HemisphereLight(0xdff0ff,0x6a8a4a,1.1));
const sun=new THREE.DirectionalLight(0xfff2d0,2.4);sun.position.set(30,60,40);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);const sc=sun.shadow.camera;sc.left=-40;sc.right=40;sc.top=40;sc.bottom=-40;sc.near=1;sc.far=200;sun.shadow.bias=-.0004;
scene.add(sun);scene.add(sun.target);
/* tekstury */
const tl=new THREE.TextureLoader();
function tex(u){const t=tl.load(u);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const headTexB=tex('headB.webp'),headTexC=tex('headC.webp');
function checker(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#5fae45';g.fillRect(0,0,128,128);
 g.fillStyle='#69b94d';g.fillRect(0,0,64,64);g.fillRect(64,64,64,64);
 for(let i=0;i<260;i++){g.fillStyle=R()<.5?'#4f9a39':'#79c85a';g.fillRect(R()*128,R()*128,2,3)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const grassT=checker();grassT.repeat.set(40,20);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(600,300),new THREE.MeshStandardMaterial({map:grassT,roughness:1}));
ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
/* ścieżka */
const path=new THREE.Mesh(new THREE.PlaneGeometry(600,3.2),new THREE.MeshStandardMaterial({color:0xc9a36a,roughness:1}));
path.rotation.x=-Math.PI/2;path.position.y=.02;path.receiveShadow=true;scene.add(path);
/* materiały */
const M=(c,r=.8)=>new THREE.MeshStandardMaterial({color:c,roughness:r,flatShading:true});
const skin=M(0xe0a97c),grey=M(0x8e9096),black=M(0x15161a),red=M(0xb3202e),wood=M(0x9a6a3a);
function mesh(g,m,x=0,y=0,z=0){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;return o}
/* Brodacz 3D */
const brod=new THREE.Group();
{const belly=mesh(new THREE.SphereGeometry(.95,20,16),grey,0,1.55,.1);belly.scale.set(1.05,1.0,.95);brod.add(belly);
 const chest=mesh(new THREE.SphereGeometry(.8,18,14),grey,0,2.25,0);chest.scale.set(1.05,.85,.8);brod.add(chest);
 brod.add(mesh(new THREE.CylinderGeometry(.3,.34,1.0,12),black,-.36,.5,0),mesh(new THREE.CylinderGeometry(.3,.34,1.0,12),black,.36,.5,0));
 brod.add(mesh(new THREE.BoxGeometry(.5,.22,.85),red,-.36,.1,.14),mesh(new THREE.BoxGeometry(.5,.22,.85),red,.36,.1,.14));
 brod.add(mesh(new THREE.SphereGeometry(.28,12,10),skin,0,2.7,0));
 const head=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.0),new THREE.MeshBasicMaterial({map:headTexB,transparent:true,alphaTest:.4,side:THREE.DoubleSide}));
 head.position.set(0,3.15,.35);head.castShadow=true;brod.add(head);
 brod.add(mesh(new THREE.CylinderGeometry(.2,.22,.8,10),grey,-.95,2.1,.1).rotateZ(.3));
}
const armR=new THREE.Group();armR.position.set(.85,2.35,.15);brod.add(armR);
{const a=mesh(new THREE.CylinderGeometry(.22,.2,.9,10),grey,0,-.4,0);armR.add(a);armR.add(mesh(new THREE.SphereGeometry(.2,10,8),skin,0,-.9,0));
 const bat=mesh(new THREE.CylinderGeometry(.12,.2,3.0,10),wood,0,-1.9,0);armR.add(bat);bat.position.y=-.9-1.2}
armR.rotation.z=2.6;/* kij w górze, za plecami */
scene.add(brod);brod.position.set(0,0,0);brod.rotation.y=.15;
/* Okularnik */
const okul=new THREE.Group();
const okHead=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.74),new THREE.MeshBasicMaterial({map:headTexC,transparent:true,alphaTest:.4,side:THREE.DoubleSide}));
okul.add(okHead);
{const body=mesh(new THREE.CapsuleGeometry(.45,.9,6,10),M(0x2f5fd0),0,-1.9,0);okul.add(body);
 okul.add(mesh(new THREE.CapsuleGeometry(.16,.8,4,8),skin,-.6,-1.6,0).rotateZ(.6),mesh(new THREE.CapsuleGeometry(.16,.8,4,8),skin,.6,-1.6,0).rotateZ(-.6));
 okul.add(mesh(new THREE.CapsuleGeometry(.17,.9,4,8),M(0x1b1d2a),-.22,-2.9,0),mesh(new THREE.CapsuleGeometry(.17,.9,4,8),M(0x1b1d2a),.22,-2.9,0));}
scene.add(okul);
const blob=new THREE.Mesh(new THREE.CircleGeometry(1,20),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.28,depthWrite:false}));
blob.rotation.x=-Math.PI/2;blob.position.y=.05;scene.add(blob);
/* płomień */
const flames=[];const flameGeo=new THREE.SphereGeometry(.5,8,6);
for(let i=0;i<40;i++){const m=new THREE.Mesh(flameGeo,new THREE.MeshBasicMaterial({color:0xff8a1f,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));m.userData={l:0,vx:0,vy:0};scene.add(m);flames.push(m)}
let fi=0;
function flame(x,y,z,sp){const m=flames[fi++%flames.length];m.position.set(x,y,z);m.userData.l=.5;m.userData.vx=-sp*.15;m.userData.vy=(R()-.5)*3;m.scale.setScalar(.6+R()*.8);m.material.color.setHex(R()<.5?0xff8a1f:0xffd21f)}
/* chmury */
const cloudMats=[0xffffff,0x7ee07a,0xb48cff,0xffd34d].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:1,emissive:c,emissiveIntensity:.18,flatShading:false}));
const cloudGeo=new THREE.IcosahedronGeometry(1,2);
let clouds=[],nextC=35;
function mkCloud(x,tier,y){const g=new THREE.Group(),r=2.6+R()*1.1;
 const n=5+(R()*3|0);for(let i=0;i<n;i++){const s=r*(.5+R()*.5);const b=new THREE.Mesh(cloudGeo,cloudMats[tier]);b.scale.set(s,s*.8,s);b.position.set((i-n/2)*r*.5+R()*.4,(R()-.4)*r*.4,(R()-.5)*r*.7);b.castShadow=true;g.add(b)}
 g.position.set(x,y,(R()-.5)*4);scene.add(g);return {x,y,r:r*1.7,tier,g,used:false,pop:0}}
function genClouds(bx){while(nextC<bx+170){const hi=R()<.25;let tier=0;
  if(nextC>1500&&R()<.2)tier=3;else if(nextC>1000&&R()<.3)tier=2;else if(nextC>500&&R()<.4)tier=1;
  clouds.push(mkCloud(nextC,tier,hi?30+R()*25:7+R()*20));nextC+=38+R()*40+nextC*.05}
 for(let i=clouds.length-1;i>=0;i--)if(clouds[i].x<bx-60){scene.remove(clouds[i].g);clouds.splice(i,1)}}
/* dekoracje */
const deco=[];let nextD=10;
const trunkG=new THREE.CylinderGeometry(.25,.35,1.6,6),leafG=new THREE.ConeGeometry(1.4,3.2,7);
function tree(x,z){const g=new THREE.Group();g.add(mesh(trunkG,wood,0,.8,0));const l=mesh(leafG,M(0x2f8a3a),0,3,0);g.add(l);const l2=mesh(new THREE.ConeGeometry(1.1,2.4,7),M(0x37a047),0,4.4,0);g.add(l2);const s=.8+R()*.9;g.scale.setScalar(s);g.position.set(x,0,z);return g}
const hCols=[0xf3e3c2,0xe9b7a0,0xc8dcea,0xf0d27a];
function house(x,z){const g=new THREE.Group(),c=hCols[R()*4|0],w=4+R()*3,h=3+R()*2;g.add(mesh(new THREE.BoxGeometry(w,h,4.5),M(c),0,h/2,0));
 const roof=mesh(new THREE.ConeGeometry(w*.78,2.2,4),M(0xa33a2a),0,h+1.1,0);roof.rotation.y=Math.PI/4;g.add(roof);g.add(mesh(new THREE.BoxGeometry(.9,1.6,.1),M(0x5a3a22),0,.8,2.3));g.position.set(x,0,z);return g}
function genDeco(bx){while(nextD<bx+200){const side=R()<.5?-1:1,hs=R()<.22,o=hs?house(nextD,-(12+R()*22)):tree(nextD,side>0?4+R()*5:-(4+R()*28));scene.add(o);deco.push(o);nextD+=5+R()*14}
 for(let i=deco.length-1;i>=0;i--)if(deco[i].position.x<bx-70){scene.remove(deco[i]);deco.splice(i,1)}}
/* gra */
const G={};
function say(t,s=1.2){$('msg').textContent=t;G.msgT=s}
function reset(){Object.assign(G,{st:'angle',t:0,ang:.7,pow:0,bx:3,by:3.2,vx:0,vy:0,rot:0,spin:0,dist:0,combo:0,maxCombo:0,swing:0,hold:false,shake:0,msgT:0,wait:0,tm:0,lastTier:0});
 for(const c of clouds)scene.remove(c.g);clouds=[];nextC=35;for(const d of deco)scene.remove(d);deco.length=0;nextD=10;
 $('end').classList.remove('on');$('b1').style.display='';$('b2').style.display='none';G.hit=0;$('b1').firstChild.style.width='0';
 $('help').textContent='Stuknij, gdy wskaźnik będzie na dobrym KĄCIE';$('sub').textContent='';$('combo').textContent='';$('msg').textContent='';
 armR.rotation.z=2.6;okul.rotation.set(0,0,0);genClouds(0);genDeco(0)}
function press(){
 if(G.st==='angle'){G.angLock=G.ang;G.st='power';G.tm=0;$('b2').style.display='';$('help').textContent='Teraz stuknij na MOCY!'}
 else if(G.st==='power'){G.powLock=G.pow;G.st='swing';G.swing=0;$('help').textContent=''}
 else if(G.st==='fly'){G.hold=true}
}
function release(){G.hold=false}
addEventListener('pointerdown',e=>{if(e.target.closest('#end'))return;press()});
addEventListener('pointerup',release);addEventListener('pointercancel',release);
addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();if(!e.repeat)press()}});addEventListener('keyup',e=>{if(e.code==='Space')release()});
$('again').onclick=e=>{e.stopPropagation();reset()};
function launch(){const a=G.angLock,p=G.powLock;const v=22+p*70;G.vx=Math.cos(a)*v;G.vy=Math.sin(a)*v;G.spin=-9;G.st='fly';G.by=3.2;G.bx=3.2;$('b1').style.display='none';$('b2').style.display='none';G.shake=.5;say('BACH!',.8);
 for(let i=0;i<12;i++)flame(G.bx,G.by,0,v)}
const TB=[1.0,1.12,1.22,1.38],TN=['ODBICIE','ZIELONA +','FIOLETOWA ++','ZŁOTA +++'];
function endRun(){G.st='done';G.wait=.9;$('et').textContent=G.dist>=700?'ŚWIETNIE!':'Koniec lotu';$('ed').textContent=G.dist.toFixed(1)+' m';$('ec').textContent=G.maxCombo>1?'najlepsze combo ×'+G.maxCombo:'';
 setTimeout(()=>$('end').classList.add('on'),900)}
const camP=new THREE.Vector3(-6,5,16),camL=new THREE.Vector3(3,3,0);
function step(dt){
 G.t+=dt;if(G.msgT>0){G.msgT-=dt;if(G.msgT<=0)$('msg').textContent=''}
 if(G.st==='angle'){G.ang=.25+.75*(.5+.5*Math.sin(G.t*2.6));$('b1').firstChild.style.width=((G.ang-.25)/.75*100)+'%';
  armR.rotation.z=2.6;$('sub').textContent='kąt '+(G.ang*57.3|0)+'°'}
 else if(G.st==='power'){G.tm+=dt;G.pow=.5+.5*Math.sin(G.tm*3.4-1.57);$('b2').firstChild.style.width=(G.pow*100)+'%';$('sub').textContent='kąt '+(G.angLock*57.3|0)+'°   moc '+(G.pow*100|0)+'%'}
 else if(G.st==='swing'){G.swing+=dt*3.2;armR.rotation.z=2.6-Math.min(1,G.swing)*3.4;brod.rotation.y=.15-Math.min(1,G.swing)*.5;
  G.bx=3;G.by=3.2;if(G.swing>=.55&&!G.hit){G.hit=1;launch()}}
 else if(G.st==='fly'){
  G.vy-=(14+(G.hold?26:0))*dt;G.vx*=1-.05*dt*(1+G.vx/120);G.bx+=G.vx*dt;G.by+=G.vy*dt;G.rot+=G.spin*dt;G.spin*=1-.4*dt;
  G.dist=Math.max(0,G.bx-3);genClouds(G.bx);genDeco(G.bx);
  for(const c of clouds){if(c.used)continue;const dx=G.bx-c.x,dy=G.by-c.y;if(dx*dx+dy*dy<c.r*c.r*.62&&G.vy<2){c.used=true;c.pop=1;
    G.vy=Math.max(Math.abs(G.vy)*.9,16)+c.tier*5;G.vx*=TB[c.tier];G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);G.shake=.25;G.spin=-8-R()*6;
    say(TN[c.tier]+(G.combo>2?'  ×'+G.combo:''),.9);for(let i=0;i<10;i++)flame(G.bx,G.by,0,G.vx)}}
  if(G.by<=1.2){G.by=1.2;G.combo=0;if(G.vy<-6&&G.vx>9){G.vy*=-.5;G.vx*=.78;G.spin=-5;G.shake=.2}else{G.vx*=.9;G.vy=0;if(G.vx<3){endRun()}}}
  if(G.vx>35&&R()<.9)flame(G.bx-1,G.by+(R()-.5)*1.5,(R()-.5)*.6,G.vx);
  $('dist').textContent=G.dist.toFixed(0)+' m';$('sub').textContent=(G.vx*3.6|0)+' km/h · wysokość '+Math.max(0,G.by-1.2|0)+' m';
  $('combo').textContent=G.combo>=2?'COMBO ×'+G.combo:'';}
 else if(G.st==='done'){G.vx*=.9;G.bx+=G.vx*dt}
}
function render(dt){
 const fly=G.st==='fly'||G.st==='done';
 okul.visible=true;
 if(G.st==='angle'||G.st==='power'||G.st==='swing'){okul.position.set(3.0,3.1,0);okul.rotation.z=0}
 else{okul.position.set(G.bx,G.by+1.3,0);okul.rotation.z=G.rot}
 blob.position.x=okul.position.x;blob.position.z=0;const hh=Math.max(0,okul.position.y);blob.scale.setScalar(Math.max(.3,1.6-hh*.03));blob.material.opacity=Math.max(.05,.3-hh*.004);
 /* kamera */
 let tp,tl;
 if(!fly&&G.st!=='fly'){tp=new THREE.Vector3(1.6,3.6,13.5);tl=new THREE.Vector3(1.4,3.1,0)}
 else{const sp=Math.min(1,G.vx/110);tp=new THREE.Vector3(G.bx+G.vx*.03,Math.max(4,G.by*.85+2)+sp*3,26+sp*24);tl=new THREE.Vector3(G.bx+3.5+sp*2+G.vx*.03,Math.max(2.5,G.by*.85),0)}
 camP.lerp(tp,Math.min(1,dt*(G.st==='fly'?14:3)));camL.lerp(tl,Math.min(1,dt*(G.st==='fly'?16:3)));
 cam.position.copy(camP);if(G.shake>0){G.shake-=dt;cam.position.x+=(R()-.5)*G.shake*1.2;cam.position.y+=(R()-.5)*G.shake*1.2}
 cam.lookAt(camL);const fov=58+Math.min(1,G.vx/120)*22;if(Math.abs(cam.fov-fov)>.2){cam.fov+=(fov-cam.fov)*Math.min(1,dt*4);cam.updateProjectionMatrix()}
 ground.position.x=cam.position.x+80;path.position.x=ground.position.x;grassT.offset.x=ground.position.x/600*40;
 sun.position.set(camL.x+30,60,40);sun.target.position.set(camL.x,0,0);
 for(const f of flames){const u=f.userData;if(u.l>0){u.l-=dt;f.position.x+=u.vx*dt;f.position.y+=u.vy*dt;f.material.opacity=Math.max(0,u.l*1.6);f.scale.multiplyScalar(1-dt*1.5)}else f.material.opacity=0}
 for(const c of clouds){if(c.pop>0){c.pop-=dt*3;const s=1+Math.sin(Math.max(0,c.pop)*3.1)*.25;c.g.scale.setScalar(s)}else c.g.scale.setScalar(1);c.g.position.y=c.y+Math.sin(G.t*.8+c.x)*.25}
 renderer.render(scene,cam)}
let last=performance.now(),acc=0;
function loop(now){const fd=Math.min(.1,(now-last)/1000);last=now;if(!window.__pause){acc+=fd;while(acc>=1/120){step(1/120);acc-=1/120}}render(fd);requestAnimationFrame(loop)}
reset();requestAnimationFrame(loop);
window.__v2={G,press,release,step,render,reset,clouds:()=>clouds,THREE,scene,cam};
