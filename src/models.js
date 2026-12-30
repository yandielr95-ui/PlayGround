import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { glowTexture, shadowTexture, makeGlowSprite, TAU, clamp } from './util.js';

// ---------------------------------------------------------------- textures
function spiderTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 256);
  g.translate(128, 128);
  g.strokeStyle = '#7ff6ff'; g.fillStyle = '#d8fdff';
  g.shadowColor = '#39e6ff'; g.shadowBlur = 18; g.lineWidth = 11; g.lineCap = 'round';
  // legs
  for (const side of [-1, 1]) {
    const legs = [
      [[10, -20], [52, -62], [78, -46]],
      [[12, -8], [66, -26], [92, -8]],
      [[12, 8], [64, 26], [88, 52]],
      [[10, 20], [46, 58], [70, 88]],
    ];
    for (const [a, b, d] of legs) {
      g.beginPath(); g.moveTo(a[0] * side, a[1]); g.lineTo(b[0] * side, b[1]); g.lineTo(d[0] * side, d[1]); g.stroke();
    }
  }
  g.beginPath(); g.ellipse(0, -34, 18, 26, 0, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(0, 26, 25, 42, 0, 0, TAU); g.fill();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

function wingTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 512);
  const grd = g.createLinearGradient(0, 0, 512, 512);
  grd.addColorStop(0, 'rgba(255,70,170,.75)'); grd.addColorStop(0.5, 'rgba(255,60,200,.38)'); grd.addColorStop(1, 'rgba(70,120,255,.18)');
  g.fillStyle = grd; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(255,235,255,.95)'; g.lineWidth = 7; g.shadowColor = '#ff6ad5'; g.shadowBlur = 10;
  const ox = 20, oy = 250;
  for (let i = 0; i <= 8; i++) {
    const a = -1.25 + (i / 8) * 1.25;
    g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + Math.cos(a) * 620, oy + Math.sin(a) * 620); g.stroke();
  }
  for (let r = 70; r < 520; r += 78) {
    g.beginPath();
    g.arc(ox, oy, r, -1.28, 0.02); g.stroke();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

function cocoonTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); g.clearRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3;
  for (let i = 0; i <= 6; i++) { g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.cos(i / 6 * TAU) * 70, 64 + Math.sin(i / 6 * TAU) * 70); g.stroke(); }
  for (let r = 18; r < 68; r += 15) { g.beginPath(); g.arc(64, 64, r, 0, TAU); g.stroke(); }
  return new THREE.CanvasTexture(c);
}

// ---------------------------------------------------------------- hero
export function createHero() {
  const red = new THREE.MeshStandardMaterial({ color: '#e61e3f', roughness: 0.42, metalness: 0.28, emissive: '#5e0618', emissiveIntensity: 0.55 });
  const blue = new THREE.MeshStandardMaterial({ color: '#163a9e', roughness: 0.45, metalness: 0.35, emissive: '#071447', emissiveIntensity: 0.55 });
  const dark = new THREE.MeshStandardMaterial({ color: '#0c0e24', roughness: 0.5, metalness: 0.3 });
  const white = new THREE.MeshBasicMaterial({ color: '#f6fbff', toneMapped: false });
  const gold = new THREE.MeshStandardMaterial({ color: '#ffcb5c', roughness: 0.3, metalness: 0.8, emissive: '#6b3d00', emissiveIntensity: 0.5 });
  const sphere = new THREE.SphereGeometry(1, 14, 10);
  const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 4, 8);

  const root = new THREE.Group();
  const rig = new THREE.Group(); root.add(rig);

  const torso = new THREE.Mesh(sphere, red); torso.scale.set(0.43, 0.5, 0.27); torso.position.y = 1.28; rig.add(torso);
  const pelvis = new THREE.Mesh(sphere, blue); pelvis.scale.set(0.32, 0.26, 0.24); pelvis.position.y = 0.97; rig.add(pelvis);
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.31, 0.085, 12), gold); belt.position.y = 1.05; belt.scale.z = 0.8; rig.add(belt);
  const chest = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshBasicMaterial({ map: spiderTexture(), transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
  chest.position.set(0, 1.33, 0.272); rig.add(chest);
  const back = chest.clone(); back.rotation.y = Math.PI; back.position.set(0, 1.34, -0.268); rig.add(back);

  const head = new THREE.Group(); head.position.set(0, 1.73, 0); rig.add(head);
  const mask = new THREE.Mesh(sphere, red); mask.scale.set(0.225, 0.255, 0.235); head.add(mask);
  for (const side of [-1, 1]) {
    const rim = new THREE.Mesh(sphere, dark); rim.scale.set(0.085, 0.122, 0.026); rim.position.set(side * 0.092, 0.025, 0.2); rim.rotation.y = side * 0.32; rim.rotation.z = -side * 0.2; head.add(rim);
    const eye = new THREE.Mesh(sphere, white); eye.scale.set(0.064, 0.098, 0.028); eye.position.set(side * 0.094, 0.024, 0.214); eye.rotation.y = side * 0.32; eye.rotation.z = -side * 0.2; head.add(eye);
  }

  const mkArm = (side) => {
    const sh = new THREE.Group(); sh.position.set(side * 0.4, 1.5, 0); rig.add(sh);
    const upper = new THREE.Mesh(cap(0.098, 0.27), blue); upper.position.y = -0.22; sh.add(upper);
    const pad = new THREE.Mesh(sphere, red); pad.scale.set(0.135, 0.14, 0.135); sh.add(pad);
    const el = new THREE.Group(); el.position.y = -0.45; sh.add(el);
    const fore = new THREE.Mesh(cap(0.086, 0.25), red); fore.position.y = -0.2; el.add(fore);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.09, 0.065, 10), gold); band.position.y = -0.37; el.add(band);
    const hand = new THREE.Group(); hand.position.y = -0.47; el.add(hand);
    const fist = new THREE.Mesh(sphere, red); fist.scale.set(0.095, 0.105, 0.095); hand.add(fist);
    return { sh, el, hand };
  };
  const armL = mkArm(-1), armR = mkArm(1);
  const mkLeg = (side) => {
    const hip = new THREE.Group(); hip.position.set(side * 0.17, 1.02, 0); rig.add(hip);
    const thigh = new THREE.Mesh(cap(0.128, 0.3), blue); thigh.position.y = -0.26; hip.add(thigh);
    const knee = new THREE.Group(); knee.position.y = -0.52; hip.add(knee);
    const shin = new THREE.Mesh(cap(0.104, 0.27), blue); shin.position.y = -0.23; knee.add(shin);
    const boot = new THREE.Mesh(cap(0.11, 0.2), red); boot.position.set(0, -0.36, 0.015); knee.add(boot);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.34), red); foot.position.set(0, -0.455, 0.07); knee.add(foot);
    return { hip, knee, foot };
  };
  const legL = mkLeg(-1), legR = mkLeg(1);

  // Spider-Man 2 style web wings (shown while gliding)
  const wingTex = wingTexture();
  const wingMat = new THREE.MeshBasicMaterial({ map: wingTex, transparent: true, opacity: 0.85, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const mkShape = (pts, uv) => {
    const geo = new THREE.BufferGeometry();
    const [a, b, c, d] = pts;
    geo.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([...uv[0], ...uv[1], ...uv[2], ...uv[0], ...uv[2], ...uv[3]], 2));
    geo.computeVertexNormals();
    return geo;
  };
  const wingL = new THREE.Mesh(mkShape(
    [[-1.32, 1.38, -0.1], [-0.36, 1.55, -0.12], [-0.28, 0.92, -0.08], [-0.92, 1.06, -0.1]],
    [[0, 0], [1, 0], [1, 1], [0, 1]]), wingMat);
  const wingR = new THREE.Mesh(mkShape(
    [[1.32, 1.38, -0.1], [0.36, 1.55, -0.12], [0.28, 0.92, -0.08], [0.92, 1.06, -0.1]],
    [[0, 0], [1, 0], [1, 1], [0, 1]]), wingMat);
  wingL.visible = wingR.visible = false; rig.add(wingL, wingR);

  root.userData.parts = { rig, torso, pelvis, head, mask, chest, armL, armR, legL, legR, wingL, wingR, wingMat };
  return { group: root, parts: root.userData.parts };
}

export function poseHero(parts, state, p) {
  // p: {t, dt, speed, vy, lateral, land, glide, swingSide...}
  const { rig, head, armL, armR, legL, legR, wingL, wingR } = parts;
  const k = p.dt;
  const t = p.t;
  const set = (o, x, y, z, speed = 16) => {
    o.rotation.x += (x - o.rotation.x) * Math.min(1, k * speed);
    o.rotation.y += (y - o.rotation.y) * Math.min(1, k * speed);
    o.rotation.z += (z - o.rotation.z) * Math.min(1, k * speed);
  };
  let rigY = 0, rigX = 0, rigZ = 0;
  const run = state === 'run';
  const ph = p.phase || 0;
  if (state === 'idle') {
    rigX = 0.02; rigY = Math.sin(t * 1.8) * 0.018;
    set(armL.sh, 0.08, 0, -0.18); set(armR.sh, 0.08, 0, 0.18);
    set(armL.el, -0.25, 0, 0); set(armR.el, -0.25, 0, 0);
    set(legL.hip, 0.02, 0, -0.05); set(legR.hip, 0.02, 0, 0.05);
    set(legL.knee, 0.05, 0, 0); set(legR.knee, 0.05, 0, 0);
    set(head, Math.sin(t * 0.6) * 0.04, Math.sin(t * 0.45) * 0.22, 0, 6);
  } else if (run) {
    const sw = Math.sin(ph), cw = Math.cos(ph);
    rigX = 0.2 + clamp(p.speed * 0.012, 0, 0.16); rigY = Math.abs(Math.sin(ph)) * 0.06;
    rigZ = sw * 0.04;
    set(legL.hip, sw * 0.95, 0, 0, 22); set(legR.hip, -sw * 0.95, 0, 0, 22);
    set(legL.knee, Math.max(0, -cw) * 1.25 + 0.15, 0, 0, 22); set(legR.knee, Math.max(0, cw) * 1.25 + 0.15, 0, 0, 22);
    set(armL.sh, -sw * 0.8, 0, -0.18, 22); set(armR.sh, sw * 0.8, 0, 0.18, 22);
    set(armL.el, -0.75, 0, 0, 22); set(armR.el, -0.75, 0, 0, 22);
    set(head, -0.12, 0, 0);
  } else if (state === 'air') {
    const up = p.vy > 3;
    rigX = up ? -0.1 : 0.22;
    set(armL.sh, up ? -0.4 : 0.5, 0, -0.95); set(armR.sh, up ? -0.4 : 0.5, 0, 0.95);
    set(armL.el, -0.3, 0, 0); set(armR.el, -0.3, 0, 0);
    set(legL.hip, up ? -0.5 : 0.25, 0, -0.14); set(legR.hip, up ? 0.3 : -0.2, 0, 0.14);
    set(legL.knee, up ? 1.0 : 0.45, 0, 0); set(legR.knee, up ? 0.6 : 0.65, 0, 0);
    set(head, 0.1, 0, 0);
  } else if (state === 'swing') {
    rigX = 0.34 + clamp(p.speed * 0.006, 0, 0.22); rigZ = clamp(-(p.lateral || 0) * 0.025, -0.45, 0.45); rigY = 0.05;
    const right = (p.swingSide ?? 1) > 0;
    const lead = right ? armR : armL, off = right ? armL : armR;
    set(lead.sh, -2.86, 0, right ? 0.22 : -0.22, 24); set(lead.el, -0.12, 0, 0, 24);
    set(off.sh, 0.55, 0, right ? -0.95 : 0.95, 12); set(off.el, -0.5, 0, 0, 12);
    set(legL.hip, 0.5, 0, -0.08, 9); set(legR.hip, -0.15, 0, 0.08, 9);
    set(legL.knee, 0.85, 0, 0, 9); set(legR.knee, 0.3, 0, 0, 9);
    set(head, -0.22, 0, 0, 14);
  } else if (state === 'glide') {
    rigX = 1.02; rigY = 0.72; rigZ = clamp(-(p.lateral || 0) * 0.03, -0.4, 0.4);
    set(armL.sh, -0.1, 0, -1.5, 14); set(armR.sh, -0.1, 0, 1.5, 14);
    set(armL.el, -0.05, 0, 0); set(armR.el, -0.05, 0, 0);
    set(legL.hip, 0.08, 0, -0.12); set(legR.hip, 0.08, 0, 0.12);
    set(legL.knee, 0.12, 0, 0); set(legR.knee, 0.12, 0, 0);
    set(head, -0.62, 0, 0, 12);
  } else if (state === 'zip' || state === 'strike') {
    rigX = 0.82; rigY = 0.55; rigZ = 0;
    set(armL.sh, -2.7, 0, -0.18, 26); set(armR.sh, -2.7, 0, 0.18, 26);
    set(armL.el, -0.1, 0, 0); set(armR.el, -0.1, 0, 0);
    set(legL.hip, 0.35, 0, -0.1, 18); set(legR.hip, 0.1, 0, 0.1, 18);
    set(legL.knee, 0.45, 0, 0, 18); set(legR.knee, 0.8, 0, 0, 18);
    set(head, -0.5, 0, 0);
  }
  const land = p.land || 0;
  rig.position.y = rigY - land * 0.2;
  rig.rotation.x = rigX + land * 0.28;
  rig.rotation.z = rigZ;
  wingL.visible = wingR.visible = state === 'glide';
  if (state === 'glide') { parts.wingMat.opacity = 0.72 + Math.sin(t * 14) * 0.12; wingL.scale.setScalar(1 + land * 0); }
}

// ---------------------------------------------------------------- enemies
const enemyGeoCache = {};
export function createThug(opts = {}) {
  const boss = !!opts.boss, brute = !!opts.brute;
  const scale = boss ? 1.42 : brute ? 1.22 : 1.0;
  const jacketCol = opts.color || (boss ? '#3a1d6e' : brute ? '#d05a24' : (Math.random() > 0.5 ? '#5b2bb5' : '#127a86'));
  const jacket = new THREE.MeshStandardMaterial({ color: jacketCol, roughness: 0.5, metalness: 0.25, emissive: jacketCol, emissiveIntensity: 0.16 });
  const pants = new THREE.MeshStandardMaterial({ color: '#141329', roughness: 0.75, metalness: 0.15 });
  const skin = new THREE.MeshStandardMaterial({ color: boss ? '#c9c2d8' : '#b98570', roughness: 0.6 });
  const trim = new THREE.MeshBasicMaterial({ color: boss ? '#ffcf4a' : '#ff3d9a', toneMapped: false });
  const visor = new THREE.MeshBasicMaterial({ color: boss ? '#ffcf4a' : '#35f2ff', toneMapped: false });
  const sphere = new THREE.SphereGeometry(1, 12, 8);
  const root = new THREE.Group();
  const rig = new THREE.Group(); root.add(rig);
  const torso = new THREE.Mesh(sphere, jacket); torso.scale.set(0.42, 0.48, 0.27); torso.position.y = 1.27; rig.add(torso);
  const core = new THREE.Mesh(sphere, trim); core.scale.set(0.16, 0.16, 0.05); core.position.set(0, 1.36, 0.26); rig.add(core);
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.1, 10), pants); belt.position.y = 1.0; rig.add(belt);
  const head = new THREE.Group(); head.position.y = 1.72; rig.add(head);
  const skull = new THREE.Mesh(sphere, boss ? skin : new THREE.MeshStandardMaterial({ color: '#1b1930', roughness: 0.5 })); skull.scale.set(0.21, 0.23, 0.22); head.add(skull);
  const vis = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.075, 0.08), visor); vis.position.set(0, 0.03, 0.19); head.add(vis);
  if (boss) {
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 0.22, 6), new THREE.MeshBasicMaterial({ color: '#ffcf4a', toneMapped: false })); crown.position.y = 0.26; head.add(crown);
  }
  const mkArm = (side) => {
    const sh = new THREE.Group(); sh.position.set(side * 0.4, 1.46, 0); rig.add(sh);
    const up = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.26, 4, 8), jacket); up.position.y = -0.21; sh.add(up);
    const el = new THREE.Group(); el.position.y = -0.44; sh.add(el);
    const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.24, 4, 8), pants); fore.position.y = -0.2; el.add(fore);
    const hand = new THREE.Group(); hand.position.y = -0.44; el.add(hand);
    const fist = new THREE.Mesh(sphere, skin); fist.scale.setScalar(0.1); hand.add(fist);
    return { sh, el, hand };
  };
  const armL = mkArm(-1), armR = mkArm(1);
  const mkLeg = (side) => {
    const hip = new THREE.Group(); hip.position.set(side * 0.17, 1.0, 0); rig.add(hip);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.28, 4, 8), pants); thigh.position.y = -0.26; hip.add(thigh);
    const knee = new THREE.Group(); knee.position.y = -0.51; hip.add(knee);
    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.26, 4, 8), pants); shin.position.y = -0.23; knee.add(shin);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.11, 0.33), new THREE.MeshStandardMaterial({ color: '#0c0c1a', roughness: 0.6 })); foot.position.set(0, -0.44, 0.07); knee.add(foot);
    return { hip, knee };
  };
  const legL = mkLeg(-1), legR = mkLeg(1);
  // boss energy baton
  let baton = null;
  if (boss) {
    baton = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 1.1, 6), new THREE.MeshStandardMaterial({ color: '#2a2440', metalness: 0.8, roughness: 0.3 }));
    shaft.position.y = -0.45; baton.add(shaft);
    const tip = new THREE.Mesh(sphere, new THREE.MeshBasicMaterial({ color: '#5ff5ff', toneMapped: false })); tip.scale.set(0.1, 0.2, 0.1); tip.position.y = -1.0; baton.add(tip);
    armR.hand.add(baton);
  }
  // web cocoon overlay
  const coc = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), new THREE.MeshBasicMaterial({ map: cocoonTexture(), transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false }));
  coc.position.y = 1.18; coc.visible = false; rig.add(coc);
  // health bar
  const bar = new THREE.Group();
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.14), new THREE.MeshBasicMaterial({ color: '#090616', transparent: true, opacity: 0.82, depthTest: false, depthWrite: false, toneMapped: false }));
  const fgMat = new THREE.MeshBasicMaterial({ color: boss ? '#ffcf4a' : opts.brute ? '#ff7b3c' : '#ff3d7a', depthTest: false, depthWrite: false, toneMapped: false });
  const fgGeo = new THREE.PlaneGeometry(1.08, 0.08); fgGeo.translate(0.54, 0, 0);
  const fg = new THREE.Mesh(fgGeo, fgMat); fg.position.set(-0.54, 0, 0.002); bar.add(bg, fg);
  bg.renderOrder = 998; fg.renderOrder = 999;
  bar.position.y = 2.32; rig.add(bar);
  root.scale.setScalar(scale);
  // glow under boss
  if (boss) {
    const halo = makeGlowSprite('#ffcf4a', 6, 0.45); halo.position.y = 1.3; halo.scale.set(5, 5, 5); root.add(halo);
  }
  return {
    group: root, rig, bar, barFg: fg, barWidth: 1.08, cocoon: coc, height: 2.0 * scale,
    parts: { armL, armR, legL, legR, head, torso, core, rig, cocoon: coc },
    boss, brute, scale,
  };
}

export function poseThug(parts, state, t, speed, windup = 0, dt = 0.016) {
  const { rig, armL, armR, legL, legR, head } = parts;
  const f = Math.min(1, dt * 16);
  const set = (o, x, z = 0) => { o.rotation.x += (x - o.rotation.x) * f; o.rotation.z += (z - o.rotation.z) * f; };
  armL.el.rotation.x += (-0.45 - armL.el.rotation.x) * f; armR.el.rotation.x += (-0.45 - armR.el.rotation.x) * f;
  let rx = 0.05, ry = 0, sw = Math.sin(t * 8.5), cw = Math.cos(t * 8.5);
  if (state === 'walk') {
    const k = clamp(speed / 4.2, 0.4, 1.3);
    set(legL.hip, sw * 0.7 * k); set(legR.hip, -sw * 0.7 * k);
    set(legL.knee, Math.max(0, -cw) * 0.7 * k + 0.1); set(legR.knee, Math.max(0, cw) * 0.7 * k + 0.1);
    set(armL.sh, -sw * 0.55); set(armR.sh, sw * 0.55); armL.el.rotation.x = armR.el.rotation.x = -0.45;
    rx = 0.14; ry = Math.abs(sw) * 0.04;
  } else if (state === 'attack' || windup > 0) {
    const w = clamp(windup, 0, 1);
    set(armR.sh, -2.4 + w * 1.7, 0.2, 24); set(armR.el, -0.9 + w * 0.8); set(armL.sh, -0.9, -0.3);
    set(legL.hip, 0.3); set(legR.hip, -0.3); rx = -0.06 + w * 0.28; ry = 0.03;
  } else if (state === 'stunned' || state === 'webbed') {
    set(armL.sh, 0.35, -1.0, 8); set(armR.sh, 0.35, 1.0, 8); set(armL.el, -0.2); set(armR.el, -0.2);
    rx = -0.15 + Math.sin(t * 30) * 0.03;
  } else if (state === 'dead') {
    set(armL.sh, -0.3, -1.2, 6); set(armR.sh, -0.3, 1.2, 6); set(legL.hip, 0.3, -0.25, 6); set(legR.hip, -0.2, 0.25, 6);
    rx = -0.3;
  } else {
    set(armL.sh, 0.05, -0.3); set(armR.sh, 0.05, 0.3); armL.el.rotation.x = armR.el.rotation.x = -0.35;
    set(legL.hip, 0); set(legR.hip, 0); set(legL.knee, 0.04); set(legR.knee, 0.04);
    rx = 0.03; ry = 0;
  }
  rig.rotation.x += (rx - rig.rotation.x) * 0.2;
  rig.position.y = ry;
  armL.sh.rotation.z += ((state === 'attack' ? -0.25 : -0.16) - armL.sh.rotation.z) * 0.2;
  armR.sh.rotation.z += ((state === 'attack' ? 0.2 : 0.16) - armR.sh.rotation.z) * 0.2;
}

// ---------------------------------------------------------------- vehicles
let carGeo = null;
function coloredBox(w, h, d, x, y, z, r, g, b) {
  const geo = new THREE.BoxGeometry(w, h, d);
  geo.translate(x, y, z);
  const n = geo.attributes.position.count;
  const cols = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { cols[i * 3] = r; cols[i * 3 + 1] = g; cols[i * 3 + 2] = b; }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return geo;
}
function getCarGeo() {
  if (carGeo) return carGeo;
  const body = mergeGeometries([
    new THREE.BoxGeometry(1.9, 0.46, 4.2).translate(0, 0.64, 0),
    new THREE.BoxGeometry(1.78, 0.18, 1.2).translate(0, 0.94, 1.46),
    new THREE.BoxGeometry(1.78, 0.2, 0.95).translate(0, 0.95, -1.55),
    new THREE.BoxGeometry(1.46, 0.09, 1.22).translate(0, 1.52, -0.18),
    new THREE.BoxGeometry(1.72, 0.06, 0.34).translate(0, 1.12, -2.04),
    new THREE.BoxGeometry(1.96, 0.16, 0.34).translate(0, 0.44, 2.1),
  ], false);
  const glass = new THREE.BoxGeometry(1.64, 0.48, 1.82).translate(0, 1.255, -0.14);
  // taper cabin top slightly
  {
    const pos = glass.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      if (pos.getY(i) > 1.3) { pos.setX(i, pos.getX(i) * 0.88); pos.setZ(i, -0.18 + (pos.getZ(i) + 0.18) * 0.8); }
    }
    glass.computeVertexNormals();
  }
  const wheels = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const w = new THREE.CylinderGeometry(0.38, 0.38, 0.3, 12); w.rotateZ(Math.PI / 2); w.translate(sx * 0.94, 0.38, sz * 1.38); wheels.push(w);
  }
  const wheelGeo = mergeGeometries(wheels, false);
  const lights = mergeGeometries([
    coloredBox(0.5, 0.13, 0.07, -0.6, 0.86, -2.11, 1, 0.07, 0.12),
    coloredBox(0.5, 0.13, 0.07, 0.6, 0.86, -2.11, 1, 0.07, 0.12),
    coloredBox(0.46, 0.12, 0.07, -0.6, 0.86, 2.11, 1, 0.93, 0.72),
    coloredBox(0.46, 0.12, 0.07, 0.6, 0.86, 2.11, 1, 0.93, 0.72),
  ], false);
  carGeo = {
    body, glass, wheels: wheelGeo, lights,
    shadow: new THREE.PlaneGeometry(3.4, 6.0).rotateX(-Math.PI / 2),
    underglow: new THREE.PlaneGeometry(3.2, 5.6).rotateX(-Math.PI / 2),
    lightbar: new THREE.BoxGeometry(1.15, 0.14, 0.28),
  };
  return carGeo;
}

const carShared = {};
function getCarShared() {
  if (carShared.glass) return carShared;
  carShared.glass = new THREE.MeshStandardMaterial({ color: '#0c1228', metalness: 0.85, roughness: 0.12, emissive: '#0a1a4a', emissiveIntensity: 0.55 });
  carShared.wheels = new THREE.MeshStandardMaterial({ color: '#0b0b14', roughness: 0.75, metalness: 0.2 });
  carShared.lights = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  carShared.shadow = new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, opacity: 0.8 });
  carShared.glowR = new THREE.MeshBasicMaterial({ map: glowTexture(), color: '#ff2e88', transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  carShared.glowC = new THREE.MeshBasicMaterial({ map: glowTexture(), color: '#22e6ff', transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  carShared.glowY = new THREE.MeshBasicMaterial({ map: glowTexture(), color: '#ffc94a', transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  return carShared;
}

export function createCar(color = '#ff2e88', opts = {}) {
  const geo = getCarGeo(), sh = getCarShared();
  const paintMat = new THREE.MeshStandardMaterial({ color, metalness: 0.72, roughness: 0.28, emissive: color, emissiveIntensity: 0.08 });
  const group = new THREE.Group();
  const shadow = new THREE.Mesh(geo.shadow, sh.shadow); shadow.position.y = 0.03; group.add(shadow);
  const underglow = new THREE.Mesh(geo.underglow, opts.police ? sh.glowC : sh.glowC); underglow.position.y = 0.09; if (opts.noGlow) underglow.visible = false; group.add(underglow);
  const body = new THREE.Mesh(geo.body, paintMat); group.add(body);
  const glass = new THREE.Mesh(geo.glass, sh.glass); group.add(glass);
  const wheels = new THREE.Mesh(geo.wheels, sh.wheels); group.add(wheels);
  const lights = new THREE.Mesh(geo.lights, sh.lights); group.add(lights);
  let barR = null, barB = null;
  if (opts.police) {
    const matR = new THREE.MeshBasicMaterial({ color: '#ff2244', toneMapped: false });
    const matB = new THREE.MeshBasicMaterial({ color: '#2277ff', toneMapped: false });
    barR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.26), matR); barR.position.set(-0.3, 1.62, -0.15); group.add(barR);
    barB = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.26), matB); barB.position.set(0.3, 1.62, -0.15); group.add(barB);
    group.userData.barMats = { r: matR, b: matB };
    group.userData.underglow = underglow;
    paintMat.color.set('#e9edf7'); paintMat.emissive.set('#223366');
  }
  group.userData.paintMat = paintMat;
  group.userData.sport = !!opts.sport;
  return group;
}

// ---------------------------------------------------------------- pickups, markers, effects
export function createShard() {
  const g = new THREE.Group();
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), new THREE.MeshBasicMaterial({ color: '#4ff4ff', toneMapped: false }));
  gem.scale.set(1, 1.55, 1); g.add(gem);
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }));
  core.scale.set(1, 1.55, 1); g.add(core);
  const glow = makeGlowSprite('#35ecff', 3.4, 0.75); g.add(glow);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.03, 6, 32), new THREE.MeshBasicMaterial({ color: '#9ffaff', transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  ring.rotation.x = Math.PI / 2.4; g.add(ring);
  g.userData.gem = gem; g.userData.ring = ring;
  return g;
}

export function createCrate() {
  const g = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), new THREE.MeshStandardMaterial({ color: '#27355e', metalness: 0.7, roughness: 0.3, emissive: '#0a2b5c', emissiveIntensity: 1.1 }));
  g.add(box);
  const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.14, 1.14, 1.14)), new THREE.LineBasicMaterial({ color: '#5ff8ff', toneMapped: false })); g.add(edge);
  for (let i = 0; i < 2; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25 + i * 0.26, 0.045, 6, 40), new THREE.MeshBasicMaterial({ color: i ? '#ff3d9a' : '#3ff2ff', transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    ring.rotation.x = Math.PI / 2 + i * 0.5; g.add(ring);
  }
  const glow = makeGlowSprite('#38f2ff', 5.5, 0.8); g.add(glow);
  g.userData.box = box;
  return g;
}

export function createMarker(color = '#ff2e88') {
  const g = new THREE.Group();
  const col = new THREE.Color(color);
  const beamMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.13, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.6, 110, 20, 1, true), beamMat);
  beam.position.y = 55; g.add(beam);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 110, 8, 1, true), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  inner.position.y = 55; g.add(inner);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }));
  gem.scale.set(1, 1.45, 1); gem.position.y = 4.2; g.add(gem);
  const shellMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85, wireframe: true, toneMapped: false });
  const shell = new THREE.Mesh(new THREE.OctahedronGeometry(1.25, 0), shellMat); shell.scale.set(1, 1.45, 1); shell.position.y = 4.2; g.add(shell);
  const glow = makeGlowSprite(color, 8, 0.65); glow.position.y = 4.2; g.add(glow);
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.7, 2.05, 44), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.08; g.add(ring);
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(2.6, 2.7, 44), ring.material.clone()); ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.09; g.add(ring2);
  g.userData = { beam, inner, gem, shell, glow, ring, ring2, color: col };
  return g;
}

export function createWebLine(color = '#f4fbff', radius = 0.04) {
  const geo = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true);
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, toneMapped: false });
  const m = new THREE.Mesh(geo, mat); m.visible = false; m.frustumCulled = false; m.renderOrder = 20;
  return m;
}

// ---------------------------------------------------------------- effects
export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.items = [];
    this.max = 420;
    this.pos = new Float32Array(this.max * 3);
    this.col = new Float32Array(this.max * 3);
    this.parts = [];
    for (let i = 0; i < this.max; i++) this.parts.push({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, grav: 0, drag: 0, r: 0, g: 0, b: 0 });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.points = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.7, map: glowTexture(), vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, toneMapped: false }));
    this.points.frustumCulled = false; scene.add(this.points);
    this.cursor = 0;
    this.rings = [];
    this.ringGeo = new THREE.RingGeometry(0.82, 1, 48);
    this.hazards = [];
  }

  burst(pos, color, count = 14, speed = 7, opts = {}) {
    const c = new THREE.Color(color);
    for (let i = 0; i < count; i++) {
      const idx = this.cursor; this.cursor = (this.cursor + 1) % this.max;
      const p = this.parts[idx];
      const a = Math.random() * TAU, e = (Math.random() - 0.35) * Math.PI, s = speed * (0.35 + Math.random() * 0.8);
      p.vx = Math.cos(a) * Math.cos(e) * s; p.vz = Math.sin(a) * Math.cos(e) * s; p.vy = Math.sin(e) * s + (opts.up || 0);
      p.life = p.max = (opts.life || 0.7) * (0.6 + Math.random() * 0.7);
      p.grav = opts.grav ?? -14; p.drag = opts.drag ?? 1.6;
      const v = 0.8 + Math.random() * 0.5;
      p.r = c.r * v; p.g = c.g * v; p.b = c.b * v;
      this.pos[idx * 3] = pos.x + (Math.random() - 0.5) * (opts.spread || 0.4);
      this.pos[idx * 3 + 1] = pos.y + (Math.random() - 0.5) * (opts.spread || 0.4);
      this.pos[idx * 3 + 2] = pos.z + (Math.random() - 0.5) * (opts.spread || 0.4);
    }
  }

  shockwave(pos, color = '#ff3d9a', maxR = 9, duration = 0.55, y = null) {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    const mesh = new THREE.Mesh(this.ringGeo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.copy(pos); mesh.position.y = y ?? 0.12;
    mesh.scale.setScalar(0.2);
    this.scene.add(mesh);
    this.rings.push({ mesh, age: 0, duration, maxR });
    return mesh;
  }

  bolt(a, b, color = '#57f4ff', jitter = 1.0) {
    const pts = [];
    const segs = 9;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const p = new THREE.Vector3().lerpVectors(a, b, t);
      if (i > 0 && i < segs) {
        p.x += (Math.random() - 0.5) * jitter; p.y += (Math.random() - 0.5) * jitter; p.z += (Math.random() - 0.5) * jitter;
      }
      pts.push(p);
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    this.scene.add(line);
    this.items.push({ mesh: line, age: 0, duration: 0.22, type: 'line' });
  }

  hazard(pos, radius = 4.5, duration = 1.1) {
    const mat = new THREE.MeshBasicMaterial({ color: '#ff3355', transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    const mesh = new THREE.Mesh(this.ringGeo, mat);
    mesh.rotation.x = -Math.PI / 2; mesh.position.copy(pos); mesh.position.y = 0.15; mesh.scale.setScalar(radius);
    this.scene.add(mesh);
    const fill = new THREE.Mesh(new THREE.CircleGeometry(radius, 36), new THREE.MeshBasicMaterial({ color: '#ff2244', transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    fill.rotation.x = -Math.PI / 2; fill.position.copy(mesh.position); fill.position.y = 0.13; this.scene.add(fill);
    const h = { mesh, fill, age: 0, duration, radius, pos: pos.clone() };
    this.hazards.push(h);
    return h;
  }

  update(dt) {
    for (let i = 0; i < this.max; i++) {
      const p = this.parts[i];
      if (p.life > 0) {
        p.life -= dt;
        p.vy += p.grav * dt;
        const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy *= d; p.vz *= d;
        this.pos[i * 3] += p.vx * dt; this.pos[i * 3 + 1] += p.vy * dt; this.pos[i * 3 + 2] += p.vz * dt;
        const f = Math.max(0, p.life / p.max);
        this.col[i * 3] = p.r * f; this.col[i * 3 + 1] = p.g * f; this.col[i * 3 + 2] = p.b * f;
      } else {
        this.col[i * 3] = this.col[i * 3 + 1] = this.col[i * 3 + 2] = 0;
        this.pos[i * 3 + 1] = -100;
      }
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.color.needsUpdate = true;
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i]; r.age += dt;
      const t = r.age / r.duration;
      r.mesh.scale.setScalar(0.2 + t * r.maxR);
      r.mesh.material.opacity = Math.max(0, 1 - t) * 0.95;
      if (t >= 1) { this.scene.remove(r.mesh); r.mesh.material.dispose(); this.rings.splice(i, 1); }
    }
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i]; it.age += dt;
      const t = it.age / it.duration;
      it.mesh.material.opacity = Math.max(0, 1 - t);
      if (t >= 1) { this.scene.remove(it.mesh); it.mesh.geometry.dispose(); it.mesh.material.dispose(); this.items.splice(i, 1); }
    }
    for (let i = this.scene.children.length - 1; i >= 0; i--) {
      const c = this.scene.children[i];
      if (c.userData.tempFlash) {
        c.userData.tempFlash -= dt;
        c.material.opacity = Math.max(0, c.userData.tempFlash / c.userData.tempMax) * 0.8;
        c.scale.addScalar(dt * c.userData.grow);
        if (c.userData.tempFlash <= 0) { this.scene.remove(c); }
      }
    }
  }
}
