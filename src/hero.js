import * as THREE from 'three';
import { poseHero, poseThug, createThug } from './models.js';
import { WORLD } from './world.js';
import { clamp, lerp, damp, dampAngle, TAU, setCylinderBetween } from './util.js';

export function installHero(Game) {
  const P = Game.prototype;

  P.blockedAt = function (x, z, y, r = 0.45) {
    for (const b of this.world.buildings) {
      if (y < b.h - 0.5 && x > b.minX - r && x < b.maxX + r && z > b.minZ - r && z < b.maxZ + r) return true;
    }
    return false;
  };
  P.capSpeed = function (h, max) {
    const s = Math.hypot(h.vel.x, h.vel.z); if (s > max) { const k = max / s; h.vel.x *= k; h.vel.z *= k; }
  };

  // ------------------------------------------------------------ hero update
  P.updateHero = function (dt) {
    const h = this.hero, cam = this.cam;
    for (const k of ['strikeCd', 'zipCd', 'venomCd', 'bombCd', 'jackCd', 'swingCooldown', 'invuln']) h[k] = Math.max(0, h[k] - dt);
    if (h.health > 0 && this.time - h.lastHurt > 5.5 && h.health < 100) h.health = Math.min(100, h.health + 8 * dt);
    if (h.landTimer > 0) h.landTimer = Math.max(0, h.landTimer - dt * 2.0);

    // pulses / one-shot actions
    if (this.pulse.venom) { this.pulse.venom = false; this.doVenom(); }
    if (this.pulse.bomb) { this.pulse.bomb = false; this.doBomb(); }
    if (this.pulse.zip) { this.pulse.zip = false; this.doZip(); }
    if (this.pulse.strike) { this.pulse.strike = false; this.doStrike(); }

    // input
    let ix = (this.keys.has('KeyD') ? 1 : 0) - (this.keys.has('KeyA') ? 1 : 0) + this.joy.x;
    let iy = (this.keys.has('KeyW') ? 1 : 0) - (this.keys.has('KeyS') ? 1 : 0) + this.joy.y;
    ix = clamp(ix, -1, 1); iy = clamp(iy, -1, 1); const mag = Math.hypot(ix, iy); if (mag > 1) { ix /= mag; iy /= mag; }
    const fwdX = Math.sin(cam.yaw), fwdZ = Math.cos(cam.yaw), rightX = Math.cos(cam.yaw), rightZ = -Math.sin(cam.yaw);
    const wish = { x: fwdX * iy + rightX * ix, z: fwdZ * iy + rightZ * ix };
    const moving = Math.hypot(wish.x, wish.z) > 0.12;
    const sprint = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    const swingHold = this.keys.has('Space') || this.touch.swing;
    const wingHold = sprint || this.touch.wings;

    // dash (web strike)
    if (h.dash) {
      const d = h.dash; d.elapsed += dt; const t = clamp(d.elapsed / d.duration, 0, 1); const e = 1 - Math.pow(1 - t, 3);
      let destX, destZ, destY;
      if (d.kind === 'enemy') {
        const en = d.ref; destX = en.pos.x - d.dirX * 1.35; destZ = en.pos.z - d.dirZ * 1.35; destY = en.pos.y;
        d.aim.set(en.pos.x, en.pos.y + 1.25 * en.scale, en.pos.z);
      } else {
        const c = d.ref; destX = c.group.position.x - d.dirX * 2.7; destZ = c.group.position.z - d.dirZ * 2.7; destY = 0;
        d.aim.set(c.group.position.x, 0.9, c.group.position.z);
      }
      h.pos.x = lerp(d.from.x, destX, e); h.pos.z = lerp(d.from.z, destZ, e); h.pos.y = lerp(d.from.y, destY, e) + Math.sin(Math.PI * t) * 1.5;
      h.yaw = dampAngle(h.yaw, Math.atan2(d.dirX, d.dirZ), 16, dt);
      if (t >= 1) {
        h.dash = null; h.onGround = false; h.airTime = 0.27; h.vel.set(0, 2.2, 0); h.strikeCd = 0.34;
        if (d.kind === 'enemy') { if (d.ref.alive) this.damageEnemy(d.ref, d.ref.boss ? 2 : 1); }
        else if (!d.ref.disabled) this.hitCar(d.ref, 1, 'web');
        this.cam.shake += 0.22;
      }
      this.jumpQueued = false;
      return;
    }
    // web zip / point launch
    if (h.zip) {
      const z = h.zip; z.elapsed += dt; const t = clamp(z.elapsed / z.duration, 0, 1); const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      h.pos.lerpVectors(z.from, z.target, e); h.vel.set(0, 0, 0);
      const dx = z.target.x - z.from.x, dz = z.target.z - z.from.z; if (Math.hypot(dx, dz) > 0.2) h.yaw = Math.atan2(dx, dz);
      if (t >= 1) {
        h.zip = null; const fx = Math.sin(cam.yaw), fz = Math.cos(cam.yaw);
        h.vel.set(fx * 15, 12.6, fz * 15); h.onGround = false; h.airTime = 0.3; h.yaw = Math.atan2(fx, fz); h.zipCd = 0.9;
        this.audio.whoosh(); cam.manual = 0; cam.yaw = h.yaw; h.gliding = false;
      }
      this.jumpQueued = false;
      return;
    }

    // continue swing
    if (h.swingActive) {
      if (swingHold) { this.updateSwingPhysics(dt, wish, moving); this.jumpQueued = false; return; }
      this.releaseSwing(true);
    }

    if (h.onGround) {
      h.airTime = 0; h.gliding = false;
      const speed = wingHold ? 10.6 : 7.4;
      h.vel.x = damp(h.vel.x, wish.x * speed, moving ? 13 : 10, dt);
      h.vel.z = damp(h.vel.z, wish.z * speed, moving ? 13 : 10, dt);
      h.vel.y = 0;
      if (this.jumpQueued) {
        this.jumpQueued = false; h.vel.y = 12.4; h.onGround = false; h.airTime = 0.1; h.landTimer = 0; this.audio.whoosh();
        this.effects.burst(new THREE.Vector3(h.pos.x, h.pos.y + 0.1, h.pos.z), '#d9c9ff', 6, 2.5, { life: 0.35, grav: -3, up: 1 });
      } else {
        this.integrateHero(dt);
      }
    } else {
      h.airTime += dt; h.gliding = false;
      const hs = Math.hypot(h.vel.x, h.vel.z);
      const canSwing = swingHold && h.swingCooldown <= 0 && h.airTime > 0.2 && h.vel.y < 10;
      const wantGlide = !swingHold && wingHold && h.airTime > 0.16 && h.vel.y < 7 && (moving || hs > 3);
      if (canSwing) {
        const dx = moving ? wish.x : (hs > 2 ? h.vel.x / hs : Math.sin(cam.yaw));
        const dz = moving ? wish.z : (hs > 2 ? h.vel.z / hs : Math.cos(cam.yaw));
        if (this.attachSwing(dx, dz)) { this.jumpQueued = false; this.updateSwingPhysics(dt, wish, moving); return; }
      }
      if (wantGlide) {
        h.gliding = true;
        let dx, dz;
        if (moving) { dx = wish.x; dz = wish.z; } else { dx = Math.sin(h.yaw); dz = Math.cos(h.yaw); }
        const cur = h.vel.x * dx + h.vel.z * dz, targetSpeed = 21;
        const acc = Math.min(1, dt * 2.0);
        h.vel.x += dx * (targetSpeed - cur) * acc; h.vel.z += dz * (targetSpeed - cur) * acc;
        // lateral damping relative to glide direction
        const lat = h.vel.x * -dz + h.vel.z * dx; const dl = Math.exp(-3.5 * dt);
        h.vel.x += -dz * lat * (dl - 1); h.vel.z += dx * lat * (dl - 1);
        if (h.vel.y > 0) h.vel.y = damp(h.vel.y, 0, 2.8, dt);
        else if (h.vel.y > -2.4) h.vel.y -= 26 * 0.34 * dt;
        else h.vel.y = damp(h.vel.y, -2.4, 3.2, dt);
        this.capSpeed(h, 24);
        this.integrateHero(dt);
      } else {
        h.vel.y -= 26 * dt; if (h.vel.y < -34) h.vel.y = -34;
        if (moving) { h.vel.x += wish.x * 11 * dt; h.vel.z += wish.z * 11 * dt; }
        this.capSpeed(h, 26);
        this.integrateHero(dt);
      }
    }
    // facing
    const hv = Math.hypot(h.vel.x, h.vel.z);
    if (h.onGround && moving) h.yaw = dampAngle(h.yaw, Math.atan2(wish.x, wish.z), 14, dt);
    else if (hv > 1.0) h.yaw = dampAngle(h.yaw, Math.atan2(h.vel.x, h.vel.z), h.onGround ? 14 : 7, dt);

    // fall off island guard
    if (h.pos.y < -8) { h.pos.copy(WORLD_SPAWN_SAFE); h.vel.set(0, 0, 0); }
    this.jumpQueued = false;
  };

  P.integrateHero = function (dt, isSwing = false) {
    const h = this.hero, pos = h.pos, vel = h.vel;
    const px0 = pos.x, pz0 = pos.z;
    let nx = pos.x + vel.x * dt, nz = pos.z + vel.z * dt;
    if (Math.abs(nx) > 205) { nx = clamp(nx, -205, 205); vel.x *= -0.2; }
    if (Math.abs(nz) > 205) { nz = clamp(nz, -205, 205); vel.z *= -0.2; }
    const r = 0.48;
    let hit = false;
    for (const b of this.world.buildings) {
      if (pos.y >= b.h - 0.12) continue;
      const newInX = nx > b.minX - r && nx < b.maxX + r, newInZ = nz > b.minZ - r && nz < b.maxZ + r;
      if (!newInX || !newInZ) continue;
      const oldInX = px0 > b.minX - r && px0 < b.maxX + r, oldInZ = pz0 > b.minZ - r && pz0 < b.maxZ + r;
      if (!oldInX) { nx = px0 > (b.minX + b.maxX) / 2 ? b.maxX + r : b.minX - r; vel.x = 0; hit = true; }
      else if (!oldInZ) { nz = pz0 > (b.minZ + b.maxZ) / 2 ? b.maxZ + r : b.minZ - r; vel.z = 0; hit = true; }
      else { nx = px0; nz = pz0; vel.x = 0; vel.z = 0; hit = true; }
    }
    pos.x = nx; pos.z = nz;
    if (hit && !isSwing) { /* slide handled by zeroed axis */ }
    if (h.onGround) {
      const floor = this.world.roofAt(pos.x, pos.z, pos.y);
      if (floor < pos.y - 0.7) { h.onGround = false; h.airTime = 0; pos.y += 0.01; }
      else { pos.y = floor; vel.y = 0; }
    }
    if (!h.onGround) {
      pos.y += vel.y * dt;
      const floor = this.world.roofAt(pos.x, pos.z, pos.y);
      if (pos.y <= floor + 0.001 && vel.y <= 0) {
        const impact = -vel.y;
        pos.y = floor; vel.y = 0; h.onGround = true; h.gliding = false; h.landTimer = clamp(impact / 28, 0.16, 0.55);
        if (impact > 10) {
          this.cam.shake += clamp(impact / 90, 0.1, 0.4);
          this.effects.burst(new THREE.Vector3(pos.x, floor + 0.15, pos.z), '#d9c3ff', 8, 4.5, { life: 0.4, grav: -5, up: 1.2 });
        }
        if (isSwing && h.swingActive) this.releaseSwing(false);
      }
    }
  };

  // ------------------------------------------------------------ web swinging
  P.findSwingAnchor = function (dx, dz) {
    const h = this.hero, pos = h.pos; const fx = dx, fz = dz;
    let best = null, bestScore = -1e9;
    for (const a of this.world.anchors) {
      const ax = a.pos.x - pos.x, az = a.pos.z - pos.z, ay = a.pos.y - pos.y;
      const dh = Math.hypot(ax, az); if (dh < 7 || dh > 48) continue;
      if (ay < 5.5 || ay > 48) continue;
      const ahead = (ax * fx + az * fz) / dh; if (ahead < 0.12) continue;
      const dist = Math.hypot(dh, ay); if (dist > 52) continue;
      let score = ahead * 3.1 - Math.abs(dh - 24) * 0.065 - Math.abs(ay - 17) * 0.03 - Math.abs(dist - 32) * 0.02;
      if (a.pos.y - dist * 0.96 < 2.0) score -= 1.2;
      if (a.pos.y > 70) score += 0.25;
      if (score > bestScore) { bestScore = score; best = a.pos; }
    }
    if (best) return best;
    // fallback sky-hook keeps traversal flowing even in low-rise districts
    return new THREE.Vector3(pos.x + fx * 21 + Math.sin(this.cam.yaw) * 3, pos.y + 27, pos.z + fz * 21 + Math.cos(this.cam.yaw) * 3);
  };
  P.attachSwing = function (dx, dz) {
    const h = this.hero; const anchor = this.findSwingAnchor(dx, dz);
    if (!anchor) return false;
    const dist = h.pos.distanceTo(anchor); if (dist < 6) return false;
    h.swingAnchor.copy(anchor); h.swingLen = Math.max(9, dist * 0.96); h.swingActive = true; h.swingTime = 0; h.airTime = 0.3;
    h.onGround = false; h.gliding = false; h.swingSide = diagSide(h);
    h.yaw = Math.atan2(dx, dz);
    h.vel.x += dx * 4.8; h.vel.z += dz * 4.8; h.vel.y += 1.4;
    this.audio.thwip();
    this.effects.burst(h.swingAnchor, '#c7f6ff', 7, 2.2, { life: 0.3, grav: -2, spread: 0.1 });
    this.cam.manual = Math.min(this.cam.manual, 0.25);
    return true;
  };
  function diagSide(h) { return 1; }
  P.releaseSwing = function (boost) {
    const h = this.hero; if (!h.swingActive) return;
    h.swingActive = false; h.swingCooldown = 0.14;
    if (boost) {
      const hs = Math.hypot(h.vel.x, h.vel.z);
      const mul = clamp(1 + 4.5 / Math.max(hs, 7), 1.04, 1.16);
      h.vel.x *= mul; h.vel.z *= mul; h.vel.y += 4.8;
      this.audio.whoosh();
      this.effects.burst(new THREE.Vector3(h.pos.x, h.pos.y + 1.2, h.pos.z), '#9ff4ff', 5, 3.5, { life: 0.35, grav: 0 });
    }
  };
  P.updateSwingPhysics = function (dt, wish, moving) {
    const h = this.hero, a = h.swingAnchor;
    h.swingTime += dt;
    h.vel.y -= 27 * dt;
    const hs = Math.hypot(h.vel.x, h.vel.z);
    if (hs > 1.5) { h.vel.x += (h.vel.x / hs) * 4.2 * dt; h.vel.z += (h.vel.z / hs) * 4.2 * dt; }
    if (moving) { h.vel.x += wish.x * 10.5 * dt; h.vel.z += wish.z * 10.5 * dt; }
    const drag = 1 - 0.03 * dt; h.vel.x *= drag; h.vel.z *= drag;
    this.capSpeed(h, 46);
    this.integrateHero(dt, true);
    if (h.onGround) { if (h.swingActive) this.releaseSwing(false); return; }
    let dx = h.pos.x - a.x, dy = h.pos.y - a.y, dz = h.pos.z - a.z;
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (d > h.swingLen && d > 1e-4) {
      const nx = dx / d, ny = dy / d, nz = dz / d;
      h.pos.set(a.x + nx * h.swingLen, a.y + ny * h.swingLen, a.z + nz * h.swingLen);
      const radial = h.vel.x * nx + h.vel.y * ny + h.vel.z * nz;
      if (radial > 0) { h.vel.x -= nx * radial; h.vel.y -= ny * radial; h.vel.z -= nz * radial; }
    }
    // skim guard so a low swing doesn't scrape the asphalt
    if (h.pos.y < 2.4 && h.vel.y < 0) h.vel.y += 26 * dt;
    const fx = Math.sin(h.yaw), fz = Math.cos(h.yaw);
    const along = (h.pos.x - a.x) * fx + (h.pos.z - a.z) * fz;
    if (h.swingTime > 0.35 && (along > 1.8 || h.swingTime > 3.8 || h.pos.y > a.y - 1.0)) this.releaseSwing(true);
  };

  P.findZipTarget = function () {
    const h = this.hero, pos = h.pos; const fx = Math.sin(this.cam.yaw), fz = Math.cos(this.cam.yaw);
    let best = null, bestScore = -1e9;
    for (const a of this.world.anchors) {
      const dx = a.pos.x - pos.x, dz = a.pos.z - pos.z, dy = a.pos.y - pos.y;
      const dh = Math.hypot(dx, dz); if (dh < 7 || dh > 64) continue;
      if (dy < 2.0 || dy > 52) continue;
      const ahead = (dx * fx + dz * fz) / dh; if (ahead < 0.08) continue;
      const score = ahead * 2.8 - Math.abs(dh - 32) * 0.055 - Math.abs(dy - 24) * 0.02 + a.pos.y * 0.012;
      if (score > bestScore) { bestScore = score; best = a; }
    }
    if (!best) {
      for (const a of this.world.anchors) {
        const dh = Math.hypot(a.pos.x - pos.x, a.pos.z - pos.z), dy = a.pos.y - pos.y;
        if (dh > 9 && dh < 40 && dy > 5 && dy < 35) { const sc = -dh * 0.1 + dy * 0.06; if (sc > bestScore) { bestScore = sc; best = a; } }
      }
    }
    if (!best) return null;
    return new THREE.Vector3(best.pos.x + best.inX * 1.3, best.pos.y + 0.15, best.pos.z + best.inZ * 1.3);
  };
  P.doZip = function () {
    const h = this.hero; if (h.zip || h.dash || h.zipCd > 0) return;
    const t = this.findZipTarget();
    if (!t) { h.zipCd = 0.3; this.audio.denied(); this.toast('NO ANCHOR IN RANGE'); return; }
    const dist = h.pos.distanceTo(t);
    h.zip = { from: h.pos.clone(), target: t.clone(), elapsed: 0, duration: clamp(dist / 64, 0.18, 0.5) };
    h.swingActive = false; h.gliding = false; h.onGround = false; h.airTime = 0.3; this.jumpQueued = false;
    this.audio.thwip(); this.audio.whoosh();
  };

  // ------------------------------------------------------------ combat
  P.findStrikeTarget = function () {
    if (this.mode !== 'hero') return null;
    const h = this.hero, origin = h.pos; const fx = Math.sin(this.cam.yaw), fz = Math.cos(this.cam.yaw);
    let best = null, bestScore = 1e9;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const dx = e.pos.x - origin.x, dz = e.pos.z - origin.z, dy = Math.abs(e.pos.y - origin.y);
      const dh = Math.hypot(dx, dz); if (dh > 36 || dy > 14) continue;
      const align = (dx * fx + dz * fz) / Math.max(dh, 0.1);
      const score = dh - align * 10 - (e.boss ? 1.5 : 0);
      if (score < bestScore) { bestScore = score; best = { kind: 'enemy', ref: e, dist: dh }; }
    }
    if (best) return best;
    const cars = [];
    if (this.mission.phase === 'chase' && this.mission.data?.car && !this.mission.data.car.disabled) cars.push(this.mission.data.car);
    for (const v of this.vehicles) { if (v.disabled || v === this.playerCar) continue; if (v.kind === 'getaway') continue; cars.push(v); }
    let carBest = null, carScore = 1e9;
    for (const c of cars) {
      const cp = c.group.position; const dx = cp.x - origin.x, dz = cp.z - origin.z, dy = Math.abs(cp.y - origin.y);
      const dh = Math.hypot(dx, dz); const isGetaway = c.kind === 'getaway';
      if (dh > (isGetaway ? 48 : 26) || dy > 7) continue;
      const align = (dx * fx + dz * fz) / Math.max(dh, 0.1);
      if (!isGetaway && align < 0.5) continue;
      if (isGetaway && align < -0.5 && dh > 24) continue;
      const score = dh - align * (isGetaway ? 5 : 9) - (isGetaway ? 8 : 0);
      if (score < carScore) { carScore = score; carBest = { kind: 'car', ref: c, dist: dh }; }
    }
    return carBest;
  };
  P.doStrike = function () {
    const h = this.hero; if (this.mode !== 'hero' || h.dash || h.zip || h.strikeCd > 0) return;
    const t = this.findStrikeTarget();
    if (!t) {
      const fx = Math.sin(this.cam.yaw), fz = Math.cos(this.cam.yaw);
      h.vel.x += fx * 8; h.vel.z += fz * 8; if (h.onGround) { h.onGround = false; h.airTime = 0.22; h.vel.y = 3.2; }
      h.strikeCd = 0.36; this.audio.thwip();
      const from = new THREE.Vector3(h.pos.x, h.pos.y + 1.6, h.pos.z);
      this.webFling = { to: from.clone().add(new THREE.Vector3(fx * 22, 9, fz * 22)), t: 0.16 };
      this.effects.burst(new THREE.Vector3(h.pos.x, h.pos.y + 1.4, h.pos.z), '#c7f6ff', 5, 3.5, { life: 0.3, grav: 0 });
      return;
    }
    const p = h.pos; let dx, dz;
    if (t.kind === 'enemy') { dx = t.ref.pos.x - p.x; dz = t.ref.pos.z - p.z; }
    else { dx = t.ref.group.position.x - p.x; dz = t.ref.group.position.z - p.z; }
    const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl;
    const dur = clamp((dl - (t.kind === 'enemy' ? 1.35 : 2.7)) / 62, 0.1, 0.34);
    h.dash = { kind: t.kind, ref: t.ref, dirX: dx, dirZ: dz, from: h.pos.clone(), elapsed: 0, duration: dur, aim: new THREE.Vector3() };
    h.swingActive = false; h.gliding = false; h.onGround = false; h.airTime = 0.27; h.zipCd = Math.max(h.zipCd, 0.1);
    this.audio.thwip(); this.audio.whoosh();
  };

  P.doVenom = function () {
    const h = this.hero; if (this.mode !== 'hero' || h.venomCd > 0 || h.zip || h.dash) return;
    h.venomCd = 7.0; const center = new THREE.Vector3(h.pos.x, h.pos.y, h.pos.z);
    this.effects.shockwave(center, '#ffe25c', 10.5, 0.55, center.y + 0.18);
    setTimeout(() => { if (this.state === 'playing' || this.state === 'ending') this.effects.shockwave(center.clone(), '#5ff5ff', 8.5, 0.5, center.y + 0.2); }, 90);
    this.effects.burst(new THREE.Vector3(center.x, center.y + 1, center.z), '#ffe25c', 26, 12, { life: 0.55, grav: -4, spread: 0.6 });
    this.cam.shake += 0.5; this.audio.blast();
    const hand = new THREE.Vector3(center.x, center.y + 1.6, center.z);
    let hits = 0;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const d = Math.hypot(e.pos.x - center.x, e.pos.z - center.z);
      if (d < 10.5 && Math.abs(e.pos.y - center.y) < 5) {
        hits++; const ep = new THREE.Vector3(e.pos.x, e.pos.y + 1.2 * e.scale, e.pos.z);
        this.effects.bolt(hand, ep, '#ffe25c', 1.4); this.effects.burst(ep, '#ffe25c', 12, 7, { life: 0.5 });
        const ang = Math.atan2(e.pos.z - center.z, e.pos.x - center.x); e.pos.x += Math.cos(ang) * 1.2; e.pos.z += Math.sin(ang) * 1.2;
        this.damageEnemy(e, 2, 'venom', { knock: 0 });
      }
    }
    if (hits) this.floatText(new THREE.Vector3(center.x, center.y + 2.4, center.z), 'VENOM BLAST!', 'gold');
  };
  P.doBomb = function () {
    const h = this.hero; if (this.mode !== 'hero' || h.bombCd > 0 || h.zip || h.dash) return;
    h.bombCd = 6.0;
    let target = null, best = 28;
    for (const e of this.enemies) {
      if (!e.alive) continue; const d = Math.hypot(e.pos.x - h.pos.x, e.pos.z - h.pos.z);
      if (d < best && Math.abs(e.pos.y - h.pos.y) < 8) { best = d; target = e.pos.clone(); }
    }
    if (!target) {
      const fx = Math.sin(this.cam.yaw), fz = Math.cos(this.cam.yaw);
      target = new THREE.Vector3(h.pos.x + fx * 12, h.pos.y, h.pos.z + fz * 12);
    }
    const center = new THREE.Vector3(target.x, target.y, target.z);
    this.effects.shockwave(center, '#c9a3ff', 7.5, 0.5, center.y + 0.15);
    this.effects.burst(new THREE.Vector3(center.x, center.y + 1.2, center.z), '#f5eaff', 24, 9, { life: 0.65, grav: -7, up: 2, spread: 0.8 });
    this.effects.burst(new THREE.Vector3(center.x, center.y + 1.2, center.z), '#b888ff', 12, 5, { life: 0.7, grav: -3, spread: 0.8 });
    this.cam.shake += 0.3; this.audio.bomb();
    for (const e of this.enemies) {
      if (!e.alive) continue; const d = Math.hypot(e.pos.x - center.x, e.pos.z - center.z);
      if (d < 7.5 && Math.abs(e.pos.y - center.y) < 6) this.damageEnemy(e, 1, 'web', { stun: e.boss ? 1.4 : 2.8, knock: 0 });
    }
    this.floatText(new THREE.Vector3(center.x, center.y + 2.2, center.z), 'WEB BOMB!', 'cyan');
  };

  P.showCombo = function () {
    if (this.combo < 2) return;
    const el = document.getElementById('combo-big'); el.innerHTML = `x${this.combo}<small>COMBO</small>`; el.classList.add('show');
  };
  P.damageEnemy = function (e, dmg, src = 'web', opts = {}) {
    if (!e || !e.alive) return;
    e.hp -= dmg; e.cocoonT = 0.32; e.barFg.scale.x = Math.max(0, e.hp / e.maxHp);
    if (opts.stun) e.stunT = Math.max(e.stunT, opts.stun);
    if (e.hp <= 0) { this.killEnemy(e); return; }
    this.combo++; this.comboTimer = 3.4; this.showCombo();
    const p = new THREE.Vector3(e.pos.x, e.pos.y + 1.3 * e.scale, e.pos.z);
    const kb = opts.knock ?? 5;
    if (kb) {
      const dx = e.pos.x - this.hero.pos.x, dz = e.pos.z - this.hero.pos.z, dl = Math.hypot(dx, dz) || 1;
      const kx = e.pos.x + (dx / dl) * kb * 0.45, kz = e.pos.z + (dz / dl) * kb * 0.45;
      if (e.bounds) { e.pos.x = clamp(kx, e.bounds.minX, e.bounds.maxX); e.pos.z = clamp(kz, e.bounds.minZ, e.bounds.maxZ); }
      else if (!this.blockedAt(kx, kz, e.pos.y, 0.4)) { e.pos.x = kx; e.pos.z = kz; }
    }
    this.effects.burst(p, '#ffffff', 11, 5.5, { life: 0.42 });
    this.effects.burst(p, '#ff6fb5', 6, 4, { life: 0.5 });
    this.cam.shake += 0.18; this.audio.hit();
    this.floatText(p, dmg > 1 ? `-${dmg}` : (Math.random() > 0.5 ? 'POW!' : 'THWIP!'), 'pink');
  };
  P.killEnemy = function (e) {
    if (!e.alive) return;
    e.alive = false; e.deadT = 0; e.hp = 0; e.bar.visible = false; e.cocoonT = 0; e.windup = 0; e.state = 'dead';
    e.group.rotation.x = 0;
    this.takedowns++; this.combo++; this.comboTimer = 3.4; this.showCombo();
    const p = new THREE.Vector3(e.pos.x, e.pos.y + 1.2 * e.scale, e.pos.z);
    this.effects.burst(p, '#ff3d9a', 16, 7, { life: 0.65, up: 2 });
    this.effects.burst(p, '#ffffff', 10, 5, { life: 0.5 });
    this.addCash(e.boss ? 500 : 25); this.floatText(p, e.boss ? '+$500' : '+$25');
    if (e.boss) {
      this.cam.shake += 0.85; this.audio.blast(); this.effects.shockwave(new THREE.Vector3(e.pos.x, e.pos.y + 0.2, e.pos.z), '#ffcf4a', 16, 0.8);
      for (const o of this.enemies) if (o !== e && o.alive) { o.hp = 0; this.killEnemy(o); }
    }
  };

  P.hurtHero = function (dmg, sourcePos = null) {
    const h = this.hero; if (this.state !== 'playing' || h.invuln > 0) return;
    h.health -= dmg; h.lastHurt = this.time; this.combo = 0; document.getElementById('combo-big').classList.remove('show');
    this.cam.shake += 0.4; this.audio.hurt(); this.flashDamage();
    this.floatText(new THREE.Vector3(h.pos.x, h.pos.y + 2.2, h.pos.z), `-${dmg}`, 'pink');
    if (sourcePos && this.mode === 'hero' && !h.swingActive) {
      const dx = h.pos.x - sourcePos.x, dz = h.pos.z - sourcePos.z, dl = Math.hypot(dx, dz) || 1;
      h.vel.x += (dx / dl) * 7; h.vel.z += (dz / dl) * 7; h.vel.y = Math.max(h.vel.y, 4.2); h.onGround = false; h.airTime = 0.2;
    }
    if (h.health <= 0) { h.health = 0; this.startWasted(); }
  };
  P.startWasted = function () {
    if (this.state !== 'playing') return;
    const h = this.hero; this.state = 'dead'; h.dash = null; h.zip = null; h.swingActive = false; h.gliding = false;
    this.keys.clear(); this.touch.swing = this.touch.wings = false; this.joy.x = this.joy.y = 0;
    document.getElementById('combo-big').classList.remove('show');
    document.getElementById('wasted-screen').classList.remove('hidden'); this.setMobileVisible(false);
    this.audio.fadeMusic(0.05, 0.4);
    if (document.pointerLockElement) document.exitPointerLock?.();
    this.clearTimers('wasted'); this._t_wasted = setTimeout(() => this.respawn(), 4500);
  };
  P.respawn = function () {
    if (this.state !== 'dead') return;
    this.clearTimers('wasted'); document.getElementById('wasted-screen').classList.add('hidden');
    const idx = Math.min(this.mission.index, 3);
    const wasFree = this.mission.phase === 'free';
    const h = this.hero;
    if (this.playerCar) { this.playerCar.riding = false; this.playerCar = null; }
    this.mode = 'hero'; h.group.visible = true; this.heroShadow.visible = true; document.getElementById('hud').classList.remove('driving');
    document.getElementById('speedo').classList.add('hidden');
    this.clearMissionActors(); for (const c of this.cops) this.scene.remove(c.group); this.cops = [];
    this.heat = 0; this.heatDecay = 0; this.side.active = false; this.hideSideMarker();
    this.addCash(-Math.min(this.cash, 150));
    h.health = 100; h.lastHurt = -99; h.dead = false; h.vel.set(0, 0, 0); h.pos.copy(WORLD.SPAWN); h.yaw = -2.356; h.onGround = true; h.airTime = 0;
    h.swingActive = false; h.gliding = false; h.dash = null; h.zip = null; h.webFlash = null; h.invuln = 1.5;
    this.cam.yaw = -2.356; this.cam.pitch = 0.2; this.cam.manual = 0; this.cam.fov = 62; this.cam.shake = 0; this.cam.blend = 0;
    this.state = 'playing'; this.clock.getDelta();
    this.audio.fadeMusic(0.19, 0.5); this.setMobileVisible(true);
    if (wasFree) {
      this.mission = { index: 3, phase: 'free', target: new THREE.Vector3(24, 78, 34), label: 'DON VOLTAGE', timer: 0, data: {}, nextT: 0, mainPhase: 'free', mainTarget: null };
      this.hideMarker(); document.getElementById('boss-bar').classList.add('hidden'); this.updateObjectiveHUD();
      this.toast('BACK ON YOUR FEET — FREE ROAM · $150 MEDICAL BILL', 'gold');
    } else {
      this.startMission(idx, true);
      this.toast('BACK ON YOUR FEET — $150 MEDICAL BILL', 'gold');
    }
  };

  // ------------------------------------------------------------ enemies
  P.spawnEnemy = function (x, y, z, opts = {}) {
    const boss = !!opts.boss, brute = !!opts.brute;
    const model = createThug({ boss, brute, color: opts.color });
    model.group.position.set(x, y, z);
    model.group.rotation.y = Math.random() * TAU;
    this.scene.add(model.group);
    const hp = opts.hp ?? (boss ? 24 : brute ? 5 : 3);
    const e = {
      kind: opts.kind || 'cartel', model, group: model.group, parts: model.parts, bar: model.bar, barFg: model.barFg,
      boss, brute, scale: model.scale, pos: model.group.position, y, hp, maxHp: hp, alive: true,
      speed: boss ? 4.9 : brute ? 3.9 : 4.7, speedNow: 0, state: 'idle', windup: 0, windupMax: 1, cool: 0.6 + Math.random() * 0.9,
      stunT: 0, hitFlash: 0, cocoonT: 0, deadT: 0, sideHitCd: 0, bounds: opts.bounds || null,
      seed: Math.random() * 10, phaseT: Math.random() * 6, shockCd: 3.2, specialT: 0,
    };
    e.group.userData.enemy = e;
    e.bar.visible = true; e.barFg.scale.x = 1;
    this.enemies.push(e);
    return e;
  };
  P.updateEnemies = function (dt) {
    if (this.comboTimer > 0) { this.comboTimer -= dt; if (this.comboTimer <= 0) { this.combo = 0; document.getElementById('combo-big').classList.remove('show'); } }
    const h = this.hero; const pp = this.getPlayerPos();
    const carSpeed = this.mode === 'car' && this.playerCar ? Math.hypot(this.playerCar.vx, this.playerCar.vz) : 0;
    if (!this.pendingShocks) this.pendingShocks = [];
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (!e.alive) {
        e.deadT += dt;
        if (e.deadT > 2.2) { this.scene.remove(e.group); this.enemies.splice(i, 1); }
        continue;
      }
      if (e.cocoonT > 0) { e.cocoonT -= dt; e.model.cocoon.visible = true; } else e.model.cocoon.visible = false;
      if (e.sideHitCd > 0) e.sideHitCd -= dt;
      if (e.boss) { e.shockCd -= dt; if (e.specialT > 0) e.specialT -= dt; }
      if (e.stunT > 0) { e.stunT -= dt; e.state = 'webbed'; e.speedNow = 0; e.windup = 0; continue; }
      const dx = pp.x - e.pos.x, dz = pp.z - e.pos.z, dy = Math.abs(pp.y - e.pos.y);
      const dist = Math.hypot(dx, dz);
      if (e.cool > 0) e.cool -= dt;
      if (dist > 44 || dy > 12) { e.state = 'idle'; e.windup = 0; e.speedNow = 0; continue; }
      // boss telegraphed shock
      if (e.boss && e.shockCd <= 0 && dist < 16 && dy < 3.2) {
        e.shockCd = 6.2; e.specialT = 0.6;
        this.effects.hazard(new THREE.Vector3(pp.x, e.pos.y, pp.z), 4.6, 1.15);
        this.pendingShocks.push({ t: 1.15, pos: new THREE.Vector3(pp.x, e.pos.y, pp.z), radius: 4.9, y: e.pos.y });
        this.audio.tone?.('sawtooth', 220, 660, 0.4, 0.2);
        this.toast('DON VOLTAGE IS CHARGING A SHOCK — MOVE!', 'gold', 1500);
      }
      if (e.windup > 0) {
        e.windup -= dt; e.state = 'attack'; e.speedNow = 0;
        if (e.windup <= 0) {
          if (dist < (e.boss ? 4.5 : 3.2) && dy < 2.5) this.hurtHero(e.boss ? 18 : 9, e.pos);
          e.cool = e.boss ? 1.05 : 1.35;
          this.effects.shockwave(new THREE.Vector3(e.pos.x, e.pos.y + 0.1, e.pos.z), e.boss ? '#ffcf4a' : '#ff3d7a', e.boss ? 4.2 : 2.4, 0.32);
        }
        continue;
      }
      // run-over by player's car
      if (this.mode === 'car' && carSpeed > 7 && dist < 2.4 && dy < 2.5 && e.sideHitCd <= 0) {
        e.sideHitCd = 0.65; this.damageEnemy(e, 2, 'car'); this.cam.shake += 0.25; this.audio.crash();
        if (!e.alive) continue;
      }
      const attackRange = e.boss ? 3.5 : 2.65;
      if (dist < attackRange && dy < 2.3) {
        if (e.cool <= 0) { e.windup = e.boss ? 0.55 : 0.44; e.windupMax = e.windup; e.state = 'attack'; }
        else e.state = 'idle';
        e.speedNow = 0;
        continue;
      }
      // chase with a little flanking weave
      e.phaseT += dt;
      let mx = dx / Math.max(dist, 0.001), mz = dz / Math.max(dist, 0.001);
      const perp = Math.sin(e.phaseT * 1.25 + e.seed) * 0.32;
      mx += -dz / Math.max(dist, 0.001) * perp; mz += dx / Math.max(dist, 0.001) * perp;
      const sp = e.speed * (e.specialT > 0 ? 0.2 : 1) * (e.brute ? 0.9 : 1);
      let nx = e.pos.x + mx * sp * dt, nz = e.pos.z + mz * sp * dt;
      if (e.bounds) {
        nx = clamp(nx, e.bounds.minX, e.bounds.maxX); nz = clamp(nz, e.bounds.minZ, e.bounds.maxZ);
        const cr = e.bounds.crown;
        if (cr && nx > cr.minX - 0.5 && nx < cr.maxX + 0.5 && nz > cr.minZ - 0.5 && nz < cr.maxZ + 0.5) {
          const dl = nx - (cr.minX - 0.5), dr = (cr.maxX + 0.5) - nx, dn = nz - (cr.minZ - 0.5), df = (cr.maxZ + 0.5) - nz;
          const mn = Math.min(dl, dr, dn, df);
          if (mn === dl) nx = cr.minX - 0.5; else if (mn === dr) nx = cr.maxX + 0.5; else if (mn === dn) nz = cr.minZ - 0.5; else nz = cr.maxZ + 0.5;
        }
      } else if (this.blockedAt(nx, nz, e.pos.y, 0.5)) {
        if (!this.blockedAt(nx, e.pos.z, e.pos.y, 0.5)) nz = e.pos.z;
        else if (!this.blockedAt(e.pos.x, nz, e.pos.y, 0.5)) nx = e.pos.x;
        else { nx = e.pos.x; nz = e.pos.z; }
      }
      e.pos.x = nx; e.pos.z = nz; e.state = 'walk'; e.speedNow = sp;
      e.group.rotation.y = dampAngle(e.group.rotation.y, Math.atan2(dx, dz), 9, dt);
    }
    // resolve boss shock hazards
    for (let i = this.pendingShocks.length - 1; i >= 0; i--) {
      const s = this.pendingShocks[i]; s.t -= dt;
      if (s.t <= 0) {
        this.effects.shockwave(new THREE.Vector3(s.pos.x, s.y + 0.18, s.pos.z), '#ff5a3c', 9, 0.55);
        this.effects.burst(new THREE.Vector3(s.pos.x, s.y + 0.6, s.pos.z), '#ffcf4a', 24, 9, { life: 0.6, up: 3 });
        this.audio.blast(); this.cam.shake += 0.65;
        const p2 = this.getPlayerPos();
        if (Math.hypot(p2.x - s.pos.x, p2.z - s.pos.z) < s.radius && Math.abs(p2.y - s.y) < 2.6) this.hurtHero(20, s.pos);
        this.pendingShocks.splice(i, 1);
      }
    }
  };
  P.updateEnemyVisuals = function (dt) {
    for (const e of this.enemies) {
      if (e.alive) {
        let st = 'idle';
        if (e.windup > 0) st = 'attack'; else if (e.stunT > 0) st = 'webbed'; else if (e.state === 'walk') st = 'walk';
        const wind = e.windup > 0 ? 1 - e.windup / Math.max(0.01, e.windupMax) : 0;
        poseThug(e.parts, st, this.time + e.seed, e.speedNow, wind, dt);
        e.bar.quaternion.copy(e.group.quaternion).invert().multiply(this.camera.quaternion);
      } else {
        e.group.rotation.x = -Math.min(1, e.deadT / 0.45) * 1.42;
        if (e.deadT > 1.2) e.group.position.y = e.y - (e.deadT - 1.2) * 0.45;
        e.bar.visible = false;
      }
    }
  };

  // ------------------------------------------------------------ hero + web visuals
  P.updateHeroVisual = function (dt) {
    const h = this.hero, t = this.time;
    const inCar = this.mode === 'car';
    h.group.visible = !inCar;
    if (inCar) return;
    h.group.position.copy(h.pos); h.group.rotation.y = h.yaw;
    let anim = 'idle';
    if (h.dash) anim = 'strike'; else if (h.zip) anim = 'zip'; else if (h.gliding) anim = 'glide';
    else if (h.swingActive) anim = 'swing'; else if (!h.onGround) anim = 'air';
    else if (Math.hypot(h.vel.x, h.vel.z) > 0.8) anim = 'run';
    if (anim === 'run') h.runPhase += Math.hypot(h.vel.x, h.vel.z) * dt * 1.12;
    const lat = h.vel.x * Math.cos(h.yaw) - h.vel.z * Math.sin(h.yaw);
    poseHero(h.parts, anim, {
      t, dt, speed: Math.hypot(h.vel.x, h.vel.z), vy: h.vel.y, phase: h.runPhase, land: h.landTimer, lateral: lat, swingSide: 1,
    });
    h.group.updateMatrixWorld(true);
  };
  P.updateWebVisual = function (dt) {
    const h = this.hero; let show = false, to = null;
    if (this.mode === 'hero') {
      if (h.swingActive) { show = true; to = h.swingAnchor; }
      else if (h.zip) { show = true; to = h.zip.target; }
      else if (h.dash) { show = true; to = h.dash.aim; }
    }
    if (this.webFling && this.webFling.t > 0) { this.webFling.t -= dt; if (!show) { show = true; to = this.webFling.to; } }
    if (show && to) {
      const from = new THREE.Vector3(); h.parts.armR.hand.getWorldPosition(from);
      setCylinderBetween(this.webLine, from, to, 0.04); setCylinderBetween(this.webGlow, from, to, 0.1);
      this.webLine.visible = true; this.webGlow.visible = true;
    } else { this.webLine.visible = false; this.webGlow.visible = false; }
  };
}

const WORLD_SPAWN_SAFE = new THREE.Vector3(72, 42.1, 72);
