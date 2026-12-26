scene.js is an ES module: `export function build(K)` makes all objects once; `export function frame(K,i,u,t)` is called for every frame (i = scene index, u = 0..1 progress inside the scene, t = seconds) and must set EVERYTHING visible for that scene (positions, .visible, camera), because frames are rendered out of order.
Units are metres-like; y is up; the camera looks from +z. Portrait 9:16 picture: only a NARROW width is visible (half width = 0.19 x distance, half height = 0.34 x distance). Subjects must be tall or centred. Captions cover y = 68..76 % from the top, so keep the action in the upper 60 %.
K members:
box(w,h,d,color,x,y,z) centre based | cyl(rBottom,rTop,h,color,x,y,z,{n:20}) axis y, centre based | ball(r,color,x,y,z) | bars([[[x,y,z],[x,y,z]],...],thickness,color) sticks between points
lattice(w,h,n,barWidth,color,open) steel mast rising from y=0 | group(...meshes) | at(obj,x,y,z) sets position and returns obj | man(color) 2.1 high worker standing at y=0 | cloud(scale)
ground(w,d,depth,zc,topColor,soilColor) earth block cut open at z=zc, top at y=0 | water(w,h,d,zc) see-through water block from y=0 to h cut at z=zc (scale.y sets the level)
mesh(geometry,color) for any K.THREE geometry (ExtrudeGeometry, LatheGeometry, TorusGeometry...) | see-through: last argument {a:.4} on box/cyl/mesh
Geometry offsets in box/cyl/ball are baked in; animate with .position/.rotation/.scale of the returned mesh or a group. Add everything to K.scene with K.scene.add(...).
K.move(camPos0,target0,camPos1,target1,k) sets the camera, call it once in every frame; good distances 12-60.
K.seg(u,a,b) eased 0..1 between a and b | K.lerp K.ease K.cl(x,0,1) K.pop(x) springy 0..1 (never scale by 0, use Math.max(.01,..)) | K.rnd() seeded random, only in build
K.mark=null at the start of frame; K.mark=['x',K.pop((u-.75)*8)] red cross or ['v',..] green tick when a sentence is about failure or success.
Colours: hex strings, bright flat palette (#f5b52a yellow, #e2553d red, #3f8fc4 blue, #6aa35a green, #c9ced6 steel, #33343d dark, #f3d9a4 cream). Ink outlines and shading are automatic. Cut machines open (leave out the front half, z>0) so viewers see the inside. Use arrows, moving balls for flow, real motion in every scene.
Forbidden: import, fetch, document, window, eval, Function, Math.random, Date.
Full circles: absarc(0,0,r,0,Math.PI*2), never more than 2*PI.
