// Escalator Mechanism Explainer
const STEP_COUNT = 22;
let truss, trackYellow, trackBlue, combLower, combUpper, motorGroup, sprockets = [];
let steps = [], stackBox, stackSteps = [], sparks = [], rider, tripper;
let trackGlowYellow, trackGlowBlue, driveChain;

function getStepPose(dist, failMode = 0) {
  const L_top = 17.0;
  const L_arc = Math.PI * 0.9;
  const L_total = 2 * L_top + 2 * L_arc;
  const d = ((dist % L_total) + L_total) % L_total;

  let xf = 0, yf = 0, xr = 0, yr = 0;

  if (d < L_top) {
    const x = -8.5 + d;
    xf = x;
    if (x < -4.0) {
      yf = 0.6;
      yr = failMode ? 1.25 : 0.6;
      xr = x - 0.7;
    } else if (x <= 4.0) {
      const t = (x + 4.0) / 8.0;
      yf = 0.6 + t * 4.8;
      xr = x - 0.7;
      yr = failMode ? yf + 0.5 : yf;
    } else {
      yf = 5.4;
      yr = 5.4;
      xr = x - 0.7;
    }
  } else if (d < L_top + L_arc) {
    const a = ((d - L_top) / L_arc) * Math.PI;
    xf = 8.5 + Math.sin(a) * 0.9;
    yf = 4.5 + Math.cos(a) * 0.9;
    xr = 8.5 + Math.sin(a - 0.35) * 0.9;
    yr = 4.5 + Math.cos(a - 0.35) * 0.9;
  } else if (d < 2 * L_top + L_arc) {
    const dRet = d - (L_top + L_arc);
    const x = 8.5 - dRet;
    xf = x;
    if (x > 4.0) {
      yf = 3.6;
      yr = 3.6;
      xr = x + 0.7;
    } else if (x >= -4.0) {
      const t = (4.0 - x) / 8.0;
      yf = 3.6 - t * 4.4;
      yr = yf;
      xr = x + 0.7;
    } else {
      yf = -0.8;
      yr = -0.8;
      xr = x + 0.7;
    }
  } else {
    const a = ((d - (2 * L_top + L_arc)) / L_arc) * Math.PI;
    xf = -8.5 - Math.sin(a) * 0.9;
    yf = -0.1 - Math.cos(a) * 0.9;
    xr = -8.5 - Math.sin(a - 0.35) * 0.9;
    yr = -0.1 - Math.cos(a - 0.35) * 0.9;
  }

  const dx = xr - xf;
  const dy = yr - yf;
  const rotZ = Math.atan2(dy, dx);

  return { xf, yf, xr, yr, rotZ };
}

export function build(K) {
  const { THREE, scene, box, cyl, ball, bars, group, at, man, ground, mesh } = K;

  scene.add(ground(140, 80, 4, 0, '#e8e2d3', '#a39887'));

  const wall = group(
    box(70, 22, 0.6, '#f3eee2', 0, 8.5, -12),
    box(36, 0.5, 20, '#d8d0c0', 14, 5.4, -9)
  );
  for (let px = -24; px <= 24; px += 12) {
    wall.add(cyl(0.5, 0.5, 18, '#e5decb', px, 8.5, -11.4));
  }
  wall.add(box(9, 2.4, 0.2, '#3f8fc4', -14, 12.5, -11.5));
  wall.add(box(11, 2.4, 0.2, '#e2553d', 2, 12.5, -11.5));
  wall.add(box(9, 2.4, 0.2, '#f5b52a', 16, 12.5, -11.5));
  scene.add(wall);

  truss = group();
  truss.add(box(22, 9, 0.15, '#33343d', 0, 2.3, -1.6));

  const tb = [];
  for (let i = 0; i < 9; i++) {
    const x0 = -8.5 + i * 1.9;
    const y0 = i < 2 ? -0.2 : (i > 6 ? 4.6 : -0.2 + (i - 2) * 0.96);
    tb.push([[x0, y0, -1.5], [x0 + 1.9, y0 + (i >= 2 && i <= 5 ? 0.96 : 0), -1.5]]);
    tb.push([[x0, y0, -1.5], [x0 + 1.9, y0 - 1.1, -1.5]]);
    tb.push([[x0, y0 - 1.1, -1.5], [x0 + 1.9, y0 - 1.1, -1.5]]);
  }
  truss.add(bars(tb, 0.1, '#6b7482'));

  truss.add(box(18, 2.0, 0.05, '#8fd0e4', 0, 3.8, -1.55, { a: 0.35 }));
  const hrPts = [
    [[-9.5, 1.6, -1.55], [-4.0, 1.6, -1.55]],
    [[-4.0, 1.6, -1.55], [4.0, 6.4, -1.55]],
    [[4.0, 6.4, -1.55], [9.5, 6.4, -1.55]]
  ];
  truss.add(bars(hrPts, 0.16, '#222328'));
  scene.add(truss);

  combLower = group(
    box(1.6, 0.1, 2.0, '#f5b52a', -8.5, 0.65, -0.6),
    box(0.2, 0.12, 2.0, '#33343d', -7.7, 0.66, -0.6)
  );
  combUpper = group(
    box(1.6, 0.1, 2.0, '#f5b52a', 8.5, 5.45, -0.6),
    box(0.2, 0.12, 2.0, '#33343d', 7.7, 5.46, -0.6)
  );
  scene.add(combLower, combUpper);

  trackYellow = bars([
    [[-9.5, 0.6, -1.2], [-4.0, 0.6, -1.2]],
    [[-4.0, 0.6, -1.2], [4.0, 5.4, -1.2]],
    [[4.0, 5.4, -1.2], [9.5, 5.4, -1.2]],
    [[9.5, 3.6, -1.2], [4.0, 3.6, -1.2]],
    [[4.0, 3.6, -1.2], [-4.0, -0.8, -1.2]],
    [[-4.0, -0.8, -1.2], [-9.5, -0.8, -1.2]]
  ], 0.1, '#f5b52a');

  trackBlue = bars([
    [[-9.5, 0.6, -1.35], [-4.7, 0.6, -1.35]],
    [[-4.7, 0.6, -1.35], [3.3, 5.4, -1.35]],
    [[3.3, 5.4, -1.35], [9.5, 5.4, -1.35]],
    [[9.5, 3.6, -1.35], [4.0, 3.6, -1.35]],
    [[4.0, 3.6, -1.35], [-4.0, -0.8, -1.35]],
    [[-4.0, -0.8, -1.35], [-9.5, -0.8, -1.35]]
  ], 0.1, '#3f8fc4');
  scene.add(trackYellow, trackBlue);

  trackGlowYellow = bars([
    [[-9.5, 0.6, -0.55], [-4.0, 0.6, -0.55]],
    [[-4.0, 0.6, -0.55], [4.0, 5.4, -0.55]],
    [[4.0, 5.4, -0.55], [9.5, 5.4, -0.55]],
    [[9.5, 3.6, -0.55], [4.0, 3.6, -0.55]],
    [[4.0, 3.6, -0.55], [-4.0, -0.8, -0.55]],
    [[-4.0, -0.8, -0.55], [-9.5, -0.8, -0.55]]
  ], 0.2, '#ffcc00');

  trackGlowBlue = bars([
    [[-9.5, 0.6, -0.45], [-4.7, 0.6, -0.45]],
    [[-4.7, 0.6, -0.45], [3.3, 5.4, -0.45]],
    [[3.3, 5.4, -0.45], [9.5, 5.4, -0.45]],
    [[9.5, 3.6, -0.45], [4.0, 3.6, -0.45]],
    [[4.0, 3.6, -0.45], [-4.0, -0.8, -0.45]],
    [[-4.0, -0.8, -0.45], [-9.5, -0.8, -0.45]]
  ], 0.2, '#29b6f6');
  scene.add(trackGlowYellow, trackGlowBlue);

  for (let i = 0; i < STEP_COUNT; i++) {
    const st = group();
    const tread = box(0.75, 0.07, 1.5, '#c9ced6', -0.37, 0, 0);
    const yellowEdge = box(0.75, 0.08, 0.06, '#f5b52a', -0.37, 0.005, 0.73);
    const riser = box(0.06, 0.48, 1.46, '#4a5160', 0, -0.24, 0);

    const wf1 = cyl(0.13, 0.13, 0.1, '#f5b52a', 0, 0, -0.8);
    wf1.rotation.x = Math.PI / 2;
    const wf2 = cyl(0.13, 0.13, 0.1, '#f5b52a', 0, 0, 0.8);
    wf2.rotation.x = Math.PI / 2;

    const wr1 = cyl(0.13, 0.13, 0.1, '#3f8fc4', -0.7, -0.48, -0.86);
    wr1.rotation.x = Math.PI / 2;
    const wr2 = cyl(0.13, 0.13, 0.1, '#3f8fc4', -0.7, -0.48, 0.86);
    wr2.rotation.x = Math.PI / 2;

    const arm1 = bars([[[0, 0, -0.8], [-0.7, -0.48, -0.86]]], 0.05, '#33343d');
    const arm2 = bars([[[0, 0, 0.8], [-0.7, -0.48, 0.86]]], 0.05, '#33343d');

    st.add(tread, yellowEdge, riser, wf1, wf2, wr1, wr2, arm1, arm2);
    st.wf = [wf1, wf2];
    st.wr = [wr1, wr2];
    scene.add(st);
    steps.push(st);
  }

  motorGroup = group();
  motorGroup.add(box(1.8, 1.4, 1.4, '#33343d', 8.8, 4.5, -1.0));
  const mCyl = cyl(0.6, 0.6, 1.6, '#e2553d', 7.2, 4.5, -1.0);
  mCyl.rotation.z = Math.PI / 2;
  motorGroup.add(mCyl);

  for (const sz of [-0.75, 0.75]) {
    const sp = cyl(0.8, 0.8, 0.14, '#c9ced6', 8.5, 4.5, sz, { n: 16 });
    sp.rotation.x = Math.PI / 2;
    for (let k = 0; k < 10; k++) {
      const tooth = box(0.12, 0.22, 0.12, '#f5b52a', Math.cos(k * 0.628) * 0.8, Math.sin(k * 0.628) * 0.8, 0);
      sp.add(tooth);
    }
    sprockets.push(sp);
    motorGroup.add(sp);
  }

  driveChain = cyl(0.42, 0.42, 0.1, '#f28c28', 7.8, 4.5, -0.75);
  driveChain.rotation.x = Math.PI / 2;
  motorGroup.add(driveChain);
  scene.add(motorGroup);

  stackBox = group();
  const outerBox = box(3.2, 2.4, 2.0, '#e2553d', -8.0, -0.9, -0.6, { a: 0.35 });
  const boxBorder = bars([
    [[-9.6, 0.3, -0.6], [-6.4, 0.3, -0.6]],
    [[-9.6, -2.1, -0.6], [-6.4, -2.1, -0.6]],
    [[-9.6, 0.3, -0.6], [-9.6, -2.1, -0.6]],
    [[-6.4, 0.3, -0.6], [-6.4, -2.1, -0.6]]
  ], 0.08, '#e2553d');
  stackBox.add(outerBox, boxBorder);

  for (let j = 0; j < 6; j++) {
    const sb = box(0.75, 0.3, 1.4, '#a0a7b5', -9.0 + j * 0.4, -1.7 + j * 0.22, -0.6);
    sb.rotation.set(0, 0, j * 0.12);
    stackSteps.push(sb);
    stackBox.add(sb);
  }
  stackBox.visible = false;
  scene.add(stackBox);

  for (let s = 0; s < 12; s++) {
    const spark = ball(0.12, '#ffcc00', -8.0, -0.5, -0.4);
    spark.visible = false;
    scene.add(spark);
    sparks.push(spark);
  }

  tripper = at(man('#2f9e8f'), -9.2, 0.65, -0.6);
  rider = at(man('#e2553d'), 0, 3.0, -0.6);
  scene.add(tripper, rider);
}

function renderEscalator(flowT, failMode = 0, trackHighlight = 0) {
  const L_total = 2 * 17.0 + 2 * Math.PI * 0.9;

  for (let i = 0; i < STEP_COUNT; i++) {
    const st = steps[i];
    const d = (i / STEP_COUNT) * L_total + flowT * 7.5;
    const pose = getStepPose(d, failMode);

    st.position.set(pose.xf, pose.yf, -0.6);
    st.rotation.z = pose.rotZ;
    st.visible = true;

    const wScale = trackHighlight ? 1.5 : 1.0;
    st.wf.forEach(w => w.scale.setScalar(wScale));
    st.wr.forEach(w => w.scale.setScalar(wScale));
  }
}

export function frame(K, i, u, t) {
  const { seg, lerp, pop, ease, move: C } = K;
  K.mark = null;
  const e = ease(u);
  const flowT = t * 0.35;

  stackBox.visible = false;
  sparks.forEach(s => s.visible = false);
  tripper.visible = false;
  rider.visible = true;
  motorGroup.visible = true;
  trackGlowYellow.visible = false;
  trackGlowBlue.visible = false;
  sprockets.forEach(s => s.rotation.z = -t * 3.0);

  // Scene 0: Step trip hazard on landing
  if (i === 0) {
    renderEscalator(flowT, 1, 0);
    tripper.visible = true;
    const px = lerp(-10.2, -8.6, e);
    tripper.position.set(px, 0.65, -0.6);
    tripper.rotation.z = -seg(u, 0.45, 0.85) * 0.7;
    if (u > 0.65) K.mark = ['x', pop((u - 0.65) * 8)];
    C([-6.0, 3.2, 14], [-8.0, 1.1, -0.6], [-5.8, 2.5, 11], [-8.2, 0.9, -0.6], e);
  }

  // Scene 1: Misconception - box collecting stairs under ground
  if (i === 1) {
    renderEscalator(flowT, 0, 0);
    stackBox.visible = true;
    stackBox.scale.setScalar(lerp(0.3, 1.0, seg(u, 0.1, 0.6)));
    C([-6.0, 1.8, 16], [-8.0, -0.8, -0.6], [-5.5, 1.2, 14], [-8.0, -0.9, -0.6], e);
  }

  // Scene 2: Box jamming & machine breaking
  if (i === 2) {
    renderEscalator(flowT * 0.2, 0, 0);
    stackBox.visible = true;
    stackSteps.forEach((sb, idx) => {
      sb.rotation.z = Math.sin(t * 12 + idx) * 0.35;
      sb.position.y = -1.7 + idx * 0.2 + Math.cos(t * 14 + idx) * 0.04;
    });
    sparks.forEach((sp, idx) => {
      sp.visible = true;
      const p = (t * 5 + idx * 0.25) % 1.0;
      sp.position.set(-8.0 + (idx % 3 - 1) * 0.6 * p, -0.5 + p * 1.0, -0.4 + (idx % 2) * 0.3);
      sp.scale.setScalar(1.0 - p);
    });
    if (u > 0.45) K.mark = ['x', pop((u - 0.45) * 8)];
    const shake = Math.sin(t * 35) * 0.05 * seg(u, 0.1, 0.85);
    C([-5.5 + shake, 1.2, 14], [-8.0, -0.9, -0.6], [-5.0 + shake, 0.6, 11], [-8.0, -0.9, -0.6], e);
  }

  // Scene 3: Escalator continuous loop overview
  if (i === 3) {
    renderEscalator(flowT, 0, 0);
    const rx = lerp(-3.0, 3.0, u);
    rider.position.set(rx, 0.6 + (rx + 4.0) * 0.6, -0.6);
    C([0, 4.0, 22], [0, 2.3, -0.6], [0, 3.5, 18], [0, 2.3, -0.6], e);
  }

  // Scene 4: Extreme Close-up of Dual Tracks (Yellow front, Blue rear)
  if (i === 4) {
    renderEscalator(flowT, 0, 1);
    rider.visible = false;
    trackGlowYellow.visible = true;
    trackGlowBlue.visible = true;
    C([0, 3.5, 15], [0, 2.5, -0.6], [0.5, 3.0, 13], [0.5, 2.5, -0.6], e);
  }

  // Scene 5: Landing transition - Tracks merge, step flattens!
  if (i === 5) {
    renderEscalator(flowT, 0, 0);
    rider.visible = false;
    if (u > 0.6) K.mark = ['v', pop((u - 0.6) * 8)];
    C([4.5, 6.2, 13], [5.0, 5.2, -0.6], [5.2, 6.0, 11], [5.5, 5.2, -0.6], e);
  }

  // Scene 6: Upper motor & return drive chain
  if (i === 6) {
    renderEscalator(flowT, 0, 0);
    rider.visible = false;
    C([7.5, 6.0, 14], [7.0, 4.5, -0.6], [6.8, 5.2, 11], [6.5, 4.0, -0.6], e);
  }

  // Scene 7: Lower landing transition - Tracks diverge, stairs reform
  if (i === 7) {
    renderEscalator(flowT, 0, 0);
    rider.visible = false;
    C([-4.5, 2.2, 13], [-4.0, 1.2, -0.6], [-3.5, 1.8, 11], [-3.0, 1.4, -0.6], e);
  }

  // Scene 8: Summary overview shot with dual tracks
  if (i === 8) {
    renderEscalator(flowT, 0, 0);
    trackGlowYellow.visible = true;
    trackGlowBlue.visible = true;
    const rx = lerp(-1.0, 4.0, u);
    rider.position.set(rx, 0.6 + (rx + 4.0) * 0.6, -0.6);
    if (u > 0.4) K.mark = ['v', pop((u - 0.4) * 8)];
    C([-1.0, 4.2, 25], [0, 2.8, -0.6], [0.0, 3.8, 21], [0, 2.8, -0.6], seg(u, 0, 0.85));
  }
}
