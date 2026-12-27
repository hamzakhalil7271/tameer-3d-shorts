// submarine cut open at z=0 (back half shown), length along x -20..20, sea surface y=0. scale: outer hull radius 6, pressure hull 4
const PI=Math.PI;let sub,skin,tanksW=[],airs=[],vents=[],inW=[],outW=[],cylA=[],pipe,blow=[],prop,sea,bed,fish=[],bubbles=[],press=[],ship,sky,light,men=[],gauge,kelp=[],xm,top;
export function build(K){const{THREE,scene,box,cyl,ball,bars,group,at,man,cloud,rnd,mesh,water}=K;
  sky=group();for(let i=0;i<6;i++){const c=cloud(1.7);c.position.set(-50+i*20,26+i%2*9,-60);sky.add(c)}scene.add(sky);
  scene.add(box(220,170,1,'#3f8fc4',0,-85,-46),box(220,60,1.2,'#2f6f9f',0,-90,-45.6));sea=water(220,1,34,-9);sea.position.y=-.8;scene.add(sea);
  bed=group(box(220,8,60,'#e9d3a6',0,-84,-16));for(let i=0;i<14;i++){const m=mesh(new THREE.IcosahedronGeometry(1+rnd()*2.4,0),i%2?'#c9b48a':'#9c8a6b');m.position.set(-50+i*7.6,-79.6,-24+rnd()*12);bed.add(m);const k=box(.5,5+rnd()*5,.5,'#4f8f4a',0,3,0);k.position.set(-46+i*7,-80,-18-rnd()*8);bed.add(k);kelp.push(k)}scene.add(bed);
  sub=group();const half=(ro,ri,L,c)=>{const s=new THREE.Shape();s.absarc(0,0,ro,-PI/2,PI/2,false);s.lineTo(0,ri);s.absarc(0,0,ri,PI/2,-PI/2,true);s.lineTo(0,-ro);const g=mesh(new THREE.ExtrudeGeometry(s,{depth:L,bevelEnabled:false,curveSegments:22}),c);g.rotation.y=PI/2;return at(group(g),-L/2,0,0)};
  sub.add(half(6,5.6,34,'#33507a'),half(4,3.6,30,'#f5b52a'));
  // round ends (back quarter only)
  const nose=(sx,x)=>{const g=mesh(new THREE.SphereGeometry(6,26,18,PI,PI),'#33507a');g.scale.set(sx,1,1);g.position.set(x,0,0);return g};
  const n1=nose(.8,17),n2=nose(1.25,-17);sub.add(n1,n2);n1.material.side=n2.material.side=THREE.DoubleSide;
  for(const x of[-15,15]){const d=mesh(new THREE.CircleGeometry(4,26,PI/2,PI),'#d9a01c');d.rotation.y=-PI/2;d.position.set(x,0,0);d.material.side=THREE.DoubleSide;sub.add(d)}
  sub.add(box(8,5,3,'#2b4568',2,8.2,-2),box(3,.6,9,'#2b4568',4,9,-2),box(.5,4,.5,'#8b98a4',1,12.4,-2),box(.5,3,.5,'#8b98a4',3,11.6,-2),box(3,7,.6,'#2b4568',-21.5,4,-1),box(3,6,.6,'#2b4568',-21.5,-4,-1),box(3,.6,8,'#2b4568',-21,0,-4));
  prop=group();for(let k=0;k<5;k++){const b=box(.5,4,1.3,'#f28c28',0,2.2,0);const g=group(b);g.rotation.x=k*PI*.4;prop.add(g)}prop.add(ball(.9,'#c96a1c'));prop.position.set(-25,0,-1);sub.add(prop);
  sub.add(box(30,.4,3.4,'#8b98a4',0,-1.2,-1.8),box(.4,7,3.2,'#d9a01c',-5,0,-1.8),box(4,2,2.4,'#5b6472',-10,0,-1.8),box(3,1.4,2,'#e2553d',-10,-2.2,-1.8),box(2.4,1.6,1.4,'#2f9e8f',11,-.2,-2),box(1.8,.9,.3,'#dff1ff',11,1,-1.6));
  for(let i=0;i<2;i++){const m=man(i?'#e2553d':'#3f8fc4');m.position.set(3+i*4,-1,-1.2);sub.add(m);men.push(m)}
  // ballast: top crescent and bottom crescent between the hulls, drawn as flat fills at the cut face
  for(const x of[-9,9]){const h=y=>box(13,1.5,1.4,'#cfeeff',x,y,-.72);const a=h(4.8),b=h(-4.8);sub.add(a,b);airs.push(a,b);
    const w1=box(13,1.5,1.5,'#1f6fa8',0,0,0),w2=box(13,1.5,1.5,'#1f6fa8',0,0,0);w1.position.set(x,4.8,-.7);w2.position.set(x,-4.8,-.7);sub.add(w1,w2);tanksW.push([w1,w2]);
    for(const s of[-1,1])sub.add(box(.4,1.6,1.7,'#33343d',x+s*6.7,4.8,-.7),box(.4,1.6,1.7,'#33343d',x+s*6.7,-4.8,-.7));
    const v=group(box(2.6,.5,1.6,'#e2553d',1.3,0,0));v.position.set(x-1.3,6.1,-.4);sub.add(v);vents.push(v);sub.add(box(2.2,.5,1.7,'#e9d3a6',x,-6,-.4))}
  for(let i=0;i<3;i++){const c=cyl(.65,.65,4,'#6aa35a',0,0,0,{n:16});c.rotation.z=PI/2;c.position.set(-1.5+i*0,-2.3-i*0,-.6-i*1.2);sub.add(c);cylA.push(c)}
  pipe=bars([[[.6,-2.3,.2],[2.4,-2.3,.2]],[[2.4,-2.3,.2],[2.4,3.1,.2]],[[-9,3.1,.2],[9,3.1,.2]],[[-9,3.1,.2],[-9,4.6,.2]],[[9,3.1,.2],[9,4.6,.2]]],.28,'#6aa35a');sub.add(pipe);
  skin=group();const f=mesh(new THREE.CylinderGeometry(6.05,6.05,34,32),'#33507a');f.rotation.z=PI/2;const s1=mesh(new THREE.SphereGeometry(6.05,28,18),'#33507a'),s2=mesh(new THREE.SphereGeometry(6.05,28,18),'#33507a');s1.scale.x=.8;s2.scale.x=1.25;s1.position.x=17;s2.position.x=-17;skin.add(f,s1,s2,box(8,5,4,'#2b4568',2,8.2,0),box(3,.6,11,'#2b4568',4,9,0));for(let i=0;i<4;i++)skin.add(ball(.8,'#ffe9a8',-6+i*5,1,5.7));sub.add(skin);
  const B=(n,c,L)=>{for(let i=0;i<n;i++){const b=ball(.22+rnd()*.4,c);b.r=[rnd(),rnd(),rnd()];sub.add(b);L.push(b)}};B(50,'#dff1ff',bubbles);B(36,'#1f6fa8',inW);B(36,'#1f6fa8',outW);B(30,'#ffffff',blow);
  for(let i=0;i<12;i++){const a=i*PI/6,g=group(box(3,.7,.7,'#e2553d',1.5,0,0));const h=cyl(1.1,.05,1.7,'#e2553d',0,0,0,{n:4});h.rotation.z=PI/2;h.position.x=-.5;g.add(h);g.a=a;sub.add(g);press.push(g)}scene.add(sub);
  for(let i=0;i<8;i++){const c=['#f28c28','#f5b52a','#e2553d'][i%3];const g=group(ball(1,c),cyl(1,.05,1.5,c,0,0,0,{n:4}));g.children[0].scale.set(1.5,.9,.5);g.children[1].rotation.z=PI/2*-1;g.children[1].position.x=-1.9;g.r=[rnd(),rnd()];scene.add(g);fish.push(g)}
  xm=group();const A=(dy)=>{const g=group(box(1.6,7,1,'#6aa35a',0,0,0)),h=cyl(2.4,.05,3.4,'#6aa35a',0,0,0,{n:4});h.position.y=5;g.add(h);return g};xm.add(A());scene.add(xm)}
function pose(K,t,o){const{cl,lerp}=K,s=Object.assign({y:-2.6,x:0,tilt:0,w:0,vent:0,skin:0,inn:0,out:0,bub:0,blow:0,press:0,crush:0,cyl:1,arrow:null,prop:1,pipe:1},o);
  sub.position.set(s.x,s.y,0);sub.rotation.z=s.tilt;prop.rotation.x=t*7*s.prop;skin.visible=!!s.skin;
  tanksW.forEach(([a,b])=>{const lo=cl(s.w*2,0,1),hi=cl(s.w*2-1,0,1);b.visible=lo>.02;b.scale.y=lo||.01;b.position.y=-5.55+.75*lo;a.visible=hi>.02;a.scale.y=hi||.01;a.position.y=4.05+.75*hi});
  vents.forEach(v=>v.rotation.z=s.vent*1.2);const lp=(m,sp)=>(m.r[0]+t*sp)%1;
  bubbles.forEach((m,i)=>{const v=lp(m,.5);m.visible=!!s.bub;m.position.set((i%2?9:-9)+(m.r[1]-.5)*(1.4+v*4),6.6+v*13,.3+m.r[2])});
  inW.forEach((m,i)=>{const v=lp(m,.9);m.visible=!!s.inn;m.position.set((i%2?9:-9)+(m.r[1]-.5)*(4-v*2.4),-13+v*7.6,.3)});outW.forEach((m,i)=>{const v=lp(m,.9);m.visible=!!s.out;m.position.set((i%2?9:-9)+(m.r[1]-.5)*(1.6+v*4),-6-v*8,.3)});
  blow.forEach((m,i)=>{const v=lp(m,.6),x=i%2?1:-1;m.visible=!!s.blow;const p=v<.12?[lerp(.6,2.4,v/.12),-2.3]:v<.4?[2.4,lerp(-2.3,3.1,(v-.12)/.28)]:v<.8?[lerp(2.4,x*9,(v-.4)/.4),3.1]:[x*9,lerp(3.1,5,(v-.8)/.2)];m.position.set(p[0],p[1],.6);m.scale.setScalar(.8)});
  press.forEach(g=>{g.visible=!!s.press;const r=1+.14*Math.sin(t*5);g.position.set(Math.cos(g.a)*(25*r),Math.sin(g.a)*(10.5*r),1.5);g.rotation.z=g.a});pipe.visible=!!s.pipe;cylA.forEach(c=>{c.scale.setScalar(1)});
  fish.forEach((g,i)=>{const v=(g.r[0]+t*.035)%1;g.position.set(-46+v*92,-16-i*8,-12-g.r[1]*8)});kelp.forEach((k,i)=>k.rotation.z=.12*Math.sin(t*1.6+i));xm.visible=s.arrow!=null;if(s.arrow){xm.position.set(s.arrow[0],s.arrow[1],5);xm.rotation.z=s.arrow[2]}}
export function frame(K,i,u,t){const{seg,lerp,pop,ease,move:C}=K;K.mark=null;const e=ease(u),b=.4*Math.sin(t*1.7);
  if(i==0){const d=seg(u,.2,1);pose(K,t,{skin:1,y:lerp(-1.5,-15,d),tilt:-.1*Math.sin(d*PI),pipe:0});C([34,10,110],[0,-6,0],[24,-6,92],[0,-15,0],e)}
  if(i==1){pose(K,t,{skin:u<.22,y:-24});C([26,-14,104],[0,-28,0],[7,-20,42],[5,-26,0],e)}
  if(i==2){pose(K,t,{y:-2.6+b});C([10,8,84],[0,-4,0],[-4,8,96],[0,-3,0],e);if(u>.6)K.mark=['v',pop((u-.6)*8)]}
  if(i==3){pose(K,t,{y:-7,vent:seg(u,.12,.35),bub:u>.3});C([16,6,44],[8,-6,0],[14,2,34],[9,-3.4,0],e)}
  if(i==4){const w=seg(u,.05,.7);pose(K,t,{y:lerp(-7,-26,seg(u,.35,1)),w,vent:1,inn:u<.8,bub:u<.8});const y=lerp(-7,-26,seg(u,.35,1));C([14,y+6,58],[2,y-4,0],[10,y+4,80],[0,y-6,0],e)}
  if(i==5){pose(K,t,{y:-62,w:1,press:1});C([12,-50,130],[0,-64,0],[8,-56,116],[0,-66,0],e)}
  if(i==6){pose(K,t,{y:-60,w:1,vent:1-seg(u,.1,.3),blow:u>.45});C([12,-52,40],[5,-61,0],[6,-56,33],[3,-61.4,0],e)}
  if(i==7){pose(K,t,{y:-60,w:1-.9*seg(u,.05,.95),blow:1,out:1});C([18,-60,40],[8,-64,0],[16,-60,34],[9,-63.6,0],e)}
  if(i==8){const y=lerp(-50,-2.6,seg(u,0,.8));pose(K,t,{y,w:0,tilt:.14*Math.sin(Math.min(1,u/.8)*PI),arrow:u<.72?[0,y+17,0]:null});C([14,y+8,104],[0,y-2,0],[10,y+10,92],[0,y-3,0],e);if(u>.82)K.mark=['v',pop((u-.82)*8)]}
  if(i==9){pose(K,t,{y:-62,w:1,prop:0});C([4,-58,30],[-1,-64,0],[10,-52,110],[0,-65,0],e);if(u>.35)K.mark=['x',pop((u-.35)*8)]}
}
