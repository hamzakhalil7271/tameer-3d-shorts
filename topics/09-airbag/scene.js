// airbag: a car side view cut open at z=0 (front to +x), and a big cut steering hub. scenes 0-2 car, 3-5 hub, 6-9 driver
const PI=Math.PI;let car,wall,front,sensor,wire,ecu,dots=[],puffs=[],hub,cap1,cap2,fold,bagIn,ign,fire=[],gas=[],drv,head,torso,wheel,bag,jets=[],belt,clock,hand,bars3=[],spot,rays,road;
export function build(K){const{THREE,scene,box,cyl,ball,bars,group,at,cloud,rnd,mesh}=K;
  road=group(box(160,1,60,'#7d8894',0,-.5,0));for(let i=0;i<12;i++)road.add(box(5,.1,.6,'#ffffff',-60+i*11,.06,9));for(let i=0;i<6;i++){const c=cloud(1.3);c.position.set(-44+i*18,30+i%2*8,-42);road.add(c)}road.add(box(160,6,1,'#83b868',0,3,-30));scene.add(road);
  wall=group(box(4,15,22,'#c9826b',19,7.5,0));for(let y=0;y<7;y++)for(let z=0;z<5;z++)wall.add(box(.2,1.7,3.6,'#b8705a',16.95,1.4+y*2.1,-8.6+z*4.2+(y%2)*1));scene.add(wall);
  // car body, back half only (z<0)
  car=group();car.add(box(24,1,8,'#33343d',-1,2.3,-4),box(10,5,.5,'#e2553d',-3,5.3,-8),box(8,4.6,.5,'#e2553d',-13.2,5,-8),box(24.5,.8,8,'#e2553d',-2,8,-4.2),box(12,.8,7.6,'#e2553d',-5,13.6,-4),box(1,.8,8,'#33343d',-15,3.4,-4));
  car.children[3].visible=false;car.add(box(8,.6,8,'#e2553d',-13,7.8,-4),bars([[[-11,8,-.2],[-9,13.4,-.2]],[[-11,8,-7.8],[-9,13.4,-7.8]],[[-3.6,8,-7.8],[-3.6,13.4,-7.8]]],.6,'#e2553d'),box(12,4.6,.2,'#bfe3f2',-4,11,-7.9));
  const g=bars([[[1,13.4,-.2],[5,8.2,-.2]],[[1,13.4,-7.8],[5,8.2,-7.8]]],.6,'#e2553d');car.add(g);
  front=group(box(7,.7,8,'#e2553d',3.6,8,-4),box(.8,4.6,8,'#c43d28',7,5.6,-4),box(1,1.2,8.4,'#dfe6ec',7.8,3.4,-4),box(4,3.2,5,'#8b98a4',3.4,4.6,-4),ball(.9,'#f5d58a',7.4,6.8,-.6));front.position.x=5;car.add(front);
  for(const x of[-11.5,7.5]){const w=cyl(2.6,2.6,1.6,'#33343d',0,0,0,{n:28});w.rotation.x=PI/2;w.position.set(x,2.6,-.6);const r=cyl(1.4,1.4,1.7,'#dfe6ec',0,0,0,{n:20});r.rotation.x=PI/2;r.position.set(x,2.6,-.55);car.add(w,r)}
  sensor=group(box(1.4,1.1,1,'#f5b52a',9.6,4.6,.2),at(ball(.45,'#e2553d'),9.6,4.6,.9));ecu=group(box(2.8,1.4,1.6,'#2f9e8f',-1.6,3.6,.2),box(1.8,.3,1.7,'#ffe9a8',-1.6,3.7,.25));wire=bars([[[9.4,4,.3],[8,3.1,.3]],[[8,3.1,.3],[-.4,3.1,.3]],[[-2,4.2,.3],[-2,8.9,.3]],[[-2,8.9,.3],[-2.2,9.3,.3]]],.22,'#f5b52a');car.add(sensor,ecu,wire);
  for(let i=0;i<6;i++){const d=ball(.42,'#ffffff');car.add(d);dots.push(d)}
  // driver, seat and steering wheel; wheel at x=-2
  drv=group(box(3.6,1.2,4,'#5b6472',-8.4,4.2,-3),box(1.2,6,4,'#5b6472',-10.4,7,-3),box(1,1.8,2.4,'#5b6472',-10.2,11,-3));
  torso=group(box(1.9,4.2,2.8,'#3f8fc4',0,2.1,0),cyl(.5,.5,.8,'#e8b48c',0,4.4,0));head=group(ball(1.35,'#e8b48c',0,1.3,0),ball(1.4,'#5a3a26',-.25,1.65,0),ball(.3,'#e8b48c',1.35,1.2,0),ball(.16,'#222',1.18,1.6,.6));head.children[1].scale.set(1,.85,1);head.position.y=4.6;torso.add(head,box(3.2,.7,.7,'#3f8fc4',1.7,3,1.2),box(.7,.7,.7,'#e8b48c',3.5,3,1.2));torso.position.set(-8.6,4.8,-2.6);
  belt=bars([[[-.55,4.1,1.5],[.7,.1,1.5]],[[1.05,3.9,1.1],[1.05,.2,-1.2]]],.46,'#f5b52a');torso.add(belt);drv.add(torso,box(3.4,1.3,2.6,'#33507a',-6.6,5.2,-2.6),box(1.1,3.2,2.4,'#33507a',-5,3.9,-2.6));car.add(drv);
  wheel=group();const tor=mesh(new THREE.TorusGeometry(1.9,.26,10,28),'#33343d');tor.rotation.y=PI/2;wheel.add(tor,box(.6,.4,3.6,'#33343d'),box(.6,3.6,.4,'#33343d'),box(1,1.5,1.5,'#5b6472',.1,0,0));const col=cyl(.4,.4,4,'#8b98a4',2,-.6,0);col.rotation.z=PI/2-.3;wheel.add(col);wheel.position.set(-3.3,8.6,-2.6);wheel.rotation.z=.3;car.add(wheel);
  bag=ball(2.6,'#ffffff');bag.position.set(-5,9.2,-2.6);car.add(bag);for(let i=0;i<34;i++){const p=ball(.16+rnd()*.2,'#a9d8f5');p.r=[rnd(),rnd()];car.add(p);jets.push(p)}
  for(let i=0;i<16;i++){const m=mesh(new THREE.IcosahedronGeometry(.3+rnd()*.5,0),['#e2553d','#dfe6ec','#c9826b'][i%3]);m.r=[rnd(),rnd(),rnd()];scene.add(m);puffs.push(m)}scene.add(car);
  // clock for "a tenth of a second" and the decision gauge, standing over the car
  clock=group();const face=cyl(4.4,4.4,.8,'#ffffff',0,0,0,{n:40}),rim=cyl(5,5,.7,'#e2553d',0,0,-.2,{n:40});face.rotation.x=rim.rotation.x=PI/2;clock.add(rim,face);for(let k=0;k<10;k++){const a=k*PI/5;clock.add(box(.4,.9,.3,'#33343d',Math.sin(a)*3.5,Math.cos(a)*3.5,.5))}spot=mesh(new THREE.CircleGeometry(3.9,12,PI/2-PI/5,PI/5),'#f5b52a');spot.position.z=.5;clock.add(spot);hand=group(box(.4,3.4,.3,'#e2553d',0,1.7,.7));clock.add(hand);clock.position.set(2,22,-2);scene.add(clock);
  rays=group(box(13,7,.6,'#ffffff',0,0,-.4));for(let i=0;i<5;i++){const b=box(1.6,1,.6,['#6aa35a','#6aa35a','#f5b52a','#e2553d','#e2553d'][i],0,0,.1);b.position.x=-4.6+i*2.3;rays.add(b);bars3.push(b)}rays.position.set(-1.6,19,0);scene.add(rays);
  // big cut hub, axis = x, opens to -x (towards the driver)
  hub=group();const H=(w,h,c,x,y,z,d)=>hub.add(box(w,h,d||9,c,x,y,z??-4.5));
  H(1.2,14,'#5b6472',8,0);H(12,1.2,'#5b6472',2.4,6.6);H(12,1.2,'#5b6472',2.4,-6.6);H(12,12.4,'#9fc0d2',2.4,0,-9,.8);H(9,1.6,'#5b6472',13,0,-3,3);
  const can=group(box(4.4,.7,5,'#c9ced6',5,2.6,-2.6),box(4.4,.7,5,'#c9ced6',5,-2.6,-2.6),box(.7,5.6,5,'#c9ced6',7.2,0,-2.6),box(.7,1.6,5,'#c9ced6',2.9,1.95,-2.6),box(.7,1.6,5,'#c9ced6',2.9,-1.95,-2.6),box(4,5,.4,'#8b98a4',5,0,-5));hub.add(can);
  ign=group(box(1.6,.9,1,'#f5b52a',6.1,0,-.8),at(ball(.55,'#e2553d'),4.9,0,-.5));hub.add(ign);const w2=bars([[[6.8,0,-.4],[16,0,-.4]]],.3,'#f5b52a');hub.add(w2);
  for(let i=0;i<16;i++){const m=ball(.42,'#3f8fc4',3.9+(i%4)*.75,(i<8?1.2:-1.2)+(i%8<4?.45:-.45),-.9);m.b=[m.position.x,m.position.y];hub.add(m);fire.push(m)}
  for(let i=0;i<46;i++){const m=ball(.32+rnd()*.3,i%3?'#dff1ff':'#a9d8f5');m.r=[rnd(),rnd(),rnd()];hub.add(m);gas.push(m)}
  fold=group();for(let i=0;i<6;i++)fold.add(box(.42,9-(i%2)*1.6,5,i%2?'#dfe6ec':'#ffffff',-2.6+i*.75,0,-2.8));hub.add(fold);bagIn=mesh(new THREE.SphereGeometry(1,28,18),'#ffffff');hub.add(bagIn);
  cap1=group(box(1,6.4,9,'#e2553d',0,-3.2,-4.5));cap1.position.set(-4,6.6,0);cap2=group(box(1,6.4,9,'#e2553d',0,3.2,-4.5));cap2.position.set(-4,-6.6,0);hub.add(cap1,cap2);hub.traverse(o=>{o.castShadow=false});hub.position.y=200;scene.add(hub,box(120,90,1,'#cfe3ee',0,200,-16))
}
function pose(K,t,o){const{lerp,cl}=K,s=Object.assign({x:0,crush:0,wall:1,dots:-1,puff:-1,clock:-1,gauge:-1,lean:0,bag:0,jet:0,nobelt:0,flash:0,ign:0,gas:0,open:0,fold:1,big:0,hd:0},o);
  car.position.x=s.x;front.scale.x=1-.45*s.crush;front.position.x=5+.2*s.crush;wall.visible=!!s.wall;const q=s.flash?1+.5*Math.sin(t*14):1;sensor.children[1].scale.setScalar(q*1.2);ecu.scale.setScalar(1);
  const P=[[9.4,4],[8,3.1],[-.4,3.1]];dots.forEach((d,i)=>{const v=s.dots*1.35-i*.1;d.visible=s.dots>=0&&v>0&&v<1;if(v<.15)d.position.set(lerp(9.4,8,v/.15),lerp(4,3.1,v/.15),.6);else d.position.set(lerp(8,-.4,cl((v-.15)/.85,0,1)),3.1,.6)});
  puffs.forEach(m=>{const v=s.puff*1.4-m.r[0]*.3;m.visible=s.puff>=0&&v>0&&v<1;m.position.set(16-v*9*m.r[1],4+m.r[2]*4+v*8*m.r[0]-v*v*7,2+v*5*m.r[2])});
  clock.visible=s.clock>=0;hand.rotation.z=-Math.max(0,s.clock)*PI/5;rays.visible=s.gauge>=0;bars3.forEach((b,i)=>{const h=cl(s.gauge*5-i,0.05,1);b.scale.y=h*(1.2+i*1);b.position.y=-2.9+h*(1.2+i)*.5});
  torso.rotation.z=-s.lean;head.rotation.z=-s.hd;belt.visible=!s.nobelt;bag.visible=s.bag>.02;bag.scale.set(.62*s.bag*(1-.3*s.jet),s.bag,s.bag);bag.position.x=-4.7+.5*s.jet-(s.bagx||0);
  jets.forEach((p,i)=>{const v=(p.r[0]+t*1.5)%1;p.visible=s.jet>.05;p.position.set(-4+v*3.2+p.r[1],9.2+(i%2?1:-1)*(1.7+v*2.4)+(p.r[1]-.5)*v*3.4,-1+p.r[1]*1.6)});
  ign.children[1].scale.setScalar((s.gas>.7?.01:1)*(1+s.ign*(1.3+.35*Math.sin(t*30))));fire.forEach((m,i)=>{const a=cl(s.ign*1.6-i*.05,0,1)*(s.gas>.7?0:1);m.scale.setScalar(s.gas>.02?Math.max(.01,1-s.gas*1.3):1);m.position.set(m.b[0]+a*.12*Math.sin(t*40+i),m.b[1]+a*.12*Math.cos(t*37+i),-.9)});
  gas.forEach((m,i)=>{const v=(m.r[0]+t*.9)%1,rch=s.big?-3-9*s.big:-3;m.visible=s.gas>m.r[2]*.9+.02;m.position.set(lerp(5.6,rch,v),(m.r[1]-.5)*(v<.4?1.8+v*2:2.6+(v-.4)*(s.big?12*s.big:9)),-.2+m.r[2]*.3+(s.big?1.4*s.big:0))});
  fold.visible=s.fold>.02;fold.scale.x=Math.max(.02,s.fold);bagIn.visible=s.big>.02;bagIn.scale.set(9*s.big+.01,8*s.big+.01,5*s.big+.01);bagIn.position.set(-3-6*s.big,0,-5.4);cap1.rotation.z=-s.open*2.1;cap2.rotation.z=s.open*2.1}
export function frame(K,i,u,t){const{seg,lerp,pop,ease,move:C}=K;K.mark=null;const e=ease(u);
  if(i==0){const a=seg(u,0,.28),hit=seg(u,.28,.4);pose(K,t,{x:u<.28?lerp(-30,3.2,a):lerp(3.2,4.6,hit),crush:hit,puff:seg(u,.28,.75)||-1,clock:seg(u,.3,.95),lean:.18*hit});clock.position.set(6,23,-2);C([4,17,76],[0,8.5,0],[8,13,58],[6,11,0],e)}
  if(i==1){pose(K,t,{x:4.6,crush:1,dots:u,flash:u<.5});C([22,9,30],[11,4,-2],[12,8,30],[7,3.6,-2],e)}
  if(i==2){const g=u<.45?.42*pop(u*3):lerp(.42,1,ease(seg(u,.5,.85)));pose(K,t,{x:4.6,crush:1,gauge:g});rays.position.set(3,13.5,1);C([6,12,50],[3,7.5,0],[5,11,40],[3,8,0],e);if(u>.86)K.mark=['x',pop((u-.86)*10)]}
  if(i==3){pose(K,t,{ign:seg(u,.5,.8)});C([-14,210,44],[1,197.5,-3],[1,204,24],[4,198.4,-2],e)}
  if(i==4){pose(K,t,{ign:1,gas:seg(u,.12,.6)});C([2,204,24],[4,198.6,-2],[-4,205,32],[1,198,-2],e)}
  if(i==5){const o=ease(seg(u,.3,.6)),b=ease(seg(u,.36,.8));pose(K,t,{ign:1,gas:1,open:o,fold:1-seg(u,.3,.45),big:b});C([-8,206,40],[0,197,-3],[-14,209,62],[-4,196.5,-3],e)}
  if(i==6){const l=ease(seg(u,.2,.6));pose(K,t,{x:4.6,crush:1,bag:1.0,lean:.3*l,hd:.15*l});C([0,13,31],[0,7.8,-2],[-2,11,21],[-.5,8.4,-2],e);if(u>.7)K.mark=['v',pop((u-.7)*8)]}
  if(i==7){const l=u<.35?ease(u/.35):u<.6?lerp(1,-.35,ease((u-.35)/.25)):-.35+.35*seg(u,.6,.9);pose(K,t,{x:4.6,crush:1,bag:1.05,lean:.3*l,hd:.2*l});C([-3,11,23],[-.6,8.4,-2],[1,12,23],[-.4,8.2,-2],e);if(u>.32&&u<.62)K.mark=['x',pop((u-.32)*8)]}
  if(i==8){const l=ease(seg(u,.05,.6));pose(K,t,{x:4.6,crush:1,bag:1.05-.12*l,lean:.3+.14*l,hd:.2,jet:l});C([3,12,24],[.4,8.4,-2],[1,11,18],[.2,8.4,-2],e);if(u>.72)K.mark=['v',pop((u-.72)*8)]}
  if(i==9){const w=u<.5;pose(K,t,{x:-2,wall:0,nobelt:w&&Math.sin(u*24)<0,lean:.04*Math.sin(t*3)});C([-6,12,26],[-8,7.4,-2],[-8,11,20],[-9.2,7.2,-2],e)}
}
