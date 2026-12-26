// borewell. ground y=0 cut at z=0; bore axis x=0,z=0 (hole seen on the cut face). aquifer -44..-62
let drill,bit,rods,hole,casing,screen,grains=[],drops=[],pump,imp=[],shell,riser,suck,sw,house,tank,rig,tk,mud=[],pw;const AQ=-44,BOT=-60;
export function build(K){const{THREE,scene,box,cyl,ball,bars,lattice,group,at,man,cloud,rnd,mesh}=K;const lay=(y0,y1,c)=>scene.add(box(120,y0-y1,30,c,0,(y0+y1)/2,-15));
  lay(0,-1.2,'#8dbb63');lay(-1.2,-10,'#a86f42');lay(-10,-24,'#c79a5e');lay(-24,AQ,'#8b8078');lay(AQ,-62,'#4f9fc4');lay(-62,-74,'#5e5750');
  const P=(n,y0,y1,s,c)=>{for(let i=0;i<n;i++){const x=(rnd()-.5)*70;if(Math.abs(x)<2.2)continue;const m=mesh(new THREE.IcosahedronGeometry(s*(.5+rnd()),0),c);m.scale.z=.35;m.position.set(x,y0+(y1-y0)*rnd(),0);scene.add(m)}};
  P(50,-2,-9,.35,'#cda27a');P(40,-11,-23,.5,'#e2c28f');P(50,-25,AQ+1,1.3,'#a89c92');P(330,AQ-.6,-61.4,.95,'#e0c795');P(20,-63,-73,1.4,'#7a7169');
  hole=box(2.6,1,.3,'#3b2c24',0,-.5,.05);scene.add(hole);casing=group();for(const s of[-1,1])casing.add(box(.28,1,1,'#aab8c4',s*1.15,-.5,.3));casing.add(box(2.3,1,.1,'#6d7e8c',0,-.5,.22));scene.add(casing);
  screen=group();for(let i=0;i<22;i++)for(const s of[-1,1])screen.add(box(.34,.3,1.1,'#23303a',s*1.15,AQ-1-i*.7,.32));scene.add(screen);
  pw=box(2,1,.2,'#4db6e6',0,-.5,.34);scene.add(pw);
  drill=group();rods=box(.55,70,.55,'#c9ced6',0,35,.5);bit=group(cyl(.5,1.25,1.6,'#33343d',0,.8,.5,{n:10}));for(let i=0;i<6;i++){const c=cyl(.02,.32,.8,'#f5b52a',Math.cos(i*1.05)*.8,-.2,.5+Math.sin(i*1.05)*.8,{n:6});bit.add(c)}drill.add(rods,bit);scene.add(drill);
  rig=group(box(14,1.2,4,'#4a5160',-8,2,-3),box(4,4,4,'#e2553d',-15.5,4,-3),box(.2,1.8,3.2,'#8fd0e4',-17.6,4.8,-3),box(5,2.4,3.4,'#f5b52a',-9,3.8,-3));for(const x of[-14.5,-9,-6.4])for(const z of[-4.8,-1.2]){const w=cyl(1.1,1.1,.8,'#2a2b33');w.rotation.x=Math.PI/2;w.position.set(x,1.1,z);rig.add(w)}const ms=lattice(1.6,22,11,.18,'#f5b52a');ms.position.set(0,.6,-1.4);rig.add(ms);rig.add(box(3,1.6,2.4,'#33343d',0,14,-.2));scene.add(rig);
  house=group(box(16,9,10,'#f0dcb4',16,4.5,-10),box(17,.8,11,'#d9785b',16,9.4,-10),box(2.6,5,.3,'#3f8fc4',12,2.5,-4.9),box(3.4,2.6,.3,'#8fd0e4',18.5,5,-4.9));tk=cyl(2.4,2.4,4,'#3f8fc4',19,11.8,-9,{n:28});house.add(tk,cyl(1,1,.5,'#2f6f9c',19,14,-9));scene.add(house);
  riser=group(box(.7,1,.5,'#f28c28',0,.5,.75));scene.add(riser);suck=bars([[[0,1,.7],[0,2.6,.7]],[[0,2.6,.7],[10,2.6,-5]],[[10,2.6,-5],[10,15,-5]],[[10,15,-5],[19,15,-9]]],.7,'#f28c28');scene.add(suck);sw=group(box(4,3,3,'#e2553d',0,3.2,0),cyl(1.2,1.2,1,'#33343d',2.6,3.2,0));sw.position.set(-1,0,.5);scene.add(sw);
  // pump: motor below, stages above (open front)
  pump=group(cyl(.82,.82,4.4,'#5b6472',0,2.2,.8),cyl(.86,.86,.8,'#33343d',0,4.8,.8));shell=group(box(.16,8,1.4,'#c9ced6',-.92,9.2,.8),box(.16,8,1.4,'#c9ced6',.92,9.2,.8),box(1.8,8,.1,'#8b98a4',0,9.2,.1),box(2,.4,1.6,'#c9ced6',0,13.3,.8));pump.add(shell,cyl(.12,.12,8.6,'#e9eef2',0,9.2,.8));
  for(let i=0;i<5;i++){const g=group(cyl(.75,.75,.14,'#f5b52a',0,0,0,{n:24}));for(let k=0;k<5;k++){const b=box(.6,.5,.1,'#e2553d',.38,.3,0);b.rotation.y=k*1.257;const h=group(b);g.add(h)}g.position.set(0,6+i*1.5,.8);imp.push(g);pump.add(g)}scene.add(pump);
  for(let i=0;i<70;i++){const d=ball(.2,'#d6f3ff');d.castShadow=false;d.r=[rnd(),rnd(),rnd()];scene.add(d);drops.push(d)}
  scene.add(at(man(),-4,0,-1.2),at(man('#2f9e8f'),4.6,0,-1.6));for(let i=0;i<20;i++){const x=-58+i*6;scene.add(cyl(.4,.3,3,'#8a5a36',x,1.5,-26),ball(2.3,i%2?'#6aa35a':'#83b868',x,5,-26))}for(let i=0;i<6;i++){const c=cloud(1.3);c.position.set(-50+i*20,30+i%3*7,-60);scene.add(c)}
}
function pose(K,t,o){const s=Object.assign({h:0,cas:0,scr:0,wl:0,drill:null,rig:0,pump:null,ris:null,suck:0,sw:0,house:1,flow:0,in:0,cut:0,spin:0},o);
  const V=(m,v,sy)=>{m.visible=v>.01;m.scale.y=Math.max(.01,sy??v)};V(hole,s.h);V(casing,s.cas);screen.visible=!!s.scr;V(pw,s.wl);if(s.wl){pw.position.y=-60+s.wl;}
  drill.visible=s.drill!=null;if(s.drill!=null){drill.position.y=s.drill;bit.rotation.y=0;bit.children.forEach((c,i)=>{if(i){const a=i*1.05+t*9;c.position.set(Math.cos(a)*.8-Math.cos((i-1)*1.05)*.8,0,Math.sin(a)*.8-Math.sin((i-1)*1.05)*.8)}});rods.rotation.y=0}
  rig.visible=!!s.rig;house.visible=!!s.house;suck.visible=!!s.suck;sw.visible=!!s.sw;pump.visible=s.pump!=null;riser.visible=s.ris!=null;if(s.pump!=null){pump.position.y=s.pump;s.ris??=0;riser.visible=true;riser.position.y=s.pump+13.4;riser.scale.y=Math.max(.1,1-(s.pump+13.4))}
  shell.children[2].visible=true;imp.forEach((g,i)=>g.rotation.y=t*14*(s.spin?1:0));
  drops.forEach((d,i)=>{const q=(d.r[0]+t*(s.in?.45:.6))%1;d.visible=!!(s.flow||s.in);if(s.in){const sd=i%2?1:-1;d.position.set(sd*(5.5-q*5),AQ-1.5-d.r[1]*14,.7)}else if(s.flow==1){d.position.set((d.r[1]-.5)*1.2+Math.sin(q*30+i)*.15,-59+5+q*9.4,1.3+d.r[2]*.3)}else{const y=-46+q*62;d.position.set((d.r[1]-.5)*.4,y,1.25);d.visible=s.flow==2&&y<2}d.scale.setScalar(s.flow==1?.6:1)})}
export function frame(K,i,u,t){const{seg,lerp,pop,ease,move:C}=K;K.mark=null;const e=ease(u);const full={h:60,cas:60,scr:1,wl:18};
  if(i==0){pose(K,t,{...full,pump:-58,suck:1,flow:2});C([-14,14,44],[6,5,-4],[-9,-46,34],[0,-52,0],seg(u,.15,.95))}
  if(i==1){pose(K,t,{});C([-9,-44,34],[0,-50,0],[-5,-52,17],[0,-53,0],e)}
  if(i==2){const y=lerp(-3,-59,ease(u));pose(K,t,{rig:1,h:-y,drill:y,house:0});C([-20,12,40],[-3,5,-1],[-8,y+6,30],[0,y+2,0],seg(u,.05,.45))}
  if(i==3){const y=lerp(6,60,seg(u,.05,.85));pose(K,t,{rig:1,h:60,cas:y,house:0});C([-10,-8,32],[0,-8,0],[-9,-46,32],[0,-50,0],seg(u,.05,.85))}
  if(i==4){pose(K,t,{h:60,cas:60,scr:1,wl:lerp(.5,18,u),in:1});C([-9,-46,32],[0,-50,0],[-4,-50,15],[0,-52,0],e);if(u>.8)K.mark=['v',pop((u-.8)*8)]}
  if(i==5){const y=18+10*seg(u,.45,.7)+Math.sin(t*9)*.5*(u>.7);pose(K,t,{h:60,cas:60,scr:1,wl:y,sw:1});C([-16,8,46],[0,-6,0],[-14,-26,56],[0,-26,0],seg(u,.2,.7));if(u>.78)K.mark=['x',pop((u-.78)*8)]}
  if(i==6){const y=lerp(-10,-58,seg(u,.02,.9));pose(K,t,{...full,pump:y});C([-9,y+14,30],[0,y+8,0],[-7,y+12,26],[0,y+7,0],e)}
  if(i==7){pose(K,t,{...full,pump:-58,spin:1,flow:1});C([-6,-46,20],[0,-50,0],[4,-47.5,11.5],[0,-48.7,0],e)}
  if(i==8){pose(K,t,{...full,pump:-58,suck:1,flow:2});C([-8,-30,30],[0,-34,0],[-14,14,44],[6,5,-4],seg(u,0,.5));if(u>.33&&u<.6)K.mark=['v',pop((u-.33)*8)]}
}
