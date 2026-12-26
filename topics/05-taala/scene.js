// pin tumbler lock, cut open at z=0 (we see the back half). plug axis = x, shear line y=SY
const SY=2,PX=[-6,-3,0,3,6],BIT=[1.5,.5,1.9,.9,1.3],BL=2.2;let plug,key,kb,pins=[],body,lock,shackle,line,wrong,cam2,key2;
const kh=(b,x)=>{ // key top height at x from tip side, profile through bittings
  let y=2.2;for(let i=0;i<5;i++){const d=Math.abs(x-PX[i]);y=Math.min(y,Math.max(b[i],b[i]+(d-.45)*1.15))}return x<-7.4?Math.max(.05,Math.min(y,2.2-( -7.4-x)*1.7)):y};
export function build(K){const{THREE,scene,box,cyl,ball,bars,group,mesh}=K;
  const half=(r,L,c,x,rI=0)=>{const s=new THREE.Shape();s.absarc(0,0,r,Math.PI/2,Math.PI*1.5);if(rI)s.absarc(0,0,rI,Math.PI*1.5,Math.PI/2,true);const g=new THREE.ExtrudeGeometry(s,{depth:L,bevelEnabled:false,curveSegments:24});const m=mesh(g,c);m.rotation.y=Math.PI/2;m.position.x=x;return m};
  // body: back half housing. built from slabs with channels
  body=group(box(19,14,1.2,'#d99b2e',0,5,-5.2));const gold='#f2bd4b';
  const R=3.1;const lo=new THREE.Shape();lo.moveTo(0,-R-3);lo.lineTo(5,-R-3);lo.lineTo(5,12);lo.lineTo(0,12);lo.lineTo(0,R);lo.absarc(0,0,R,Math.PI/2,-Math.PI/2,true);lo.lineTo(0,-R-3);
  const xs=[-9.5,...PX.flatMap(p=>[p-.75,p+.75]),9.5];for(let i=0;i<xs.length;i+=2){const g=mesh(new THREE.ExtrudeGeometry(lo,{depth:xs[i+1]-xs[i],bevelEnabled:false,curveSegments:24}),gold);g.rotation.y=Math.PI/2;g.position.x=xs[i];body.add(g)}
  const lo2=new THREE.Shape();lo2.moveTo(.8,-R-3);lo2.lineTo(5,-R-3);lo2.lineTo(5,12);lo2.lineTo(.8,12);lo2.lineTo(.8,3);lo2.absarc(0,0,R,1.3,-1.3,true);for(const p of PX){const g=mesh(new THREE.ExtrudeGeometry(lo2,{depth:1.5,bevelEnabled:false}),'#c98a26');g.rotation.y=Math.PI/2;g.position.x=p-.75;body.add(g);body.add(box(1.5,R+.02,.8,gold,p,-R-3+1.45,-.4))}
  body.add(box(19,.9,5.2,'#b87a1e',0,12.4,-2.6));scene.add(body);
  plug=group();const mk=(x0,x1,dy)=>{const s=new THREE.Shape();const r=3.0;s.absarc(0,0,r,Math.PI/2-dy,-Math.PI/2,true);s.lineTo(0,-2.2);s.lineTo(.5,-2.2);s.lineTo(.5,r*Math.cos(dy)*.99);s.lineTo(r*Math.sin(dy),r*Math.cos(dy));const g=mesh(new THREE.ExtrudeGeometry(s,{depth:x1-x0,bevelEnabled:false,curveSegments:24}),'#8fb8c9');g.rotation.y=Math.PI/2;g.position.x=x0;return g};
  for(let i=0;i<xs.length;i+=2)plug.add(mk(xs[i],xs[i+1],.18));for(const p of PX)plug.add(mk(p-.75,p+.75,.5));plug.add(half(3.9,.9,'#6f9bb0',9.4));plug.add(half(2.2,1.5,'#6f9bb0',-11));scene.add(plug);
  const mkKey=b=>{const s=new THREE.Shape();s.moveTo(-8.6,-1.9);for(let i=0;i<=160;i++){const x=-8.6+i*.115;s.lineTo(x,kh(b,x)-2)}s.lineTo(10.4,.2);s.lineTo(10.4,-1.9);s.closePath();const g=group(mesh(new THREE.ExtrudeGeometry(s,{depth:.45,bevelEnabled:false}),'#e4e8ec'));const h=cyl(3.4,3.4,.6,'#e2553d',0,0,0,{n:36});h.rotation.x=Math.PI/2;h.position.set(14.4,-.9,.2);const o=cyl(.9,.9,.7,'#33343d',0,0,0);o.rotation.x=Math.PI/2;o.position.set(16,-.9,.22);g.add(h,o,box(2,2,.45,'#e4e8ec',10.6,-.9,.22));g.position.z=-.5;return g};
  key=group(mkKey(BIT));key.b=BIT;scene.add(key);wrong=[1.5,.5,.7,.9,1.3];key2=group(mkKey(wrong));key2.b=wrong;scene.add(key2);
  PX.forEach((x,i)=>{const L=3-(BIT[i]-2);const lp=group(cyl(.62,.62,L-.5,'#e2553d',0,L/2+.25,0,{n:18}),cyl(.12,.62,.5,'#e2553d',0,.25,0,{n:18}));const up=cyl(.62,.62,BL,'#3f8fc4',0,BL/2,0,{n:18});const sp=group();for(let k=0;k<8;k++){const r=mesh(new THREE.TorusGeometry(.5,.1,8,20),'#5a606c');r.rotation.x=Math.PI/2+.12;sp.add(r)}for(const m of[lp,up,sp]){m.position.x=x;m.position.z=-.35;scene.add(m)}pins.push({lp,up,sp,L})});
  line=group(box(20,.1,.1,'#e23b3b',0,3.05,.75),box(20,.1,.1,'#e23b3b',0,3.05,.9));scene.add(line);
  // whole padlock for hook
  lock=group(box(19,16,9,'#f2bd4b',0,4,-1),box(19.4,1.4,9.4,'#d99b2e',0,11,-1),box(19.4,1.4,9.4,'#d99b2e',0,-3.2,-1));const pl=cyl(3.6,3.6,.6,'#8fb8c9',0,0,0,{n:36});pl.rotation.z=Math.PI/2;pl.position.set(9.8,3,-1);lock.add(pl,box(.3,3.4,.6,'#33343d',10.1,3,-1));const tor=mesh(new THREE.TorusGeometry(6,1.15,14,40,Math.PI),'#c9d1d8');tor.position.set(0,17,-1);const l1=cyl(1.15,1.15,6,'#c9d1d8',-6,14,-1),l2=cyl(1.15,1.15,6,'#c9d1d8',6,14,-1);shackle=group(tor,l1,l2);lock.add(shackle);scene.add(lock);
  scene.add(box(160,1,120,'#b98252',0,-7.6,-20));for(let i=0;i<14;i++)scene.add(box(.15,.05,120,'#8a5a36',-70+i*11,-7.05,-20));scene.add(box(160,60,1,'#e9d9b8',0,20,-60));
  for(let i=0;i<5;i++)scene.add(box(7,10+i%3*3,3,['#e2553d','#3f8fc4','#6aa35a'][i%3],-50+i*7.4,-1,-50));
}
function pose(K,o){const s=Object.assign({full:0,sh:0,k:null,kx:40,rot:0,line:0,ex:0},o);lock.visible=!!s.full;shackle.position.y=s.sh*4;body.visible=plug.visible=!s.full;
  key.visible=s.k===1;key2.visible=s.k===2;const kk=s.k==2?key2:key;const inn=s.kx<18;kk.position.set(s.full?s.kx:s.kx,s.full?3.4:0,s.full?-1:0);plug.rotation.x=s.rot;kk.rotation.x=s.rot;
  pins.forEach((p,i)=>{let b=-2.05;if(s.k&&!s.full){const x=PX[i]-s.kx;if(x>-8.6&&x<10.4)b=Math.max(b,kh(kk.b,x)-2)}const top=b+p.L;p.lp.visible=p.up.visible=p.sp.visible=!s.full;
    const a=s.rot;p.lp.position.set(PX[i],b*Math.cos(a)+.35*Math.sin(a)*0,-.35+b*Math.sin(a));p.lp.rotation.x=a;const ub=(Math.abs(a)>.05&&s.k!=2?3.05:top)+s.ex*1.2;p.up.position.y=ub;const y0=ub+BL,y1=11.9;p.sp.children.forEach((r,k)=>r.position.y=y0+(y1-y0)*(k+.5)/8);p.sp.position.y=0});
  line.visible=s.line>0;line.scale.x=Math.max(.01,s.line)}
export function frame(K,i,u,t){const{seg,lerp,pop,ease,move:C}=K;K.mark=null;const e=ease(u);const cx=[-3,4,0];
  if(i==0){pose(K,{full:1,k:1,kx:lerp(28,18.5,seg(u,.1,.9))});C([44,18,60],[11,5,0],[31,14,46],[10,5,0],e)}
  if(i==1){pose(K,u<.3?{full:1}:{});C([20,14,44],[0,6,0],[3,6,30],[0,4,-1],seg(u,.1,.9))}
  if(i==2){pose(K,{ex:seg(u,.1,.4)*(1-seg(u,.55,.8))});C([3,6,30],[0,4,-1],[-5,7,16],[-2,5,-1],e)}
  if(i==3){pose(K,{rot:Math.sin(Math.max(0,u-.45)*40)*.035*(u>.45&&u<.75),line:seg(u,.2,.4)});C([-5,7,17],[-2,4,-1],[6,6,24],[1,3.5,-1],e);if(u>.75)K.mark=['x',pop((u-.75)*8)]}
  if(i==4){pose(K,{k:1,kx:lerp(22,0,seg(u,.05,.9))});C([12,7,32],[4,3,-1],[3,6,25],[1,3,-1],e)}
  if(i==5){pose(K,{k:1,kx:0,line:seg(u,.35,.7)});C([3,6,25],[1,3,-1],[-2,5,17],[-1,3,-1],e);if(u>.75)K.mark=['v',pop((u-.75)*8)]}
  if(i==6){const o=u<.5;pose(K,o?{k:1,kx:0,rot:-1.2*seg(u,.1,.45)}:{full:1,k:1,kx:1,sh:seg(u,.6,.75)});o?C([4,7,24],[1,3,-1],[8,8,27],[1,3,-1],e):C([30,16,46],[3,8,0],[24,14,48],[2,9,0],seg(u,.5,1));if(u>.74)K.mark=['v',pop((u-.74)*8)]}
  if(i==7){pose(K,{k:2,kx:lerp(20,0,seg(u,0,.45)),line:seg(u,.5,.65),rot:Math.sin(u*60)*.03*(u>.62&&u<.8)});C([8,7,28],[2,3,-1],[1,5,17],[0,3,-1],e);if(u>.75)K.mark=['x',pop((u-.75)*8)]}
  if(i==8){pose(K,{full:1,k:1,kx:lerp(18.5,28,u)});C([31,14,46],[10,5,0],[44,18,60],[11,5,0],e)}
}
