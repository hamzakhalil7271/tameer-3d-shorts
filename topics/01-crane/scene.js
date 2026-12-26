// Tower crane climbing. SH = mast section height, n = sections standing
const SH=4,Y='#f5b52a',RED='#e2553d';
let mast=[],head,slew,cage,piston,carry,cable,hook,trolley,floors=[],ties=[],clouds=[],truck,ghost,bolts;
export function build(K){const{scene,box,cyl,ball,bars,lattice,group,at,man,ground,cloud,rnd}=K;
  scene.add(ground(150,110,16,1.5,'#d9c08c'));
  scene.add(box(9,3.6,6,'#c9ced6',0,-1.7,-1.4),box(5,.5,4,'#aeb5c0',0,.25,-.6));
  const rb=[];for(let i=0;i<7;i++){rb.push([[-4+i*1.33,-3.2,1.7],[-4+i*1.33,-.4,1.7]])}for(let j=0;j<3;j++)rb.push([[-4.2,-3+j*1.2,1.72],[4.2,-3+j*1.2,1.72]]);scene.add(bars(rb,.13,'#a4502f'));
  for(let i=0;i<48;i++){const m=lattice(2,SH,2,.13,Y);m.position.y=.5+i*SH;scene.add(m);mast.push(m)}
  head=group();slew=group();head.add(cyl(1.5,1.5,.7,'#5b6472',0,.35,0),slew);
  slew.add(box(2.6,.8,2.6,Y,0,1.1,0),box(1.5,1.9,1.7,'#fff3d8',1.6,2.2,1.5),box(1.3,1.0,.1,'#7fc4de',1.6,2.4,2.4),box(.1,1.0,1.3,'#7fc4de',2.4,2.4,1.5));
  const jib=lattice(1.5,30,15,.12,Y);jib.rotation.z=-Math.PI/2;jib.position.set(1,2.4,0);slew.add(jib);
  const cj=lattice(1.4,11,6,.12,Y);cj.rotation.z=Math.PI/2;cj.position.set(-1,2.4,0);slew.add(cj);
  for(let i=0;i<4;i++)slew.add(box(1.1,2.6,1.9,i%2?'#8b93a1':'#a9b0bc',-11+i*1.25,1.6,0));
  const pk=lattice(1.3,6.5,4,.12,Y);pk.position.y=1.6;slew.add(pk);slew.add(bars([[[0,8,0],[20,3.2,0]],[[0,8,0],[10,3.2,0]],[[0,8,0],[-9.5,3.2,0]]],.13,'#4a4f5c'));
  trolley=box(1.6,.5,1.6,RED,0,0,0);slew.add(trolley);cable=cyl(.08,.08,1,'#33343d',0,-.5,0);slew.add(cable);hook=group(box(.8,.9,.6,RED,0,0,0),cyl(.18,.05,.7,'#33343d',0,-.75,0));slew.add(hook);
  scene.add(head);
  const cg=lattice(3.1,SH*2.6,4,.2,RED,4);cage=group(cg,box(4.6,.18,4.6,'#6c7482',0,.1,0));
  cage.children[1].geometry.dispose();cage.children[1].geometry=box(4.8,.2,1.0,'#6c7482',0,0,-2).geometry;
  const rail=[];for(const x of[-2.4,2.4])rail.push([[x,0,-2.5],[x,1.1,-2.5]]);rail.push([[-2.4,1.1,-2.5],[2.4,1.1,-2.5]]);cage.add(bars(rail,.08,'#ffe08a'));
  cage.add(at(man(),1.9,.1,-2),at(man('#2f9e8f'),-1.9,.1,-2));scene.add(cage);
  piston=group(cyl(.34,.34,3.2,'#4e8fc0',0,1.6,0),cyl(.2,.2,1,'#e9eef2',0,.5,0));scene.add(piston);
  carry=lattice(2,SH,2,.13,'#ffd25e');scene.add(carry);
  bolts=group();for(const x of[-1,1])for(const z of[-1,1])for(const y of[0,SH])bolts.add(cyl(.24,.24,.5,'#ff5a3c',x,y,z));scene.add(bolts);
  for(let i=0;i<50;i++){const f=group(box(17,.5,15,'#e7e2d6',0,0,0));for(const x of[-7.6,-2.5,2.5,7.6])for(const z of[-6.6,0,6.6])f.add(box(.8,3.3,.8,'#b9c0ca',x,1.9,z));
    const gl=group(box(16.2,3.2,.25,'#8fd0e4',0,1.9,7),box(.25,3.2,14,'#79bdd6',-8,1.9,0));for(const x of[-5,0,5])gl.add(box(.3,3.3,.35,'#f5f2ea',x,1.9,7.05));f.add(gl);f.gl=gl;f.position.set(16,.3+i*3.8,-9);scene.add(f);floors.push(f)}
  for(let i=0;i<5;i++){const t=bars([[[1,0,-1],[9,0,-5]],[[-1,0,-1],[9,0,-11]],[[1,0,-1],[9,0,-11]]],.34,RED);t.add(box(3,.5,3,RED,0,0,0));scene.add(t);ties.push(t)}
  for(let i=0;i<34;i++){const h=8+rnd()*34;scene.add(box(8+rnd()*7,h,8,['#dcd6cb','#cfdbe0','#e6d5c2'][i%3],-150+i*9,h/2-2,-85-rnd()*50))}
  scene.add(box(420,1,300,'#cdd3b4',0,-3,-210));
  for(let i=0;i<14;i++){const c=cloud(1.3+rnd());c.position.set(-70+rnd()*140,40+i*13,-70-rnd()*40);c.x0=c.position.x;scene.add(c);clouds.push(c)}
  truck=group(box(9,.7,3,'#4a5160',0,1.3,0),box(2.6,2.7,3,'#3f8fc4',5.8,2.2,0),box(.2,1.1,2.4,'#cfeaf5',7.1,2.7,0));for(const x of[-3,-1.4,5.6])for(const z of[-1.4,1.4]){const w=cyl(.75,.75,.6,'#2f3038');w.rotation.x=Math.PI/2;w.position.set(x,.75,z);truck.add(w)}truck.position.set(-15,0,-3);scene.add(truck);
  for(const[x,z,c]of[[-6,-1,'#f28c28'],[-8,-.4,'#2f9e8f'],[5,-.6,'#f28c28']])scene.add(at(man(c),x,0,z));
}
function pose(K,o){const s=Object.assign({n:7,lift:0,cg:null,nf:3,ang:0,tr:16,drop:8,carry:null,ties:0,bolt:0,pist:0,truck:1},o);
  const top=.5+s.n*SH;mast.forEach((m,i)=>m.visible=i<s.n);head.position.y=top+s.lift;slew.rotation.y=s.ang;
  trolley.position.set(s.tr,1.4,0);cable.scale.y=s.drop;cable.position.set(s.tr,1.3,0);hook.position.set(s.tr,1.2-s.drop,0);
  cage.visible=s.cg!=null;if(cage.visible)cage.position.y=s.cg+(s.pist?s.lift:0);
  piston.visible=s.pist>0;if(piston.visible){piston.position.set(0,s.cg-3.2,-1.35);piston.children[1].scale.y=3.2+s.lift;}
  carry.visible=!!s.carry;if(s.carry)carry.position.set(...s.carry);bolts.visible=s.bolt>0;if(bolts.visible){bolts.position.y=s.by;bolts.children.forEach((b,i)=>{const k=K.pop(s.bolt*2.4-i*.18);b.scale.set(k,k,k);b.rotation.y=k*4})}
  floors.forEach((f,i)=>{const k=K.cl(s.nf-i);f.visible=k>0;f.scale.y=Math.max(.02,K.pop(k));f.gl.visible=i<s.nf-2.5});
  ties.forEach((t,i)=>{const k=K.cl(s.ties-i);t.visible=k>0;t.position.y=22+i*30;t.scale.setScalar(Math.max(.02,K.pop(k)))});truck.visible=!!s.truck;
}
const mix=(K,a,b,u)=>a.map((x,i)=>K.lerp(x,b[i],u));
export function frame(K,i,u,t){const{seg,lerp,ease,look,pop}=K;clouds.forEach((c,k)=>c.position.x=c.x0+t*(.5+k%3*.3));K.mark=null;
  const C=(p0,t0,p1,t1,k=ease(u))=>look(mix(K,p0,p1,k),mix(K,t0,t1,k));
  if(i==0){const a=seg(u,0,.75);pose(K,{n:44,nf:44,ties:5,ang:-.5+u*.5,cg:.5+SH*41.4});C([-34,150,52],[2,172,-3],[-46,20,105],[4,98,-5],a)}
  if(i==1){pose(K,{n:7,nf:lerp(1,2.4,u),ang:.6-u*.5,drop:12});C([-22,10,62],[2,13,-3],[-9,1.5,30],[0,1.5,0],seg(u,.15,.8))}
  if(i==2){const f=lerp(2.4,8.6,seg(u,0,.7));pose(K,{n:7,nf:f,ang:lerp(.1,-.22,seg(u,.55,.75)),drop:5});C([-24,16,60],[6,14,-4],[-22,27,50],[6,24,-4]);if(u>.68)K.mark=['x',pop((u-.68)*7)]}
  if(i==3){pose(K,{n:7,nf:8.6,ang:.5,drop:6,cg:lerp(.6,.5+SH*4.4,seg(u,.25,.95))});C([-15,12,34],[0,10,0],[-13,24,30],[0,21,0],seg(u,.25,.95))}
  const cg=.5+SH*4.4;
  if(i==4){const k=seg(u,.25,.92),r=lerp(-15,-9,seg(u,.55,1)),y=lerp(1.9,25,k);const d=33.2-y-SH+.3;pose(K,{n:7,nf:8.6,ang:Math.PI,tr:-r,cg,carry:u<.12?[-15,1.9,0]:[r,y,0],drop:lerp(d,d,1)});C([-26,9,46],[-7,8,0],[-22,30,42],[-5,25,0],seg(u,.2,.95))}
  if(i==5){const l=lerp(0,SH+.35,seg(u,.12,.8));pose(K,{n:7,nf:8.6,ang:Math.PI,tr:9,drop:4.9+l,cg,pist:1,lift:l,carry:[-9,25,0]});C([-22,29,30],[-2,28,0],[-17,33,25],[-1.5,30,0])}
  if(i==6){const k=seg(u,.02,.48),l=u<.5?SH+.35:lerp(SH+.35,SH,seg(u,.5,.58)),y=lerp(25,.5+7*SH+.12,k)-(u>.5?.12*seg(u,.5,.58):0);pose(K,{n:7,nf:8.6,ang:Math.PI,tr:u<.5?lerp(9,1.5,k):2,drop:lerp(4.9+l,2,k),cg,pist:1,lift:l,carry:[lerp(-9,0,k),y,0],bolt:K.cl((u-.58)/.4),by:.5+7*SH});C([-17,33,25],[-1.5,30,0],[-13,33,15],[-.3,30.5,0]);if(u>.82)K.mark=['v',pop((u-.82)*8)]}
  if(i==7){const q=u*13,n=8+Math.floor(q),f=ease((q%1));pose(K,{n,nf:lerp(9,24.5,u),lift:SH*f*.98,cg:.5+SH*(n-2.6)+SH*f*.98,ang:-.6+u*2,drop:7});const y=lerp(28,82,u);C([-34,y-4,60],[5,y-6,-4],[-34,y-4,60],[5,y-6,-4])}
  if(i==8){pose(K,{n:21,nf:24.6,ang:1.4-u*.4,cg:.5+SH*18.4,ties:lerp(0,3,seg(u,0,.55))});C([-30,50,55],[4,52,-4],[-15,56,20],[4,52,-4])}
  if(i==9){pose(K,{n:44,nf:44,ties:5,ang:-1.2+u*.7,cg:.5+SH*41.4});C([-46,40,105],[4,98,-5],[-34,150,52],[2,172,-3],seg(u,.1,1))}
}
