// Tameer 3D drawing kit: ink-outline cartoon 3D. A topic exports {build(K), frame(K,i,u,t)}.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export const W=1080,H=1920;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), ease=x=>{x=cl(x);return x*x*(3-2*x)}, lerp=(a,b,u)=>a+(b-a)*u;
const seg=(u,a,b)=>ease((u-a)/(b-a)), pop=x=>{x=cl(x);return x<=0?0:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)};
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
export function makeKit(){
  const canvas=document.createElement('canvas'); const r=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
  r.setSize(W,H,false); r.shadowMap.enabled=true; r.shadowMap.type=THREE.PCFShadowMap; r.outputColorSpace=THREE.LinearSRGBColorSpace;
  const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(38,W/H,1,900);
  const sun=new THREE.DirectionalLight(0xfff1d8,2.3); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.bias=-.0006; sun.shadow.normalBias=.08; scene.add(sun,sun.target);
  scene.add(new THREE.HemisphereLight(0xeaf5ff,0xcdb89a,2.0));
  const grad=new THREE.DataTexture(new Uint8Array([150,150,150,255,205,205,205,255,255,255,255,255]),3,1); grad.minFilter=grad.magFilter=THREE.NearestFilter; grad.needsUpdate=true;
  const mats={};
  const M=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]??=new THREE.MeshToonMaterial({color:new THREE.Color(c).convertLinearToSRGB(),gradientMap:grad,transparent:!!o.a,opacity:o.a||1,depthWrite:!o.a,side:o.a?THREE.DoubleSide:THREE.FrontSide})};
  const mesh=(g,c,o={})=>{const m=new THREE.Mesh(g,M(c,o));m.castShadow=!o.a;m.receiveShadow=true;if(o.a&&!o.ink)m.layers.set(1);return m};
  const at=(m,x=0,y=0,z=0)=>{m.position.set(x,y,z);return m};
  const boxG=(w,h,d,x=0,y=0,z=0)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z);
  const barG=(a,b,w)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),L=A.distanceTo(B);const g=new THREE.BoxGeometry(w,w,L);const o=new THREE.Object3D();o.position.copy(A).add(B).multiplyScalar(.5);o.lookAt(B);o.updateMatrix();return g.applyMatrix4(o.matrix)};
  const box=(w,h,d,c,x=0,y=0,z=0,o={})=>mesh(boxG(w,h,d,x,y,z),c,o);            // y = centre
  const cyl=(r1,r2,h,c,x=0,y=0,z=0,o={})=>mesh(new THREE.CylinderGeometry(r2,r1,h,o.n||20).translate(x,y,z),c,o);
  const ball=(r0,c,x=0,y=0,z=0)=>mesh(new THREE.SphereGeometry(r0,18,12).translate(x,y,z),c);
  const bars=(list,w,c)=>mesh(mergeGeometries(list.map(([a,b,q])=>barG(a,b,q||w))),c);
  // square lattice along +y
  const latticeL=(w,h,n,open=0)=>{const L=[],s=w/2,d=h/n,P=[[-s,-s],[s,-s],[s,s],[-s,s]];for(let i=0;i<4;i++){const[a,b]=P[i],[e,f]=P[(i+1)%4];L.push([[a,0,b],[a,h,b],w*.09]);if(open&&i==open-1)continue;for(let k=0;k<n;k++){const y=k*d;L.push([[a,y,b],[e,y,f]]);L.push(k%2?[[a,y,b],[e,y+d,f]]:[[e,y,f],[a,y+d,b]])}L.push([[a,h,b],[e,h,f]])}return L};
  const lattice=(w,h,n,bw,c,open=0)=>bars(latticeL(w,h,n,open),bw,c);
  const group=(...m)=>{const g=new THREE.Group();if(m.length)g.add(...m);return g};
  const man=(c='#f28c28')=>group(box(.5,.8,.35,'#3b5b8c',0,.4,0),box(.65,.75,.42,c,0,1.15,0),ball(.27,'#e8b48c',0,1.78,0),cyl(.33,.3,.2,'#fff3d0',0,1.98,0));
  const cloud=(s=1)=>{const g=group(ball(3*s,'#ffffff',0,0,0),ball(2.3*s,'#ffffff',3*s,-.5*s,0),ball(2.1*s,'#ffffff',-3*s,-.6*s,0));g.scale.y=.6;g.traverse(o=>o.castShadow=false);return g};
  // cut-open ground block with pebbles; cut face at z=zc
  const ground=(w,d,depth,zc,top='#a9c47a',soil='#9a6238')=>{const g=group(box(w,.8,d,top,0,-.4,zc-d/2),box(w,.7,d,'#c08a52',0,-1.15,zc-d/2),box(w,depth-1.5,d,soil,0,-1.5-(depth-1.5)/2,zc-d/2));
    const L=[];for(let i=0;i<w*depth*.12;i++){const s=.15+rnd()*.35;L.push(new THREE.IcosahedronGeometry(s,0).translate((rnd()-.5)*w,-2-rnd()*(depth-2.6),zc))}g.add(mesh(mergeGeometries(L),'#c9a67c'));return g};
  scene.background=null;
  // passes
  const T=()=>new THREE.WebGLRenderTarget(W,H,{samples:4,type:THREE.HalfFloatType}); const rc=T(); const rn=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter}); rn.depthTexture=new THREE.DepthTexture(W,H,THREE.FloatType);
  const nm=new THREE.MeshNormalMaterial({side:THREE.DoubleSide});
  const fs=new THREE.ShaderMaterial({uniforms:{c:{value:rc.texture},n:{value:rn.texture},d:{value:rn.depthTexture},px:{value:new THREE.Vector2(1/W,1/H)},near:{value:1},far:{value:900},s1:{value:new THREE.Color('#8fcbe8').convertLinearToSRGB()},s2:{value:new THREE.Color('#fbf1dc').convertLinearToSRGB()}},
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`varying vec2 v;uniform sampler2D c,n,d;uniform vec2 px;uniform float near,far;uniform vec3 s1,s2;
   float Z(vec2 p){float z=texture2D(d,p).x*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
   float hash(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
   float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
   float E(vec2 p){float z=Z(p);vec3 a=texture2D(n,p).xyz;float e=0.,m=0.;vec2 o[4];o[0]=vec2(1.2,0);o[1]=vec2(-1.2,0);o[2]=vec2(0,1.2);o[3]=vec2(0,-1.2);
     float zs=0.;for(int i=0;i<4;i++){vec2 q=p+o[i]*px;float zz=Z(q);zs+=zz;m=max(m,length(a-texture2D(n,q).xyz));}
     float lap=abs(zs-4.*z)/z; e=max(smoothstep(.012,.05,lap),smoothstep(.25,.7,m));return e*(1.-smoothstep(140.,420.,z)*.75);}
   void main(){vec4 k=texture2D(c,v);vec3 sky=mix(s2,s1,smoothstep(.15,.95,v.y));vec3 col=mix(sky,k.rgb/max(k.a,.001),k.a);
     float e=(E(v+px*vec2(.33,.2))+E(v+px*vec2(-.33,.2))+E(v+px*vec2(0.,-.4)))/3.;
     float z=Z(v);col=mix(col,sky,smoothstep(120.,520.,z)*.75*step(z,880.));
     col=mix(col,vec3(.13,.12,.18),e*.88);
     float w=ns(v*vec2(9.,16.)*3.)*.5+ns(v*vec2(9.,16.)*90.)*.5;col*=.95+.09*w;
     vec2 q=v-.5;col*=1.-dot(q,q)*.32;gl_FragColor=vec4(col,1.);}`});
  const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);qs.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),fs));
  const look=(p,t,fov=38)=>{cam.position.set(...p);cam.lookAt(...t);cam.fov=fov;cam.updateProjectionMatrix();sun.target.position.set(...t);sun.position.set(t[0]+45,t[1]+75,t[2]+55);const R=Math.min(70,cam.position.distanceTo(sun.target.position)*.8);const s=sun.shadow.camera;s.left=-R;s.right=R;s.top=R;s.bottom=-R;s.near=1;s.far=260;s.updateProjectionMatrix()};
  const render=()=>{r.setClearColor(0,0);cam.layers.set(0);scene.overrideMaterial=nm;r.shadowMap.autoUpdate=false;r.setRenderTarget(rn);r.clear();r.render(scene,cam);scene.overrideMaterial=null;r.shadowMap.autoUpdate=true;cam.layers.enable(1);r.setRenderTarget(rc);r.clear();r.render(scene,cam);r.setRenderTarget(null);r.render(qs,qc)};
  const mx=(a,b,u)=>a.map((x,i)=>lerp(x,b[i],u)), move=(p0,t0,p1,t1,k,fov)=>look(mx(p0,p1,k),mx(t0,t1,k),fov);
  // water block with cut face at z=zc: returns group, set .scale.y for level
  const water=(w,h,d,zc,c='#4fb3d9')=>{const g=group(box(w,h,d,c,0,h/2,zc-d/2,{a:.42}),box(w,.12,d,'#aee2f3',0,h,zc-d/2,{a:.6}));return g};
  return {THREE,move,water,scene,cam,canvas,M,mesh,at,box,cyl,ball,bars,boxG,barG,lattice,group,man,cloud,ground,look,render,rnd,cl,ease,lerp,seg,pop,mark:null};
}
