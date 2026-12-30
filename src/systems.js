import * as THREE from 'three';
import { WORLD } from './world.js';
import { createCar, createCrate } from './models.js';
import { clamp, damp, dampAngle } from './util.js';
import { MISSIONS, CRATE_SPOTS, fmt, fmtTime, $ } from './game.js';

// Gameplay systems that sit on top of the core Game class: missions, vehicles,
// traffic, shards, crates, police heat and street crimes.
export function installSystems(Game) {
  const P = Game.prototype;

  // ------------------------------------------------------------ shared / mission actors
  P.clearMissionActors = function () {
    if (this.enemies) for (const e of this.enemies) this.scene.remove(e.group);
    this.enemies = [];
    if (this.crates) for (const c of this.crates) this.scene.remove(c.group);
    this.crates = [];
    this.pendingShocks = [];
    if (this.side) { this.side.active = false; this.side.data = {}; }
    this.hideSideMarker?.();
    if (this.mission?.data?.car) {
      const car = this.mission.data.car;
      this.scene.remove(car.group);
      if (this.vehicles) this.vehicles = this.vehicles.filter((v) => v !== car);
      if (this.playerCar === car) { this.playerCar = null; this.mode = 'hero'; }
      this.mission.data.car = null;
    }
    if (this.mission?.data?.boss) this.mission.data.boss = null;
    const bb = $('boss-bar'); if (bb) bb.classList.add('hidden');
  };

  P.updateObjectiveHUD = function () {
    if (!this.mission) return;
    const m = this.mission, def = MISSIONS[m.index] || MISSIONS[0];
    const numEl = $('mission-num'), tagEl = $('mission-tag'), titleEl = $('mission-title'), objEl = $('mission-obj');
    const pipsEl = $('mission-pips'), timerEl = $('mission-timer');
    if (!numEl) return;
    const sidePhase = m.phase === 'side' || m.phase === 'sideFight';
    const freePhase = !sidePhase && m.phase === 'free';
    numEl.textContent = freePhase ? '∞' : String(m.index + 1).padStart(2, '0');
    tagEl.textContent = sidePhase ? 'STREET CRIME' : freePhase ? 'FREE ROAM' : def.tag;
    titleEl.textContent = sidePhase ? 'STREET CRIME' : freePhase ? 'PALMETTO BAY' : def.title;

    let obj = def.desc;
    let pips = null, done = 0;
    const data = m.data || {};
    if (sidePhase) {
      obj = m.phase === 'side' ? 'Get to the street crime before it gets away.' : 'Take down the crew.';
      const total = Math.max(1, data.total || 1), left = (this.side?.enemies || []).filter((e) => e.alive).length;
      pips = total; done = total - left;
    } else if (m.phase === 'free') {
      obj = 'Palmetto Bay is yours. Keep swinging, keep causing trouble.';
    } else if (m.phase === 'passed') {
      obj = m.index === 3 ? 'Don Voltage is finished. The city is yours.' : 'Mission passed. Next job incoming…';
      pips = data.pipTotal || 0; done = pips;
    } else if (m.index === 0) {
      if (m.phase === 'travel') obj = 'Swing down to the cartel deal at 5th & Ocean.';
      else if (m.phase === 'fight') { const left = this.enemies.filter((e) => e.alive).length; obj = `Take down the cartel crew — ${left} left.`; pips = data.total || 4; done = pips - left; }
    } else if (m.index === 1) {
      if (m.phase === 'travel') obj = 'Reach the getaway meet downtown.';
      else if (m.phase === 'chase') {
        const car = data.car; const hp = car ? Math.max(0, car.hp) : 0, max = car?.maxHp || 3;
        obj = 'Web the getaway car to a stop. Web Strike it until it stalls.'; pips = max; done = max - hp;
      }
    } else if (m.index === 2) {
      if (m.phase === 'sky') {
        const got = this.crates ? this.crates.filter((c) => c.collected).length : 0;
        obj = `Swing through the sky-drop crates — ${got}/3 collected.`; pips = 3; done = got;
      } else if (m.phase === 'travel') obj = 'Swing through the three sky-drop crates before time runs out.';
    } else if (m.index === 3) {
      if (m.phase === 'travel') obj = 'Climb the VICE tower and reach the roof.';
      else if (m.phase === 'boss') {
        const b = data.boss; const pct = b && b.alive ? Math.max(0, Math.round((b.hp / b.maxHp) * 100)) : 0;
        obj = 'Take down Don Voltage — watch for his charged shock.'; pips = 4; done = Math.ceil((1 - pct / 100) * 4);
      }
    }
    if (objEl.textContent !== obj) objEl.textContent = obj;

    if (pipsEl) {
      const want = pips || 0;
      if (want > 0) {
        let html = '';
        for (let i = 0; i < want; i++) html += `<i class="${i < done ? 'done' : 'on'}"></i>`;
        html += `<span>${Math.min(done, want)}/${want}</span>`;
        if (pipsEl._html !== html) { pipsEl.innerHTML = html; pipsEl._html = html; }
      } else if (pipsEl._html !== '') { pipsEl.innerHTML = ''; pipsEl._html = ''; }
    }
    const showTimer = m.index === 2 && m.phase === 'sky';
    timerEl.classList.toggle('hidden', !showTimer);
    if (showTimer) { timerEl.textContent = fmtTime(m.timer); timerEl.classList.toggle('low', m.timer < 15); }
  };

  // ------------------------------------------------------------ mission flow
  P.startMission = function (index, isRetry = false) {
    index = clamp(index, 0, MISSIONS.length - 1);
    const def = MISSIONS[index];
    // Clear mission-only actors, but don't touch traffic/cops.
    for (const e of this.enemies) this.scene.remove(e.group);
    this.enemies = [];
    for (const c of this.crates) this.scene.remove(c.group);
    this.crates = [];
    this.pendingShocks = [];
    if (this.mission?.data?.car) {
      const car = this.mission.data.car;
      this.scene.remove(car.group);
      this.vehicles = this.vehicles.filter((v) => v !== car);
    }
    $('boss-bar').classList.add('hidden');
    this.hideSideMarker(); if (this.side) { this.side.active = false; this.side.data = {}; }

    const target = new THREE.Vector3(def.target[0], def.target[1], def.target[2]);
    this.mission = { index, phase: 'travel', target, label: def.label, timer: 0, data: {}, nextT: 0, mainPhase: 'travel', mainTarget: null };
    if (this.side) { this.side.cooldown = Math.max(this.side.cooldown || 0, 14); }

    if (index === 0) {
      this.setMarker(target.x, target.y, target.z, def.label, '#ff2e88', '!');
    } else if (index === 1) {
      this.setMarker(target.x, target.y, target.z, def.label, '#ff2e88', '!');
    } else if (index === 2) {
      this.mission.phase = 'sky'; this.mission.timer = 80; this.mission.data.total = CRATE_SPOTS.length;
      this.spawnCrates();
      this.updateSkyMarker();
    } else if (index === 3) {
      this.setMarker(target.x, target.y, target.z, def.label, '#ff2e88', '!');
    }
    this.updateObjectiveHUD(); this.updateHUD?.();
    if (!isRetry) {
      this.showBanner(`MISSION 0${index + 1} · ${def.tag}`, def.title, def.brief, 3600);
    } else {
      this.toast(`RESUMING · ${def.title}`, 'pink');
    }
  };

  P.spawnCrates = function () {
    for (let i = 0; i < CRATE_SPOTS.length; i++) {
      const [x, y, z] = CRATE_SPOTS[i];
      const group = createCrate(); group.position.set(x, y, z); group.rotation.y = i * 1.1;
      this.scene.add(group);
      const c = { group, baseY: y, i, x, y, z, collected: false, mesh: group };
      this.crates.push(c);
    }
  };

  P.updateSkyMarker = function () {
    if (!this.crates) return;
    const remaining = this.crates.filter((c) => !c.collected);
    if (!remaining.length) { this.hideMarker(); return; }
    // Nearest remaining crate gets the beacon so the route flows naturally.
    const p = this.getPlayerPos();
    remaining.sort((a, b) => a.group.position.distanceToSquared(p) - b.group.position.distanceToSquared(p));
    const c = remaining[0];
    this.setMarker(c.x, c.y - 2.3, c.z, 'SKY-DROP', '#ffcf5c', '◆');
    $('waypoint').classList.add('gold');
  };

  P.spawnGetaway = function () {
    const group = createCar('#ffd23f', { sport: true });
    const car = {
      kind: 'getaway', group, color: '#ffd23f', hp: 3, maxHp: 3, disabled: false, riding: false, respawn: 0,
      heading: Math.PI / 2, vx: 0, vz: 0, speed: 14.5, wpIndex: 0,
      waypoints: [[48, 0], [48, 96], [-48, 96], [-48, 0], [-48, -96], [48, -96]],
    };
    group.position.set(-40, 0, 0); group.rotation.y = car.heading;
    this.scene.add(group);
    this.vehicles.push(car);
    return car;
  };

  P.updateGetaway = function (dt) {
    const car = this.mission?.data?.car;
    if (!car || car.disabled) return;
    if (this.mission.phase !== 'chase') return;
    const pos = car.group.position;
    const wp = car.waypoints[car.wpIndex];
    const dx = wp[0] - pos.x, dz = wp[1] - pos.z, dist = Math.hypot(dx, dz);
    if (dist < 5) { car.wpIndex = (car.wpIndex + 1) % car.waypoints.length; return; }
    const want = Math.atan2(dx, dz);
    car.heading = dampAngle(car.heading, want, 3.2, dt);
    const slow = dist < 14 ? clamp(dist / 14, 0.62, 1) : 1;
    car.speed = damp(car.speed, 14.5 * slow, 2.2, dt);
    const fx = Math.sin(car.heading), fz = Math.cos(car.heading);
    car.vx = fx * car.speed; car.vz = fz * car.speed;
    pos.x += car.vx * dt; pos.z += car.vz * dt; pos.y = 0;
    car.group.rotation.y = car.heading;
    // Emit a little tire smoke while cornering hard.
    if (Math.abs(want - car.heading) > 0.5 && Math.random() < dt * 8) {
      this.effects.burst(new THREE.Vector3(pos.x, 0.25, pos.z), '#ffd9a0', 2, 1.6, { life: 0.4, grav: -1, up: 0.6 });
    }
  };

  P.updateMissions = function (dt) {
    // Jack / exit rides is handled here so it works both on foot and behind the wheel.
    if (this.pulse.jack) { this.pulse.jack = false; this.handleJack(); }

    const m = this.mission, def = MISSIONS[m.index];
    const p = this.getPlayerPos();

    // side crime currently owns the waypoint/target
    if (m.phase === 'side' || m.phase === 'sideFight') {
      this.updateSideCrime(dt);
      return;
    }

    if (m.phase === 'passed') {
      m.nextT -= dt;
      if (m.nextT <= 0) {
        if (m.index === 3) this.triggerEnding();
        else this.startMission(m.index + 1);
      }
      return;
    }
    if (m.phase === 'ending' || m.phase === 'free') { this.updateSideCrime(dt); return; }

    if (m.index === 0) {
      if (m.phase === 'travel') {
        const d = Math.hypot(p.x - 48, p.z - 48);
        if (d < 5.2 && Math.abs(p.y) < 5) {
          m.phase = 'fight'; m.data.total = 4; m.data.pipTotal = 4;
          const spots = [[-3.5, -3.5], [3.5, -3.5], [-3.5, 3.5], [3.5, 3.5]];
          for (const [ox, oz] of spots) this.spawnEnemy(48 + ox, 0, 48 + oz, { kind: 'cartel' });
          this.updateObjectiveHUD();
          this.showBanner('CARTEL DEAL', 'AMBUSH AT 5TH & OCEAN', 'TAKE DOWN THE CREW', 2600);
          this.toast('CARTEL CREW INBOUND — WEB THEM UP!', 'pink');
          this.audio.levelup();
        }
      } else if (m.phase === 'fight') {
        const alive = this.enemies.filter((e) => e.alive).length;
        if (alive === 0) this.completeMission();
      }
    } else if (m.index === 1) {
      if (m.phase === 'travel') {
        const d = Math.hypot(p.x, p.z);
        if (d < 6.0 && Math.abs(p.y) < 5) {
          m.phase = 'chase'; m.data.car = this.spawnGetaway(); m.data.pipTotal = 3;
          this.setMarker(m.data.car.group.position.x, 0, m.data.car.group.position.z, 'GETAWAY', '#ffcf5c', '!');
          this.updateObjectiveHUD();
          this.showBanner('HOT WHEELS', 'GETAWAY IN PROGRESS', 'WEB THE CAR TO STOP IT', 2600);
          this.toast('WEB STRIKE THE GETAWAY CAR TO STALL IT', 'gold');
          this.audio.siren();
        }
      } else if (m.phase === 'chase') {
        const car = m.data.car;
        if (car && car.group) {
          const gp = car.group.position;
          this.marker.position.x = gp.x; this.marker.position.z = gp.z; this.marker.position.y = 0;
          if (car.disabled) this.completeMission();
        } else this.completeMission();
      }
    } else if (m.index === 2) {
      if (m.phase === 'sky') {
        m.timer -= dt;
        const got = this.crates ? this.crates.filter((c) => c.collected).length : 0;
        if (got >= CRATE_SPOTS.length) this.completeMission();
        else if (m.timer <= 0) {
          this.toast('OUT OF TIME — SKY-DROP RESET', 'pink', 2400);
          this.audio.denied();
          m.timer = 80;
          for (const c of this.crates) this.scene.remove(c.group);
          this.crates = []; this.spawnCrates(); this.updateSkyMarker(); this.updateObjectiveHUD();
        }
      }
    } else if (m.index === 3) {
      if (m.phase === 'travel') {
        const d = Math.hypot(p.x - 24, p.z - 34);
        if (d < 6.5 && Math.abs(p.y - 78) < 4.5) {
          m.phase = 'boss'; m.data.pipTotal = 4;
          const bounds = {
            minX: 10.9, maxX: 37.1, minZ: 10.9, maxZ: 37.1,
            crown: { minX: 17.65, maxX: 30.35, minZ: 17.65, maxZ: 30.35 },
          };
          const boss = this.spawnEnemy(33.5, 78, 33.5, { boss: true, hp: 24, bounds, kind: 'boss' });
          const b1 = this.spawnEnemy(14.5, 78, 33.5, { brute: true, hp: 5, bounds, kind: 'cartel' });
          const b2 = this.spawnEnemy(33.5, 78, 14.5, { brute: true, hp: 5, bounds, kind: 'cartel' });
          m.data.boss = boss; m.data.brutes = [b1, b2];
          this.hideMarker(); this.hideSideMarker();
          const bb = $('boss-bar'); bb.classList.remove('hidden'); $('boss-fill').style.width = '100%';
          this.updateObjectiveHUD();
          this.showBanner('FINAL SHOWDOWN', 'DON VOLTAGE', 'KINGPIN OF VICE — TAKE HIM DOWN', 3200);
          this.toast('DODGE THE RED SHOCK CIRCLES!', 'gold', 2600);
          this.audio.levelup();
        }
      } else if (m.phase === 'boss') {
        const boss = m.data.boss;
        if (!boss || !boss.alive) {
          this.completeMission();
        } else {
          $('boss-fill').style.width = clamp((boss.hp / boss.maxHp) * 100, 0, 100) + '%';
          m.data.hudT = (m.data.hudT || 0) - dt;
          if (m.data.hudT <= 0) { m.data.hudT = 0.15; this.updateObjectiveHUD(); }
        }
      }
    }
  };

  P.completeMission = function () {
    const m = this.mission, def = MISSIONS[m.index];
    if (m.phase === 'passed') return;
    m.phase = 'passed'; m.nextT = m.index === 3 ? 3.0 : 4.6;
    this.audio.cash();
    this.addCash(def.reward);
    this.showMissionPassed(def.title, def.reward, m.index === 3 ? 'Don Voltage is toast. Palmetto Bay is yours.' : 'Respect + · The cartel is on notice.');
    this.hideMarker();
    $('boss-bar').classList.add('hidden');
    this.updateObjectiveHUD();
  };

  P.triggerEnding = function () {
    if (this.state === 'ending') return;
    this.mission.phase = 'ending';
    this.state = 'ending';
    this.keys.clear(); this.touch.swing = this.touch.wings = false; this.joy.x = this.joy.y = 0;
    const end = $('ending-screen'); end.classList.remove('hidden');
    $('end-cash').textContent = fmt(this.cash);
    $('end-shards').textContent = `${this.shards}/12`;
    $('end-takedowns').textContent = this.takedowns;
    $('end-time').textContent = fmtTime(this.playTime);
    this.setMobileVisible(false);
    this.audio.fadeMusic(0.08, 0.6);
    if (document.pointerLockElement) document.exitPointerLock?.();
    this.updateObjectiveHUD();
  };

  P.endEnding = function () {
    $('ending-screen').classList.add('hidden');
    this.state = 'playing'; this.mission.phase = 'free'; this.mission.index = 3;
    this.clock.getDelta();
    this.audio.fadeMusic(0.19, 0.4); this.setMobileVisible(true);
    this.hideMarker();
    this.toast('FREE ROAM — PALMETTO BAY IS YOURS', 'gold', 3200);
    this.updateObjectiveHUD();
  };

  // ------------------------------------------------------------ crates & shards
  P.updateCrates = function (dt) {
    if (!this.crates || !this.crates.length) return;
    const h = this.hero;
    const px = h.pos.x, py = h.pos.y + 1.1, pz = h.pos.z;
    for (const c of this.crates) {
      if (c.collected) continue;
      const cp = c.group.position;
      const d = Math.hypot(px - cp.x, py - cp.y, pz - cp.z);
      if (d < 3.0) {
        c.collected = true; c.group.visible = false;
        this.effects.burst(cp.clone(), '#5ff5ff', 22, 8, { life: 0.55, grav: -3, up: 1.2 });
        this.effects.shockwave(new THREE.Vector3(cp.x, cp.y - 1.0, cp.z), '#ffcf5c', 5.5, 0.45);
        this.audio.collect(); this.addCash(150); this.cam.shake += 0.2;
        this.floatText(cp, '+$150 SKY-DROP', 'cyan');
        this.updateSkyMarker(); this.updateObjectiveHUD();
      }
    }
  };

  P.updateCratesVisual = function (dt) {
    if (!this.crates) return;
    for (const c of this.crates) {
      c.group.visible = !c.collected;
      if (!c.collected) {
        // The shared world tick handles spin/bob. Add a soft ring pulse.
        c.group.children.forEach((ch, i) => { if (ch.geometry?.type === 'TorusGeometry') ch.rotation.z += dt * (0.8 + i * 0.5); });
      }
    }
  };

  P.updateShards = function (dt) {
    const p = this.getPlayerPos();
    const py = p.y + 1.1;
    for (let i = 0; i < this.shardMeshes.length; i++) {
      if (this.shardCollected[i]) continue;
      const s = this.shardMeshes[i];
      if (!s.visible) continue;
      const sp = s.position;
      const d = Math.hypot(p.x - sp.x, py - sp.y, p.z - sp.z);
      if (d < 2.1) {
        this.shardCollected[i] = true; s.visible = false; this.shards++;
        this.effects.burst(sp.clone(), '#4ff4ff', 18, 7, { life: 0.5, grav: -2, up: 1.4 });
        this.effects.shockwave(new THREE.Vector3(sp.x, sp.y - 0.6, sp.z), '#4ff4ff', 4, 0.4);
        this.audio.collect(); this.addCash(100);
        this.floatText(sp, 'DATA SHARD +$100', 'cyan');
        if (this.shards === this.shardDefs.length) { this.addCash(1000); this.toast('ALL 12 DATA SHARDS RECOVERED — +$1,000', 'gold', 3200); this.audio.cash(); }
        else this.toast(`DATA SHARD ${this.shards}/12`, 'cyan', 1800);
      }
    }
  };

  // ------------------------------------------------------------ vehicles
  P.handleJack = function () {
    if (this.mode === 'car') { this.exitCar(); return; }
    const v = this.findNearVehicle(4.8);
    if (!v) { this.audio.denied(); this.toast('NO RIDE IN RANGE'); return; }
    this.enterCar(v);
  };

  P.findNearVehicle = function (range = 4.8) {
    if (this.mode !== 'hero') return null;
    const h = this.hero.pos; let best = null, bestD = range;
    const consider = (v) => {
      if (!v || v.disabled || v === this.playerCar) return;
      if (v.kind === 'getaway') return;
      const gp = v.group.position; const d = Math.hypot(gp.x - h.x, gp.z - h.z);
      if (d < bestD && Math.abs(gp.y - h.y) < 4) { bestD = d; best = v; }
    };
    for (const v of this.vehicles) consider(v);
    for (const c of this.cops) consider(c);
    return best;
  };

  P.enterCar = function (v) {
    if (!v || v.disabled) return;
    const h = this.hero;
    const wasSpeed = v.kind === 'traffic' ? v.speed : 0;
    const dir = v.kind === 'traffic' ? v.dir : 1;
    v.riding = true; v.savedKind = v.kind;
    v.heading = v.group.rotation.y;
    v.vx = Math.sin(v.heading) * (v.kind === 'traffic' ? dir * 4 : 0);
    v.vz = Math.cos(v.heading) * (v.kind === 'traffic' ? dir * 4 : 0);
    v.nitro = 100; v.speed = wasSpeed;
    this.playerCar = v; this.mode = 'car';
    h.swingActive = false; h.gliding = false; h.dash = null; h.zip = null; h.vel.set(0, 0, 0);
    h.pos.set(v.group.position.x, v.group.position.y, v.group.position.z); h.onGround = true;
    h.group.visible = false; this.heroShadow.visible = false;
    $('hud').classList.add('driving'); $('speedo').classList.remove('hidden');
    $('car-name').textContent = v.kind === 'cop' ? 'PALMETTO PD CRUISER' : (v.group.userData.sport ? 'VICE GT TURBO' : 'PALMETTO CRUISER');
    $('radio-name').textContent = ['NIGHTSHIFT 98.7 FM', 'WAVE 106.3', 'FLAMINGO FM'][Math.floor(Math.random() * 3)];
    this.cam.yaw = v.heading; this.cam.manual = 0.6;
    this.audio.ui(); this.audio.tone?.('sawtooth', 90, 140, 0.3, 0.16);
    this.toast(v.kind === 'cop' ? 'COP CRUISER JACKED — HEAT +1' : 'RIDE JACKED — HIT THE GAS', 'pink', 2000);
    if (v.kind === 'cop') { this.addHeat(1); }
    this.updateAbilityUI();
  };

  P.exitCar = function (force = false) {
    const c = this.playerCar; if (!c) { this.mode = 'hero'; return; }
    const h = this.hero; const cp = c.group.position; const heading = c.heading || c.group.rotation.y;
    const fx = Math.sin(heading), fz = Math.cos(heading);
    const rx = Math.cos(heading), rz = -Math.sin(heading);
    const candidates = [[rx * 2.4, rz * 2.4], [-rx * 2.4, -rz * 2.4], [-fx * 3.6, -fz * 3.6], [fx * 3.8, fz * 3.8]];
    let ox = candidates[0][0], oz = candidates[0][1];
    for (const [tx, tz] of candidates) {
      const nx = cp.x + tx, nz = cp.z + tz;
      if (!this.blockedAt(nx, nz, 1.0, 0.5) && Math.abs(nx) < 203 && Math.abs(nz) < 203) { ox = tx; oz = tz; break; }
    }
    const hx = clamp(cp.x + ox, -203, 203), hz = clamp(cp.z + oz, -203, 203);
    const floor = this.world.roofAt(hx, hz, cp.y + 1.2);
    h.pos.set(hx, floor + 0.02, hz); h.vel.set(0, 0, 0); h.onGround = true; h.airTime = 0; h.yaw = heading;
    h.swingActive = false; h.gliding = false; h.dash = null; h.zip = null;
    c.riding = false; c.vx = 0; c.vz = 0;
    if (c.kind === 'traffic' || c.kind === 'cop') { c.kind = 'parked'; c.speed = 0; }
    this.playerCar = null; this.mode = 'hero';
    h.group.visible = true; this.heroShadow.visible = true;
    $('hud').classList.remove('driving'); $('speedo').classList.add('hidden');
    this.cam.yaw = heading; this.cam.manual = 0; this.cam.fov = 62;
    this.audio.whoosh();
    if (!force) this.toast('BACK ON FOOT', '', 1400);
    this.updateAbilityUI();
  };

  P.updateCar = function (dt) {
    if (this.pulse.jack) { this.pulse.jack = false; this.exitCar(); return; }
    const c = this.playerCar; if (!c) { this.mode = 'hero'; return; }
    const k = this.keys;
    const up = k.has('KeyW') || k.has('ArrowUp'), down = k.has('KeyS') || k.has('ArrowDown');
    const left = k.has('KeyA') || k.has('ArrowLeft'), right = k.has('KeyD') || k.has('ArrowRight');
    const hand = k.has('Space'); const shift = k.has('ShiftLeft') || k.has('ShiftRight');
    if (c.nitro === undefined) c.nitro = 100;
    const boosting = shift && c.nitro > 1 && up;
    c.nitro = clamp(c.nitro + (boosting ? -34 : 9) * dt, 0, 100);

    let fwdX = Math.sin(c.heading), fwdZ = Math.cos(c.heading);
    let fwd = c.vx * fwdX + c.vz * fwdZ;
    let lat = -c.vx * fwdZ + c.vz * fwdX;
    const sport = !!c.group.userData.sport;
    const maxFwd = (sport ? 46 : 41) + (boosting ? 12 : 0), maxRev = -13;

    if (up) fwd += (boosting ? 46 : 25) * dt;
    else if (down) {
      if (fwd > 1.5) fwd -= 44 * dt;
      else fwd -= 19 * dt;
    } else fwd *= Math.exp(-0.8 * dt);
    if (hand) fwd *= Math.exp(-2.4 * dt);
    fwd = clamp(fwd, maxRev, maxFwd);

    const steer = (left ? 1 : 0) - (right ? 1 : 0);
    const grip = hand ? 1.35 : 7.8;
    const speedFactor = clamp(Math.abs(fwd) / 13, 0, 1);
    if (steer && Math.abs(fwd) > 0.4) {
      const turn = 2.35 * (hand ? 1.5 : 1) * (0.32 + 0.68 * speedFactor) * (fwd >= 0 ? 1 : -1);
      c.heading += steer * turn * dt;
      fwdX = Math.sin(c.heading); fwdZ = Math.cos(c.heading);
      // kick a bit of the old forward momentum into the new heading so drifts feel lively
      if (hand) { const keep = lat; lat = lat * 0.9 + steer * fwd * 0.12 * dt * 10; fwd -= Math.abs(steer) * 1.2 * dt; }
    }
    lat *= Math.exp(-grip * dt);
    // Continuous handbrake slide: add lateral slip while steering at speed.
    if (hand && Math.abs(fwd) > 8 && steer) lat -= steer * Math.abs(fwd) * 0.55 * dt;

    let vx = fwdX * fwd - fwdZ * lat, vz = fwdZ * fwd + fwdX * lat;
    c.vx = vx; c.vz = vz;
    const pos = c.group.position;
    let nx = pos.x + vx * dt, nz = pos.z + vz * dt;
    let hit = false;
    if (Math.abs(nx) > 202) { nx = clamp(nx, -202, 202); hit = true; }
    if (Math.abs(nz) > 202) { nz = clamp(nz, -202, 202); hit = true; }
    const blocked = (x, z) => this.blockedAt(x, z, 0.5, 1.25);
    if (blocked(nx, nz)) {
      if (!blocked(nx, pos.z)) { nz = pos.z; lat *= 0.3; fwd *= 0.86; hit = true; }
      else if (!blocked(pos.x, nz)) { nx = pos.x; lat *= 0.3; fwd *= 0.86; hit = true; }
      else { nx = pos.x; nz = pos.z; fwd *= -0.28; lat = 0; hit = true; }
      c.vx = fwdX * fwd - fwdZ * lat; c.vz = fwdZ * fwd + fwdX * lat;
    }
    if (hit && Math.abs(fwd) > 8) {
      this.audio.crash(); this.cam.shake += clamp(Math.abs(fwd) / 50, 0.15, 0.5);
      this.effects.burst(new THREE.Vector3(nx, 0.8, nz), '#ffe2a8', 10, 5, { life: 0.4, grav: -6, up: 1.5 });
      fwd *= 0.4;
    }
    pos.x = nx; pos.z = nz; pos.y = 0;
    c.group.rotation.y = c.heading;
    // Wobble the body a touch with steering / nitro for extra feel.
    c.group.rotation.z = damp(c.group.rotation.z, -steer * clamp(Math.abs(fwd) / 46, 0, 1) * (hand ? 0.09 : 0.035), 7, dt);
    c.group.rotation.x = damp(c.group.rotation.x, boosting ? -0.025 : 0, 5, dt);
    // Keep hero position in sync for systems that read it while driving.
    this.hero.pos.set(nx, 0, nz);
    // Nitro flame particles from the rear.
    if (boosting) {
      const bx = nx - fwdX * 2.6, bz = nz - fwdZ * 2.6;
      if (Math.random() < dt * 45) this.effects.burst(new THREE.Vector3(bx, 0.55, bz), Math.random() > 0.5 ? '#5ff5ff' : '#ff4fb0', 2, 3.5, { life: 0.25, grav: 0, up: 0.6 });
    }
  };

  P.hitCar = function (v, dmg = 1, src = 'web') {
    if (!v || v.disabled) return;
    v.hp = (v.hp ?? 2) - dmg;
    const gp = v.group.position;
    const p = new THREE.Vector3(gp.x, 1.0, gp.z);
    this.effects.burst(p, '#ffffff', 10, 5, { life: 0.4 });
    this.effects.burst(p, src === 'web' ? '#9ff4ff' : '#ff8a3c', 8, 4.5, { life: 0.45 });
    this.audio.hit(); this.cam.shake += 0.2;
    if (v.kind === 'getaway') {
      if (!v.disabled) {
        this.floatText(new THREE.Vector3(gp.x, 2.4, gp.z), v.hp > 0 ? `ARMOR ${Math.max(0, v.hp)}/${v.maxHp}` : 'STALLED!', 'gold');
        // Web slows the getaway car down for a moment.
        v.speed = Math.max(3.5, (v.speed || 12) * 0.62);
        const now = this.time;
        if (!v._webSlowUntil || now > v._webSlowUntil) { v._webSlowUntil = now + 2.2; v._slowFactor = 0.55; }
      }
    }
    if (v.hp <= 0) {
      v.hp = 0;
      this.disableVehicle(v);
    } else if (v.kind !== 'getaway') {
      // Knock moving traffic sideways a little.
      if (v.kind === 'traffic' && v.speed) v.speed *= 0.55;
      this.floatText(new THREE.Vector3(gp.x, 2.1, gp.z), 'CRUNCH!', 'pink');
    }
  };

  P.disableVehicle = function (v) {
    if (!v || v.disabled) return;
    v.disabled = true; v.vx = 0; v.vz = 0; v.speed = 0;
    const gp = v.group.position;
    const center = new THREE.Vector3(gp.x, gp.y + 0.4, gp.z);
    this.effects.shockwave(center, '#ffb347', v.kind === 'getaway' ? 7 : 5, 0.5);
    this.effects.burst(new THREE.Vector3(gp.x, 1.0, gp.z), '#ffcf5c', 22, 9, { life: 0.65, up: 3 });
    this.effects.burst(new THREE.Vector3(gp.x, 1.0, gp.z), '#ff5a3c', 14, 6, { life: 0.6, up: 2 });
    this.audio.blast(); this.cam.shake += 0.55;
    if (v === this.playerCar) this.exitCar(true);
    if (v.kind === 'cop') {
      v.hp = 0; // cops clean up in updateCops
    } else if (v.kind === 'getaway') {
      this.toast('GETAWAY CAR STALLED!', 'gold', 2000);
    } else if (v.kind === 'traffic' || v.kind === 'parked') {
      this.addCash(75); this.floatText(new THREE.Vector3(gp.x, 2.2, gp.z), '+$75', 'gold');
      this.addHeat(1);
    }
  };

  P.addHeat = function (n = 1) {
    this.heat = clamp((this.heat || 0) + n, 0, 5);
    this.lastCrime = this.time; this.heatDecay = 0;
    this.updateStars?.();
  };

  // ------------------------------------------------------------ traffic
  P.updateTraffic = function (dt) {
    const h = this.hero;
    for (const v of this.vehicles) {
      if (v === this.playerCar || v.disabled) continue;
      if (v.kind === 'getaway' || v.kind === 'cop' || v.kind === 'parked') continue;
      if (v.kind !== 'traffic') continue;
      // Getaway web slow effect should not affect ordinary traffic, but keep the field harmless.
      this.placeTraffic(v, dt);
      if (this.mode === 'hero' && v.t > -145 && v.t < 145) {
        const gp = v.group.position;
        const dx = gp.x - h.pos.x, dz = gp.z - h.pos.z;
        if (dx * dx + dz * dz < 3.0 && h.pos.y < 1.6 && (h.invuln || 0) <= 0) {
          h.invuln = 0.9; this.hurtHero(6, gp);
          if (h.health > 0) this.floatText(new THREE.Vector3(h.pos.x, h.pos.y + 2.2, h.pos.z), 'WATCH THE TRAFFIC!', 'pink');
        }
      }
    }
  };

  // ------------------------------------------------------------ heat & cops
  P.updateHeat = function (dt) {
    if (this.heat > 0 && this.time - this.lastCrime > 8) {
      this.heatDecay += dt;
      if (this.heatDecay > 6.5) {
        this.heat = Math.max(0, this.heat - 1); this.heatDecay = 0;
        this.updateStars?.();
        if (this.heat === 0) { this.toast('HEAT COOLED OFF', 'cyan', 2000); this.audio.tone?.('triangle', 520, 260, 0.25, 0.12); }
      }
    } else if (this.heat > 0) this.heatDecay = 0;
  };

  P.spawnCop = function () {
    const p = this.getPlayerPos();
    const roads = WORLD.ROADS;
    let sx = 0, sz = 0, tries = 0;
    do {
      const rx = roads[Math.floor(Math.random() * roads.length)] + 2.5;
      const rz = roads[Math.floor(Math.random() * roads.length)] + 2.5;
      sx = rx; sz = rz; tries++;
      if (tries > 20) break;
    } while (Math.hypot(sx - p.x, sz - p.z) < 48 || Math.hypot(sx - p.x, sz - p.z) > 120);
    const group = createCar('#e9edf7', { police: true });
    const heading = Math.atan2(p.x - sx, p.z - sz);
    group.position.set(sx, 0, sz); group.rotation.y = heading;
    this.scene.add(group);
    const cop = {
      kind: 'cop', group, color: '#e9edf7', hp: 3, maxHp: 3, disabled: false, riding: false, respawn: 0,
      heading, vx: 0, vz: 0, speed: 0, attackCd: 0.8, sirenT: 0, deadT: 0, target: new THREE.Vector3(p.x, 0, p.z),
    };
    this.cops.push(cop); this.vehicles.push(cop);
    this.audio.siren();
    return cop;
  };

  P.updateCops = function (dt) {
    const p = this.getPlayerPos();
    const active = this.cops.filter((c) => !c.disabled && c.kind !== 'parked');
    if (this.heat > 0 && active.length < Math.min(this.heat, 4)) {
      this.spawnCopTimer = (this.spawnCopTimer || 0) - dt;
      if (this.spawnCopTimer <= 0) { this.spawnCopTimer = 4.2; this.spawnCop(); }
    } else if (this.heat <= 0) this.spawnCopTimer = Math.max(0, (this.spawnCopTimer || 0) - dt);

    for (let i = this.cops.length - 1; i >= 0; i--) {
      const c = this.cops[i];
      if (c === this.playerCar) continue;
      if (c.disabled) {
        c.deadT += dt;
        if (c.deadT > 1.0) c.group.visible = false;
        if (c.deadT > 2.6) {
          this.scene.remove(c.group);
          this.cops.splice(i, 1);
          this.vehicles = this.vehicles.filter((v) => v !== c);
        }
        continue;
      }
      if (c.kind === 'parked') continue;
      const gp = c.group.position;
      const dx = p.x - gp.x, dz = p.z - gp.z, dist = Math.hypot(dx, dz);
      if (dist > 190) { // teleport back near the action to keep the pressure on
        const ang = Math.random() * Math.PI * 2;
        gp.x = clamp(p.x + Math.sin(ang) * 70, -190, 190); gp.z = clamp(p.z + Math.cos(ang) * 70, -190, 190); c.speed = 0;
      }
      const want = Math.atan2(dx, dz);
      c.heading = dampAngle(c.heading, want, 2.4, dt);
      const aggressive = Math.min(this.heat, 5);
      const targetSpeed = dist < 7 ? 8 : 15 + aggressive * 2.2;
      c.speed = damp(c.speed || 0, targetSpeed, 1.8, dt);
      const fx = Math.sin(c.heading), fz = Math.cos(c.heading);
      let nx = gp.x + fx * c.speed * dt, nz = gp.z + fz * c.speed * dt, blocked = false;
      if (Math.abs(nx) > 200 || Math.abs(nz) > 200 || this.blockedAt(nx, nz, 0.5, 1.4)) {
        blocked = true;
        if (!this.blockedAt(gp.x + fx * c.speed * dt, gp.z, 0.5, 1.4)) { nx = gp.x + fx * c.speed * dt; nz = gp.z; }
        else if (!this.blockedAt(gp.x, gp.z + fz * c.speed * dt, 0.5, 1.4)) { nx = gp.x; nz = gp.z + fz * c.speed * dt; }
        else { nx = gp.x; nz = gp.z; }
        // nudge around obstacles
        c.heading += (Math.sin(this.time * 2.3 + i * 1.7) > 0 ? 1 : -1) * 1.1 * dt;
        c.speed *= 0.94;
      }
      gp.x = clamp(nx, -200, 200); gp.z = clamp(nz, -200, 200); gp.y = 0;
      c.group.rotation.y = c.heading; c.group.rotation.z = 0; c.group.rotation.x = 0;
      c.vx = fx * c.speed; c.vz = fz * c.speed;
      // Light bar flashing
      const mats = c.group.userData.barMats;
      if (mats) {
        const phase = Math.floor(this.time * 7 + i) % 2;
        mats.r.color.setHex(phase ? '#ff2244' : '#3a0a12');
        mats.b.color.setHex(phase ? '#10204a' : '#2a7bff');
      }
      // Siren wail nearby
      c.sirenT = (c.sirenT || 0) - dt;
      if (c.sirenT <= 0 && dist < 80) { c.sirenT = 2.6 + Math.random() * 1.4; this.audio.siren(); }
      // Ramming / rough arrest attempts
      c.attackCd = (c.attackCd || 0) - dt;
      if (dist < 5.2 && Math.abs(p.y - gp.y) < 3 && c.attackCd <= 0) {
        c.attackCd = 1.2;
        const dmg = this.mode === 'car' ? 7 : 5;
        if (this.mode === 'car' && this.playerCar) {
          // Cop cars ram the player's ride.
          this.cam.shake += 0.35; this.audio.crash();
          this.effects.burst(new THREE.Vector3((p.x + gp.x) / 2, 0.9, (p.z + gp.z) / 2), '#ffe2a8', 8, 5, { life: 0.35, grav: -4, up: 1.4 });
          this.hurtHero(dmg, gp);
        } else this.hurtHero(dmg, gp);
      }
    }
  };

  // ------------------------------------------------------------ street crime
  P.updateSideCrime = function (dt) {
    if (!this.side) this.side = { active: false, timer: 14, data: {}, cooldown: 10 };
    const s = this.side, m = this.mission;
    if (!s.active) {
      s.cooldown = Math.max(0, (s.cooldown ?? 10) - dt);
      if (s.cooldown > 0) return;
      if (!(m.phase === 'travel' || m.phase === 'free')) return;
      if (this.mode !== 'hero' || !this.hero.onGround) return;
      // Spawn a street crime 45-95m away on a road.
      const p = this.getPlayerPos();
      let x = 0, z = 0, tries = 0;
      do {
        const rx = WORLD.ROADS[Math.floor(Math.random() * WORLD.ROADS.length)];
        const rz = WORLD.ROADS[Math.floor(Math.random() * WORLD.ROADS.length)];
        x = rx + 2.5; z = rz + 2.5; tries++;
      } while ((Math.hypot(x - p.x, z - p.z) < 42 || Math.hypot(x - p.x, z - p.z) > 105) && tries < 40);
      s.active = true; s.timer = 26; s.data = { total: 0, enemies: [], x, z };
      m.mainPhase = m.phase; m.mainTarget = m.target.clone(); m.mainLabel = m.label;
      m.phase = 'side'; m.target = new THREE.Vector3(x, 0, z); m.label = 'STREET CRIME';
      this.setSideMarker(x, 0, z, 'STREET CRIME');
      this.showBanner('VICE CITY CRIME WATCH', 'STREET CRIME', 'MUGGING IN PROGRESS — GET THERE FAST', 2800);
      this.audio.tone?.('triangle', 880, 660, 0.2, 0.16);
      this.updateObjectiveHUD();
      return;
    }

    if (m.phase === 'side') {
      s.timer -= dt;
      const p = this.getPlayerPos();
      const d = Math.hypot(p.x - s.data.x, p.z - s.data.z);
      if (d < 6.5 && Math.abs(p.y) < 4) {
        m.phase = 'sideFight'; s.timer = 0;
        const spots = [[-2.6, 0], [2.2, 1.8], [0.4, -2.6]];
        const total = 3;
        for (let i = 0; i < total; i++) {
          const e = this.spawnEnemy(s.data.x + spots[i][0], 0, s.data.z + spots[i][1], { kind: 'thug' });
          s.data.enemies.push(e);
        }
        s.data.total = total; s.data.startX = s.data.x; s.data.startZ = s.data.z;
        this.sideMarker.position.set(s.data.x, 0, s.data.z);
        this.toast('TAKE DOWN THE CREW!', 'cyan', 1800);
        this.updateObjectiveHUD();
      } else if (s.timer <= 0) {
        this.endSideCrime(false);
      }
    } else if (m.phase === 'sideFight') {
      const alive = (s.data.enemies || []).filter((e) => e.alive).length;
      const total = Math.max(1, s.data.total || 1);
      // Keep minimap/waypoint anchored to the crime scene.
      this.sideMarker.position.set(s.data.startX ?? s.data.x, 0, s.data.startZ ?? s.data.z);
      m.target.set(s.data.startX ?? s.data.x, 0, s.data.startZ ?? s.data.z);
      this.updateObjectiveHUD();
      if (alive === 0) this.endSideCrime(true);
    }
  };

  P.endSideCrime = function (success) {
    const s = this.side, m = this.mission;
    const sx = s.data.startX ?? s.data.x ?? 0, sz = s.data.startZ ?? s.data.z ?? 0;
    // Clean up any surviving side-crew actors so they don't leak into the main mission.
    for (const e of (s.data.enemies || [])) {
      if (e.alive) { e.alive = false; e.deadT = 2.2; e.bar.visible = false; e.group.visible = false; }
    }
    if (success) {
      this.addCash(250); this.audio.cash();
      this.toast('STREET CRIME STOPPED · +$250', 'cyan', 2600);
      this.floatText(new THREE.Vector3(sx, 2.4, sz), '+$250', 'cyan');
    } else {
      this.toast('STREET CRIME GOT AWAY', '', 2000);
    }
    s.active = false; s.cooldown = success ? 38 : 22; s.data = {};
    this.hideSideMarker();
    m.phase = m.mainPhase || 'travel';
    if (m.mainLabel) m.label = m.mainLabel;
    if (m.mainTarget) m.target.copy(m.mainTarget);
    m.mainPhase = null; m.mainTarget = null; m.mainLabel = null;
    this.updateObjectiveHUD();
  };
}
