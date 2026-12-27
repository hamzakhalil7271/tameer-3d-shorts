// truck side view at y=0 (front +x), and one big brake unit cut open at y=200: spring room | air room | rod | drum
const PI=Math.PI,Y=200;let truck,wh=[],tank,air=[],pipeA,pipeB,pa=[],comp,ped,hiss=[],burst,unit,sprF,sprN=[],plateS,plateA,rod,drum,shoes=[],airS=[],airA=[],sparks=[],slope,flat,heat,arrA,arrS,gau,needle,puff=[],drv;
export function build(K){const{THREE,scene,box,cyl,ball,bars,group,at,cloud,rnd,mesh,man}=K;
  flat=group(box(300,1.2,34,'#7d8894',0,-.6,0),box(300,3,1,'#dfe6ec',0,1.5,-16),box(300,70,30,'#a9c47a',0,-36.2,0));for(let i=0;i<26;i++)flat.add(box(6,.1,.7,'#ffffff',-150+i*12,.06,9));for(let i=0;i<14;i++){const x=-90+i*14;flat.add(cyl(.6,.5,5,'#8a5a36',x,2,-24),cyl(3.4,.1,9,i%2?'#4f8f4a':'#6aa35a',x,8,-24,{n:8}))}scene.add(flat);for(let i=0;i<8;i++){const c=cloud(1.6);c.position.set(-70+i*20,34+i%2*9,-50);scene.add(c)}
  truck=group(box(46,1.2,5,'#33343d',-3,5,-5),box(32,13,9,'#e2553d',-9,12.4,-6),box(32.4,1.2,9.4,'#f5b52a',-9,10,-6),box(10,12.6,9,'#3f8fc4',14,11.6,-6),box(4.4,6,8.6,'#3f8fc4',20.6,8.4,-6),box(5,4.4,.4,'#dff1ff',14.6,14.4,-1.4),box(.4,4.4,7.4,'#dff1ff',19.1,14.4,-6),box(1,1.6,9.4,'#dfe6ec',23,5.6,-6),box(8,.8,8,'#f5b52a',14,18.4,-6));truck.add(ball(.7,'#ffe9a8',22.9,8,-2.4));
  for(let i=0;i<5;i++)truck.add(box(1.6,9,.3,'#c43d28',-22+i*6.4,14.4,-1.4));
  for(const x of[-19,-12,17.4]){const g=group();const a=cyl(3.1,3.1,2.4,'#33343d',0,0,0,{n:30}),b=cyl(1.7,1.7,2.6,'#dfe6ec',0,0,0,{n:20});a.rotation.x=b.rotation.x=PI/2;g.add(a,b,box(2.6,.5,2.8,'#8b98a4'),box(.5,2.6,2.8,'#8b98a4'));g.position.set(x,3.1,-1.6);truck.add(g);wh.push(g)}
  // air parts drawn on the near side: compressor, tank, pedal, pipes
  comp=group(box(3,2.6,1.4,'#6aa35a'),cyl(.7,.7,1.8,'#dfe6ec',0,1.6,0));comp.position.set(21,7.4,-.8);truck.add(comp);
  const tk=cyl(1.8,1.8,9,'#dff1ff',0,0,0,{n:24,a:.45,ink:1});tk.rotation.z=PI/2;tank=group(tk,box(.5,3.9,3.9,'#8b98a4',-4.6,0,0),box(.5,3.9,3.9,'#8b98a4',4.6,0,0));tank.position.set(1,3.4,-.4);truck.add(tank);for(let i=0;i<40;i++){const m=ball(.34,i%3?'#4fb3d9':'#aee2f3');m.r=[rnd(),rnd(),rnd()];truck.add(m);air.push(m)}
  pipeA=bars([[[20,6.2,0],[20,5,0]],[[20,5,0],[5.8,5,0]],[[5.8,5,0],[5.8,3.6,0]]],.42,'#f5b52a');pipeB=bars([[[14.6,8.6,0],[14.6,6.6,0]],[[14.6,6.6,0],[-4.6,6.6,0]],[[-4.6,6.6,0],[-12,6.6,0]],[[-12,6.6,0],[-12,4,1.2]]],.42,'#f28c28');truck.add(pipeA,pipeB);
  ped=group(box(.5,2.4,1.4,'#e2553d',0,1.2,0));ped.position.set(15.6,8.4,-.8);truck.add(ped);const fr=box(6,4.4,.3,'#dff1ff',14.4,9.6,-1.3);truck.add(fr);drv=group(box(1.2,3.6,1.4,'#33507a',12,10,-.7),box(3,1,1.2,'#33507a',13.4,8.6,-.6),box(1.4,.6,1.3,'#33343d',14.8,8.7,-.5));truck.add(drv);
  for(let i=0;i<12;i++){const m=ball(.5,'#aee2f3');truck.add(m);pa.push(m)}burst=mesh(new THREE.OctahedronGeometry(1.5),'#e23b3b');burst.position.set(-4.6,6.6,.6);truck.add(burst);for(let i=0;i<44;i++){const m=ball(.35+rnd()*.5,'#ffffff');m.r=[rnd(),rnd(),rnd()];truck.add(m);hiss.push(m)}
  scene.add(truck);slope=group(box(150,40,34,'#a9c47a',0,-20.6,0),box(150,1.2,24,'#7d8894',0,-.6,0));for(let i=0;i<12;i++)slope.add(box(6,.1,.7,'#ffffff',-70+i*12,.06,9));scene.add(slope);
  // ---- big unit, centre line y=0 inside "unit", cut at z=0
  unit=group(box(150,130,1,'#cfe3ee',0,0,-22));const c1='#5b6472',H=(w,h,d,c,x,y,z)=>unit.add(box(w,h,d,c,x,y,z));
  H(12,1,8,c1,-11,6,-4);H(12,1,8,c1,-11,-6,-4);H(1,13,8,c1,-17,0,-4);H(1,5.2,8,c1,-4.8,3.8,-4);H(1,5.2,8,c1,-4.8,-3.8,-4);H(12,12,.6,'#9fc0d2',-11,0,-8);
  H(8,1,8,'#3f8fc4',-.8,6,-4);H(8,1,8,'#3f8fc4',-.8,-6,-4);H(1,5.2,8,'#3f8fc4',3.4,3.8,-4);H(1,5.2,8,'#3f8fc4',3.4,-3.8,-4);H(8,12,.6,'#dff1ff',-.8,0,-8);
  const R=1.7,pts=[];for(let i=0;i<=120;i++){const a=i/120*PI*2*6;pts.push(new THREE.Vector3(i/120,Math.sin(a)*4,Math.cos(a)*2.6-3.6))}const cv=new THREE.CatmullRomCurve3(pts);
  // coil made of small balls joined as one tube, rebuilt by moving the beads so that the wire keeps its thickness
  for(let i=0;i<190;i++){const m=ball(.42,'#e2553d');const a=i/189*PI*2*5.5;m.q=[i/189,Math.sin(a)*4.4,Math.cos(a)*2.4-3.2];unit.add(m);sprN.push(m)}
  plateS=group(box(.9,10.6,6.6,'#f5b52a',0,0,-3.6),box(7,1.2,1.4,'#c9ced6',3.6,0,-1.6));plateA=group(box(.8,10.6,6.6,'#2f9e8f',0,0,-3.6));rod=group(box(7,1.3,1.4,'#c9ced6',3.5,0,-1.6),box(1,2.4,2,'#8b98a4',7,0,-1.6));unit.add(plateS,plateA,rod);
  drum=group();const s=new THREE.Shape();s.absarc(0,0,8,0,PI*2,false);const h=new THREE.Path();h.absarc(0,0,6.8,0,PI*2,true);s.holes.push(h);drum.add(mesh(new THREE.ExtrudeGeometry(s,{depth:4,bevelEnabled:false,curveSegments:40}),'#33343d'));for(let k=0;k<8;k++){const g=group(box(.9,1.6,.4,'#f5b52a',7.4,0,4.1));g.rotation.z=k*PI/4;drum.add(g)}drum.position.set(16.5,0,-5);unit.add(drum);
  for(const sg of[-1,1]){const q=new THREE.Shape();q.absarc(0,0,6.1,sg*PI/2-1.05,sg*PI/2+1.05,false);q.absarc(0,0,4.9,sg*PI/2+1.05,sg*PI/2-1.05,true);const g=group(mesh(new THREE.ExtrudeGeometry(q,{depth:3.4,bevelEnabled:false,curveSegments:24}),'#e2553d'));g.sg=sg;g.position.set(16.5,0,-4.2);unit.add(g);shoes.push(g)}
  const cam=group(box(9.6,.9,.9,'#8b98a4',4.8,0,0));cam.position.set(4,0,-.4);unit.cam=cam;const ey=group(box(2.2,9.4,2.6,'#dfe6ec'));ey.position.set(16.5,0,-3);unit.ey=ey;unit.add(cam,ey);
  for(let i=0;i<46;i++){const m=ball(.36+rnd()*.2,i%3?'#4fb3d9':'#ffffff');m.r=[rnd(),rnd(),rnd()];unit.add(m);(i<24?airS:airA).push(m)}for(let i=0;i<18;i++){const m=mesh(new THREE.OctahedronGeometry(.4),'#ffb52a');m.r=[rnd(),rnd()];unit.add(m);sparks.push(m)}
  const P=(x,c)=>unit.add(box(1,5,1,c,x,8.6,-3),box(1.6,.6,1.6,'#33343d',x,6.6,-3));P(-6.6,'#f28c28');P(-3.2,'#f28c28');
  const ar=c=>{const g=group(box(4,1,.8,c,0,0,0)),t=cyl(1.4,.05,2.2,c,0,0,0,{n:4});t.rotation.z=-PI/2;t.position.x=3;g.add(t);return g};arrA=ar('#6aa35a');arrS=ar('#e2553d');unit.add(arrA,arrS);unit.position.y=Y;unit.traverse(o=>{o.castShadow=false});scene.add(unit)}
function pose(K,t,o){const{lerp,cl}=K,s=Object.assign({x:0,roll:0,fill:1,cut:0,ped:0,flow:-1,burst:0,hiss:0,slope:0,comp:0,puffx:0, sp:0,sv:0,spin:0,airS:1,airA:0,arrA:null,arrS:null,hold:1},o);
  flat.visible=!s.slope;slope.visible=!!s.slope;const a=s.slope?.2:0;slope.rotation.z=a;truck.rotation.z=a;truck.position.set(s.x,0,0);wh.forEach(w=>w.rotation.z=-s.roll);comp.children[1].position.y=s.comp?.5*Math.sin(t*16):0;
  air.forEach((m,i)=>{m.visible=m.r[2]<s.fill;m.position.set(1+(m.r[0]-.5)*7.6+.25*Math.sin(t*5+i),3.4+(m.r[1]-.5)*2.5+.2*Math.cos(t*6+i),-.2+m.r[2]*.5)});ped.rotation.z=-.5*s.ped;pipeA.visible=true;
  const path=s.flow=='A'?[[20,6.2],[20,5],[5.8,5],[5.8,3.6]]:[[14.6,8.4],[14.6,6.6],[-4.6,6.6],[-12,6.6],[-12,4]];const L=[0];for(let i=1;i<path.length;i++)L.push(L[i-1]+Math.abs(path[i][0]-path[i-1][0])+Math.abs(path[i][1]-path[i-1][1]));
  const w=s.flow=='A'?(t*.6)%1:s.flow;pa.forEach((m,i)=>{let v=s.flow=='A'?(w+i/12)%1:w*1.5-i*.042;m.visible=s.flow!==-1&&v>0&&v<1;if(!m.visible)return;const d=v*L[L.length-1];let k=1;while(k<L.length-1&&L[k]<d)k++;const f=(d-L[k-1])/(L[k]-L[k-1]);m.position.set(lerp(path[k-1][0],path[k][0],f),lerp(path[k-1][1],path[k][1],f),.5+(s.flow!='A'&&k==4?1.2*f:0))});
  burst.visible=!!s.burst;burst.scale.setScalar(.8+.3*Math.sin(t*22));hiss.forEach((m,i)=>{const v=(m.r[0]+t*1.1)%1;m.visible=!!s.hiss&&m.r[2]<=s.hiss;const h=s.puffx;m.position.set((h?-12:-4.6)+(m.r[1]-.5)*(2+v*11),(h?2.4:6.8)+v*(h?3:8)*(.4+m.r[2]*.6),1.6+v*3*m.r[1]);m.scale.setScalar(.5+v*.9)});
  // sp: spring pushed out 0..1; sv: service plate pushed 0..1
  const xs=lerp(-13.6,-10.4,s.sp),push=Math.max(s.sp,s.sv),xa=lerp(-3.2,0,push);plateS.position.x=xs;plateA.position.x=xa;rod.position.x=xa;sprN.forEach(m=>m.position.set(lerp(-16.2,xs-.7,m.q[0]),m.q[1],m.q[2]));
  unit.cam.position.x=lerp(4,7,push);unit.ey.rotation.z=lerp(.5,0,push);shoes.forEach(g=>{g.position.y=g.sg*lerp(0,.7,push)});drum.rotation.z=-s.spin;
  airS.forEach((m,i)=>{m.visible=m.r[2]<s.airS;m.position.set(lerp(xs+1,-5.9,m.r[0]),(m.r[1]-.5)*9.4+.2*Math.sin(t*6+i),-.7-m.r[2]*2)});airA.forEach((m,i)=>{m.visible=m.r[2]<s.airA;m.position.set(lerp(-3.9,xa-.7,m.r[0]),(m.r[1]-.5)*9.4+.2*Math.sin(t*6+i),-.4-m.r[2]*2)});
  sparks.forEach((m,i)=>{const v=(m.r[0]+t*2)%1;m.visible=!!s.sparks;const g=i%2?1:-1;m.position.set(16.5+(m.r[1]-.5)*9-v*3,g*(6.9+v*1.4),.3+v*2)});arrA.visible=s.arrA!=null;arrS.visible=s.arrS!=null;if(s.arrA!=null){arrA.position.set(s.arrA,0,1.6);arrA.rotation.z=s.arrL?PI:0}if(s.arrS!=null)arrS.position.set(s.arrS,0,1.6)}
export function frame(K,i,u,t){const{seg,lerp,pop,ease,move:C}=K;K.mark=null;const e=ease(u);
  if(i==0){const x=lerp(-26,4,u);pose(K,t,{x,roll:x/3.1,hiss:u>.55?1:0,puffx:1});C([26,14,118],[-2,8,0],[4,12,88],[0,7,0],e)}
  if(i==1){pose(K,t,{fill:.15+.85*seg(u,.1,.9),flow:'A',comp:1,roll:t*4});C([24,11,46],[14,5,0],[10,8,40],[9,3.6,0],e)}
  if(i==2){pose(K,t,{ped:seg(u,.05,.2),flow:seg(u,.2,.95)*.99,roll:t*3});C([19,11,28],[14,7,0],[-6,9,42],[-5,4.6,0],ease(seg(u,.2,.9)))}
  if(i==3){const v=seg(u,.12,.5);pose(K,t,{sv:v,airA:v,spin:Math.min(u,.7)*13,sparks:u>.45&&u<.72,arrA:u<.6?-1+3*v:null});C([2,Y+6,70],[5,Y-4,0],[11,Y+3,80],[9.6,Y-5,0],e);if(u>.76)K.mark=['v',pop((u-.76)*8)]}
  if(i==4){pose(K,t,{burst:u>.12,hiss:u>.12?1:0,fill:1-seg(u,.15,.9),roll:t*4});C([-2,10,34],[-4,5.6,0],[2,12,72],[-2,5,0],e);if(u>.6)K.mark=['x',pop((u-.6)*8)]}
  if(i==5){pose(K,t,{airS:1});C([2,Y+8,70],[-2,Y-5,0],[-8,Y+3,34],[-10,Y-2.6,-2],e)}
  if(i==6){pose(K,t,{airS:1,arrA:-10+.6*Math.sin(t*5),arrL:1,spin:t*3});C([-9,Y+3,34],[-9.6,Y-2.6,-2],[-6,Y+4,46],[-6.5,Y-3.6,0],e)}
  if(i==7){const v=ease(seg(u,.18,.5));pose(K,t,{airS:1-seg(u,.02,.25),sp:v,spin:Math.min(u,.62)*13,sparks:u>.4&&u<.64,arrS:u>.2&&u<.75?-9+2*v:null});C([-4,Y+4,56],[-5,Y-4,0],[6,Y+4,114],[3.6,Y-7,0],ease(seg(u,.3,.8)));if(u>.72)K.mark=['v',pop((u-.72)*8)]}
  if(i==8){pose(K,t,{slope:1,fill:0,roll:0});C([20,16,104],[0,6,0],[6,13,84],[0,5,0],e);if(u>.5)K.mark=['v',pop((u-.5)*8)]}
  if(i==9){const x=lerp(-10,0,seg(u,0,.35));pose(K,t,{x,roll:x/3.1,hiss:u>.35?1:0,puffx:1});C([0,9,78],[-3,6,0],[-7,7,44],[-8,3.6,0],e)}
}
