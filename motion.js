/* Lightweight Three.js background. Uses WebGL; site works fully without it. */
(()=>{
const rm=matchMedia('(prefers-reduced-motion: reduce)');
const cv=document.getElementById('bg');
if(rm.matches||!window.THREE||!cv)return;
let r;try{r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:false,powerPreference:'low-power'})}catch(e){return}
r.setPixelRatio(Math.min(devicePixelRatio,1.5));
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.1,100);cam.position.z=14;
sc.add(new THREE.AmbientLight(0xffffff,.8));const dl=new THREE.DirectionalLight(0xffffff,.6);dl.position.set(3,5,6);sc.add(dl);
const cols=[0x356B45,0xD87355,0x8B865C],m=[];
for(let i=0;i<9;i++){
 const g=new THREE.Group(),c=cols[i%3];
 g.add(new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,1.6,16),new THREE.MeshLambertMaterial({color:c})));
 const t=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,.3,10),new THREE.MeshLambertMaterial({color:0x0F1B36}));t.position.y=.95;g.add(t);
 g.position.set((i%2?1:-1)*(6+Math.random()*5),(Math.random()-.5)*14,-4-Math.random()*8);
 g.userData={s:.2+Math.random()*.4,p:Math.random()*6,y:g.position.y};g.rotation.z=Math.random();sc.add(g);m.push(g)}
function size(){r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
size();addEventListener('resize',size);
let sy=0,run=true;addEventListener('scroll',()=>sy=scrollY,{passive:true});
document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run)loop()});
function loop(t=0){if(!run)return;
 m.forEach(g=>{const u=g.userData;g.rotation.y+=.004*u.s;const raw=u.y+sy*.004*u.s+Math.sin(t/1500*u.s+u.p)*.6;g.position.y=((raw+8)%16+16)%16-8});
 r.render(sc,cam);requestAnimationFrame(loop)}
loop();
cv.classList.add('on');
})();
