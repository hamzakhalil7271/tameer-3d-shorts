// bridge pier in a river. bed y=0, water level WL, cut face z=2, pier at (0,-6)
const WL=12;let W,Wc,In,sheets=[],hammer,crane,braces,rebar,foot,pier,deck,blobs=[],streaks=[],pipe,jet,far,men;
export function build(K){const{scene,box,cyl,ball,bars,group,at,man,ground,water,lattice,cloud,rnd}=K;
  scene.add(ground(150,60,14,2,'#c9b27c'));W=water(150,WL,60,2);scene.add(W);Wc=group(at(water(68.7,WL,60,2),-40.65,0,0),at(water(68.7,WL,60,2),40.65,0,0),water(12.6,WL,45.8,-12.2));scene.add(Wc);In=group(box(12,1,11.4,'#4fb3d9',0,.5,0,{a:.5}));In.position.set(0,0,-6);scene.add(In);
  for(let i=0;i<40;i++)scene.add(ball(.3+rnd()*.7,i%2?'#8d9298':'#a89a80',(rnd()-.5)*90,.1,-1-rnd()*24));
  for(let i=0;i<26;i++){const x=(rnd()-.5)*90;if(Math.abs(x)<9)continue;scene.add(bars([[[x,0,-3],[x+.6,2+rnd()*2,-3]],[[x+.5,0,-3.4],[x+.1,1.6,-3.4]]],.22,'#4f8f58'))}
  const S=(x,z,r)=>{const g=group();for(let k=0;k<4;k++)g.add(box(.52,20,.28,k%2?'#5d6f86':'#73869e',-.75+k*.5,10,k%2?.16:-.16));g.rotation.y=r;g.position.set(x,0,z);g.ord=sheets.length;scene.add(g);sheets.push(g)};
  for(let i=0;i<6;i++)S(-5+i*2,-12,0);for(let i=0;i<6;i++)S(-6,-11+i*2,Math.PI/2);for(let i=0;i<6;i++)S(6,-11+i*2,Math.PI/2);for(let i=0;i<6;i++)S(-5+i*2,0,0);
  crane=group(box(15,2.4,12,'#d9603f',0,WL+.4,0),box(15.2,.5,12.2,'#fff0d6',0,WL+1.6,0),cyl(2,2,1.2,'#4a5160',0,WL+2.4,0),box(5.4,3.2,4.4,'#f5b52a',-.8,WL+4.4,0),box(2,2.6,2,'#7fc4de',2,WL+4.8,1.6));
  const bm=lattice(1.3,25,12,.16,'#f5b52a');bm.position.set(1.5,WL+4,0);bm.rotation.z=-.62;crane.add(bm);crane.position.set(-21,0,-9);scene.add(crane);
  hammer=group(box(1.8,2.6,1.4,'#33343d',0,1.6,0),box(2.1,.6,1.7,'#f5b52a',0,.3,0),cyl(.1,.1,30,'#33343d',0,17.5,0));scene.add(hammer);
  braces=group();for(const y of[4,8])braces.add(bars([[[-5.8,y,-11.6],[5.8,y,-11.6]],[[-5.8,y,-.6],[5.8,y,-.6]],[[-5.8,y,-11.6],[-5.8,y,-.6]],[[5.8,y,-11.6],[5.8,y,-.6]],[[-5.8,y,-8.5],[-2.6,y,-11.6]],[[5.8,y,-8.5],[2.6,y,-11.6]],[[-5.8,y,-3.6],[-2.6,y,-.6]],[[5.8,y,-3.6],[2.6,y,-.6]]],.55,'#e2553d'));scene.add(braces);
  const L=[];for(let i=0;i<9;i++){L.push([[-4+i,.4,-10],[-4+i,.4,-2]],[[-4,.6,-10+i],[4,.6,-10+i]],[[-4,1.8,-10+i],[4,1.8,-10+i]],[[-4+i,1.8,-10],[-4+i,1.8,-2]])}for(const x of[-1.6,-.5,.5,1.6])for(const z of[-7.2,-4.8])L.push([[x,.4,z],[x,9,z]]);rebar=bars(L,.14,'#b4542f');scene.add(rebar);
  foot=box(9.4,2.4,9.4,'#c4c9d0',0,1.2,0);foot.position.z=-6;scene.add(foot);pier=group(box(4.4,1,3.4,'#dfe3e6',0,.5,0));pier.position.set(0,2.4,-6);scene.add(pier);
  deck=group(box(6.6,2,6,'#cfd5da',0,20.8,-6),box(150,1.6,9,'#e6e2d8',0,22.6,-6),box(150,1.2,.4,'#e2553d',0,24,-1.7));for(const x of[-34,34,-68,68])deck.add(box(4.4,22,3.4,'#dfe3e6',x,10,-6));scene.add(deck);
  for(let i=0;i<60;i++){const b=ball(.25+rnd()*.35,'#8a8f96');b.r=[rnd(),rnd(),rnd()];scene.add(b);blobs.push(b)}
  pipe=group(cyl(.7,.5,16,'#e2553d',0,8,0));scene.add(pipe);
  for(let i=0;i<22;i++){const s=box(5+rnd()*5,.07,.07,'#ffffff',0,0,0,{a:.8});s.o=rnd()*90;s.position.y=1.5+rnd()*9.5;s.position.z=2.1;scene.add(s);streaks.push(s)}
  jet=group();for(let i=0;i<14;i++)jet.add(ball(.55,'#8fd8f0'));scene.add(jet);
  men=group(at(man(),-3.4,0,-2),at(man('#2f9e8f'),3.2,0,-3));scene.add(men);
  for(let i=0;i<26;i++)scene.add(box(5,4+rnd()*9,5,i%2?'#8fb57c':'#7ba56e',-110+i*9,2,-62-rnd()*8));for(let i=0;i<6;i++){const c=cloud(1.5);c.position.set(-60+i*26,46+i%3*9,-90);scene.add(c)}
}
function pose(K,t,o){const s=Object.assign({sh:0,inn:WL,br:0,rb:0,ft:0,pr:0,dk:0,ham:0,mix:0,jet:0,men:0,up:0,cr:1,bk:0},o),cut=s.cut>.02;
  sheets.forEach((g,i)=>{const k=s.sh*24-i,h=K.cl(k);g.visible=k>0;const front=i>=18;g.position.y=-3+(1-h)*13+s.up*22;if(front&&s.cut)g.position.y=-3-s.cut*14.4;
    if(s.ham&&k>0&&k<1)hammer.position.set(g.position.x,g.position.y+20+Math.abs(Math.sin(t*14))*1.2,g.position.z)});hammer.visible=!!s.ham&&s.sh<1;
  In.visible=cut&&s.inn>.1;In.scale.y=Math.max(.01,s.inn);W.visible=!cut;Wc.visible=cut;
  braces.visible=s.br>0;braces.scale.x=Math.max(.02,K.pop(s.br));rebar.visible=s.rb>0;rebar.scale.y=Math.max(.02,s.rb);foot.visible=s.ft>0;foot.scale.y=Math.max(.02,s.ft);pier.visible=s.pr>0;pier.scale.y=Math.max(.02,s.pr*17.4);
  deck.visible=s.dk>0;deck.position.y=(1-K.pop(s.dk))*30;crane.visible=!!s.cr;pipe.visible=s.mix>0;pipe.position.set(0,13,-3);
  blobs.forEach(b=>{b.visible=s.mix>0;const q=(b.r[0]+t*.55)%1;const f=Math.max(0,q-.35)/.65;b.position.set(f*f*26+(b.r[1]-.5)*(1+f*3),q<.35?13-q*24:4.6-f*3+(b.r[2]-.5)*4*f,-3+(b.r[1]-.5)*(1+f*4))});
  streaks.forEach(b=>{b.position.x=((b.o+t*13)%90)-45;b.visible=!cut||Math.abs(b.position.x)>12});men.visible=!!s.men;
  jet.visible=!!s.jet;jet.children.forEach((b,i)=>{const q=((i/14+t*1.1)%1);b.position.set(6.5+q*8,17+q*3.5-q*q*9,-6);b.scale.setScalar(.6+q*.7)});
}
export function frame(K,i,u,t){const{seg,lerp,move:C,pop}=K;K.mark=null;
  // the river in front of the dam is cut away (water block face z=2), front sheets sink so we look inside
  if(i==0){pose(K,t,{pr:1,ft:1,dk:1,cr:0});C([-34,22,62],[0,13,-6],[-13,7,40],[0,8,-6],K.ease(u))}
  if(i==1){pose(K,t,{mix:1});C([-9,13,36],[3,8,-3],[-3,8,30],[6,6,-3],K.ease(u));if(u>.72)K.mark=['x',pop((u-.72)*8)]}
  if(i==2){pose(K,t,{sh:lerp(.04,.62,u),ham:1});C([-26,24,46],[-2,10,-6],[-16,19,38],[0,9,-6],K.ease(u))}
  if(i==3){pose(K,t,{sh:lerp(.62,1,seg(u,0,.5)),ham:1});C([-16,19,38],[0,9,-6],[-10,42,22],[0,8,-6],seg(u,.3,1))}
  if(i==4){const d=lerp(WL,.1,seg(u,.12,.85));pose(K,t,{sh:1,inn:d,jet:u<.88,cut:seg(u,0,.12)});C([-14,30,32],[0,7,-6],[-6,20,29],[0,5,-6],K.ease(u));if(u>.85)K.mark=['v',pop((u-.85)*9)]}
  if(i==5){pose(K,t,{sh:1,inn:0,cut:1,br:seg(u,.5,.8),men:1});C([-6,20,29],[0,5,-6],[7,17,28],[0,5.5,-6],u)}
  if(i==6){pose(K,t,{sh:1,inn:0,cut:1,br:1,men:1,rb:seg(u,.02,.4),ft:seg(u,.5,.95)});C([7,17,28],[0,4,-6],[9,13,22],[0,3.5,-6],u)}
  if(i==7){pose(K,t,{sh:1,inn:0,cut:1,br:1,rb:1,ft:1,pr:lerp(.03,1,seg(u,.02,.9))});C([9,13,24],[0,4,-6],[-14,22,44],[0,11,-6],K.ease(u))}
  if(i==8){pose(K,t,{sh:1,inn:lerp(0,WL,seg(u,0,.3)),cut:1-seg(u,0,.25),ft:1,pr:1,up:seg(u,.35,.8)*1.4});C([-14,22,44],[0,11,-6],[-20,18,50],[0,10,-6],K.ease(u));if(u>.85)K.mark=['v',pop((u-.85)*9)]}
  if(i==9){pose(K,t,{pr:1,ft:1,dk:seg(u,0,.25),cr:0});C([-20,18,50],[0,11,-6],[-34,22,62],[0,13,-6],K.ease(u))}
}
