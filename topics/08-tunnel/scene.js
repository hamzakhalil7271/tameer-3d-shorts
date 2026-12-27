// tunnel boring machine, cut open at z=0 (front half left out). tunnel axis = x, radius 6, machine drives to +x, face of the rock at x=hx
const PI=Math.PI,R=6;let M,head,cut,shell,skin,jacks=[],belt,blk=[],A,B,ahead,hill,red,chips=[],stones=[],rings=[],segs=[],key,arrows,exit,floor,lamp,men=[],drop=[],pile,slab;
export function build(K){const{THREE,scene,box,cyl,ball,bars,group,at,man,cloud,rnd,mesh}=K;
  const half=(ro,ri,L,c)=>{const s=new THREE.Shape();s.absarc(0,0,ro,-PI/2,PI/2,false);s.lineTo(0,ri);s.absarc(0,0,ri,PI/2,-PI/2,true);s.lineTo(0,-ro);const g=mesh(new THREE.ExtrudeGeometry(s,{depth:L,bevelEnabled:false,curveSegments:22}),c);g.rotation.y=PI/2;return group(g)};
  const cx=(r1,r2,L,c,n=28)=>{const m=cyl(r1,r2,L,c,0,0,0,{n});m.rotation.z=-PI/2;return group(m)};
  const rock=(x)=>{const g=group(box(90,16,30,'#a9825c',x,14,-15),box(90,44,30,'#8f6c4b',x,-28,-15),box(90,1.2,31,'#83b868',x,22.4,-15));const L=[];for(let i=0;i<70;i++){const y=rnd()<.5?6.8+rnd()*14:-7-rnd()*14;L.push([x-44+rnd()*88,y,rnd()])}
    for(const[a,y,q]of L){const m=mesh(new THREE.IcosahedronGeometry(.3+q*.7,0),q>.5?'#c9a67c':'#7a5a3e');m.scale.z=.3;m.position.set(a,y,0);g.add(m)}return g};
  A=group(rock(-45));B=group(rock(45));slab=box(200,13,20,'#5d4936',0,0,-17);scene.add(A,B,slab);
  ahead=group(box(80,12,6.6,'#a07a55',40,0,-3.4));for(let i=0;i<34;i++){const m=mesh(new THREE.IcosahedronGeometry(.3+rnd()*.7,0),i%2?'#c9a67c':'#7a5a3e');m.scale.z=.3;m.position.set(1+rnd()*36,(rnd()-.5)*11,0);ahead.add(m)}scene.add(ahead);
  hill=group();for(const[x,r,h,z,c]of[[-6,34,44,-34,'#6aa35a'],[26,26,30,-30,'#83b868'],[-36,24,26,-30,'#83b868']]){hill.add(cyl(r,1.5,h,c,x,22+h/2,z,{n:8}))}hill.add(cyl(7.6,1.4,9,'#ffffff',-6,62.4,-34,{n:8}));for(let i=0;i<12;i++){const x=-30+i*5.4;hill.add(cyl(.4,.3,2.4,'#8a5a36',x,24,-3),cyl(1.7,.1,4.4,i%2?'#4f8f4a':'#6aa35a',x,27,-3,{n:8}))}for(let i=0;i<5;i++){const c=cloud(1.5);c.position.set(-34+i*17,58+i%2*9,-60);hill.add(c)}scene.add(hill);
  // machine: x=0 is the cutting face
  M=group();head=group(cx(5.9,5.9,1.3,'#f5b52a',36));head.children[0].position.x=-.9;
  for(let k=0;k<6;k++){const a=k*PI/3,sp=box(.5,5.2,1.1,'#e2553d',-.1,3,0);const g=group(sp);g.rotation.x=a;head.add(g);const g2=group(box(.5,3,1.2,'#33343d',-.2,4,0));g2.rotation.x=a+PI/6;head.add(g2);
    for(const r of[2,3.6,5.1]){const d=mesh(new THREE.TorusGeometry(.42,.2,8,16),'#dfe6ec');d.position.set(.35,Math.cos(a)*r,Math.sin(a)*r);d.rotation.x=a+PI/2;d.rotation.order='XYZ';head.add(d)}}
  head.add(group(cx(1.1,.7,.8,'#33343d',12)));M.add(head);
  shell=half(6,5.55,9,'#3f8fc4');shell.position.x=-10.6;skin=half(6.05,5.5,9.02,'#f28c28');skin.position.x=-10.6;M.add(shell,skin);
  const mot=group(cx(3,3,1.6,'#5b6472',28));mot.position.x=-2.7;M.add(mot);for(let k=0;k<5;k++){const a=-PI/2+k*PI/4-.0,m=cx(.55,.55,1.8,'#e2553d',12);m.position.set(-4.3,Math.sin(a)*2.1,-Math.cos(a)*2.1);M.add(m)}
  for(let k=0;k<5;k++){const a=-1.25+k*.62,g=group();const c=cx(.38,.38,3,'#c9ced6',12),p=cx(.24,.24,1,'#f5b52a',10);c.position.x=1.5;p.position.x=-.5;g.add(c,p);g.p=p;g.position.set(-9.8,Math.sin(a)*4.9,-Math.cos(a)*4.9);M.add(g);jacks.push(g)}
  scene.add(M);
  belt=group(box(70,.35,2,'#33343d',-37.5,-2.2,-.9),box(70,.7,.25,'#8b98a4',-37.5,-2.2,.2));for(let i=0;i<24;i++)belt.add(box(.3,2.2,.3,'#8b98a4',-4-i*3,-3.6,-.5));M.add(belt);
  for(let i=0;i<46;i++){const m=mesh(new THREE.IcosahedronGeometry(.32+rnd()*.3,0),i%3?'#a07a55':'#c9a67c');m.q=rnd();m.z=rnd();scene.add(m);stones.push(m)}
  red=group(mesh(new THREE.IcosahedronGeometry(1.05,0),'#e2553d'));scene.add(red);
  for(let i=0;i<34;i++){const m=mesh(new THREE.IcosahedronGeometry(.18+rnd()*.32,0),i%2?'#a07a55':'#c9a67c');m.r=[rnd(),rnd(),rnd()];scene.add(m);chips.push(m)}
  for(let i=0;i<26;i++){const g=half(5.55,4.95,2.9,i%2?'#d5dade':'#bcc4ca');g.position.x=-2.9*(i+1);scene.add(g);rings.push(g)}
  // one whole ring from 6 pieces and a key, seen from behind
  const arc=(a0,a1,c)=>{const s=new THREE.Shape();s.absarc(0,0,5.5,a0,a1,false);s.absarc(0,0,4.7,a1,a0,true);const g=mesh(new THREE.ExtrudeGeometry(s,{depth:2.9,bevelEnabled:false,curveSegments:12}),c);g.rotation.y=PI/2;const m=(a0+a1)/2;const o=group(g);o.d=[0,Math.sin(m),-Math.cos(m)];return o};
  const k0=PI/2-.24;for(let i=0;i<6;i++){const w=(2*PI-.48)/6,a=PI/2+.24+i*w,s=arc(a+.015,a+w-.015,i%2?'#e9d3a6':'#c9ced6');scene.add(s);segs.push(s)}key=arc(k0+.02,PI/2+.22,'#e2553d');scene.add(key);
  arrows=group();for(const y of[-3.6,0,3.6]){const g=group(box(2.6,.5,.4,'#6aa35a',0,0,0));const t=cyl(.9,.05,1.4,'#6aa35a',0,0,0,{n:4});t.rotation.z=-PI/2;t.position.x=2;g.add(t);g.position.y=y;arrows.add(g)}scene.add(arrows);
  floor=box(80,.6,7,'#8b98a4',-40,-4.6,-2.4);scene.add(floor);for(let i=0;i<2;i++){const m=man(i?'#2f9e8f':'#f28c28');scene.add(m);men.push(m)}
  lamp=ball(.7,'#e23b3b');scene.add(lamp);for(let i=0;i<9;i++){const m=mesh(new THREE.IcosahedronGeometry(.5+rnd()*.5,0),'#a07a55');m.r=[rnd(),rnd()];scene.add(m);drop.push(m)}
  exit=group(box(60,30,70,'#a9c47a',-86,-21,0),box(60,.3,7,'#8b98a4',-86,-5.4,-2.4));for(let i=0;i<4;i++)exit.add(cyl(.4,.3,2.4,'#8a5a36',-64-i*5,-5,-13),cyl(1.7,.1,4.4,'#4f8f4a',-64-i*5,-2,-13,{n:8}));scene.add(exit);pile=group();for(let i=0;i<40;i++){const m=mesh(new THREE.IcosahedronGeometry(.5+rnd()*.5,0),i%2?'#a07a55':'#c9a67c');const a=rnd()*6.28,r=rnd()*3.4;m.position.set(Math.cos(a)*r,(3.4-r)*rnd()*.9,Math.sin(a)*r);pile.add(m)}scene.add(pile);
}
function pose(K,t,o){const s=Object.assign({x:0,spin:1,ahead:1,B:1,hill:0,ring:1,seg:-1,key:0,red:null,chips:0,flow:1,skin:0,arrow:null,push:0,men:null,floor:0,lamp:0,drop:0,M:1,pile:null,all:0},o);
  M.visible=!!s.M;M.position.x=s.x;head.rotation.x=t*1.6*s.spin;ahead.visible=!!s.ahead;ahead.position.x=s.x;B.visible=!!s.B;A.visible=true;A.position.x=s.out?-11:0;slab.position.x=s.out?44:0;exit.visible=!!s.out;hill.visible=!!s.hill;shell.visible=!s.skin;skin.visible=!!s.skin;
  const back=s.back??s.x-10.6+0;rings.forEach((g,i)=>{g.visible=!!s.ring;g.position.x=back-2.9*(i+1)});jacks.forEach(j=>{j.p.scale.x=1+s.push;j.p.position.x=-.5-s.push*.5});
  belt.visible=!!s.M;stones.forEach((m,i)=>{const q=(m.q+t*.12)%1;m.visible=!!(s.flow&&s.M);m.position.set(s.x-4-q*44,-1.7,-.4-m.z)});
  segs.forEach((g,i)=>{const p=K.cl(s.seg-i,0,1);g.visible=s.seg>i;const e=(1-K.ease(p))*-3.2;g.position.set(s.sx??0,g.d[1]*e,g.d[2]*e)});key.visible=s.key>0;{const e=(1-K.ease(s.key))*-3.6;key.position.set(s.sx??0,key.d[1]*e,key.d[2]*e)}
  red.visible=!!s.red;if(s.red)red.position.set(...s.red);red.rotation.set(t*.6*(s.roll?1:0),0,t*(s.roll?1.5:0));
  chips.forEach((m,i)=>{const q=(m.r[0]+t*1.3)%1;m.visible=!!s.chips;m.position.set(s.x+.4-q*1.2,(m.r[1]-.5)*10-q*q*3,.4+m.r[2]*1.6+q*1.4)});
  arrows.visible=s.arrow!=null;if(s.arrow!=null)arrows.position.set(s.arrow,0,1.4);floor.visible=!!s.floor;men.forEach((m,i)=>{m.visible=!!(s.men&&s.men[i]);if(m.visible)m.position.set(...s.men[i])});
  lamp.visible=!!s.lamp;if(s.lamp){lamp.position.set(s.x-6,3.6,.4);lamp.scale.setScalar(1+.45*Math.sin(t*12))}
  drop.forEach((m,i)=>{m.visible=!!s.drop;const q=Math.min(1,Math.max(0,s.drop*1.7-m.r[0]*.7));m.position.set(s.x-10+i*1.05,8.6-q*2.1,.5+m.r[1]*.5)});pile.visible=!!s.pile;if(s.pile)pile.position.set(...s.pile)}
export function frame(K,i,u,t){const{seg,lerp,pop,ease,move:C}=K;K.mark=null;const e=ease(u);
  if(i==0){pose(K,t,{x:-4,hill:1,red:[9,1,.6]});C([10,50,128],[0,22,0],[8,3,42],[7,-3,0],seg(u,.12,.85))}
  if(i==1){pose(K,t,{x:-6,B:0,ahead:0,flow:0});C([40,12,34],[-6,-3,0],[27,6,22],[-6,-3.4,0],e)}
  if(i==2){const x=lerp(0,1.6,u);pose(K,t,{x,chips:1,red:[lerp(3.4,2.4,u)+(u>.55?-1.2*seg(u,.55,.8):0),1.5,.9]});C([9,5,34],[1,-3,0],[6,4,25],[1.4,-2.4,0],e)}
  if(i==3){const a=seg(u,.02,.25),b=ease(Math.max(0,(u-.2)/.8)),rx=lerp(-1.6,-15,b);pose(K,t,{x:0,roll:1,red:[u<.25?lerp(.6,-4,a):Math.min(-4,rx-2),u<.25?lerp(1.5,-1.1,a*a):-1.1,.8]});C([1,5,30],[-3,-3,0],[-13,4,28],[-15,-4,0],b)}
  if(i==4){pose(K,t,{x:0,skin:1,drop:u});C([-22,14,30],[-6,-2,0],[-14,9,26],[-6,-2,0],e);if(u>.72)K.mark=['v',pop((u-.72)*8)]}
  if(i==5){pose(K,t,{x:12,seg:u*7.4,sx:-3.5,back:-3.6,flow:0,M:0,ahead:0});C([-40,5,13],[-2,-4,-1],[-34,4,9],[-2,-3.6,-1],e)}
  if(i==6){pose(K,t,{x:12,seg:9,sx:-3.5,back:-3.6,key:seg(u,.12,.6)+.001,flow:0,M:0,ahead:0});C([-30,3,8],[-2,-1,-1],[-20,1.5,4],[-2,1,-1],e);if(u>.68)K.mark=['v',pop((u-.68)*8)]}
  if(i==7){const x=lerp(0,3.4,seg(u,.15,.9));pose(K,t,{x,back:-10.6,push:x,chips:1,arrow:x-6.5});C([-10,6,40],[-4,-4,0],[-4,5,34],[-3,-4,0],e)}
  if(i==8){pose(K,t,{x:30,back:19.4,M:0,flow:0,floor:1,ahead:0,B:0,out:1,men:[[-52,-4.3,-3.4],[-60,-5.2,-4.4]],pile:[-64,-6,3],red:[lerp(-54,-63.4,ease(seg(u,0,.5))),lerp(-3.2,-2,seg(u,.2,.5)),lerp(-1,3,ease(seg(u,0,.5)))],roll:u<.5});C([-82,7,24],[-57,-3.5,-1],[-76,3,14],[-57,-3.4,-1],e);if(u>.72)K.mark=['v',pop((u-.72)*8)]}
  if(i==9){pose(K,0,{x:0,spin:0,lamp:1,men:[[-13.5,-4.4,1.2],[-16.4,-4.4,1.6]]});lamp.scale.setScalar(1+.45*Math.sin(t*12));men[0].rotation.y=.6*Math.sin(t*2);C([-4,6,30],[-8,-3,0],[-8,12,56],[-6,-4,0],e);if(u>.35)K.mark=['x',pop((u-.35)*8)]}
}
