import * as THREE from 'three';
import { buildWorld, WORLD } from './world.js';
import { createHero, createShard, createMarker, createWebLine, Effects, createCrate, createCar, createThug, poseHero, poseThug, createWebLine as makeWeb } from './models.js';
import { NeonAudio } from './audio.js';
import { clamp, lerp, damp, dampAngle, TAU, setCylinderBetween, shadowTexture } from './util.js';

export const $ = (id) => document.getElementById(id);
export const fmt = (n) => '$' + Math.max(0, Math.round(n)).toLocaleString('en-US');
export const fmtTime = (s) => { s = Math.max(0, Math.ceil(s)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };

export const MISSIONS = [
  { title: 'SUNSET SHAKEDOWN', tag: 'MAIN STORY', reward: 750, target: [48, 0, 48], label: 'CARTEL DEAL', brief: 'AMBUSH AT 5TH & OCEAN', desc: 'Swing down to the cartel deal.' },
  { title: 'HOT WHEELS', tag: 'MAIN STORY', reward: 1200, target: [0, 0, 0], label: 'GETAWAY MEET', brief: 'RUN THE GETAWAY DOWN', desc: 'Reach the meet, then web the getaway car to a stop.' },
  { title: 'SKYLINE HAUL', tag: 'MAIN STORY', reward: 1600, target: [-48, 24, 0], label: 'SKY-DROP', brief: 'GRAB 3 SKY-DROPS', desc: 'Swing through the three sky-drop crates before time runs out.' },
  { title: 'KINGPIN OF VICE', tag: 'FINAL SHOWDOWN', reward: 5000, target: [24, 78, 34], label: 'DON VOLTAGE', brief: 'CLIMB THE VICE TOWER', desc: 'Get to the VICE tower roof and take down Don Voltage.' },
];
export const CRATE_SPOTS = [[-48, 24, 0], [0, 28, 48], [48, 30, -48]];
const SPIDER_COLORS = ['#ff2e88', '#20e0d0', '#ff8a3c', '#ffd84a', '#a35cff', '#f2f0ff', '#ff4e5e', '#4a8cff'];

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1800);
    this.world = buildWorld(this.scene, this.renderer);
    this.time = 0; this.titleTime = 0;

    // hero
    const hero = createHero();
    this.scene.add(hero.group);
    this.hero = {
      group: hero.group, parts: hero.parts, pos: WORLD.SPAWN.clone(), vel: new THREE.Vector3(), yaw: -2.356,
      onGround: true, airTime: 0, landTimer: 0, runPhase: 0, swingActive: false, swingAnchor: new THREE.Vector3(),
      swingLen: 0, swingTime: 0, swingCooldown: 0, swingSide: 1, gliding: false, dash: null, zip: null, webFlash: null,
      health: 100, lastHurt: -99, strikeCd: 0, zipCd: 0, venomCd: 0, bombCd: 0, jackCd: 0, invuln: 0,
      dead: false, webCooldown: 0,
    };
    this.heroShadow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, opacity: 0.7 }));
    this.heroShadow.rotation.x = -Math.PI / 2; this.scene.add(this.heroShadow);
    this.webLine = createWebLine('#f6fbff', 0.045); this.scene.add(this.webLine);
    this.webGlow = createWebLine('#9ff4ff', 0.11); this.webGlow.material.opacity = 0.28; this.scene.add(this.webGlow);

    this.effects = new Effects(this.scene);
    this.audio = new NeonAudio();

    // markers, pickups
    this.marker = createMarker('#ff2e88'); this.marker.visible = false; this.scene.add(this.marker);
    this.sideMarker = createMarker('#2ee6ff'); this.sideMarker.visible = false; this.scene.add(this.sideMarker);
    this.crateGroup = new THREE.Group(); this.scene.add(this.crateGroup);
    this.crates = [];
    this.shardMeshes = [];
    this.buildShards();

    // world actors
    this.vehicles = []; this.enemies = []; this.cops = [];
    this.playerCar = null; this.mode = 'hero';
    this.cam = { yaw: -2.356, pitch: 0.2, manual: 0, shake: 0, fov: 60, blend: 0, fromPos: new THREE.Vector3(), fromLook: new THREE.Vector3() };
    this.keys = new Set(); this.joy = { x: 0, y: 0 }; this.touch = { swing: false, wings: false };
    this.pulse = { strike: false, zip: false, venom: false, bomb: false, jack: false };
    this.jumpQueued = false;
    this.drag = null; this.lookTouch = null; this.dragMoved = 0; this.isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    this.state = 'title';
    this.resetRun();
    this.initTraffic();
    this.bindInput();
    this.bindUI();
    this.onResize();
    window.addEventListener('resize', () => this.onResize());
    this.clock = new THREE.Clock();
    this.loop = this.loop.bind(this);
    // prime one frame
    this.updateWorld(0.016, 0.016);
    this.updateTitleCamera(0);
    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(this.loop);
  }

  buildShards() {
    const spots = [
      [48, 3, 0], [-48, 3, 48], [-120, null, 24], [120, null, -24], [-72, null, -72], [72, null, -72],
      [0, 19, 72], [-96, 26, 0], [96, 24, 96], [196, 3, 96], [-96, 3, 196], [24, null, 16],
    ];
    this.shardDefs = spots.map(([x, y, z]) => {
      let yy = y;
      if (yy === null) yy = this.world.topAt(x, z) + (x === 24 && z === 16 ? 98 : 1.6);
      return new THREE.Vector3(x, yy, z);
    });
    for (const p of this.shardDefs) {
      const m = createShard(); m.position.copy(p); this.scene.add(m); this.shardMeshes.push(m);
    }
  }

  resetRun() {
    this.clearMissionActors();
    for (const c of this.cops) this.scene.remove(c.group);
    this.cops = [];
    this.cash = 0; this.shards = 0; this.takedowns = 0; this.heat = 0; this.lastCrime = -99; this.heatDecay = 0;
    this.combo = 0; this.comboTimer = 0; this.playTime = 0; this.hostage = 0;
    this.mission = { index: 0, phase: 'travel', target: new THREE.Vector3(48, 0, 48), label: 'CARTEL DEAL', timer: 0, data: {} };
    this.side = { active: false, timer: 14, data: {} };
    this.shardCollected = this.shardMeshes.map(() => false);
    for (const m of this.shardMeshes) m.visible = true;
    // hero
    const h = this.hero;
    h.pos.copy(WORLD.SPAWN); h.vel.set(0, 0, 0); h.yaw = -2.356; h.onGround = true; h.airTime = 0; h.landTimer = 0;
    h.swingActive = false; h.gliding = false; h.dash = null; h.zip = null; h.webFlash = null; h.health = 100; h.lastHurt = -99;
    h.strikeCd = h.zipCd = h.venomCd = h.bombCd = h.jackCd = h.invuln = h.swingCooldown = 0; h.dead = false;
    this.mode = 'hero'; this.playerCar = null; h.group.visible = true; this.heroShadow.visible = true;
    // reset traffic
    for (const v of this.vehicles) this.scene.remove(v.group);
    this.vehicles = [];
    this.cam.yaw = -2.356; this.cam.pitch = 0.2; this.cam.manual = 0; this.cam.shake = 0; this.cam.fov = 60;
    this.cam.blend = 0;
    this.hideMarker(); this.hideSideMarker();
    $('boss-bar').classList.add('hidden'); $('speedo').classList.add('hidden'); $('hud').classList.remove('driving');
    this.resetOverlays();
    this.btnSoundUpdate();
    this.updateHUD();
  }

  resetOverlays() {
    for (const id of ['wasted-screen', 'ending-screen', 'pause-menu']) $(id).classList.add('hidden');
    $('mission-passed').classList.add('hidden'); $('banner').classList.add('hidden'); $('damage-flash').classList.remove('hit');
    this.clearTimers('banner'); this.clearTimers('passed'); this.clearTimers('wasted');
  }
  clearTimers(key) { if (this['_t_' + key]) { clearTimeout(this['_t_' + key]); this['_t_' + key] = null; } }

  initTraffic() {
    const rng = Math.random;
    for (let i = 0; i < 24; i++) {
      const axis = rng() > 0.5 ? 'x' : 'z';
      const line = WORLD.ROADS[Math.floor(rng() * WORLD.ROADS.length)];
      const dir = rng() > 0.5 ? 1 : -1;
      const color = SPIDER_COLORS[i % SPIDER_COLORS.length];
      const group = createCar(color, { sport: i % 4 === 0 });
      const v = { group, kind: 'traffic', color, hp: 2, maxHp: 2, disabled: false, riding: false, respawn: 0, axis, line, dir, t: -150 + rng() * 300, speed: 8.5 + rng() * 5, lane: dir > 0 ? 2.5 : -2.5 };
      this.placeTraffic(v, 0);
      this.scene.add(group); this.vehicles.push(v);
    }
    this.spawnCopTimer = 0;
  }

  placeTraffic(v, dt) {
    v.t += v.dir * v.speed * dt;
    if (v.t > 152) { v.t = -152; if (Math.random() > 0.55) { v.axis = v.axis === 'x' ? 'z' : 'x'; v.line = WORLD.ROADS[Math.floor(Math.random() * WORLD.ROADS.length)]; } v.dir = Math.random() > 0.5 ? 1 : -1; v.lane = v.dir > 0 ? 2.5 : -2.5; }
    if (v.t < -152) { v.t = 152; if (Math.random() > 0.55) { v.axis = v.axis === 'x' ? 'z' : 'x'; v.line = WORLD.ROADS[Math.floor(Math.random() * WORLD.ROADS.length)]; } v.dir = Math.random() > 0.5 ? 1 : -1; v.lane = v.dir > 0 ? 2.5 : -2.5; }
    if (v.axis === 'x') { v.group.position.set(v.t, 0, v.line + v.lane); v.group.rotation.y = v.dir > 0 ? Math.PI / 2 : -Math.PI / 2; }
    else { v.group.position.set(v.line + v.lane, 0, v.t); v.group.rotation.y = v.dir > 0 ? 0 : Math.PI; }
  }

  updateWorld(t, dt) {
    this.world.update(t, dt);
    if (this.heroShadow) {
      const h = this.hero;
      const floor = this.world.roofAt(h.pos.x, h.pos.z, h.pos.y + 0.1);
      const gap = Math.max(0, h.pos.y - floor);
      this.heroShadow.position.set(h.pos.x, floor + 0.07, h.pos.z);
      const s = clamp(1 + gap * 0.05, 1, 2.6);
      this.heroShadow.scale.setScalar(s);
      this.heroShadow.material.opacity = clamp(0.72 - gap * 0.025, 0.12, 0.72) * (h.group.visible ? 1 : 0);
    }
    for (let i = 0; i < this.shardMeshes.length; i++) {
      const m = this.shardMeshes[i]; if (!m.visible) continue;
      m.rotation.y = t * 1.8 + i; m.position.y = this.shardDefs[i].y + Math.sin(t * 2.2 + i) * 0.25;
      m.userData.gem.rotation.y = t * 2.5; m.userData.ring.rotation.z = t * 1.2;
    }
    for (const c of this.crates) { c.group.rotation.y = t * 0.9; c.group.position.y = c.baseY + Math.sin(t * 2 + c.i) * 0.35; }
    const mk = this.marker; if (mk.visible) this.animateMarker(mk, t);
    const sm = this.sideMarker; if (sm.visible) this.animateMarker(sm, t);
  }
  animateMarker(mk, t) {
    const d = mk.userData;
    d.gem.rotation.y = t * 1.8; d.shell.rotation.y = -t * 1.2;
    d.gem.position.y = 4.2 + Math.sin(t * 2.4) * 0.35; d.shell.position.y = d.gem.position.y; d.glow.position.y = d.gem.position.y;
    d.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.08); d.ring2.scale.setScalar(1.35 + Math.sin(t * 3 + 1) * 0.14);
    d.beam.material.opacity = 0.1 + Math.sin(t * 2.2) * 0.035;
  }
  updateTitleCamera(dt) {
    this.titleTime += dt;
    const t = this.titleTime;
    const sp = WORLD.SPAWN;
    const px = 82.4 + Math.sin(t * 0.11) * 0.7, py = 45.45 + Math.sin(t * 0.17) * 0.2, pz = 84.2 + Math.cos(t * 0.1) * 0.5;
    this.camera.fov = 58; this.camera.updateProjectionMatrix();
    this.camera.position.set(px, py, pz);
    this.camera.lookAt(sp.x - 10.6, sp.y + 1.35, sp.z - 9.6);
  }

  // ------------------------------------------------ input
  bindInput() {
    window.addEventListener('keydown', (e) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (e.code === 'Escape' || e.code === 'KeyP') {
        if (this.state === 'playing') this.openPause(); else if (this.state === 'paused') this.resume();
        return;
      }
      if (e.code === 'KeyM') { this.toggleSound(); return; }
      if (this.state !== 'playing') return;
      if (e.repeat) { this.keys.add(e.code); return; }
      this.keys.add(e.code);
      if (e.code === 'Space') this.queueJump();
      else if (e.code === 'KeyQ') this.pulse.venom = true;
      else if (e.code === 'KeyE') this.pulse.bomb = true;
      else if (e.code === 'KeyF') this.pulse.jack = true;
      else if (e.code === 'KeyR') this.pulse.zip = true;
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => { this.keys.clear(); this.touch.swing = this.touch.wings = false; });

    const c = this.canvas;
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('mousedown', (e) => {
      if (this.state !== 'playing') return;
      if (e.button === 0) {
        this.pulse.strike = true;
        this.drag = { x: e.clientX, y: e.clientY }; this.dragMoved = 0;
      } else if (e.button === 2) this.pulse.zip = true;
    });
    window.addEventListener('mouseup', () => { this.drag = null; });
    window.addEventListener('mousemove', (e) => {
      if (this.state !== 'playing') return;
      let dx = 0, dy = 0;
      if (document.pointerLockElement === c) { dx = e.movementX || 0; dy = e.movementY || 0; }
      else if (this.drag) {
        dx = e.clientX - this.drag.x; dy = e.clientY - this.drag.y; this.drag.x = e.clientX; this.drag.y = e.clientY;
        this.dragMoved += Math.abs(dx) + Math.abs(dy);
      } else return;
      if (dx || dy) this.rotateCam(dx, dy, 1);
    });
    c.addEventListener('click', () => {
      if (this.state === 'playing' && !this.isTouchDevice && document.pointerLockElement !== c && this.dragMoved < 6) {
        try { const p = c.requestPointerLock?.(); if (p?.catch) p.catch(() => {}); } catch { /* ignore */ }
      }
    });
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement !== c && this.state === 'playing' && this._wasLocked) this.openPause();
      this._wasLocked = document.pointerLockElement === c;
    });

    // touch look on canvas
    c.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' || this.state !== 'playing') return;
      if (this.lookTouch) return;
      this.lookTouch = { id: e.pointerId, x: e.clientX, y: e.clientY };
      try { c.setPointerCapture(e.pointerId); } catch { /* */ }
    });
    c.addEventListener('pointermove', (e) => {
      if (!this.lookTouch || e.pointerId !== this.lookTouch.id) return;
      const dx = e.clientX - this.lookTouch.x, dy = e.clientY - this.lookTouch.y;
      this.lookTouch.x = e.clientX; this.lookTouch.y = e.clientY;
      this.rotateCam(dx * 1.5, dy * 1.5, 1);
    });
    const endLook = (e) => { if (this.lookTouch && e.pointerId === this.lookTouch.id) this.lookTouch = null; };
    c.addEventListener('pointerup', endLook); c.addEventListener('pointercancel', endLook);

    // virtual joystick
    const joy = $('joy'), knob = $('joy-knob');
    const setJoy = (e) => {
      const r = joy.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = (e.clientX - cx) / (r.width * 0.38), dy = (e.clientY - cy) / (r.height * 0.38);
      const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
      this.joy.x = dx; this.joy.y = -dy;
      knob.style.transform = `translate(${dx * 34}px, ${dy * 34}px)`;
    };
    let joyId = null;
    joy.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); joyId = e.pointerId; try { joy.setPointerCapture(joyId); } catch { /* */ } this.joy.active = true; setJoy(e); });
    joy.addEventListener('pointermove', (e) => { if (e.pointerId === joyId) { e.preventDefault(); setJoy(e); } });
    const endJoy = (e) => { if (e.pointerId === joyId) { joyId = null; this.joy.x = this.joy.y = 0; knob.style.transform = 'translate(0px, 0px)'; } };
    joy.addEventListener('pointerup', endJoy); joy.addEventListener('pointercancel', endJoy);

    // mobile action buttons
    const holdBtn = (id, on, off) => {
      const b = $(id);
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); b.classList.add('down'); on?.(); });
      const up = (e) => { e.preventDefault(); b.classList.remove('down'); off?.(); };
      b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up); b.addEventListener('lostpointercapture', up);
    };
    holdBtn('m-swing', () => { this.touch.swing = true; this.queueJump(); }, () => { this.touch.swing = false; });
    holdBtn('m-wings', () => { this.touch.wings = true; }, () => { this.touch.wings = false; });
    const tapBtn = (id, fn) => $(id).addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); fn(); });
    tapBtn('m-strike', () => { this.pulse.strike = true; });
    tapBtn('m-zip', () => { this.pulse.zip = true; });
    tapBtn('m-venom', () => { this.pulse.venom = true; });
    tapBtn('m-bomb', () => { this.pulse.bomb = true; });
    tapBtn('m-jack', () => { this.pulse.jack = true; });
  }

  rotateCam(dx, dy, sens) {
    this.cam.yaw += dx * 0.0024 * sens;
    this.cam.pitch = clamp(this.cam.pitch + dy * 0.0021 * sens, -0.22, 1.02);
    this.cam.manual = 1.5;
  }

  queueJump() {
    if (this.state !== 'playing' || this.mode !== 'hero') return;
    if (this.hero.dash || this.hero.zip) return;
    if (this.hero.onGround) { this.jumpQueued = true; }
  }

  bindUI() {
    $('btn-play').addEventListener('click', () => this.start());
    $('btn-pause').addEventListener('click', () => { if (this.state === 'playing') this.openPause(); });
    $('btn-sound').addEventListener('click', () => this.toggleSound());
    $('btn-resume').addEventListener('click', () => this.resume());
    $('btn-restart').addEventListener('click', () => this.restartRun());
    $('btn-respawn').addEventListener('click', () => this.respawn());
    $('btn-endless').addEventListener('click', () => this.endEnding());
    $('btn-end-restart').addEventListener('click', () => this.restartRun());
    const ab = [['ab-strike', () => { this.pulse.strike = true; }], ['ab-zip', () => { this.pulse.zip = true; }], ['ab-venom', () => { this.pulse.venom = true; }], ['ab-bomb', () => { this.pulse.bomb = true; }], ['ab-jack', () => { this.pulse.jack = true; }]];
    for (const [id, fn] of ab) $(id).addEventListener('click', () => { if (this.state === 'playing') fn(); });
  }

  toggleSound() { const m = this.audio.toggleMute(); this.btnSoundUpdate(m); if (this.state === 'playing') this.toast(m ? 'SOUND OFF' : 'SOUND ON'); }
  btnSoundUpdate() {
    const b = $('btn-sound'); if (!b) return;
    b.style.opacity = this.audio.muted ? 0.45 : 1;
  }

  // ------------------------------------------------ state transitions
  start() {
    if (this.state !== 'title') return;
    this.audio.start();
    this.state = 'playing';
    const title = $('title-screen'); title.classList.add('leaving');
    setTimeout(() => title.classList.add('hidden'), 580);
    $('hud').classList.remove('hidden');
    this.cam.fromPos.copy(this.camera.position);
    this.cam.fromLook.set(WORLD.SPAWN.x - 10.6, WORLD.SPAWN.y + 1.35, WORLD.SPAWN.z - 9.6);
    this.cam.blend = 1; this.cam.yaw = -2.356; this.cam.pitch = 0.2;
    this.setMobileVisible(true);
    this.startMission(0);
    this.toast('WELCOME TO PALMETTO BAY', 'pink');
    setTimeout(() => { if (this.state === 'playing') this.toast(this.isTouchDevice ? 'DRAG THE SCENE TO LOOK — HOLD SWING TO JUMP & WEB' : 'CLICK THE SCENE TO CAPTURE YOUR MOUSE — OR DRAG TO LOOK'); }, 2400);
  }

  openPause() {
    if (this.state !== 'playing') return;
    this.state = 'paused'; this.keys.clear(); this.touch.swing = this.touch.wings = false; this.joy.x = this.joy.y = 0;
    $('pause-menu').classList.remove('hidden'); this.setMobileVisible(false);
    this.audio.fadeMusic(0.07, 0.25);
    if (document.pointerLockElement) document.exitPointerLock?.();
  }
  resume() {
    if (this.state !== 'paused') return;
    this.state = 'playing'; $('pause-menu').classList.add('hidden'); this.setMobileVisible(true);
    this.audio.fadeMusic(0.19, 0.35); this.clock.getDelta();
  }
  restartRun() {
    this.resetRun(); this.initTraffic(); this.state = 'playing';
    $('pause-menu').classList.add('hidden'); $('wasted-screen').classList.add('hidden'); $('ending-screen').classList.add('hidden');
    $('hud').classList.remove('hidden'); $('title-screen').classList.add('hidden');
    this.audio.fadeMusic(0.19, 0.4); this.setMobileVisible(true);
    this.cam.fromPos.copy(this.camera.position); this.cam.blend = 1; this.cam.yaw = -2.356; this.cam.pitch = 0.2;
    this.startMission(0);
  }
  setMobileVisible(v) {
    const show = v && (this.isTouchDevice || window.innerWidth <= 820 || (window.matchMedia('(pointer: coarse)').matches && window.innerWidth <= 1100));
    $('mobile-controls').classList.toggle('hidden', !show);
    if (!show) { this.joy.x = this.joy.y = 0; $('joy-knob').style.transform = 'translate(0px, 0px)'; }
  }
  onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.isTouchDevice = window.matchMedia('(pointer: coarse)').matches || w <= 820;
    document.body.classList.toggle('is-touch', this.isTouchDevice);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    if (this.state === 'playing') this.setMobileVisible(true);
  }

  // ------------------------------------------------ camera
  updateCamera(dt) {
    const cam = this.cam, h = this.hero;
    const inCar = this.mode === 'car' && this.playerCar;
    const pos = inCar ? this.playerCar.group.position : h.pos;
    let targetY = inCar ? 1.7 : 1.55;
    const target = new THREE.Vector3(pos.x, pos.y + targetY, pos.z);
    if (inCar) {
      target.x += Math.sin(this.playerCar.heading) * 1.6; target.z += Math.cos(this.playerCar.heading) * 1.6;
    }
    // auto-align camera gently while swinging / gliding / driving
    if (cam.manual > 0) cam.manual -= dt;
    else {
      if (inCar) cam.yaw = dampAngle(cam.yaw, this.playerCar.heading, 3.4, dt);
      else if (h.swingActive || h.gliding || h.zip) {
        const hs = Math.hypot(h.vel.x, h.vel.z);
        if (hs > 3) cam.yaw = dampAngle(cam.yaw, Math.atan2(h.vel.x, h.vel.z), 2.0, dt);
      }
    }
    // arrow key camera control fallback
    if (!inCar) {
      const ax = (this.keys.has('ArrowRight') ? 1 : 0) - (this.keys.has('ArrowLeft') ? 1 : 0);
      const ay = (this.keys.has('ArrowDown') ? 1 : 0) - (this.keys.has('ArrowUp') ? 1 : 0);
      if (ax || ay) { cam.yaw += ax * 2.0 * dt; cam.pitch = clamp(cam.pitch + ay * 1.2 * dt, -0.22, 1.02); cam.manual = Math.max(cam.manual, 0.6); }
    }
    const speed = inCar ? Math.hypot(this.playerCar.vx, this.playerCar.vz) : Math.hypot(h.vel.x, h.vel.z);
    const hs = Math.hypot(h.vel.x, h.vel.z);
    let dist = 7.1 + clamp(speed * 0.055, 0, 2.0);
    if (!inCar && (h.swingActive || h.gliding || h.zip)) dist = 8.4 + clamp(hs * 0.04, 0, 1.5);
    if (inCar) dist = 10.2 + clamp(speed * 0.09, 0, 3.2);
    const pitch = inCar ? clamp(cam.pitch, 0.1, 0.7) : cam.pitch;
    const fwd = new THREE.Vector3(Math.sin(cam.yaw), 0, Math.cos(cam.yaw));
    const desired = target.clone().addScaledVector(fwd, -dist * Math.cos(pitch));
    desired.y += dist * Math.sin(pitch);
    // camera collision against buildings
    let actualT = 1;
    const steps = 9;
    for (let s = 2; s <= steps; s++) {
      const t = s / steps;
      const p = target.clone().lerp(desired, t);
      if (this.pointBlocked(p)) { actualT = Math.max(0.22, (s - 1) / steps); break; }
    }
    const camPos = target.clone().lerp(desired, actualT);
    camPos.y = Math.max(camPos.y, 0.7);
    // shake
    cam.shake = Math.max(0, cam.shake - dt * 2.4);
    if (cam.shake > 0.001) {
      const sh = cam.shake * 0.35;
      camPos.x += (Math.random() - 0.5) * sh; camPos.y += (Math.random() - 0.5) * sh; camPos.z += (Math.random() - 0.5) * sh;
    }
    // FOV target
    let fovT = 62;
    if (inCar) fovT = 66 + clamp(speed * 0.42, 0, 17);
    else if (h.swingActive || h.gliding || h.zip) fovT = 69 + clamp(hs * 0.35, 0, 13);
    else if (!h.onGround) fovT = 65;
    cam.fov = damp(cam.fov, fovT, 4, dt);
    this.camera.fov = cam.fov; this.camera.updateProjectionMatrix();
    if (cam.blend > 0) {
      cam.blend = Math.max(0, cam.blend - dt / 0.85);
      const e = 1 - cam.blend * cam.blend;
      const look = target.clone().lerp(cam.fromLook, 0);
      this.camera.position.lerpVectors(cam.fromPos, camPos, e);
      const l = new THREE.Vector3().lerpVectors(cam.fromLook, target, e);
      this.camera.lookAt(l);
    } else {
      this.camera.position.copy(camPos);
      this.camera.lookAt(target);
    }
  }
  pointBlocked(p) {
    if (p.y < 0.35) return true;
    for (const b of this.world.buildings) {
      if (p.x > b.minX - 0.35 && p.x < b.maxX + 0.35 && p.z > b.minZ - 0.35 && p.z < b.maxZ + 0.35 && p.y < b.h + 0.3) return true;
    }
    return false;
  }

  // ------------------------------------------------ main loop
  loop() {
    requestAnimationFrame(this.loop);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.time += dt;
    if (this.state === 'title') {
      this.updateTitleCamera(dt);
      this.heroShadow.material.opacity = 0.7;
      const floor = this.world.roofAt(this.hero.pos.x, this.hero.pos.z, this.hero.pos.y + 0.1);
      this.heroShadow.position.set(this.hero.pos.x, floor + 0.07, this.hero.pos.z);
      this.hero.group.position.copy(this.hero.pos); this.hero.group.rotation.y = this.hero.yaw;
      poseHero(this.hero.parts, 'idle', { t: this.time, dt, speed: 0, vy: 0, land: 0, phase: 0 });
      this.updateWorld(this.time, dt);
      this.updateTraffic(dt);
      this.updateCratesVisual(dt);
      this.updateEnemyVisuals(dt);
      this.effects.update(dt);
      this.renderer.render(this.scene, this.camera);
      return;
    }
    if (this.state === 'paused') return;
    if (this.state === 'dead' || this.state === 'ending') {
      this.updateWorld(this.time, dt);
      this.updateTraffic(dt);
      this.updateCratesVisual(dt);
      this.updateEnemyVisuals(dt);
      this.effects.update(dt);
      if (this.state === 'ending') { this.cam.yaw += dt * 0.12; this.updateCamera(dt); }
      this.updateHUDLive();
      this.renderer.render(this.scene, this.camera);
      return;
    }
    // playing
    this.playTime += dt;
    this.updatePlayer(dt);
    this.updateTraffic(dt);
    this.updateCops(dt);
    this.updateGetaway(dt);
    this.updateEnemies(dt);
    this.updateCrates(dt);
    this.updateShards(dt);
    this.updateHeat(dt);
    this.updateMissions(dt);
    this.updateSideCrime(dt);
    this.updateCamera(dt);
    this.updateHeroVisual(dt);
    this.updateEnemyVisuals(dt);
    this.updateCratesVisual(dt);
    this.updateWebVisual(dt);
    this.updateMarkersVisual(dt);
    this.updateTargetUI();
    this.effects.update(dt);
    this.updateWorld(this.time, dt);
    this.updateHUDLive();
    this.drawMinimap();
    this.renderer.render(this.scene, this.camera);
  }
  updatePlayer(dt) {
    if (this.mode === 'car' && this.playerCar) this.updateCar(dt);
    else this.updateHero(dt);
  }
  updateMarkersVisual(dt) {
    // marker target positions are set by mission code; crates spin handled here
  }

  // ------------------------------------------------ markers / shards / misc shared
  setMarker(x, y, z, label = 'OBJECTIVE', color = '#ff2e88', icon = '!') {
    const col = new THREE.Color(color);
    const d = this.marker.userData;
    d.beam.material.color.copy(col); d.shell.material.color.copy(col); d.ring.material.color.copy(col); d.ring2.material.color.copy(col); d.glow.material.color.copy(col);
    this.marker.position.set(x, y, z); this.marker.visible = true;
    this.markerState = { label, color, icon };
    const wp = $('waypoint'); wp.classList.remove('cyan', 'gold'); if (color === '#2ee6ff') wp.classList.add('cyan'); else if (color === '#ffcf5c' || color === '#ffb347') wp.classList.add('gold');
    $('wp-title').textContent = label; $('wp-icon').textContent = icon;
  }
  hideMarker() { this.marker.visible = false; this.markerState = null; $('waypoint').classList.add('hidden'); }
  setSideMarker(x, y, z, label = 'STREET CRIME') {
    this.sideMarker.position.set(x, y, z); this.sideMarker.visible = true;
    const wp = $('waypoint'); wp.classList.add('cyan'); wp.classList.remove('gold'); $('wp-title').textContent = label; $('wp-icon').textContent = '!';
    this.sideMarkerState = { label, color: '#2ee6ff' };
  }
  hideSideMarker() { this.sideMarker.visible = false; this.sideMarkerState = null; }

  addCash(n) {
    this.cash += n; const el = $('cash'); el.classList.add('pop'); setTimeout(() => el.classList.remove('pop'), 180);
    $('cash').textContent = fmt(this.cash);
  }
  toast(text, variant = '', dur = 2600) {
    const box = $('toasts'); if (!box) return;
    const el = document.createElement('div'); el.className = 'toast ' + variant; el.textContent = text; box.appendChild(el);
    while (box.children.length > 3) box.firstElementChild.remove();
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 360); }, dur);
  }
  floatText(worldPos, text, variant = '') {
    const v = new THREE.Vector3(worldPos.x, worldPos.y, worldPos.z).project(this.camera);
    if (v.z > 1 || v.z < -1) return;
    const x = (v.x * 0.5 + 0.5) * window.innerWidth, y = (-v.y * 0.5 + 0.5) * window.innerHeight;
    if (x < -60 || x > window.innerWidth + 60 || y < -40 || y > window.innerHeight + 40) return;
    const el = document.createElement('div'); el.className = 'float-text ' + variant; el.textContent = text;
    el.style.left = x + 'px'; el.style.top = y + 'px'; $('float-layer').appendChild(el);
    setTimeout(() => el.remove(), 980);
  }
  flashDamage() { const f = $('damage-flash'); f.classList.add('hit'); setTimeout(() => f.classList.remove('hit'), 90); }
  showBanner(kicker, title, sub, dur = 3200) {
    const b = $('banner'); $('banner-title').textContent = title; $('banner-sub').textContent = sub;
    b.querySelector('.bn-kicker').textContent = kicker;
    b.classList.remove('hidden', 'out'); void b.offsetWidth;
    this.clearTimers('banner');
    this._t_banner = setTimeout(() => { b.classList.add('out'); this._t_banner = setTimeout(() => b.classList.add('hidden'), 480); }, dur);
  }
  showMissionPassed(title, reward, sub) {
    const el = $('mission-passed'); $('mp-title').textContent = title; $('mp-reward').textContent = '+' + fmt(reward); $('mp-sub').textContent = sub;
    el.classList.remove('hidden', 'out'); void el.offsetWidth;
    this.clearTimers('passed');
    this._t_passed = setTimeout(() => { el.classList.add('out'); this._t_passed = setTimeout(() => el.classList.add('hidden'), 420); }, 3900);
  }
  updateHUD() {
    $('cash').textContent = fmt(this.cash || 0);
    $('shard-num').textContent = this.shards || 0;
    $('hp-num').textContent = Math.max(0, Math.round(this.hero.health));
    $('hp-fill').style.width = Math.max(0, this.hero.health) + '%';
    $('hp-fill').classList.toggle('low', this.hero.health < 35);
    this.updateStars();
    this.updateObjectiveHUD();
  }
  updateStars() {
    const stars = $('stars').children; for (let i = 0; i < 5; i++) stars[i].classList.toggle('on', i < this.heat);
    $('stars').classList.toggle('flash', this.heat > 0 && this.time - this.lastCrime < 10);
  }
  updateHUDLive() {
    const h = this.hero;
    $('hp-num').textContent = Math.max(0, Math.round(h.health));
    $('hp-fill').style.width = Math.max(0, h.health) + '%';
    $('hp-fill').classList.toggle('low', h.health < 35);
    $('shard-num').textContent = this.shards;
    $('web-fill').style.width = (h.swingActive ? 100 : clamp(100 - h.swingCooldown * 160, 30, 100)) + '%';
    $('mode-chip').textContent = this.mode === 'car' ? 'DRIVING' : (h.swingActive ? 'SWINGING' : h.gliding ? 'GLIDING' : h.onGround ? 'ON FOOT' : 'AIRBORNE');
    if (this.mission.index === 2 && this.mission.timer !== undefined) {
      const el = $('mission-timer'); el.textContent = fmtTime(this.mission.timer); el.classList.toggle('low', this.mission.timer < 15);
    }
    this.updateStars();
    this.updateSpeedo();
    this.updateAbilityUI();
    this.updateWaypoint();
    this.updateHint();
  }
  updateAbilityUI() {
    const h = this.hero;
    const map = [['ab-venom', h.venomCd, 7], ['ab-bomb', h.bombCd, 6], ['ab-zip', h.zipCd, 0.9], ['ab-strike', h.strikeCd, 0.34]];
    for (const [id, cd, max] of map) {
      const el = $(id); const ratio = clamp(cd / max, 0, 1);
      el.classList.toggle('cooling', ratio > 0.04);
      el.querySelector('.ab-cd').style.setProperty('--cd', (ratio * 100).toFixed(0) + '%');
    }
    const near = this.mode === 'hero' && !h.dash && !h.zip && this.findNearVehicle(4.8);
    const jb = $('ab-jack'); jb.style.opacity = (this.mode === 'car' || near) ? 1 : 0.55;
    $('jack-label').textContent = this.mode === 'car' ? 'EXIT RIDE' : 'JACK RIDE';
    const mj = $('m-jack'); const showJ = this.mode === 'car' || !!near;
    mj.classList.toggle('visible', showJ); mj.textContent = this.mode === 'car' ? 'EXIT' : 'JACK';
    $('m-jack').style.display = showJ ? 'block' : 'none';
  }
  updateSpeedo() {
    if (this.mode !== 'car' || !this.playerCar) return;
    const c = this.playerCar; const kmh = Math.round(Math.hypot(c.vx, c.vz) * 3.6);
    $('speed-num').textContent = kmh; $('speed-fill').style.width = clamp(kmh / 170 * 100, 0, 100) + '%';
  }
  updateHint() {
    let txt;
    const near = this.mode === 'hero' && this.findNearVehicle(4.8);
    if (this.mode === 'car') txt = '<kbd>WASD</kbd> DRIVE · <kbd>SPACE</kbd> DRIFT · <kbd>SHIFT</kbd> NITRO · <kbd>F</kbd> EXIT';
    else if (this.enemies.some((e) => e.alive) && this.enemies.some((e) => e.pos.distanceTo(this.hero.pos) < 40)) txt = '<kbd>LMB</kbd> WEB STRIKE · <kbd>Q</kbd> VENOM BLAST · <kbd>E</kbd> WEB BOMB · <kbd>SPACE</kbd> SWING';
    else if (near) txt = '<kbd>F</kbd> JACK THIS RIDE · <kbd>SPACE</kbd> HOLD TO SWING · <kbd>RMB</kbd> WEB ZIP';
    else if (this.mission.index === 2) txt = '<kbd>SPACE</kbd> HOLD TO SWING · <kbd>SHIFT</kbd> WEB WINGS · <kbd>RMB</kbd> ZIP · <kbd>LMB</kbd> STRIKE';
    else txt = '<kbd>WASD</kbd> MOVE · <kbd>SPACE</kbd> JUMP / HOLD TO SWING · <kbd>SHIFT</kbd> WINGS · <kbd>RMB</kbd> ZIP';
    const el = $('hint-text'); if (el._last !== txt) { el.innerHTML = txt; el._last = txt; }
  }
  updateWaypoint() {
    const wp = $('waypoint');
    let t = null, st = this.markerState;
    if (this.mission.phase === 'side' || this.mission.phase === 'sideFight') { t = this.mission.target; st = { label: this.mission.label || 'STREET CRIME', color: '#2ee6ff' }; }
    else if (this.mission.phase !== 'passed' && this.mission.phase !== 'ending' && this.mission.phase !== 'free' && this.marker.visible) { t = this.marker.position; }
    if (!t || !st) { wp.classList.add('hidden'); return; }
    const p = this.getPlayerPos();
    const anchor = t.clone(); anchor.y += this.mission.index === 2 && this.mission.phase === 'sky' ? 0 : 4.2;
    const v = anchor.project(this.camera);
    const dist = p.distanceTo(t);
    if (v.z > 1 || v.z < -1 || Math.abs(v.x) > 1.02 || Math.abs(v.y) > 1.02) { wp.classList.add('hidden'); return; }
    wp.classList.remove('hidden');
    wp.style.left = ((v.x * 0.5 + 0.5) * window.innerWidth) + 'px';
    wp.style.top = ((-v.y * 0.5 + 0.5) * window.innerHeight - 26) + 'px';
    $('wp-dist').textContent = Math.round(dist) + 'm';
    $('wp-title').textContent = st.label;
    $('wp-icon').textContent = '!';
    wp.classList.toggle('cyan', st.color === '#2ee6ff'); wp.classList.toggle('gold', st.color === '#ffcf5c' || st.color === '#ffb347');
  }
  drawMinimap() {
    const cv = $('minimap'); if (!cv) return; const ctx = cv.getContext('2d'); const S = 360, C = S / 2, R = 176;
    const p = this.getPlayerPos(); const yaw = this.mode === 'car' && this.playerCar ? this.playerCar.heading : this.hero.yaw;
    const scale = 2.75, mpm = 512 / 420;
    ctx.clearRect(0, 0, S, S); ctx.save();
    ctx.beginPath(); ctx.arc(C, C, R, 0, TAU); ctx.clip();
    ctx.fillStyle = '#142a45'; ctx.fillRect(0, 0, S, S);
    const img = this.world.mapCanvas; const iw = 512 * scale / mpm;
    ctx.drawImage(img, C - (210 + p.x) * scale, C - (210 + p.z) * scale, iw, iw);
    // shards
    for (let i = 0; i < this.shardMeshes.length; i++) {
      if (this.shardCollected[i]) continue;
      const q = this.shardDefs[i]; const sx = C + (q.x - p.x) * scale, sy = C + (q.z - p.z) * scale;
      if (Math.hypot(sx - C, sy - C) > R - 10) continue;
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#37efff'; ctx.shadowColor = '#37efff'; ctx.shadowBlur = 8; ctx.fillRect(-4, -4, 8, 8); ctx.restore();
    }
    // mission marker
    const drawDiamond = (wx, wz, color, size = 10, pulse = 1) => {
      let sx = C + (wx - p.x) * scale, sy = C + (wz - p.z) * scale;
      const dx = sx - C, dy = sy - C, dd = Math.hypot(dx, dy);
      if (dd > R - 16) { sx = C + dx / dd * (R - 16); sy = C + dy / dd * (R - 16); }
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 12; const s = size * pulse;
      ctx.fillRect(-s / 2, -s / 2, s, s); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.strokeRect(-s / 2, -s / 2, s, s); ctx.restore();
    };
    if (this.mode === 'car' && this.playerCar) { /* skip */ }
    if (this.marker.visible && this.mission.phase !== 'passed') {
      const isCar = this.mission.phase === 'chase'; drawDiamond(this.marker.position.x, this.marker.position.z, isCar ? '#ffcf5c' : '#ff2e88', 14, 1 + Math.sin(this.time * 5) * 0.12);
    }
    if (this.sideMarker.visible && this.mission.phase !== 'side' && this.mission.phase !== 'sideFight') drawDiamond(this.sideMarker.position.x, this.sideMarker.position.z, '#2ee6ff', 12, 1);
    // enemies
    for (const e of this.enemies) if (e.alive) { const sx = C + (e.pos.x - p.x) * scale, sy = C + (e.pos.z - p.z) * scale; if (Math.hypot(sx - C, sy - C) > R - 8) continue; ctx.beginPath(); ctx.arc(sx, sy, e.boss ? 6 : 4.5, 0, TAU); ctx.fillStyle = e.boss ? '#ffcf4a' : '#ff3d5e'; ctx.shadowColor = '#ff2244'; ctx.shadowBlur = 8; ctx.fill(); ctx.shadowBlur = 0; }
    // cops
    for (const c of this.cops) { if (c.disabled) continue; const sx = C + (c.group.position.x - p.x) * scale, sy = C + (c.group.position.z - p.z) * scale; if (Math.hypot(sx - C, sy - C) > R - 8) continue; ctx.fillStyle = (Math.floor(this.time * 6) % 2) ? '#ff3355' : '#3b8cff'; ctx.beginPath(); ctx.arc(sx, sy, 5, 0, TAU); ctx.fill(); }
    // getaway
    const gcar = this.mission.data?.car; if (this.mission.phase === 'chase' && gcar && !gcar.disabled) { const sx = C + (gcar.group.position.x - p.x) * scale, sy = C + (gcar.group.position.z - p.z) * scale; ctx.fillStyle = '#ffcf5c'; ctx.beginPath(); ctx.arc(sx, sy, 5, 0, TAU); ctx.fill(); }
    // player arrow
    ctx.save(); ctx.translate(C, C); ctx.rotate(Math.PI - yaw);
    ctx.shadowColor = '#ff2e88'; ctx.shadowBlur = 12; ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#ff2e88'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(10, 11); ctx.lineTo(0, 5); ctx.lineTo(-10, 11); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    // north indicator ring ticks
    ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(C, C, R - 5, 0, TAU); ctx.stroke();
    ctx.restore();
  }
  updateTargetUI() {
    const ret = $('lock-reticle');
    if (this.mode === 'car' || this.state !== 'playing') { ret.classList.add('hidden'); return; }
    const t = this.findStrikeTarget();
    if (!t) { ret.classList.add('hidden'); return; }
    const pos = t.kind === 'enemy' ? new THREE.Vector3(t.ref.pos.x, t.ref.pos.y + 1.2 * t.ref.scale, t.ref.pos.z) : t.ref.group.position.clone().setY(1.0);
    const v = pos.project(this.camera);
    if (v.z > 1 || v.z < -1) { ret.classList.add('hidden'); return; }
    const x = (v.x * 0.5 + 0.5) * window.innerWidth, y = (-v.y * 0.5 + 0.5) * window.innerHeight;
    if (x < 20 || x > window.innerWidth - 20 || y < 20 || y > window.innerHeight - 20) { ret.classList.add('hidden'); return; }
    ret.classList.remove('hidden'); ret.style.left = x + 'px'; ret.style.top = y + 'px';
    ret.style.transform = t.kind === 'enemy' ? 'scale(1)' : 'scale(.82)';
  }
  getPlayerPos() { return this.mode === 'car' && this.playerCar ? this.playerCar.group.position : this.hero.pos; }
}
