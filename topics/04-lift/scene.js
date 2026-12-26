// lift shaft cut open at the front. car origin = floor of car. top machine at y=62
const TOP=60;let car,cw,ropes=[],sheave,gov,govRope,jaws=[],buf,men,snap=[],doors,sparks=[],gl;
export function build(K){const{scene,box,cyl,ball,bars,group,at,man,ground,rnd}=K;
  scene.add(at(ground(70,60,14,4.2,'#cfc6a8'),-42,0,0),at(ground(70,60,14,4.2,'#cfc6a8'),42,0,0),box(14,9.2,10,'#9a6238',0,-9.4,-.8));
  scene.add(box(13,TOP+8,.6,'#d8cfbd',0,TOP/2,-5.6),box(.8,TOP+8,10,'#c9bfab',-6.6,TOP/2,-.6),box(.8,TOP+8,10,'#c9bfab',6.6,TOP/2,-.6),box(14,.8,10,'#aeb5c0',0,TOP+3.6,-.6),box(14,.8,10,'#aeb5c0',0,-4.4,-.6));
  for(let y=0;y<TOP;y+=9){for(const s of[-1,1]){scene.add(box(22,.8,14,'#efe7d6',s*18,y,-2.6),box(22,8.2,.4,['#9cc7c0','#e8c48f','#d99a86'][(y/9)%3|0],s*18,y+4.5,-9));scene.add(at(man(['#f28c28','#2f9e8f','#7b4fa0'][(y/9)%3|0]),s*(11+rnd()*9),y+.4,-2-rnd()*3));scene.add(box(3.4,.3,2,'#a5683a',s*18,y+2,-6),box(.3,1.8,.3,'#7a4a28',s*17,y+1,-6),box(.3,1.8,.3,'#7a4a28',s*19,y+1,-6))}scene.add(box(4.6,6.6,.3,'#8b93a1',0,y+3.6,-5.2),box(.15,6.6,.35,'#4a5160',0,y+3.6,-5.15))}
  for(const s of[-1,1])scene.add(box(.5,TOP+6,.9,'#7d8896',s*4.9,TOP/2,0));
  scene.traverse(o=>{o.castShadow=false});
  car=group(box(8,.5,6.4,'#8a5a36',0,0,0),box(8,.5,6.4,'#e2553d',0,7.6,0),box(8,7.2,.3,'#f3d9a4',0,3.8,-3),box(.3,7.2,6,'#e9c988',-3.9,3.8,0),box(.3,7.2,6,'#e9c988',3.9,3.8,0),box(3,.8,2,'#4a5160',0,8.2,0),box(3,.2,2,'#fff6cf',0,7.25,0),box(9,.7,1.6,'#4a5160',0,-.6,0));
  men=group();[['#2f9e8f',-1.8,.4],['#f28c28',.3,-.6],['#7b4fa0',2,.6]].forEach(([c,x,z])=>{const m=at(man(c),x,.25,z);m.scale.setScalar(1.75);men.add(m)});car.add(men);scene.add(car);
  for(const s of[-1,1]){const j=group(box(.7,1.5,1.5,'#f5b52a',0,0,0),box(.25,1.5,1.5,'#33343d',s*.45,0,0));j.s=s;car.add(j);jaws.push(j)}
  cw=group(box(2.4,8,1,'#5b6472',0,0,0));for(let i=0;i<6;i++)cw.add(box(2.5,.12,1.1,'#33343d',0,-3+i*1.2,0));scene.add(cw);
  for(let i=0;i<5;i++){const r=cyl(.11,.11,1,'#3a3d48',0,.5,0),q=cyl(.11,.11,1,'#3a3d48',0,.5,0);scene.add(r,q);ropes.push([r,q])}
  sheave=group(cyl(2.2,2.2,1.9,'#f5b52a',0,0,0,{n:32}),cyl(.5,.5,2.3,'#33343d',0,0,0));for(let i=0;i<6;i++)sheave.add(box(.35,1.95,3.4,'#c98a1c',0,0,0));sheave.children.slice(2).forEach((b,i)=>b.rotation.y=i*Math.PI/6);sheave.rotation.x=Math.PI/2;sheave.position.set(-.6,TOP,-3.2);scene.add(sheave);
  gov=group(cyl(1.35,1.35,.5,'#4fa0c9',0,0,0,{n:32}));gov.arms=[];for(const s of[-1,1]){const a=group(box(.35,.4,1.1,'#e2553d',0,.35,.5),ball(.38,'#e2553d',0,.35,1.1));a.s=s;a.rotation.y=s>0?0:Math.PI;gov.add(a);gov.arms.push(a)}gov.rotation.x=Math.PI/2;gov.position.set(3.2,TOP-1,2.4);scene.add(gov);scene.add(bars([[[3.2,TOP-1,2.0],[3.2,TOP+3.2,2.0]]],.35,'#4a5160'));govRope=cyl(.09,.09,TOP+2,'#e2553d',4.5,TOP/2-1,2.4);scene.add(govRope);gl=box(.8,1.6,1.2,'#33343d',4.4,TOP+.6,2.4);scene.add(gl);
  buf=group();for(const x of[-2.2,2.2]){buf.add(cyl(.9,.9,.4,'#33343d',x,-3.6,0));for(let i=0;i<6;i++)buf.add(cyl(.75,.75,.22,i%2?'#e2553d':'#f5b52a',x,-3.2+i*.42,0));buf.add(cyl(.95,.95,.3,'#33343d',x,-.75,0))}scene.add(buf);
  for(let i=0;i<30;i++){const s=ball(.13,'#ffb52e');s.r=[rnd(),rnd(),rnd()];scene.add(s);sparks.push(s)}
  for(let i=0;i<20;i++)scene.add(box(8+rnd()*5,20+rnd()*50,8,['#dcd6cb','#cfdbe0','#e6d5c2'][i%3],-120+i*13,12,-90-rnd()*30));
}
function pose(K,t,o){const s=Object.assign({y:20,cut:-1,n:5,arm:0,jaw:0,spark:0,spin:null,cw:null},o);car.position.y=s.y;const cy=s.cw??(56-s.y);cw.position.set(-2.9,cy,-4.3);const ct=s.y+8.6;
  ropes.forEach(([a,b],i)=>{const x=.9+i*.3,on=i<s.n;a.visible=on;b.visible=on;a.position.set(x,ct,-3.2);b.position.set(-2.8,cy+4,-3.6+i*.28);b.scale.y=Math.max(.1,TOP-cy-4);a.scale.y=s.cut>=0?2+i*.7:TOP-ct;a.rotation.z=s.cut>=0?Math.sin(t*9+i)*.25*(1):0;});if(s.cut>=0)ropes.forEach(([a],i)=>{a.position.z=-2});
  sheave.rotation.y=(s.spin??s.y)*.45;gov.rotation.y=(s.gs??s.y)*.8;gov.arms.forEach(a=>{a.position.z=0;a.children.forEach(c=>c.position.z=s.arm*.75)});gl.position.x=4.4+(1-s.arm)*.7;gl.material=K.M(s.arm>.95?'#e23b3b':'#33343d');
  jaws.forEach(j=>j.position.set(j.s*(4.15-(1-s.jaw)*.5+0),-1.7+s.jaw*.5,0));sparks.forEach(b=>{b.visible=s.spark>0;const q=(b.r[0]+t*2.2)%1,sd=b.r[1]>.5?1:-1;b.position.set(sd*(4.7-q*2*b.r[2]),s.y-1+q*6*(b.r[1]*.5+.5),.6+q*1.5)})}
export function frame(K,i,u,t){const{seg,lerp,pop,ease,move:C}=K;K.mark=null;const e=ease(u);
  if(i==0){pose(K,t,{y:lerp(16,26,u)});C([-14,16,44],[0,20,0],[-3,30,30],[0,31,0],e)}
  if(i==1){const n=u<.62?5:5-Math.min(4,Math.floor((u-.62)*22));pose(K,t,{y:26,n});C([-3,38,20],[0,36,0],[7,41,15],[1,38,-2],e);if(u>.85)K.mark=['v',pop((u-.85)*9)]}
  if(i==2){const y=lerp(18,38,ease(u));pose(K,t,{y});C([-12,30,50],[0,31,0],[-16,34,58],[0,31,0],e)}
  if(i==3){const f=Math.max(0,u-.45)/.55,y=36-14*f*f;pose(K,t,{y,cut:u>.45?1:-1,cw:u>.45?20-10*f*f:20});C([-10,44,26],[0,42,0],[-9,36,34],[0,32,0],seg(u,.35,1))}
  if(i==4){const sp=u<.8?t*(4+u*22):0;pose(K,t,{y:30,cut:1,gs:u<.8?20*u+60*u*u:54.4,arm:u<.8?seg(u,.3,.8):1,cw:8});C([7,TOP+3,15],[3,TOP-1.2,1],[4.5,TOP+.5,11],[3.4,TOP-1,1],e);if(u>.84)K.mark=['v',pop((u-.84)*9)]}
  if(i==5){const f=Math.max(0,1-u*1.5),y=30-10*ease(u*1.2);pose(K,t,{y,cut:1,arm:1,jaw:seg(u,.5,.66),spark:u>.6,cw:8});C([10,y-2,18],[2.8,y-.5,0],[7.6,y-1,12],[4,y-.8,0],e)}
  if(i==6){const y=20-3*seg(u,0,.7);pose(K,t,{y,cut:1,arm:1,jaw:1,spark:u<.7,cw:8});C([6,y-2,18],[2,y,0],[-10,y+6,32],[0,y+3,0],e);if(u>.82)K.mark=['v',pop((u-.82)*9)]}
  if(i==7){pose(K,t,{y:lerp(17,9,u*.0),cut:1,arm:1,jaw:1,cw:8});C([-10,10,26],[0,6,0],[-5,1.5,17],[0,-1.5,0],seg(u,0,.7))}
  if(i==8){pose(K,t,{y:lerp(8,16,u)});C([-5,14,30],[0,12,0],[-14,16,44],[0,20,0],e)}
}
