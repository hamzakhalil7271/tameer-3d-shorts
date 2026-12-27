// shop room at y=0 (open at z=0), and one big cut sprinkler head at y=200
const PI=Math.PI,Y=200;let room,fire=[],heads=[],drops=[],smoke=[],big,plug,bulb,shards=[],wat=[],jet=[],umb=[],liq,bub,therm,merc,heat=[],arr=[],drv,guy,wet;
export function build(K){const{THREE,scene,box,cyl,ball,bars,group,at,man,rnd,mesh}=K;
  room=group(box(46,1,24,'#e9d3a6',0,-.5,-12),box(46,24,1,'#9fd0c8',0,12,-24.5),box(1,24,24,'#7fb8b0',-23.5,12,-12),box(1,24,24,'#7fb8b0',23.5,12,-12),box(48,1,25,'#ffffff',0,24.5,-12),box(48,7,25,'#c9826b',0,28.6,-12),box(48,30,25,'#b98f63',0,-16,-12));
  for(const x of[-15,0,15]){room.add(box(9,.5,3.4,'#8a5a36',x,4,-20),box(9,.5,3.4,'#8a5a36',x,8.4,-20),box(9,.5,3.4,'#8a5a36',x,12.8,-20),box(.5,13,3.4,'#8a5a36',x-4.5,6.5,-20),box(.5,13,3.4,'#8a5a36',x+4.5,6.5,-20));for(let k=0;k<12;k++)room.add(box(1.4,1.8+rnd()*1.2,1.6,['#e2553d','#f5b52a','#3f8fc4','#6aa35a','#f28c28'][k*7%5],x-3.2+k%4*2.1,(k/4|0)*4.4+5.5-.2,-19.4))}
  room.add(box(9,4.4,4,'#a9713f',12,2.2,-9),box(9.6,.6,4.6,'#ffffff',12,4.6,-9),box(4,3.4,3.4,'#c99a5b',-7.5,1.7,-8),box(3,2.4,3,'#c99a5b',-4.4,1.2,-6.6));
  room.add(box(46,1,1,'#e2553d',0,22.9,-9));for(const x of[-15,-5,5,15]){const h=group(box(1.2,1.4,1.2,'#e2553d',0,1.4,0),cyl(.5,.5,.8,'#f5d58a',0,.5,0),box(.16,1.6,.3,'#f5d58a',-.55,-.5,0),box(.16,1.6,.3,'#f5d58a',.55,-.5,0),cyl(.22,.22,1.4,'#e23b3b',0,-.5,0),cyl(1.1,1.1,.2,'#f5d58a',0,-1.4,0));h.position.set(x,21,-9);h.b=h.children[4];room.add(h);heads.push(h)}
  room.traverse(o=>{o.castShadow=false});guy=man('#3f8fc4');guy.scale.setScalar(3);guy.position.set(12,0,-14);room.add(guy);scene.add(room);
  for(let i=0;i<16;i++){const m=mesh(new THREE.ConeGeometry(1,1,7).translate(0,.5,0),['#e2553d','#f28c28','#ffc93a'][i%3]);m.r=[(rnd()-.5)*5,rnd(),rnd()];scene.add(m);fire.push(m)}for(let i=0;i<30;i++){const m=ball(.7,'#8b98a4');m.r=[rnd(),rnd(),rnd()];scene.add(m);smoke.push(m)}
  for(let i=0;i<4*46;i++){const m=box(.16,1,.16,'#3f9fd4');m.r=[rnd(),rnd(),rnd()];m.h=i%4;scene.add(m);drops.push(m)}
  // ---- big head: pipe above, seat at y=+6, bulb from 5 to -5, frame arms, plate at -9
  big=group(box(150,150,1,'#cfe3ee',0,0,-22));const B=(...a)=>big.add(box(...a));
  B(1.2,18,8,'#e2553d',-5.2,19,-4);B(1.2,18,8,'#e2553d',5.2,19,-4);B(11,18,.6,'#c43d28',0,19,-8);B(3.4,3,8,'#e0b040',-4,8.6,-4);B(3.4,3,8,'#e0b040',4,8.6,-4);B(9,3,.6,'#b98a2a',0,8.6,-7.6);
  big.add(bars([[[-5,7.4,-3],[-6.4,2,-3]],[[-6.4,2,-3],[-5,-4.6,-3]],[[-5,-4.6,-3],[0,-7,-3]],[[5,7.4,-3],[6.4,2,-3]],[[6.4,2,-3],[5,-4.6,-3]],[[5,-4.6,-3],[0,-7,-3]]],1.1,'#e0b040'),cyl(1.2,1.2,1.6,'#c9962a',0,-6.4,-3));const pl=cyl(6.4,6.4,.5,'#f5d58a',0,-8.8,-3,{n:12});big.add(pl);for(let k=0;k<12;k++){const a=k*PI/6,b=box(2.4,.52,.8,'#e0b040',6.6,0,0);const g=group(b);g.rotation.y=a;g.position.set(0,-8.8,-3);big.add(g)}
  const w=box(9.2,17.8,6.4,'#3f9fd4',0,19,-4.4);big.add(w);big.w=w;const neck=box(4.6,3.2,5,'#3f9fd4',0,8.7,-4.4);big.add(neck);
  plug=group(cyl(2.3,2.3,1.3,'#8b98a4',0,0,0),cyl(1.3,1.3,.8,'#5b6472',0,-1,0));big.add(plug);
  bulb=group();const gl=cyl(1.35,1.35,8.4,'#ffd9d6',0,0,0,{n:20,a:.2,ink:1});const c1=ball(1.35,'#f0c0ba',0,4.2,0),c2=ball(1.35,'#e2553d',0,-4.2,0);liq=cyl(1.05,1.05,1,'#e23b3b',0,.5,0);liq.position.y=-4.2;bub=ball(.75,'#ffffff');bulb.add(gl,c1,c2,liq,bub);bulb.position.set(0,.3,-3);big.add(bulb);
  for(let i=0;i<26;i++){const m=mesh(new THREE.TetrahedronGeometry(.5+rnd()*.6),i%3?'#f3b6b0':'#e23b3b');m.r=[(rnd()-.5),(rnd()-.5),rnd()];big.add(m);shards.push(m)}for(let i=0;i<34;i++){const m=ball(.35+rnd()*.3,'#aee2f3');m.r=[rnd(),rnd(),rnd()];big.add(m);wat.push(m)}
  jet=cyl(1.7,2.1,1,'#4fb3d9',0,-.5,0);jet.position.set(0,7.4,-3);big.add(jet);for(let i=0;i<150;i++){const m=ball(.3+rnd()*.35,i%3?'#3f9fd4':'#aee2f3');m.r=[rnd(),rnd()*PI*2,rnd()];big.add(m);umb.push(m)}
  therm=group(box(3,17,1,'#ffffff',0,0,0),box(1,13,.4,'#dfe6ec',0,1,.6));merc=box(1,1,.6,'#e23b3b',0,.5,.7);merc.position.y=-5.5;const mk=box(3.6,.5,.6,'#33343d',0,4,.9);therm.add(merc,mk,at(ball(1.5,'#e23b3b'),0,-6.6,.6));therm.position.set(-10,-.5,-1);big.add(therm);
  for(let i=0;i<9;i++){const g=group(box(.7,3,.5,'#f28c28',0,0,0)),h=cyl(1.1,.05,1.7,'#f28c28',0,0,0,{n:4});h.position.y=2.2;g.add(h);g.r=[rnd(),(i-4)*2.2];big.add(g);heat.push(g)}
  for(let i=0;i<3;i++){const g=group(box(.8,3.4,.6,'#ffffff',0,0,0)),h=cyl(.05,1.3,1.9,'#ffffff',0,0,0,{n:4});h.position.y=-2.4;g.add(h);g.position.x=(i-1)*2.8;big.add(g);arr.push(g)}big.traverse(o=>{o.castShadow=false});big.position.y=Y;scene.add(big)}
function pose(K,t,o){const{lerp,cl}=K,s=Object.assign({fire:0,on:[],smoke:0,guy:1, brk:0,plug:0,liq:.72,jet:0,umb:0,arr:0,therm:-1,heat:0,push:0,wz:1},o);
  fire.forEach((m,i)=>{m.visible=s.fire>.02;const f=s.fire*(.75+.35*Math.sin(t*9+i*2)),z=i%3;m.position.set(-6+m.r[0]*(1-z*.28),i%2?2.2:.1,-6.4+z*.8+m.r[1]);m.scale.set(f*(1.7-z*.4),f*(7.4-z*1.9)*(.6+m.r[2]*.5),f*(1.1-z*.2))});
  smoke.forEach((m,i)=>{const v=(m.r[0]+t*.28)%1;m.visible=!!s.smoke;const p=Math.min(1,v/.6),q=Math.max(0,(v-.6)/.4);m.position.set(-6+(m.r[1]-.5)*(3+q*22),6+p*15.4+m.r[2]*.6,-7+m.r[2]*3);m.scale.setScalar(.6+v*1.1)});
  heads.forEach((h,i)=>h.b.visible=!s.on.includes(i));drops.forEach(m=>{const h=heads[m.h].position,v=(m.r[0]+t*1.6)%1,a=m.r[1]*PI*2;m.visible=s.on.includes(m.h);const R=(.6+m.r[2]*5.4)*Math.sqrt(v)+.6;m.position.set(h.x+Math.cos(a)*R,h.y-1.7-v*v*18.6-v*.6,h.z+Math.sin(a)*R*.7);m.rotation.z=Math.cos(a)*.35});guy.visible=!!s.guy;
  big.w.visible=true;const pop=s.brk;bulb.visible=pop<=0;plug.position.set(s.plug*7,6.2-s.plug*s.plug*22,-3+s.plug*7);plug.rotation.z=-s.plug*3;plug.visible=s.plug<.98;const h=8.4*Math.min(1,s.liq);liq.scale.y=h;bub.visible=s.liq<.97;const br=cl((1-s.liq)*3.2,.05,1);bub.scale.setScalar(br);bub.position.y=-4.2+h+.55*br;bulb.position.x=s.shake?.12*Math.sin(t*60):0;
  shards.forEach(m=>{m.visible=pop>0&&pop<1;m.position.set(m.r[0]*3+m.r[0]*pop*26,(m.r[1])*8+pop*4-pop*pop*22,-2+pop*12*m.r[2]);m.rotation.set(t*9*m.r[0],t*8*m.r[1],0)});
  wat.forEach((m,i)=>{const v=(m.r[0]+t*(s.jet?1.6:.12))%1;m.position.set((m.r[1]-.5)*(v>.86?3.6:7.6),27-v*(s.jet?19:16)*1,-1.1+.2*m.r[2])});jet.visible=s.jet>.01;jet.scale.y=Math.max(.01,s.jet*15.8);
  umb.forEach(m=>{const v=(m.r[0]+t*1.1)%1;m.visible=!!s.umb;const R=3+v*(9+m.r[2]*9);m.position.set(Math.cos(m.r[1])*R,-8.2+v*2.2*(1-m.r[2])-v*v*13,-3+Math.sin(m.r[1])*R*.7)});
  therm.visible=s.therm>=0;merc.scale.y=1+Math.max(0,s.therm)*9.5;heat.forEach(g=>{const v=(g.r[0]+t*.7)%1;g.visible=!!s.heat;g.position.set(g.r[1],-26+v*15,2);g.scale.setScalar(Math.min(1,(1-v)*4))});arr.forEach(g=>{g.visible=!!s.arr;g.position.y=15+Math.sin(t*6)*.9;g.position.z=.2})}
export function frame(K,i,u,t){const{seg,lerp,pop,ease,move:C}=K;K.mark=null;const e=ease(u);
  if(i==0){pose(K,t,{});C([4,15,76],[0,10,-10],[-4,18.6,15],[-5,20.2,-9],ease(seg(u,.1,.9)))}
  if(i==1){pose(K,t,{arr:1});C([6,Y+16,56],[0,Y+3,-3],[4,Y+14,46],[0,Y+3.4,-3],e)}
  if(i==2){pose(K,t,{});C([6,Y+12,38],[0,Y,-3],[-5,Y+5,34],[0,Y-3,-3],e)}
  if(i==3){pose(K,t,{liq:.72+.2*seg(u,.45,.95),heat:u>.45});C([3,Y+1,34],[0,Y-3,-3],[-3,Y+1,22],[0,Y-1.6,-3],e)}
  if(i==4){pose(K,t,{fire:seg(u,.03,.35),smoke:u>.25,guy:u<.0});C([-2,9,46],[-5,5,-8],[0,13,58],[-3,9.5,-9],e)}
  if(i==5){const b=u<.45?0:Math.min(1,(u-.45)*2.4);pose(K,t,{liq:.8+.2*seg(u,0,.42),shake:u>.25,brk:b,plug:Math.min(1,Math.max(0,u-.47)*2.4),jet:seg(u,.62,.8),therm:seg(u,0,.44),heat:1});C([-3,Y+2,54],[-2.6,Y-5,-3],[-1,Y+3,51],[-2.6,Y-5,-3],e)}
  if(i==6){pose(K,t,{brk:1,plug:1,jet:1,umb:1});C([5,Y+8,44],[0,Y-4,-3],[-4,Y+14,58],[0,Y-6,-3],e)}
  if(i==7){const f=u<.52;pose(K,t,{fire:.9,on:f?[0,1,2,3]:[1],guy:0});C([3,13,72],[0,8.5,-10],[-3,13,64],[-1,8.5,-10],e);K.mark=f?(u>.2?['x',pop((u-.2)*8)]:null):(u>.7?['v',pop((u-.7)*8)]:null)}
  if(i==8){pose(K,t,{fire:1-seg(u,.15,.85),on:[1],guy:0});C([0,13,56],[-3,9,-9],[-4,10,42],[-5,7.4,-8],e);if(u>.86)K.mark=['v',pop((u-.86)*10)]}
  if(i==9){pose(K,t,{});guy.position.set(-5,0,-3);C([-4,9,44],[-4,7,-8],[-5,15,26],[-5,17,-8],ease(seg(u,.15,.85)))}
  if(i!=9)guy.position.set(12,0,-14)}
