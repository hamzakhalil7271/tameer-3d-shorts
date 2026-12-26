// tanker on a road; tank interior x -11..5 , y 3..7.4 ; liquid is a deformable strip
let rig,shell,ghost,liq,surf,baf,wheels=[],road=[],push,skid,fullL;const X0=-11,X1=5,Y0=2.75,Y1=7.35,N=64;
export function build(K){const{THREE,scene,box,cyl,ball,bars,group,at,man,ground,mesh,M,rnd,cloud}=K;
  scene.add(ground(400,60,16,6,'#a8c57d'));scene.add(box(400,.2,13,'#5a5e68',0,.1,-2.5));for(let i=0;i<40;i++){const s=box(5,.06,.4,'#fff6df',i*10,.24,-6);scene.add(s);road.push(s)}
  rig=group();scene.add(rig);
  rig.add(box(17.5,.6,2.6,'#3b404c',-2.6,1.9,0),box(3.6,4.4,3.6,'#e2553d',9.2,3.7,0),box(2.2,1.5,3.7,'#8fd0e4',9.95,4.9,0),box(.5,1,3.8,'#33343d',11.1,1.7,0),box(6,.5,2.4,'#3b404c',7.5,1.6,0),box(.2,.6,.6,'#fff0b0',11.1,2.7,1.3),cyl(.18,.18,4,'#8b93a1',7.1,5.2,1.4));
  for(const x of[-9.6,-7.8,-6,6.4,9.8])for(const z of[-1.5,1.5]){const w=group(cyl(1,1,.8,'#2a2b33',0,0,0),cyl(.45,.45,.9,'#c9ced6',0,0,0),box(.2,.92,.7,'#8b93a1',0,0,0));w.rotation.x=Math.PI/2;w.position.set(x,1.1,z);rig.add(w);wheels.push(w)}
  const cap=(o)=>{const g=cyl(2.4,2.4,17,o?'#dfe6ea':'#c8d2da',0,0,0,o?{a:.22,n:40}:{n:40});g.rotation.z=Math.PI/2;g.position.set(-3,5.05,0);return g};shell=group(cap(0));for(const x of[-11.4,-6,0,5.4]){const r=cyl(2.48,2.48,.35,'#4fa0c9',0,0,0,{n:40});r.rotation.z=Math.PI/2;r.position.set(x,5.05,0);shell.add(r)}shell.add(cyl(.7,.7,.6,'#8b93a1',-3,7.6,0));rig.add(shell);
  // cutaway: back half shell + end plates
  const hs=new THREE.Shape();hs.absarc(0,0,2.5,-Math.PI/2,Math.PI/2);hs.absarc(0,0,2.36,Math.PI/2,-Math.PI/2,true);const h=mesh(new THREE.ExtrudeGeometry(hs,{depth:17,bevelEnabled:false,curveSegments:28}),'#c8d2da');h.rotation.y=Math.PI/2;h.position.set(-11.5,5.05,0);h.castShadow=false;ghost=group(h);
  for(const x of[-11.5,5.5]){const e=cyl(2.45,2.45,.3,'#a9b6c0',0,0,0,{n:40});e.rotation.z=Math.PI/2;e.position.set(x,5.05,0);ghost.add(e)}rig.add(ghost);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array((N+1)*4*3),3));const ix=[];for(let i=0;i<N;i++){const a=i*4,b=a+4;ix.push(a,b,b+1,a,b+1,a+1, a+1,b+1,b+2,a+1,b+2,a+2)}g.setIndex(ix);
  liq=mesh(g,'#3fa9dc');liq.material=liq.material.clone();liq.material.side=THREE.DoubleSide;liq.material.transparent=true;liq.material.opacity=.62;liq.material.depthWrite=false;liq.layers.set(1);liq.castShadow=false;liq.frustumCulled=false;rig.add(liq);
  baf=group();for(const x of[-7,-3,1]){const s=new THREE.Shape();s.absarc(0,0,2.3,0,Math.PI*2);for(const[a,b,r]of[[0,0,.55],[-1.2,-.9,.3],[1.2,-.9,.3],[-1.2,.9,.3],[1.2,.9,.3]]){const p=new THREE.Path();p.absarc(a,b,r,0,Math.PI*2);s.holes.push(p)}const q=mesh(new THREE.ExtrudeGeometry(s,{depth:.22,bevelEnabled:false,curveSegments:20}),'#f0913a');q.rotation.y=Math.PI/2;q.position.set(x,5.05,0);baf.add(q)}rig.add(baf);
  push=group(box(5,.9,.9,'#e23b3b',0,0,0));const hd=cyl(1.3,.01,2,'#e23b3b',0,0,0,{n:4});hd.rotation.z=-Math.PI/2;hd.position.x=3.4;push.add(hd);push.position.set(1,9.6,0);rig.add(push);
  for(let i=0;i<44;i++){const x=-190+i*9+rnd()*4;scene.add(cyl(.4,.3,3,'#8a5a36',x,1.5,-20-rnd()*16));const b=ball(2.2+rnd(),i%2?'#6aa35a':'#83b868',x,5,-20-rnd()*16);scene.add(b)}
  for(let i=0;i<14;i++){const c=cloud(1.4);c.position.set(-190+i*28,26+i%4*6,-70);scene.add(c)}
}
const surfY=(x,m,t,b)=>{const q=(x-X0)/(X1-X0);if(b){const c=Math.floor(q*4),r=q*4-c;return m.lv+m.a*.16*Math.sin(t*5+c)*Math.cos(Math.PI*r)+.05*Math.sin(x*3+t*6)}
  return m.lv-m.a*Math.cos(Math.PI*q)+m.a*.35*Math.cos(2*Math.PI*q+t*2)+.06*Math.sin(x*2.4+t*7)};
function pose(K,t,o){const s=Object.assign({x:0,cut:1,lv:5,a:0,b:0,push:0,pitch:0,roll:1},o);rig.position.set(s.x,0,0);rig.rotation.z=s.pitch;wheels.forEach(w=>w.rotation.y=-s.x);
  shell.visible=!s.cut;ghost.visible=liq.visible=!!s.cut;baf.visible=s.b>0;baf.children.forEach((c,i)=>{const k=K.pop(s.b*2-i*.4);c.scale.set(k||.01,k||.01,1);c.visible=k>.02});
  push.visible=s.push>0;push.scale.setScalar(Math.max(.01,K.pop(s.push)));
  const P=liq.geometry.attributes.position;for(let i=0;i<=N;i++){const x=X0-.3+(X1-X0+.6)*i/N;let y=K.cl(surfY(x,s,t,s.b>.9),Y0+.05,Y1);const hw=Math.sqrt(Math.max(.02,2.3*2.3-(y-5.05)**2));P.setXYZ(i*4,x,Y0,.75);P.setXYZ(i*4+1,x,y,Math.min(hw,1.9));P.setXYZ(i*4+2,x,y,-hw);P.setXYZ(i*4+3,x,Y0,-.5)}P.needsUpdate=true;liq.geometry.computeVertexNormals();}
export function frame(K,i,u,t){const{seg,lerp,pop,ease}=K;K.mark=null;const v=10;let x=0;const F=(o,p,q,p2,q2,k=ease(u))=>{pose(K,t,o);const X=o.x||0,s=a=>[a[0]+X,a[1],a[2]];K.move(s(p),s(q),s(p2),s(q2),k)};
  if(i==0)F({x:u*30,cut:0},[24,7,24],[2,4,0],[15,6,34],[0,5,0]);
  if(i==1){F({x:u*30,lv:7.2,a:.05},[-4,8,34],[0,5,0],[3,7,30],[0,5,0]);if(u>.72)K.mark=['v',pop((u-.72)*8)]}
  if(i==2)F({x:u*30,lv:5,a:1.5*Math.sin(t*2.6)},[3,7,30],[0,5,0],[-6,9,26],[-2,5,0]);
  if(i==3){const k=K.cl(u/.55),X=30*(k-k*k/2);F({x:X,lv:5,a:lerp(0,2.1,seg(u,.3,.95)),pitch:-.02*seg(u,.2,.5)*(1-seg(u,.55,.8))},[-8,8,30],[0,5,0],[6,8,27],[2,5,0])}
  if(i==4){const hit=seg(u,.35,.45);F({x:hit*4*(1-.0)+0,lv:5,a:u<.35?2.1:lerp(2.1,-.9,seg(u,.45,1)),push:hit,pitch:-.03*hit*(1-seg(u,.5,.8))},[6,8,27],[2,5,0],[12,9,26],[4,5,0]);if(u>.72)K.mark=['x',pop((u-.72)*8)]}
  if(i==5)F({lv:4.6,a:0,b:seg(u,.4,.95)},[14,10,26],[0,5,0],[13,10,17],[-1,5,0]);
  if(i==6){F({x:u*30,lv:4.8,a:1.6,b:1},[13,10,18],[-1,5,0],[9,9,22],[-2,5,0]);if(u>.82)K.mark=['v',pop((u-.82)*8)]}
  if(i==7){const k=K.cl(u/.6);F({x:30*(k-k*k/2),lv:4.8,a:1.6*(1-u*.6),b:1},[-6,8,30],[0,5,0],[8,7,32],[2,5,0]);if(u>.6)K.mark=['v',pop((u-.6)*8)]}
  if(i==8)F({x:u*30,cut:0},[15,6,34],[0,5,0],[24,7,24],[2,4,0]);
}
