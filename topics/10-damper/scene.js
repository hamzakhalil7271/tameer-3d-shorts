// Taipei 101: tower round the y axis (y 0..100, sways by x-shift with height), and a big cut room (at y=300) with the ball
const PI=Math.PI,Y0=300;let tw=[],sky,rain=[],winds=[],mini,ghost,room,ball_,ropes,pist=[],ppl=[],stars=[],bars2=[],tab,tag,ruler,city,floorM,visit,dizzy=[];
export function build(K){const{THREE,scene,box,cyl,ball,bars,group,man,cloud,rnd,mesh,ground}=K;
  scene.add(ground(300,200,6,-20));city=group();for(let i=0;i<34;i++){const x=-80+rnd()*160,z=-70+rnd()*70,h=8+rnd()*18;if(Math.abs(x)<14&&z>-22)continue;const b=box(7+rnd()*5,h,7+rnd()*4,['#c9ced6','#e9d3a6','#9fb3c4','#d9a98c'][i%4],x,h/2,z);city.add(b);for(let k=0;k<h/4-1;k++)city.add(box(5,.8,.2,'#5b7f98',x,3+k*4,z+5.6))}scene.add(city);
  const F=(rb,rt,h,y,c)=>{const m=cyl(rb*1.414,rt*1.414,h,c,0,0,0,{n:4});m.rotation.y=PI/4;const g=group(m);g.y=y+h/2;g.position.y=g.y;tw.push(g);scene.add(g);return g};
  F(11,8,20,0,'#3f8f86');F(8.4,8.4,1.4,20,'#dfe6ec');for(let i=0;i<8;i++){const y=21.4+i*7.6;const g=F(5.6,7.4,6.8,y,i%2?'#4aa79c':'#3f9a8f');for(const s of[-1,1])for(const k of[-2,0,2])g.add(box(.5,5.4,.3,'#bfe9e2',k*1.5,0,6.6));const r=F(7.7,7.7,.8,y+6.8,'#dfe6ec');r.add(box(1.6,1.6,.5,'#f5b52a',0,0,7.8))}
  F(4.6,4.2,6,82.2,'#3f9a8f');F(3,2.6,4,88.2,'#dfe6ec');F(1,.3,14,92.2,'#c9ced6');
  mini=group(ball(3,'#f5b52a',0,-7,0),bars([[[-1.2,0,0],[-1.2,-5,0]],[[1.2,0,0],[1.2,-5,0]]],.35,'#33343d'));ghost=group(box(12.4,14.6,.3,'#dff1ff'),box(13.6,.9,.8,'#e2553d',0,7.5,0),box(13.6,.9,.8,'#e2553d',0,-7.5,0),box(.9,15.9,.8,'#e2553d',-6.6,0,0),box(.9,15.9,.8,'#e2553d',6.6,0,0));scene.add(mini,ghost);
  for(let i=0;i<9;i++){const c=cloud(1.8);c.position.set(-60+i*15,86+(i*37%28),-46);scene.add(c)}
  for(let i=0;i<90;i++){const b=box(.18,3.4,.18,'#5b9fd0');b.rotation.z=-.9;b.r=[rnd(),rnd(),rnd()];scene.add(b);rain.push(b)}
  for(let i=0;i<9;i++){const g=group(box(13,.7,.7,'#ffffff'),box(7,.7,.7,'#ffffff',-1,1.7,0));const h=cyl(1.4,.05,2.4,'#ffffff',7.4,0,0,{n:4});h.rotation.z=-PI/2;h.position.set(7.6,0,0);g.add(h);g.r=[rnd(),i];scene.add(g);winds.push(g)}
  // the big room: ball radius 5.5, hanging from y=+24
  room=group();const R=(...a)=>room.add(box(...a));R(40,1.4,22,'#c9ced6',0,-12,-5);R(40,1.4,22,'#c9ced6',0,26,-5);R(40,38,1,'#7fa9bd',0,7,-16);R(1.4,38,20,'#9fb3c4',-20,7,-6);R(1.4,38,20,'#9fb3c4',20,7,-6);R(40,.8,4,'#e9d3a6',0,8,-13.6);R(40,.3,.3,'#33343d',0,11,-11.6);for(let i=0;i<11;i++)R(.25,3,.25,'#33343d',-19+i*3.8,9.6,-11.6);for(let k=0;k<4;k++)R(4.4,6,.3,'#dff1ff',-14+k*9.4,17,-15.3);R(40,.9,1.6,'#e2553d',0,24.8,-4);
  room.traverse(o=>{o.castShadow=false});scene.add(room);room.position.y=Y0;ball_=group();const L=17;for(let i=0;i<L;i++){const y=-5.5+(i+.5)*11/L,r=Math.sqrt(30.25-y*y);ball_.add(cyl(r,r,11/L-.06,i%2?'#f5b52a':'#e0a01c',0,y,0,{n:36}))}ball_.add(cyl(1.2,1.2,1.4,'#33343d',0,-6,0));scene.add(ball_);
  ropes=[];for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const r=cyl(.24,.24,1,'#33343d');r.o=[a*3.3,b*3.3-3];scene.add(r);ropes.push(r)}
  for(const a of[-1,1]){const c=cyl(.95,.95,1,'#e2553d'),p=cyl(.5,.5,1,'#dfe6ec'),oil=cyl(.75,.75,1,'#3f8fc4');c.a=a;scene.add(c,p,oil);pist.push([c,p,oil,a])}
  for(let i=0;i<4;i++){const m=man(['#e2553d','#2f9e8f','#3f8fc4','#f28c28'][i],i==3?'#e8b48c':undefined);m.scale.setScalar(1.7);scene.add(m);ppl.push(m)}
  for(let i=0;i<9;i++){const s=mesh(new THREE.OctahedronGeometry(.5),'#f5b52a');scene.add(s);dizzy.push(s)}
  tab=group(box(34,22,1,'#ffffff',0,0,-1),box(34,1.4,1.2,'#33343d',0,-9.6,0));for(let i=0;i<2;i++){const b=box(8,1,2,i?'#6aa35a':'#e2553d',i?7.5:-7.5,0,.6);tab.add(b);bars2.push(b)}scene.add(tab);
  ruler=group(box(9,.7,.5,'#e2553d',0,0,0),box(.7,3,.5,'#e2553d',-4.5,0,0),box(.7,3,.5,'#e2553d',4.5,0,0));scene.add(ruler)}
// ball centre at (bx,by) in room coordinates; ropes and oil arms follow
function rig(K,bx,on,T){const{THREE}=K;const by=2.4-Math.sqrt(1)*(bx*bx)*.012*-1;ball_.visible=on;ball_.position.set(bx,Y0+by,-3);const V=(x,y,z)=>new THREE.Vector3(x,Y0+y,z),up=new THREE.Vector3(0,1,0);
  const link=(m,a,b)=>{m.visible=on;const d=b.clone().sub(a);m.position.copy(a).addScaledVector(d,.5);m.scale.y=d.length();m.quaternion.setFromUnitVectors(up,d.normalize())};
  ropes.forEach(r=>link(r,V(r.o[0]*.8,25,r.o[1]),V(bx+r.o[0],by+3.6,r.o[1])));
  pist.forEach(([c,p,oil,a])=>{const A=V(a*16,-11,0),B=V(bx+a*3.6,by-3.6,0),d=B.clone().sub(A),l=d.length();d.normalize();const M=A.clone().addScaledVector(d,8);link(p,A.clone().addScaledVector(d,5),B);link(c,A,M);link(oil,A,A.clone().addScaledVector(d,l-6.5));oil.visible=on&&!!T})}
function pose(K,t,o){const s=Object.assign({sway:0,room:0,bx:0,tilt:0,mini:null,rain:0,wind:0,ppl:null,dizzy:0,tab:-1,oil:0,ruler:null,cut:0},o),{cl}=K;
  tw.forEach(g=>{const y=g.position.y,k=y/100;g.position.x=s.sway*k*k;g.rotation.z=-s.sway*2*k/100});mini.visible=ghost.visible=s.mini!=null;if(s.mini!=null){const k=.79,x=s.sway*k*k;ghost.position.set(x,72.6,8.6);ghost.rotation.z=-s.sway*1.58/100;mini.position.set(x,79.4,12);mini.rotation.z=s.mini}
  rain.forEach(b=>{const v=(b.r[0]+t*1.5)%1;b.visible=!!s.rain;b.position.set(-34+b.r[1]*70+v*36,112-v*112,16+b.r[2]*10)});winds.forEach(g=>{const v=(g.r[0]+t*.45)%1;g.visible=!!s.wind;g.position.set(-46+v*32,24+g.r[1]*8.6,9);g.scale.setScalar(Math.min(1,v*5,(1-v)*5)+.01)});
  room.visible=!!s.room;room.rotation.z=s.tilt;room.position.x=s.rx||0;rig(K,s.bx,!!s.room&&!s.nob,s.oil);ppl.forEach((m,i)=>{const p=s.ppl&&s.ppl[i];m.visible=!!p;if(p){m.position.set(p[0]+(s.rx||0),Y0+p[1],p[2]);m.rotation.set(0,p[3]||0,p[4]||0)}});
  dizzy.forEach((d,i)=>{const p=s.ppl&&s.ppl[i/3|0];d.visible=!!(s.dizzy&&p);if(p){const a=t*4+i*2.1;d.position.set(p[0]+(s.rx||0)+Math.cos(a)*1.9-(p[4]||0)*5,Y0+p[1]+5.6,p[2]+Math.sin(a)*1.9)}});
  tab.visible=s.tab>=0;if(s.tab>=0){bars2.forEach((b,i)=>{const h=(i?9:15)*cl(s.tab*2-i,0.03,1);b.scale.y=h;b.position.y=-9+h/2});tab.position.set(0,58,13)}
  ruler.visible=!!s.ruler;if(s.ruler){ruler.position.set(s.ruler[0],s.ruler[1],s.ruler[2]);ruler.scale.x=s.ruler[3]}}
export function frame(K,i,u,t){const{seg,lerp,pop,ease,move:C}=K;K.mark=null;const e=ease(u),S=Math.sin;
  if(i==0){pose(K,t,{room:1,bx:3*S(t*1.6),ppl:[[-7,-11.3,5,.8],[7,-11.3,5,-.8]]});C([-8,Y0+12,66],[0,Y0-1,-3],[4,Y0+2,46],[0,Y0-4,-3],e)}
  if(i==1){pose(K,t,{rain:u>.4,wind:u>.55,sway:2*S(t*2)*seg(u,.5,.8)});C([50,20,150],[0,40,0],[-20,46,176],[0,42,0],e)}
  if(i==2){const w=7*S(t*2.2);pose(K,t,{sway:w,wind:1,rain:1,ruler:u>.35?[0,109,2,1.6]:null});C([-16,70,120],[0,70,0],[8,78,96],[0,79,0],e);if(u>.35)K.mark=null}
  if(i==3){const a=.05*S(t*2.6);pose(K,t,{room:1,nob:1,tilt:a,dizzy:1,ppl:[[-4.2,-11.3,0,.3,.16*S(t*2.6)],[0,-11.3,4,0,.18*S(t*2.6+.6)],[4.2,-11.3,0,-.3,.16*S(t*2.6+1.1)]]});C([0,Y0+2,36],[0,Y0-11,0],[2,Y0-4,27],[0,Y0-10.6,0],e)}
  if(i==4){const m=.25*S(t*1.8);pose(K,t,{sway:1.5*S(t*1.8),mini:-m});C([20,84,120],[0,62,0],[8,78,62],[0,69,0],e)}
  if(i==5){const w=S(t*2.2);pose(K,t,{sway:6*w,mini:-.45*w,wind:1});C([0,76,78],[0,68,0],[-3,76,62],[0,68.5,0],e)}
  if(i==6){const w=S(t*2.4)*lerp(1,.25,u);pose(K,t,{room:1,bx:4*w,oil:1});C([8,Y0+4,50],[0,Y0-4,-1],[10,Y0-1,42],[3,Y0-7,0],e)}
  if(i==7){pose(K,t,{tab:seg(u,.1,.75),sway:0});tab.position.set(0,56,14);C([-10,62,130],[0,52,10],[4,58,104],[0,51.5,12],e);if(u>.75)K.mark=['v',pop((u-.75)*8)]}
  if(i==8){const w=S(t*2.6);pose(K,t,{room:1,bx:6*w,rx:0,ruler:[0,Y0+10.4,4,1.35],ppl:[[-14,8.4,-13.6,.5],[14,8.4,-13.6,-.5]]});C([-6,Y0+10,60],[0,Y0,-3],[4,Y0+4,46],[0,Y0-1,-3],e)}
  if(i==9){pose(K,t,{room:1,bx:4.5*S(t*2),tilt:0,ppl:[[-7,-11.3,6,.8],[2.5,-11.3,7,0],[7.5,-11.3,5,-.8+.4*S(t*3)]]});C([5,Y0,40],[0,Y0-7,-3],[-6,Y0+6,56],[0,Y0-7,-3],e)}
}
