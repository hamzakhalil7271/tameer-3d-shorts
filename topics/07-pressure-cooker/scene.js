let potGroup, potBack, potFront, potInner, potBase, potHandle, sideHandle;
let lidGroup, lidDome, gasket, lidRim, lidHandle;
let ventPipe, whistle, safetyValve, safetyPlug, safetyLockPin;
let waterMesh, foodPlug, foodItems = [];
let steamInside = [], steamJetWhistle = [], steamJetSafety = [];
let flames = [], chef, clouds = [];

export function build(K) {
  const { THREE, scene, box, cyl, ball, bars, group, at, man, cloud, rnd, mesh } = K;

  // Kitchen background
  scene.add(box(80, 2, 40, '#d9c08c', 0, -1, -5)); // Countertop
  scene.add(box(80, 50, 2, '#f3d9a4', 0, 24, -20)); // Wall

  // Kitchen window
  scene.add(box(14, 18, 0.5, '#33343d', -18, 24, -19.5));
  scene.add(box(13, 17, 0.2, '#8fd0e4', -18, 24, -19.4)); // glassPane window

  for (let i = 0; i < 4; i++) {
    const c = cloud(1.2 + rnd() * 0.5);
    c.position.set(-25 + i * 12, 26 + (i % 2) * 4, -25);
    scene.add(c);
    clouds.push(c);
  }

  // Stove Burner
  const stove = group(
    box(14, 0.6, 14, '#5b6472', 0, 0.3, 0),
    cyl(4, 4, 0.3, '#33343d', 0, 0.65, 0, { n: 20 }),
    cyl(2.5, 2.5, 0.35, '#23242a', 0, 0.7, 0, { n: 16 })
  );
  // Stove Grate bars
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const gb = box(3.2, 0.25, 0.4, '#1a1a1a', Math.cos(ang) * 2.2, 0.85, Math.sin(ang) * 2.2);
    gb.rotation.y = -ang;
    stove.add(gb);
  }
  scene.add(stove);

  // Flame cones
  for (let i = 0; i < 12; i++) {
    const ang = (i * Math.PI) / 6;
    const fl = group(
      cyl(0.3, 0.05, 0.7, i % 2 ? '#f5b52a' : '#e2553d', Math.cos(ang) * 2.1, 1.1, Math.sin(ang) * 2.1, { n: 8 }),
      ball(0.2, '#f5b52a', Math.cos(ang) * 2.1, 1.4, Math.sin(ang) * 2.1)
    );
    scene.add(fl);
    flames.push(fl);
  }

  // --- COOKER ASSEMBLY (potGroup) ---
  potGroup = group();

  // Cooker pot main body
  potBase = cyl(4.1, 4.1, 0.6, '#4a5160', 0, 1.3, 0, { n: 24 });
  potBack = cyl(4.0, 3.8, 6.2, '#c9ced6', 0, 4.6, -0.4, { n: 24 });
  potInner = cyl(3.6, 3.5, 6.0, '#33343d', 0, 4.6, -0.2, { n: 24 });
  potFront = cyl(4.0, 3.8, 6.2, '#e9eef2', 0, 4.6, 0.4, { n: 24 });

  // Pot side handles
  potHandle = group(
    box(1.2, 0.7, 0.8, '#aeb5c0', 3.2, 6.8, 0),
    box(3.2, 0.6, 0.8, '#2a2b33', 5.2, 6.8, 0)
  );
  sideHandle = group(
    box(1.0, 0.5, 0.7, '#aeb5c0', -3.2, 6.8, 0),
    box(1.4, 0.6, 1.1, '#2a2b33', -4.2, 6.8, 0)
  );

  potGroup.add(potBase, potBack, potInner, potFront, potHandle, sideHandle);

  // Water inside pot
  waterMesh = cyl(3.5, 3.5, 2.2, '#3f8fc4', 0, 2.7, 0, { n: 24 });
  potGroup.add(waterMesh);

  // Food items in liquid
  for (let i = 0; i < 14; i++) {
    const color = i % 3 === 0 ? '#6aa35a' : i % 3 === 1 ? '#e2553d' : '#f5b52a';
    const f = i % 3 === 0 ? ball(0.22, color) : box(0.35, 0.35, 0.35, color);
    f.r = [rnd(), rnd(), rnd()];
    potGroup.add(f);
    foodItems.push(f);
  }

  // Blocking food chunk
  foodPlug = group(
    box(0.5, 0.5, 0.5, '#e2553d', 0, 0, 0),
    ball(0.3, '#f5b52a', 0.2, 0.2, 0.1)
  );
  potGroup.add(foodPlug);

  // Inside steam floating particles
  for (let i = 0; i < 40; i++) {
    const s = ball(0.18 + rnd() * 0.18, '#ffffff');
    s.r = [rnd(), rnd(), rnd()];
    potGroup.add(s);
    steamInside.push(s);
  }

  // --- LID ASSEMBLY ---
  lidGroup = group();
  lidRim = cyl(4.15, 4.15, 0.3, '#aeb5c0', 0, 7.8, 0, { n: 24 });
  gasket = cyl(4.0, 4.0, 0.35, '#23242a', 0, 7.55, 0, { n: 24 });
  lidDome = cyl(4.1, 0.9, 2.0, '#d9e1e8', 0, 8.8, 0, { n: 24 });

  lidHandle = group(
    box(1.2, 0.7, 0.8, '#aeb5c0', 3.2, 8.4, 0),
    box(3.2, 0.6, 0.8, '#2a2b33', 5.2, 8.4, 0)
  );

  // Vent Pipe center top
  ventPipe = group(
    cyl(0.32, 0.32, 1.4, '#c9ced6', 0, 10.4, 0, { n: 16 }),
    cyl(0.14, 0.14, 1.5, '#1a1a1a', 0, 10.4, 0, { n: 12 })
  );

  // Whistle Weight Valve
  whistle = group(
    cyl(0.85, 0.85, 1.1, '#f5b52a', 0, 0.55, 0, { n: 16 }),
    cyl(0.5, 0.5, 0.5, '#2a2b33', 0, 1.35, 0, { n: 16 }),
    cyl(0.2, 0.2, 0.4, '#e2553d', 0, 1.7, 0)
  );
  whistle.position.set(0, 10.2, 0);

  // Secondary Safety Valve (left side of lid)
  safetyValve = group(
    cyl(0.55, 0.55, 0.35, '#aeb5c0', -1.8, 9.4, 0, { n: 6 }),
    cyl(0.15, 0.15, 0.5, '#1a1a1a', -1.8, 9.4, 0)
  );
  safetyPlug = cyl(0.28, 0.28, 0.4, '#e2553d', -1.8, 9.45, 0);

  // Safety Lock Piston (right side near handle)
  safetyLockPin = group(
    cyl(0.26, 0.26, 0.2, '#23242a', 2.8, 7.5, 0),
    cyl(0.16, 0.16, 1.0, '#e2553d', 2.8, 7.9, 0)
  );

  lidGroup.add(lidRim, gasket, lidDome, lidHandle, ventPipe, whistle, safetyValve, safetyPlug, safetyLockPin);
  potGroup.add(lidGroup);
  scene.add(potGroup);

  // Whistle steam spray particles
  for (let i = 0; i < 30; i++) {
    const sp = ball(0.2 + rnd() * 0.25, '#ffffff');
    sp.r = [rnd(), rnd(), rnd()];
    scene.add(sp);
    steamJetWhistle.push(sp);
  }

  // Safety valve steam spray particles
  for (let i = 0; i < 25; i++) {
    const sp = ball(0.18 + rnd() * 0.2, '#ffffff');
    sp.r = [rnd(), rnd(), rnd()];
    scene.add(sp);
    steamJetSafety.push(sp);
  }

  // Chef character
  chef = man('#3f8fc4');
  at(chef, 8, 0, -2);
  scene.add(chef);
}

export function frame(K, i, u, t) {
  const { seg, lerp, pop, ease, move: C } = K;
  K.mark = null;
  const e = ease(u);

  // Background cloud animation
  clouds.forEach((c, idx) => {
    c.position.x = -25 + idx * 12 + ((t * 0.4 + idx * 3) % 8);
  });

  // Default states
  potGroup.position.set(0, 0, 0);
  potGroup.scale.set(1, 1, 1);
  potFront.visible = true;
  waterMesh.visible = true;
  foodPlug.visible = false;
  whistle.position.set(0, 10.2, 0);
  whistle.rotation.set(0, 0, 0);
  safetyPlug.position.set(-1.8, 9.45, 0);
  safetyLockPin.position.set(0, 0, 0);
  lidGroup.rotation.y = 0;

  // Flame animation
  flames.forEach((fl, idx) => {
    const s = 0.7 + Math.sin(t * 12 + idx) * 0.3;
    fl.scale.set(s, s, s);
    fl.visible = true;
  });

  // Food inside liquid animation
  foodItems.forEach((f, idx) => {
    const fy = 2.0 + Math.sin(t * 3 + f.r[0] * 10) * 0.5;
    const fx = Math.cos(t * 2 + f.r[1] * 10) * 2.2;
    const fz = Math.sin(t * 2 + f.r[2] * 10) * 1.5 - 0.5;
    f.position.set(fx, fy, fz);
  });

  // Inside steam loop
  steamInside.forEach((s, idx) => {
    const q = (s.r[0] + t * 0.6) % 1;
    s.position.set((s.r[1] - 0.5) * 5.5, 3.5 + q * 5.2, (s.r[2] - 0.5) * 3.0 - 0.5);
    s.visible = !potFront.visible;
  });

  // Steam jets default hidden
  steamJetWhistle.forEach((sp) => (sp.visible = false));
  steamJetSafety.forEach((sp) => (sp.visible = false));

  // --- SCENE SEQUENCES ---

  // Scene 0: Introduction to pressure cooker on stove (Wide established shot)
  if (i === 0) {
    whistle.position.y = 10.2 + Math.sin(t * 15) * 0.02;
    steamJetWhistle.forEach((sp, idx) => {
      const q = (sp.r[0] + t * 1.2) % 1;
      sp.visible = true;
      sp.position.set(Math.sin(idx) * q * 0.6, 11.8 + q * 1.5, Math.cos(idx) * q * 0.6);
      sp.scale.setScalar(0.4 + q * 0.6);
    });
    C([-16, 12, 34], [0, 5.5, 0], [-12, 10, 26], [0, 5.5, 0], e);
  }

  // Scene 1: Inside cut-away showing water boiling & steam buildup (Wider medium shot)
  if (i === 1) {
    potFront.visible = false;
    waterMesh.scale.y = 1 + Math.sin(t * 8) * 0.05;
    C([-12, 8, 24], [0, 5, 0], [-10, 7.5, 20], [0, 5, 0], e);
  }

  // Scene 2: Danger! Overpressure if steam cannot escape (Tension wide view)
  if (i === 2) {
    potFront.visible = true;
    const shake = Math.sin(t * 40) * 0.08 * seg(u, 0.2, 1);
    const bulge = 1 + Math.sin(t * 25) * 0.04 * seg(u, 0.3, 1);
    potGroup.position.x = shake;
    potGroup.scale.set(bulge, 1, bulge);

    if (u > 0.65) K.mark = ['x', pop((u - 0.65) * 8)];
    C([-15, 10, 30], [0, 6, 0], [-13, 9, 26], [0, 6, 0], e);
  }

  // Scene 3: Highlighting the weighted whistle valve (Full lid assembly view)
  if (i === 3) {
    potFront.visible = false;
    whistle.position.y = 10.2;
    C([-8, 14, 22], [0, 8.5, 0], [-6, 12, 18], [0, 8.5, 0], e);
  }

  // Scene 4: Steam pushing the weight valve up (Full assembly view)
  if (i === 4) {
    potFront.visible = false;
    const lift = lerp(10.2, 10.7, seg(u, 0.2, 0.8));
    whistle.position.y = lift;
    if (u > 0.4) {
      steamJetWhistle.forEach((sp, idx) => {
        const q = (sp.r[0] + t * 2.0) % 1;
        sp.visible = true;
        sp.position.set((sp.r[1] - 0.5) * q * 1.2, lift + 0.8 + q * 2.2, (sp.r[2] - 0.5) * q * 1.2);
        sp.scale.setScalar(0.3 + q * 0.7);
      });
    }
    C([-10, 13, 24], [0, 8.8, 0], [-8, 12, 20], [0, 8.8, 0], e);
  }

  // Scene 5: Whistle dancing & releasing excess pressure (Clear valve & steam capture)
  if (i === 5) {
    potFront.visible = true;
    whistle.position.y = 10.7 + Math.sin(t * 35) * 0.12;
    whistle.rotation.z = Math.sin(t * 25) * 0.1;

    steamJetWhistle.forEach((sp, idx) => {
      const q = (sp.r[0] + t * 2.5) % 1;
      sp.visible = true;
      const ang = idx * 0.4;
      sp.position.set(Math.cos(ang) * q * 2.2, 11.2 + q * 3.5, Math.sin(ang) * q * 2.2);
      sp.scale.setScalar(0.4 + q * 0.8);
    });
    C([-12, 12, 26], [0, 8, 0], [-10, 11, 22], [0, 8, 0], e);
  }

  // Scene 6: Food chunk getting sucked up into vent pipe hole (Wider cutaway view)
  if (i === 6) {
    potFront.visible = false;
    foodPlug.visible = true;
    const plugY = lerp(2.8, 9.4, seg(u, 0.1, 0.75));
    foodPlug.position.set(0, plugY, 0);
    whistle.position.y = 10.2;

    C([-10, 9, 22], [0, 7.5, 0], [-8, 8.5, 18], [0, 7.5, 0], e);
  }

  // Scene 7: Secondary safety valve popping open to save pot (Medium focus on safety valve)
  if (i === 7) {
    potFront.visible = false;
    foodPlug.visible = true;
    foodPlug.position.set(0, 9.4, 0);

    const popOpen = seg(u, 0.35, 0.6);
    safetyPlug.position.set(-1.8, 9.45 + popOpen * 0.6, 0);

    if (u > 0.4) {
      steamJetSafety.forEach((sp, idx) => {
        const q = (sp.r[0] + t * 2.8) % 1;
        sp.visible = true;
        sp.position.set(-1.8 - q * 2.5, 9.8 + q * 3.0, (sp.r[1] - 0.5) * q * 1.5);
        sp.scale.setScalar(0.3 + q * 0.7);
      });
    }

    if (u > 0.7) K.mark = ['v', pop((u - 0.7) * 8)];
    C([-12, 11, 24], [-1.8, 8.5, 0], [-10, 10, 20], [-1.8, 8.5, 0], e);
  }

  // Scene 8: Safety lock pin popping up into handle under pressure (Clearly framed lock)
  if (i === 8) {
    potFront.visible = true;
    const pinRise = lerp(0, 0.5, seg(u, 0.2, 0.7));
    safetyLockPin.position.set(0, pinRise, 0);

    const tryTurn = Math.sin(t * 12) * 0.04 * (1 - seg(u, 0.5, 0.8));
    lidGroup.rotation.y = tryTurn;

    C([12, 10, 24], [2.8, 7.5, 0], [10, 9, 20], [2.8, 7.5, 0], e);
  }

  // Scene 9: Summary & Question scene with chef (Clean fully visible establishing shot)
  if (i === 9) {
    potFront.visible = true;
    whistle.position.y = 10.3 + Math.sin(t * 18) * 0.04;

    steamJetWhistle.forEach((sp, idx) => {
      const q = (sp.r[0] + t * 1.5) % 1;
      sp.visible = true;
      sp.position.set((sp.r[1] - 0.5) * q * 1.0, 11.5 + q * 2.0, (sp.r[2] - 0.5) * q * 1.0);
      sp.scale.setScalar(0.3 + q * 0.5);
    });

    chef.rotation.y = Math.sin(t * 3) * 0.2 - 0.3;
    C([-16, 12, 34], [0, 5, 0], [-13, 10, 26], [0, 5, 0], e);
  }
}
