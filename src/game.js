import * as THREE from 'three'
import { GRID, BOUNDS, LOCATIONS, PARK_CENTER } from './world.js'
import { Vehicle, CAR_SPECS, resolveVehicleCollisions, initTrafficAI, updateTrafficAI, purePursuit } from './vehicles.js'
import { buildCharacterModel, animateCharacter, OUTFITS, randomOutfit } from './characters.js'
import { FX } from './fx.js'
import { AudioEngine } from './audio.js'

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const lerp = (a, b, t) => a + (b - a) * t
const TAU = Math.PI * 2
const pick = arr => arr[Math.floor(Math.random() * arr.length)]
const $ = id => document.getElementById(id)
function angleLerp(a, b, t) {
  let d = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI
  return a + d * t
}
function fmtMoney(n) { return '$' + Math.round(n).toLocaleString('en-US') }

const TRAFFIC_COLORS = ['#d94f3d', '#2f7fb5', '#e0c24a', '#5a9e6f', '#8b5fd6', '#e8e2d8', '#33363f', '#f06a9c', '#2fb9b3', '#c46a2b']

const CHAPTERS = [
  { n: 1, kicker: 'CHAPTER 1', tag: 'PUERTO SOL', title: 'HOMECOMING' },
  { n: 2, kicker: 'CHAPTER 2', tag: 'FLAMINGO STRIP', title: 'REPO RUN' },
  { n: 3, kicker: 'CHAPTER 3', tag: 'PARQUE SOL', title: 'BAD DEAL' },
  { n: 4, kicker: 'CHAPTER 4', tag: 'TORRE HEIGHTS', title: 'SUNSET SHOWDOWN' },
]

const LANE = 3.1
const _camPos = new THREE.Vector3()
const _camLook = new THREE.Vector3()
const MAP_SCALE = 2.0
const MINI_SCALE = 1.8

export class Game {
  constructor({ scene, camera, renderer, world, composer, bloom }) {
    this.scene = scene
    this.camera = camera
    this.renderer = renderer
    this.world = world
    this.composer = composer
    this.bloom = bloom
    this.colliders = world.colliders
    this.camRay = new THREE.Raycaster()
    this.ray = new THREE.Raycaster()

    // ui refs
    this.ui = {}
    for (const id of ['app', 'scene', 'hud', 'grain', 'damageVignette', 'wantedVignette', 'chapterLabel', 'districtTag', 'missionTitle',
      'objectiveText', 'objectiveDist', 'wantedRow', 'moneyVal', 'evadeWrap', 'evadeText', 'evadePct', 'evadeFill', 'areaBanner', 'areaBannerText',
      'minimap', 'districtName', 'healthFill', 'armorFill', 'weaponPanel', 'ammoVal', 'reloadHint', 'speedo', 'carNameVal', 'gearVal', 'speedVal',
      'carHealthFill', 'crosshair', 'hitmarker', 'prompt', 'promptKey', 'promptText', 'toasts', 'subtitle', 'speakerName', 'speakerText',
      'controlHint', 'audioBtn', 'touchUI', 'btnPause', 'joy', 'joyKnob', 'footCtl', 'btnReload', 'btnSprint', 'btnEnterFoot', 'btnFire', 'driveCtl',
      'btnLeft', 'btnRight', 'btnHand', 'btnBrake', 'btnGas', 'btnExit', 'loading', 'startScreen', 'btnStart', 'btnFree', 'pauseScreen',
      'btnResume', 'btnRestart', 'btnQuit', 'completeScreen', 'completeKicker', 'completeTitle', 'completeText', 'completeReward', 'btnNext',
      'failScreen', 'failReason', 'btnRetry', 'btnFailQuit', 'fadeOverlay']) this.ui[id] = $(id)
    this.miniCtx = this.ui.minimap.getContext('2d')

    // fx + audio
    const smokeTex = world.T.makeSmokeTexture()
    this.fx = new FX(scene, world.glowTex, smokeTex, camera)
    this.audio = new AudioEngine()
    this.muted = false
    this.isTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || ('ontouchstart' in window && navigator.maxTouchPoints > 0)

    // game state
    this.mode = 'menu'
    this.chapter = 0
    this.money = 250
    this.time = 0
    this.simTime = 0
    this.wanted = 0
    this.evadeTimer = 0
    this.pursuing = false
    this.wantedFlash = 0
    this.shake = 0
    this.fade = 0
    this.lastFailMode = 'story'

    // player
    const sp = LOCATIONS.start.player
    const model = buildCharacterModel({ ...OUTFITS.player, gun: true })
    scene.add(model.root)
    this.player = {
      x: sp[0], z: sp[1], y: 0, vy: 0, yaw: 0.6, speed: 0, phase: 0, groundY: 0.17,
      health: 100, armor: 100, inVehicle: null, aiming: false, aimT: 0, dead: false, deadTime: 0,
      fireCd: 0, reloading: 0, ammo: 12, mag: 12, reserve: 72, model, onGround: true, aimingPose: false,
    }
    this.keys = Object.create(null)
    this.mouse = { fire: false, aim: false, dx: 0, dy: 0 }
    this.touch = { joyX: 0, joyY: 0, joyId: null, fire: false, sprint: false, gas: false, brake: false, left: false, right: false, hand: false, lookId: null, lastLookX: 0, lastLookY: 0 }
    this.cam = { yaw: 0.9, pitch: 0.03, orbitYaw: 0, orbitPitch: 0.2, orbitT: 0, dist: 5, pos: new THREE.Vector3(0, 10, 0), look: new THREE.Vector3(), fov: 62, fovT: 62, init: false, menuT: 2.6 }

    this.vehicles = []
    this.cops = []
    this.peds = []
    this.enemies = []
    this.pedSpawnT = 0

    // mission runtime
    this.mission = null
    this.marker = { x: 0, z: 0, active: false, radius: 3 }
    this.hero = null
    this.targetCar = null
    this.briefcase = null
    this.subQueue = []
    this.subT = 0
    this.subCur = null
    this.district = ''
    this.areaT = 0
    this.hintT = 0
    this.hitT = 0
    this.copShotT = 0
    this.wantedCd = 0
    this.promptTarget = null

    this._buildMarkers()
    this._spawnWorldActors()
    this._bindUI()
    this._bindInput()

    // start view
    this._setHudVisible(false)
    this.ui.loading.classList.add('hidden')
    this.ui.startScreen.classList.remove('hidden')
    this.ui.audioBtn.classList.remove('hidden')
    this.menuDistrict = ''
    this.setPlayerPosition(sp[0], sp[1], 0.6)
    this.updateCamera(0.016, true)
  }

  // ======================================================================
  // World helpers
  // ======================================================================
  groundHeight(x, z) {
    if (z > 420.3) return z > 500 ? 0.02 : 0.045
    if (z > 398) return 0.15
    let dx = 1e9, dz = 1e9
    for (let i = 0; i < 7; i++) { dx = Math.min(dx, Math.abs(x - GRID.X[i])); dz = Math.min(dz, Math.abs(z - GRID.X[i])) }
    if (dx > 9 && dz > 9) { if (z > 380) return 0.15; return 0.17 }
    return 0.04
  }

  groundInfo(x, z) {
    if (z > 420.3) return { grip: 0.72, offroad: true }
    return { grip: 1, offroad: false }
  }

  pointBlocked(x, z, r = 0.5, skipLow = true) {
    for (const c of this.colliders) {
      if (skipLow && c.height < 1) continue
      if (x + r < c.minX || x - r > c.maxX || z + r < c.minZ || z - r > c.maxZ) continue
      return true
    }
    return false
  }

  pushOut(a, r, skipLow = true) {
    let hit = false
    for (const c of this.colliders) {
      if (skipLow && c.height < 1) continue
      if (a.x + r < c.minX || a.x - r > c.maxX || a.z + r < c.minZ || a.z - r > c.maxZ) continue
      const nx0 = clamp(a.x, c.minX, c.maxX), nz0 = clamp(a.z, c.minZ, c.maxZ)
      let dx = a.x - nx0, dz = a.z - nz0
      const d2 = dx * dx + dz * dz
      if (d2 >= r * r) continue
      if (d2 > 1e-8) {
        const d = Math.sqrt(d2); a.x = nx0 + dx / d * r; a.z = nz0 + dz / d * r
      } else {
        const dl = a.x - c.minX, dr = c.maxX - a.x, dt = a.z - c.minZ, db = c.maxZ - a.z
        const m = Math.min(dl, dr, dt, db)
        if (m === dl) a.x = c.minX - r; else if (m === dr) a.x = c.maxX + r; else if (m === dt) a.z = c.minZ - r; else a.z = c.maxZ + r
      }
      hit = true
    }
    a.x = clamp(a.x, BOUNDS.minX + 2, BOUNDS.maxX - 2)
    a.z = clamp(a.z, BOUNDS.minZ + 2, BOUNDS.maxZ - 2)
    return hit
  }

  hasLOS(x1, z1, x2, z2) {
    const dx = x2 - x1, dz = z2 - z1
    const dist = Math.hypot(dx, dz)
    if (dist < 1) return true
    const steps = Math.ceil(dist / 4)
    for (let i = 1; i < steps; i++) {
      const t = i / steps
      const x = x1 + dx * t, z = z1 + dz * t
      for (const c of this.colliders) {
        if (c.height < 2.4 || c.wall) continue
        if (x > c.minX && x < c.maxX && z > c.minZ && z < c.maxZ) return false
      }
    }
    return true
  }

  spawnVehicle(specKey, x, z, yaw, opts = {}) {
    const v = new Vehicle(this, specKey, x, z, yaw, opts)
    v.groundY = this.groundHeight(x, z)
    v.baseYaw = yaw
    v.dead = false
    v.syncMesh(0, v.groundY, 0)
    this.vehicles.push(v)
    return v
  }

  removeVehicle(v) {
    if (this.player.inVehicle === v) this.exitVehicle(true)
    const i = this.vehicles.indexOf(v)
    if (i >= 0) this.vehicles.splice(i, 1)
    const ci = this.cops.indexOf(v)
    if (ci >= 0) this.cops.splice(ci, 1)
    const ti = this.enemyCars ? this.enemyCars.indexOf(v) : -1
    if (ti >= 0) this.enemyCars.splice(ti, 1)
    this.scene.remove(v.mesh)
    v.mesh.traverse(o => {
      if (o.isMesh) {
        if (o.geometry) o.geometry.dispose()
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose())
      } else if (o.isSprite) { if (o.material) o.material.dispose() }
    })
    if (this.hero === v) this.hero = null
    if (this.targetCar === v) this.targetCar = null
  }

  resetVehicle(v, x, z, yaw, health = 100) {
    v.x = x; v.z = z; v.yaw = yaw; v.baseYaw = yaw
    v.vx = 0; v.vz = 0; v.yawVel = 0; v.steer = 0; v.steerTarget = 0; v.throttleTarget = 0; v.throttle = 0; v.handbrake = false
    v.health = health; v.maxHealth = 100; v.disabled = false; v.dead = false; v.frozen = false; v.trafficStun = 0; v.yOffset = 0
    v.mesh.visible = true
    v.groundY = this.groundHeight(x, z)
    v.syncMesh(0, v.groundY, 0)
  }

  _spawnWorldActors() {
    // parked cars along the curbs
    const parkedSpecs = ['sedan', 'taxi', 'suv', 'van', 'pickup', 'comet', 'sedan', 'suv', 'van', 'stingray', 'pickup', 'sedan', 'taxi', 'suv', 'comet', 'sedan']
    const spots = []
    let tries = 0
    while (spots.length < 16 && tries++ < 900) {
      const vertical = Math.random() < 0.5
      const roadIdx = 1 + Math.floor(Math.random() * 5)
      const along = -290 + Math.random() * 640
      const side = Math.random() < 0.5 ? -1 : 1
      const lat = side * 6.4
      let x, z, yaw
      if (vertical) { x = GRID.X[roadIdx] + lat; z = along; yaw = side > 0 ? 0 : Math.PI }
      else { z = GRID.X[roadIdx] + lat; x = along; yaw = side > 0 ? Math.PI / 2 : -Math.PI / 2 }
      if (GRID.X.some(g => Math.abs(along - g) < 27)) continue
      if (Math.hypot(x + 96.4, z - 96) < 16 || Math.hypot(x - 310, z - 384) < 18) continue
      if (spots.some(p => Math.hypot(p.x - x, p.z - z) < 14)) continue
      if (this.pointBlocked(x, z, 1.2, false)) continue
      spots.push({ x, z, yaw })
    }
    spots.forEach((s, i) => {
      const spec = parkedSpecs[i % parkedSpecs.length]
      const opts = { id: 'parked', parked: false }
      if (!['taxi', 'van', 'suv'].includes(spec) || Math.random() < 0.5) opts.color = pick(TRAFFIC_COLORS)
      const v = this.spawnVehicle(spec, s.x, s.z, s.yaw, opts)
      v.driver = 'none'
    })

    // moving traffic
    const trafficSpecs = ['sedan', 'taxi', 'suv', 'van', 'pickup', 'comet', 'sedan', 'taxi', 'suv', 'sedan', 'stingray', 'pickup', 'van', 'taxi']
    for (const spec of trafficSpecs) {
      const opts = { id: 'traffic' }
      if (spec !== 'taxi') opts.color = pick(TRAFFIC_COLORS)
      const v = this.spawnVehicle(spec, 0, 0, 0, opts)
      v.driver = 'traffic'
      initTrafficAI(v, this)
    }

    // hero car waits by the curb at the start
    this.hero = this.spawnVehicle('vortex', LOCATIONS.start.car[0], LOCATIONS.start.car[1], 0.04, { id: 'hero' })
    this.hero.driver = 'none'

    // pedestrians
    for (let i = 0; i < 18; i++) this.spawnCivilian(true)
  }

  // ======================================================================
  // World marker, briefcase, pickups
  // ======================================================================
  _buildMarkers() {
    const g = new THREE.Group()
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xffd15c, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false })
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 30, 24, 1, true), beamMat)
    beam.position.y = 15; g.add(beam)
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd15c, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false })
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.1, 2.65, 44), ringMat)
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.22; g.add(ring)
    const ring2Mat = ringMat.clone(); ring2Mat.color.set(0xff2d87); ring2Mat.opacity = 0.65
    const ring2 = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.35, 36), ring2Mat)
    ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.24; g.add(ring2)
    const diaMat = new THREE.MeshBasicMaterial({ color: 0xffe9a8, toneMapped: false })
    const dia = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), diaMat)
    dia.scale.set(0.9, 1.35, 0.9); dia.position.y = 3.1; g.add(dia)
    const glowMat = new THREE.SpriteMaterial({ map: this.world.glowTex, color: 0xffc95a, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })
    const glow = new THREE.Sprite(glowMat); glow.scale.set(7, 7, 1); glow.position.y = 2.6; g.add(glow)
    g.visible = false
    this.scene.add(g)
    this.markerGroup = { group: g, ring, ring2, dia, beam, glow }

    // briefcase prop
    const bg = new THREE.Group()
    const caseMat = new THREE.MeshStandardMaterial({ color: 0x2a2118, roughness: 0.45, metalness: 0.3 })
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xffcf6a, roughness: 0.25, metalness: 0.9, emissive: 0x6b4a10, emissiveIntensity: 0.8 })
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.17), caseMat); bg.add(body)
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.06), goldMat); handle.position.y = 0.25; bg.add(handle)
    for (const sy of [-0.13, 0.13]) { const strap = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.045, 0.18), goldMat); strap.position.y = sy; bg.add(strap) }
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 0.2), goldMat); latch.position.y = 0.02; bg.add(latch)
    const cglow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.world.glowTex, color: 0xffc95a, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }))
    cglow.scale.set(3.2, 3.2, 1); bg.add(cglow)
    bg.visible = false
    this.scene.add(bg)
    this.briefcaseProp = { group: bg, spin: 0 }
  }

  _setBriefcase(show) {
    const b = LOCATIONS.briefcase
    this.briefcaseProp.group.visible = show
    this.briefcaseProp.group.position.set(b.x, 1.15, b.z)
  }

  showMarker(x, z, radius = 3) {
    this.marker.x = x; this.marker.z = z; this.marker.radius = radius; this.marker.active = true
  }

  hideMarker() { this.marker.active = false }

  setObjective(text) {
    this.ui.objectiveText.textContent = text || ''
  }

  _setHudVisible(v) {
    this.ui.hud.classList.toggle('hidden', !v)
  }

  setPlayerPosition(x, z, yaw = this.player.yaw) {
    const p = this.player
    p.x = x; p.z = z; p.yaw = yaw; p.y = 0; p.vy = 0; p.speed = 0
    p.groundY = this.groundHeight(x, z)
    p.model.root.position.set(x, p.groundY, z)
    p.model.root.rotation.set(0, yaw, 0)
    p.model.root.visible = !p.inVehicle
  }

  // ======================================================================
  // Pedestrians & enemies
  // ======================================================================
  ringRect(bi, bj) {
    return { x0: GRID.X[bi] + 12.5, x1: GRID.X[bi + 1] - 12.5, z0: GRID.Z[bj] + 12.5, z1: GRID.Z[bj + 1] - 12.5 }
  }
  ringCorners(r) { return [[r.x0, r.z0], [r.x1, r.z0], [r.x1, r.z1], [r.x0, r.z1]] }
  ringAt(r, t) {
    const cs = this.ringCorners(r), lx = r.x1 - r.x0, lz = r.z1 - r.z0, total = 2 * (lx + lz)
    let pos = (t % 1 + 1) % 1 * total
    for (let k = 0; k < 4; k++) {
      const a = cs[k], b = cs[(k + 1) % 4]
      const len = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (pos <= len) { const f = pos / len; return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, ci: (k + 1) % 4, rect: r } }
      pos -= len
    }
    return { x: cs[0][0], z: cs[0][1], ci: 1, rect: r }
  }

  spawnCivilian(initial = false) {
    const p = this.player
    let pt = null
    for (let tries = 0; tries < 40; tries++) {
      const bi = Math.floor(Math.random() * 6), bj = Math.floor(Math.random() * 6)
      const r = this.ringRect(bi, bj)
      const q = this.ringAt(r, Math.random())
      const d = Math.hypot(q.x - p.x, q.z - p.z)
      if (d < (initial ? 24 : 58) || d > (initial ? 165 : 120)) continue
      if (this.pointBlocked(q.x, q.z, 0.5)) continue
      if (this.peds.some(o => !o.dead && Math.hypot(o.x - q.x, o.z - q.z) < 3)) continue
      pt = q; break
    }
    if (!pt) return null
    const outfit = randomOutfit(Math.random())
    const model = buildCharacterModel(outfit)
    model.root.traverse(o => { if (o.isMesh) o.castShadow = true })
    this.scene.add(model.root)
    const ped = {
      x: pt.x, z: pt.z, yaw: Math.random() * TAU, speed: 0, walkSpeed: 1.25 + Math.random() * 0.65, phase: Math.random() * 6,
      health: 60, maxHealth: 60, type: 'civilian', kind: 'civilian', model, dead: false, deadTime: 0, panic: 0, panicFrom: { x: 0, z: 0 },
      rect: pt.rect, ci: pt.ci, groundY: 0.17, aiming: false, aimPitch: 0, outfit,
    }
    this.peds.push(ped)
    this.updateActorTransform(ped, 0.016)
    return ped
  }

  removeActor(list, actor) {
    const i = list.indexOf(actor)
    if (i >= 0) list.splice(i, 1)
    this.scene.remove(actor.model.root)
  }

  updateActorTransform(a, dt) {
    a.groundY = lerp(a.groundY, this.groundHeight(a.x, a.z), Math.min(1, dt * 10))
    a.model.root.position.set(a.x, a.groundY, a.z)
    a.model.root.rotation.y = a.yaw
    animateCharacter(a.model, { speed: a.dead ? 0 : a.speed, phase: a.phase, aiming: !!a.aiming, aimPitch: a.aimPitch || 0, dead: a.dead, deadTime: a.deadTime, inAir: false }, dt)
  }

  panicNear(x, z, radius = 26) {
    for (const p of this.peds) {
      if (p.dead) continue
      if (Math.hypot(p.x - x, p.z - z) < radius) { p.panic = 7 + Math.random() * 3; p.panicFrom.x = x; p.panicFrom.z = z }
    }
  }

  spawnEnemy(x, z, opts = {}) {
    const kind = opts.kind || 'enemy'
    const outfit = opts.outfit || (kind === 'boss' ? OUTFITS.boss : OUTFITS.enemy)
    const model = buildCharacterModel({ ...outfit, gun: true })
    model.root.traverse(o => { if (o.isMesh) o.castShadow = true })
    this.scene.add(model.root)
    const e = {
      x, z, yaw: Math.atan2(this.player.x - x, this.player.z - z), speed: 0, phase: Math.random() * 6,
      health: opts.health || 70, maxHealth: opts.health || 70, type: kind, kind, tag: opts.tag || null, model, dead: false, deadTime: 0,
      groundY: this.groundHeight(x, z), aiming: true, aimPitch: 0, shootCd: 0.7 + Math.random() * 0.9, anchor: { x, z },
      strafeDir: Math.random() < 0.5 ? 1 : -1, strafeT: 0, moveSpeed: kind === 'boss' ? 2.7 : 2.2,
    }
    this.enemies.push(e)
    this.updateActorTransform(e, 0.016)
    return e
  }

  updateCivilian(p, dt, time) {
    if (p.dead) { p.deadTime += dt; return }
    if (p.panic > 0) {
      p.panic -= dt
      let dx = p.x - p.panicFrom.x, dz = p.z - p.panicFrom.z
      let d = Math.hypot(dx, dz)
      if (d < 0.5) { const a = Math.random() * TAU; dx = Math.cos(a); dz = Math.sin(a); d = 1 }
      p.x += dx / d * 5.0 * dt; p.z += dz / d * 5.0 * dt
      p.yaw = angleLerp(p.yaw, Math.atan2(dx, dz), Math.min(1, dt * 8))
      p.speed = 5.0
      this.pushOut(p, 0.35)
    } else {
      const cs = this.ringCorners(p.rect)
      const c = cs[p.ci]
      const dx = c[0] - p.x, dz = c[1] - p.z
      const d = Math.hypot(dx, dz)
      if (d < 1.0) { p.ci = (p.ci + 1) % 4; p.speed = 0 }
      else {
        p.x += dx / d * p.walkSpeed * dt; p.z += dz / d * p.walkSpeed * dt
        p.yaw = angleLerp(p.yaw, Math.atan2(dx, dz), Math.min(1, dt * 7))
        p.speed = p.walkSpeed
      }
    }
    p.phase += p.speed * dt * 2.35
  }

  updateEnemy(e, dt, time) {
    if (e.dead) { e.deadTime += dt; return }
    const p = this.player
    const dx = p.x - e.x, dz = p.z - e.z
    const dist = Math.hypot(dx, dz) || 1
    e.yaw = angleLerp(e.yaw, Math.atan2(dx, dz), Math.min(1, dt * 8))
    let mx = 0, mz = 0
    if (dist > 19 && dist < 90) { mx = dx / dist; mz = dz / dist; e.speed = e.moveSpeed }
    else if (dist <= 19 && dist > 3.2) {
      e.strafeT += dt
      if (e.strafeT > 2.0) { e.strafeT = 0; e.strafeDir *= -1 }
      const sx = -dz / dist * e.strafeDir, sz = dx / dist * e.strafeDir
      const ax = e.anchor.x - e.x, az = e.anchor.z - e.z
      const ad = Math.hypot(ax, az)
      mx = sx * 0.85 + (ad > 7 ? ax / ad * 0.7 : 0)
      mz = sz * 0.85 + (ad > 7 ? az / ad * 0.7 : 0)
      const ml = Math.hypot(mx, mz) || 1; mx /= ml; mz /= ml
      e.speed = e.moveSpeed * 0.8
    } else e.speed = 0
    if (e.speed > 0) {
      e.x += mx * e.speed * dt; e.z += mz * e.speed * dt
      this.pushOut(e, 0.42)
    }
    if (dist < 2.4) { e.x -= dx / dist * (2.4 - dist); e.z -= dz / dist * (2.4 - dist) }
    // keep hostiles from stacking
    for (const o of this.enemies) {
      if (o === e || o.dead) continue
      const ox = e.x - o.x, oz = e.z - o.z, od = Math.hypot(ox, oz)
      if (od > 0.01 && od < 1.5) { e.x += ox / od * (1.5 - od) * 0.5; e.z += oz / od * (1.5 - od) * 0.5 }
    }
    e.phase += e.speed * dt * 2.6
    e.shootCd -= dt
    if (e.shootCd <= 0 && dist < 46 && this.hasLOS(e.x, e.z, p.x, p.z)) {
      e.shootCd = (e.kind === 'boss' ? 0.72 : 1.15) + Math.random() * 0.65
      this.enemyShoot(e, dist)
    }
  }

  enemyShoot(e, dist) {
    const p = this.player
    const ox = e.x + Math.sin(e.yaw) * 0.55, oz = e.z + Math.cos(e.yaw) * 0.55, oy = e.groundY + 1.45
    let tx = p.x + (p.inVehicle ? p.inVehicle.vx * 0.15 : 0)
    let tz = p.z + (p.inVehicle ? p.inVehicle.vz * 0.15 : 0)
    const ty = p.inVehicle ? p.inVehicle.groundY + 0.95 : p.groundY + 1.15 + p.y
    let chance = clamp(0.6 - dist * 0.011, 0.2, 0.55)
    if (e.kind === 'boss') chance += 0.13
    const hit = Math.random() < chance
    if (!hit) { const a = Math.random() * TAU, off = 1.2 + Math.random() * 2.2; tx += Math.cos(a) * off; tz += Math.sin(a) * off }
    this.fx.tracer(ox, oy, oz, tx, ty, tz, 0xffb070)
    this.fx.muzzleFlash(ox, oy, oz)
    this.audio.enemyShoot()
    if (hit) {
      if (p.inVehicle) {
        p.inVehicle.damage(e.kind === 'boss' ? 6 : 4)
        if (Math.random() < 0.4) this.damagePlayer(e.kind === 'boss' ? 8 : 5)
      } else this.damagePlayer(e.kind === 'boss' ? 11 : 7)
    }
  }

  hitPed(a, dmg, byPlayer, dirX = 0, dirZ = 0) {
    if (a.dead) return false
    a.health -= dmg
    if (a.health <= 0) { this.killPed(a, byPlayer); return true }
    if (a.kind === 'civilian') { a.panic = 8; a.panicFrom.x = this.player.x; a.panicFrom.z = this.player.z }
    else { a.shootCd = Math.min(a.shootCd, 0.35) }
    return false
  }

  killPed(a, byPlayer) {
    if (a.dead) return
    a.dead = true; a.deadTime = 0; a.speed = 0; a.health = 0
    if (a.kind === 'civilian') {
      this.panicNear(a.x, a.z, 24)
      if (byPlayer) this.addWanted(1, 'Civilian killed')
    }
  }

  // ======================================================================
  // Notifications, subtitles, wanted level
  // ======================================================================
  toast(text, kind = '') {
    const d = document.createElement('div')
    d.className = 'toast ' + kind
    d.textContent = text
    this.ui.toasts.appendChild(d)
    while (this.ui.toasts.children.length > 4) this.ui.toasts.removeChild(this.ui.toasts.firstChild)
    setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 450) }, 3000)
  }

  say(speaker, text, dur = 3.6) {
    this.subQueue.push({ speaker, text, dur: Math.max(dur, text.length * 0.045 + 1.4) })
  }

  clearSubtitles() {
    this.subQueue.length = 0
    this.subCur = null
    this.ui.subtitle.classList.add('hidden')
  }

  updateSubtitle(dt) {
    if (this.subCur) {
      this.subT -= dt
      if (this.subT <= 0) { this.subCur = null; this.ui.subtitle.classList.add('hidden') }
    }
    if (!this.subCur && this.subQueue.length) {
      const s = this.subQueue.shift()
      this.subCur = s; this.subT = s.dur
      this.ui.speakerName.textContent = s.speaker
      this.ui.speakerText.textContent = s.text
      this.ui.subtitle.classList.remove('hidden')
    }
  }

  setDistrict(name, force = false) {
    if (!name || (this.district === name && !force)) return
    this.district = name
    this.ui.districtName.textContent = name
    if (!force) {
      this.ui.areaBannerText.textContent = name
      this.ui.areaBanner.classList.remove('show')
      void this.ui.areaBanner.offsetWidth
      this.ui.areaBanner.classList.add('show')
      this.areaT = 2.6
    }
  }

  districtAt(x, z) {
    if (z < -215) return 'PUERTO INDUSTRIAL'
    if (z > 421) return 'PLAYA SOL'
    if (z > 380) return 'FLAMINGO STRIP'
    if (x > -95 && x < 35 && z > -215 && z < -85) return 'PARQUE SOL'
    if (Math.hypot(x - 210, z - 110) < 82) return 'TORRE HEIGHTS'
    if (x > 265) return 'NEON MILE'
    if (x < -85 && z > 25) return 'BARRIO DEL SOL'
    if (x > 25 && x < 275 && z > 25 && z < 165) return 'DOWNTOWN'
    if (x < -85) return 'CORAL HEIGHTS'
    return 'MIDTOWN'
  }

  setWanted(n, reason = '') {
    n = clamp(n, 0, 5)
    const prev = this.wanted
    this.wanted = n
    if (n > prev) {
      this.wantedFlash = 1.4
      this.ui.wantedRow.classList.remove('flash')
      void this.ui.wantedRow.offsetWidth
      this.ui.wantedRow.classList.add('flash')
      this.evadeTimer = 0
      if (reason) this.toast(reason, 'danger')
      this.audio.alarm()
    }
    const stars = this.ui.wantedRow.children
    for (let i = 0; i < stars.length; i++) stars[i].classList.toggle('on', i < n)
    if (n === 0) { this.ui.evadeWrap.classList.add('hidden'); this.ui.wantedVignette.style.opacity = 0 }
    this.syncCops()
  }

  addWanted(n, reason = '') {
    if (n <= 0 || this.mode !== 'story' && this.mode !== 'free') return
    if (this.wantedCd > 0 && n <= 1) return
    this.setWanted(this.wanted + n, reason)
    if (n <= 1) this.wantedCd = 2.5
  }

  hitmarker(kill = false) {
    const h = this.ui.hitmarker
    h.classList.toggle('kill', kill)
    h.classList.remove('show')
    void h.offsetWidth
    h.classList.add('show')
    this.hitT = kill ? 0.32 : 0.22
  }

  flashPrompt(text, key = 'F', dur = 1.6) {
    this.ui.promptKey.textContent = key
    this.ui.promptText.textContent = text
    this.ui.prompt.classList.remove('hidden')
    this.hintT = dur
  }

  enemyShotSfx() {
    const a = this.audio
    if (!a.ctx) return
    a._burst(0.14, 0.2, 'bandpass', 1500, 0.7, 380)
    a._tone('square', 140, 50, 0.1, 0.09)
  }

  // ======================================================================
  // Input & UI bindings
  // ======================================================================
  isPlaying() { return this.mode === 'story' || this.mode === 'free' }

  _bindUI() {
    const ui = this.ui
    const startAudio = () => {
      this.audio.init()
      this.audio.setMuted(this.muted)
      this.audio.resume()
      this.audio.startMusic()
    }
    ui.btnStart.addEventListener('click', () => { startAudio(); this.audio.ui(); this.startStory() })
    ui.btnFree.addEventListener('click', () => { startAudio(); this.audio.ui(); this.startFree() })
    ui.btnResume.addEventListener('click', () => { this.audio.ui(); this.resumeGame() })
    ui.btnRestart.addEventListener('click', () => { this.audio.ui(); this.restartFromPause() })
    ui.btnQuit.addEventListener('click', () => { this.audio.ui(); this.quitToTitle() })
    ui.btnNext.addEventListener('click', () => { this.audio.ui(); this.nextChapter() })
    ui.btnRetry.addEventListener('click', () => { this.audio.ui(); this.retryMission() })
    ui.btnFailQuit.addEventListener('click', () => { this.audio.ui(); this.quitToTitle() })
    ui.audioBtn.addEventListener('click', e => { e.stopPropagation(); this.toggleMute() })
    try { this.muted = localStorage.getItem('viceheat_mute') === '1' } catch (e) { /* ignore */ }
    if (this.muted) { ui.audioBtn.textContent = 'SOUND OFF'; ui.audioBtn.classList.add('off') }
  }

  toggleMute() {
    this.muted = !this.muted
    this.audio.init()
    this.audio.setMuted(this.muted)
    if (!this.muted) this.audio.resume()
    this.ui.audioBtn.textContent = this.muted ? 'SOUND OFF' : 'SOUND ON'
    this.ui.audioBtn.classList.toggle('off', this.muted)
    try { localStorage.setItem('viceheat_mute', this.muted ? '1' : '0') } catch (e) { /* ignore */ }
  }

  requestLock() {
    if (this.isTouch) return
    const c = this.ui.scene
    if (document.pointerLockElement === c) return
    try { const r = c.requestPointerLock(); if (r && r.catch) r.catch(() => {}) } catch (e) { /* ignore */ }
  }

  exitPointerLock() {
    this.wasLocked = false
    if (document.pointerLockElement) { try { document.exitPointerLock() } catch (e) { /* ignore */ } }
  }

  look(dx, dy) {
    dx = clamp(dx, -120, 120); dy = clamp(dy, -120, 120)
    if (this.player.inVehicle) {
      this.cam.orbitYaw = clamp(this.cam.orbitYaw - dx * 0.0034, -2.9, 2.9)
      this.cam.orbitPitch = clamp(this.cam.orbitPitch + dy * 0.0022, -0.06, 0.72)
      this.cam.orbitT = 1.6
    } else {
      this.cam.yaw -= dx * 0.0024
      this.cam.pitch = clamp(this.cam.pitch - dy * 0.0021, -0.9, 0.75)
    }
  }

  _bindInput() {
    window.addEventListener('keydown', e => {
      if (e.code === 'Escape') {
        if (this.isPlaying()) { this.pauseGame(); e.preventDefault() }
        else if (this.mode === 'paused') { this.resumeGame(); e.preventDefault() }
        return
      }
      if (e.repeat) {
        if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault()
        return
      }
      this.keys[e.code] = true
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault()
      if (e.code === 'KeyM') { this.toggleMute(); return }
      if (e.code === 'Enter') {
        if (this.mode === 'menu' && !this.ui.startScreen.classList.contains('hidden')) { this.ui.btnStart.click() }
        else if (this.mode === 'complete') this.ui.btnNext.click()
        else if (this.mode === 'fail') this.ui.btnRetry.click()
        else if (this.mode === 'paused') this.ui.btnResume.click()
      }
      if (!this.isPlaying()) return
      if (e.code === 'KeyF') this.interact()
      else if (e.code === 'KeyR') this.onRKey()
      else if (e.code === 'KeyH' && this.player.inVehicle) this.audio.horn()
      else if (e.code === 'Space' && !this.player.inVehicle) this.tryJump()
    })
    window.addEventListener('keyup', e => { this.keys[e.code] = false })
    window.addEventListener('blur', () => { this.keys = Object.create(null); this.mouse.fire = false; this.mouse.aim = false })

    const canvas = this.ui.scene
    canvas.addEventListener('contextmenu', e => e.preventDefault())
    canvas.addEventListener('mousedown', e => {
      if (!this.isPlaying() || this.isTouch) return
      if (e.button === 2) { this.mouse.aim = true; return }
      if (e.button === 0) {
        this.mouse.fire = true
        if (document.pointerLockElement !== canvas) { this.requestLock(); this.dragLook = true }
      }
    })
    window.addEventListener('mouseup', e => {
      if (e.button === 2) this.mouse.aim = false
      if (e.button === 0) { this.mouse.fire = false; this.dragLook = false }
    })
    document.addEventListener('mousemove', e => {
      if (!this.isPlaying()) return
      const locked = document.pointerLockElement === canvas
      if (locked || (this.dragLook && (e.buttons & 1))) this.look(e.movementX || 0, e.movementY || 0)
    })
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement === canvas) { this.wasLocked = true; return }
      const was = this.wasLocked
      this.wasLocked = false
      if (was && this.isPlaying() && !this.isTouch) this.pauseGame()
    })

    if (this.isTouch || true) this._bindTouch()
  }

  _bindTouch() {
    const t = this.touch
    const joy = this.ui.joy, knob = this.ui.joyKnob
    const updateJoy = e => {
      const r = joy.getBoundingClientRect()
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2
      const max = r.width * 0.33
      let dx = e.clientX - cx, dy = e.clientY - cy
      const len = Math.hypot(dx, dy)
      if (len > max) { dx = dx / len * max; dy = dy / len * max }
      t.joyX = dx / max; t.joyY = -dy / max
      t.joyMoved = Math.hypot(dx, dy) > max * 0.25
      knob.style.transform = `translate(${dx}px, ${dy}px)`
    }
    joy.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation()
      t.joyId = e.pointerId
      try { joy.setPointerCapture(e.pointerId) } catch (err) { /* ignore */ }
      updateJoy(e)
    })
    joy.addEventListener('pointermove', e => { if (t.joyId === e.pointerId) { e.preventDefault(); updateJoy(e) } })
    const endJoy = e => {
      if (t.joyId !== e.pointerId) return
      t.joyId = null; t.joyX = 0; t.joyY = 0; t.joyMoved = false; knob.style.transform = 'translate(0px, 0px)'
    }
    joy.addEventListener('pointerup', endJoy)
    joy.addEventListener('pointercancel', endJoy)
    joy.addEventListener('lostpointercapture', endJoy)

    const hold = (el, on, off) => {
      el.addEventListener('pointerdown', e => {
        e.preventDefault(); e.stopPropagation()
        el.classList.add('down'); on()
        try { el.setPointerCapture(e.pointerId) } catch (err) { /* ignore */ }
      })
      const up = e => { if (el.classList.contains('down')) { el.classList.remove('down'); off && off() } }
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up)
    }
    hold(this.ui.btnGas, () => { t.gas = true }, () => { t.gas = false })
    hold(this.ui.btnBrake, () => { t.brake = true }, () => { t.brake = false })
    hold(this.ui.btnLeft, () => { t.left = true }, () => { t.left = false })
    hold(this.ui.btnRight, () => { t.right = true }, () => { t.right = false })
    hold(this.ui.btnHand, () => { t.hand = true }, () => { t.hand = false })
    hold(this.ui.btnFire, () => { t.fire = true }, () => { t.fire = false })
    hold(this.ui.btnSprint, () => { t.sprint = true }, () => { t.sprint = false })
    const tap = (el, fn) => el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); el.classList.add('down'); fn(); setTimeout(() => el.classList.remove('down'), 140) })
    tap(this.ui.btnEnterFoot, () => { if (this.isPlaying()) this.interact() })
    tap(this.ui.btnExit, () => { if (this.isPlaying()) this.interact() })
    tap(this.ui.btnReload, () => { if (this.isPlaying()) { if (this.player.inVehicle) this.onRKey(); else this.reload() } })
    tap(this.ui.btnPause, () => { if (this.isPlaying()) { this.audio.ui(); this.pauseGame() } })

    // drag / tap on screen to look and shoot while driving
    const canvas = this.ui.scene
    const resetJoystick = () => { t.joyX = 0; t.joyY = 0; knob.style.transform = 'translate(0px, 0px)' }
    resetJoystick()
    canvas.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'touch' || !this.isPlaying()) return
      if (t.lookId === null) { t.lookId = e.pointerId; t.lastLookX = e.clientX; t.lastLookY = e.clientY }
    })
    canvas.addEventListener('pointermove', e => {
      if (e.pointerType !== 'touch' || t.lookId !== e.pointerId) return
      const dx = e.clientX - t.lastLookX, dy = e.clientY - t.lastLookY
      t.lastLookX = e.clientX; t.lastLookY = e.clientY
      this.look(dx * 2.3, dy * 2.3)
    })
    const endLook = e => { if (t.lookId === e.pointerId) t.lookId = null }
    canvas.addEventListener('pointerup', endLook); canvas.addEventListener('pointercancel', endLook)
  }

  // ======================================================================
  // Flow: start / pause / chapters / fail / complete
  // ======================================================================
  hideOverlays() {
    for (const k of ['pauseScreen', 'completeScreen', 'failScreen']) this.ui[k].classList.add('hidden')
  }

  updateMoneyUI() { this.ui.moneyVal.textContent = fmtMoney(this.money) }

  setTouchUI(show) {
    const on = this.isTouch && show
    this.ui.touchUI.classList.toggle('hidden', !on)
    if (!on) return
    const driving = !!this.player.inVehicle
    this.ui.driveCtl.classList.toggle('hidden', !driving)
    this.ui.footCtl.classList.toggle('hidden', driving)
  }

  resetPlayerVitals() {
    const p = this.player
    p.health = 100; p.armor = 100; p.dead = false; p.deadTime = 0
    p.ammo = p.mag; p.reserve = 72; p.reloading = 0; p.fireCd = 0; p.aimT = 0
    p.model.root.rotation.x = 0
  }

  clearMissionActors() {
    while (this.enemies.length) this.removeActor(this.enemies, this.enemies[this.enemies.length - 1])
    this.hideMarker()
    this._setBriefcase(false)
    this.mission = null
    this.briefcase = null
    this.boss = null
    this.promptTarget = null
    this.hintT = 0
    this.clearSubtitles()
    if (this.ui.toasts) this.ui.toasts.innerHTML = ''
    const p = this.player
    if (p.inVehicle && (p.inVehicle.id === 'target' || p.inVehicle.id === 'mission')) this.exitVehicle(true)
    for (const v of [...this.vehicles]) if (v.id === 'target' || v.id === 'mission') this.removeVehicle(v)
    this.targetCar = null
  }

  startStory() {
    this.money = 250
    this.updateMoneyUI()
    this.ui.startScreen.classList.add('hidden')
    this.startChapter(0)
  }

  startFree() {
    this.money = 250
    this.updateMoneyUI()
    this.ui.startScreen.classList.add('hidden')
    this.enterFreeRoam()
  }

  ensureHero(spec, x, z, yaw) {
    if (this.player.inVehicle) this.exitVehicle(true)
    let v = this.hero
    if (!v || v.dead || v.specKey !== spec || !this.vehicles.includes(v)) {
      if (v) this.removeVehicle(v)
      v = this.spawnVehicle(spec, x, z, yaw, { id: 'hero' })
      v.driver = 'none'
      this.hero = v
    } else {
      this.resetVehicle(v, x, z, yaw)
      v.driver = 'none'; v.mesh.visible = true
    }
    return v
  }

  putPlayerInVehicle(v) {
    if (!v) return
    const p = this.player
    p.inVehicle = v; v.driver = 'player'; v.isPlayer = true; v.wake()
    v.throttleTarget = 0; v.steerTarget = 0; v.handbrake = false
    p.model.root.visible = false
    this.cam.orbitYaw = 0; this.cam.orbitPitch = 0.2; this.cam.orbitT = 0; this.cam.init = false
  }

  startChapter(i) {
    this.chapter = i
    const ch = CHAPTERS[i]
    this.mode = 'story'
    this.lastFailMode = 'story'
    this.hideOverlays()
    this.clearMissionActors()
    this.resetPlayerVitals()
    this.keys = Object.create(null); this.mouse.fire = false; this.mouse.aim = false
    this.wanted = 0; this.evadeTimer = 0; this.setWanted(0)
    this.ui.chapterLabel.textContent = ch.kicker
    this.ui.districtTag.textContent = ch.tag
    this.ui.missionTitle.textContent = ch.title
    this._setHudVisible(true)
    this.setTouchUI(true)
    this.ui.prompt.classList.add('hidden')
    this.ui.areaBanner.classList.remove('show'); this.areaT = 0
    this.fade = 0.9
    this.cam.init = false; this.cam.pitch = 0.03
    this.setDistrict(this.districtAt(this.player.x, this.player.z), true)
    this.updateMoneyUI()
    if (!this.isTouch) this.requestLock()

    if (i === 0) {
      const sp = LOCATIONS.start.player
      const car = LOCATIONS.start.car
      this.ensureHero('vortex', car[0], car[1], 0.04)
      this.setPlayerPosition(sp[0], sp[1], 0.95)
      this.cam.yaw = 0.95; this.cam.pitch = 0.04
      this.mission = { id: 0, step: 0 }
      this.setObjective('Get in the Vortex GT')
      this.showMarker(this.hero.x, this.hero.z, 4)
      this.say('RICO', "Marco Vega, back on the strip. Your ride's right there — the orange Vortex GT.", 3.8)
      this.say('RICO', "Get in. I'll walk you through the lockup job.", 3.2)
    } else if (i === 1) {
      const hero = this.ensureHero('vortex', 26.9, 70, 0.03)
      this.putPlayerInVehicle(hero)
      const f = LOCATIONS.flamingo
      this.targetCar = this.spawnVehicle('stingray', f.car[0], f.car[1], f.yaw, { id: 'target' })
      this.targetCar.driver = 'none'
      this.targetCar.color = '#14d6d2'
      this.mission = { id: 1, step: 0 }
      this.setObjective('Drive to the Flamingo Hotel')
      this.showMarker(this.targetCar.x, this.targetCar.z, 3)
      this.say('RICO', 'The mark is a teal Stingray parked outside the Flamingo Hotel on the strip.', 3.8)
      this.say('RICO', "Bring it back to the garage in one piece. Try not to make friends.", 3.6)
    } else if (i === 2) {
      const hero = this.ensureHero('vortex', 26.9, 92, 0.03)
      this.putPlayerInVehicle(hero)
      this.mission = { id: 2, step: 0 }
      this.setObjective('Drive to the park meet')
      this.showMarker(-52, -137, 7)
      this.say('RICO', 'Diego wants the meet at Parque Sol. Bring the cash, keep your head on a swivel.', 4.0)
    } else if (i === 3) {
      const hero = this.ensureHero('vortex', 26.9, 80, 0.03)
      this.putPlayerInVehicle(hero)
      this.mission = { id: 3, step: 0 }
      this.setObjective('Drive to Torre Salazar')
      this.showMarker(210, 110, 10)
      this.say('RICO', 'El Diablo is holed up at Torre Salazar. He took the briefcase money — and our dignity.', 4.2)
      this.say('RICO', "Walk in there and finish it. I'll be on the radio.", 3.2)
    }
    this.last = performance.now()
    this.updateHUD(0.016)
  }

  enterFreeRoam() {
    this.mode = 'free'
    this.lastFailMode = 'free'
    this.hideOverlays()
    this.clearMissionActors()
    this.resetPlayerVitals()
    this.keys = Object.create(null); this.mouse.fire = false; this.mouse.aim = false
    this.wanted = 0; this.evadeTimer = 0; this.setWanted(0)
    this.ui.chapterLabel.textContent = 'FREE ROAM'
    this.ui.districtTag.textContent = 'PUERTO SOL'
    this.ui.missionTitle.textContent = 'SUNSET CRUISE'
    this.setObjective('Live fast. Raise hell. Outrun the law.')
    this.ui.prompt.classList.add('hidden')
    this.ui.areaBanner.classList.remove('show'); this.areaT = 0
    const hero = this.ensureHero('vortex', 322, 392.9, -Math.PI / 2)
    this.putPlayerInVehicle(hero)
    this._setHudVisible(true)
    this.setTouchUI(true)
    this.cam.init = false
    this.fade = 0.9
    this.setDistrict(this.districtAt(this.player.x, this.player.z), true)
    this.toast('Free Roam — cause trouble and the law will respond.')
    this.last = performance.now()
    if (!this.isTouch) this.requestLock()
    this.updateHUD(0.016)
  }

  pauseGame() {
    if (!this.isPlaying()) return
    this.prePauseMode = this.mode
    this.mode = 'paused'
    this.keys = Object.create(null); this.mouse.fire = false; this.mouse.aim = false
    this.touch.fire = false; this.touch.gas = false; this.touch.brake = false; this.touch.left = false; this.touch.right = false; this.touch.hand = false
    this.ui.pauseScreen.classList.remove('hidden')
    this.ui.prompt.classList.add('hidden')
    this.ui.touchUI.classList.add('hidden')
    this.exitPointerLock()
    this.audio.updateEngine(0, 0, 0, false)
    this.audio.updateSkid(0)
    this.audio.updateSiren(false, 0, 0)
  }

  resumeGame() {
    if (this.mode !== 'paused') return
    const prev = this.prePauseMode || 'story'
    this.mode = prev
    this.ui.pauseScreen.classList.add('hidden')
    this.setTouchUI(true)
    this.last = performance.now()
    if (!this.isTouch) this.requestLock()
  }

  restartFromPause() {
    const prev = this.prePauseMode || 'story'
    this.ui.pauseScreen.classList.add('hidden')
    if (prev === 'free') this.enterFreeRoam()
    else this.startChapter(this.chapter)
  }

  quitToTitle() {
    this.mode = 'menu'
    this.hideOverlays()
    this.clearMissionActors()
    this.wanted = 0; this.setWanted(0)
    this._setHudVisible(false)
    this.ui.touchUI.classList.add('hidden')
    this.ui.prompt.classList.add('hidden')
    this.exitPointerLock()
    this.keys = Object.create(null); this.mouse.fire = false; this.mouse.aim = false
    if (this.hero && this.hero.dead) { this.removeVehicle(this.hero); this.hero = this.spawnVehicle('vortex', LOCATIONS.start.car[0], LOCATIONS.start.car[1], 0.04, { id: 'hero' }); this.hero.driver = 'none' }
    this.resetPlayerVitals()
    const sp = LOCATIONS.start.player
    this.exitVehicle(true)
    this.setPlayerPosition(sp[0], sp[1], 0.9)
    this.ui.startScreen.classList.remove('hidden')
    this.cam.init = false
    this.audio.updateEngine(0, 0, 0, false)
    this.audio.updateSkid(0)
    this.audio.updateSiren(false, 0, 0)
  }

  completeMission(kicker, title, text, reward, final = false) {
    if (!this.isPlaying()) return
    this.mode = 'complete'
    this.completeFinal = final
    this.money += reward
    this.updateMoneyUI()
    this.audio.mission()
    this.exitPointerLock()
    this.keys = Object.create(null); this.mouse.fire = false; this.mouse.aim = false
    if (this.player.inVehicle) { this.player.inVehicle.setInput(0, 0, false) }
    this.ui.touchUI.classList.add('hidden')
    this.ui.prompt.classList.add('hidden')
    this.ui.subtitle.classList.add('hidden')
    this.ui.completeKicker.textContent = kicker
    this.ui.completeTitle.textContent = title
    this.ui.completeText.textContent = text
    this.ui.completeReward.textContent = fmtMoney(reward)
    this.ui.btnNext.querySelector('.btn-main').textContent = final ? 'Free Roam' : 'Next Job'
    this.ui.completeScreen.classList.remove('hidden')
    this.audio.updateEngine(0, 0, 0, false); this.audio.updateSkid(0); this.audio.updateSiren(false, 0, 0)
  }

  nextChapter() {
    this.ui.completeScreen.classList.add('hidden')
    if (this.completeFinal) this.enterFreeRoam()
    else this.startChapter(this.chapter + 1)
  }

  failMission(reason) {
    if (!this.isPlaying()) return
    this.lastFailMode = this.mode
    this.mode = 'fail'
    this.exitPointerLock()
    this.keys = Object.create(null); this.mouse.fire = false; this.mouse.aim = false
    this.ui.touchUI.classList.add('hidden')
    this.ui.prompt.classList.add('hidden')
    this.ui.subtitle.classList.add('hidden')
    this.ui.failReason.textContent = reason
    this.ui.failScreen.classList.remove('hidden')
    this.audio.fail()
    this.audio.updateEngine(0, 0, 0, false); this.audio.updateSkid(0); this.audio.updateSiren(false, 0, 0)
  }

  retryMission() {
    this.ui.failScreen.classList.add('hidden')
    if (this.lastFailMode === 'free') this.enterFreeRoam()
    else this.startChapter(this.chapter)
  }

  // ======================================================================
  // Player vehicle interactions
  // ======================================================================
  findNearbyVehicle() {
    const p = this.player
    let best = null, bd = 5.2
    for (const v of this.vehicles) {
      if (v.dead || v.frozen || v.driver === 'cop') continue
      const d = Math.hypot(v.x - p.x, v.z - p.z) - v.spec.length * 0.22
      if (d < bd) { bd = d; best = v }
    }
    return best
  }

  enterVehicle(v) {
    const p = this.player
    if (!v || v.dead || v.driver === 'cop') return
    if (v.ai) { v.ai = null; if (v.id === 'traffic') v.id = 'stolen' }
    v.driver = 'player'
    p.inVehicle = v
    v.isPlayer = true; v.wake()
    v.throttleTarget = 0; v.steerTarget = 0; v.handbrake = false
    p.model.root.visible = false
    this.cam.orbitYaw = 0; this.cam.orbitPitch = 0.2; this.cam.orbitT = 0; this.cam.init = false
    this.setTouchUI(true)
    this.onPlayerEnteredVehicle(v)
  }

  exitVehicle(silent = false) {
    const p = this.player
    const v = p.inVehicle
    if (!v) return
    v.driver = 'none'; v.isPlayer = false
    v.setInput(0, 0, false); v.handbrake = false
    const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw)
    const cands = [[fz * 1.95, -fx * 1.95], [-fz * 1.95, fx * 1.95], [-fx * 3.6, -fz * 3.6], [fz * 2.8, -fx * 2.8], [-fz * 2.8, fx * 2.8], [fx * 3.8, fz * 3.8]]
    let px = v.x + fz * 1.95, pz = v.z - fx * 1.95
    for (const [ox, oz] of cands) {
      const tx = v.x + ox, tz = v.z + oz
      if (tx < BOUNDS.minX + 2 || tx > BOUNDS.maxX - 2 || tz < BOUNDS.minZ + 2 || tz > BOUNDS.maxZ - 2) continue
      if (!this.pointBlocked(tx, tz, 0.5, false)) { px = tx; pz = tz; break }
    }
    p.inVehicle = null
    this.setPlayerPosition(px, pz, v.yaw)
    p.model.root.visible = true
    this.cam.yaw = v.yaw
    if (!silent) this.setTouchUI(true)
  }

  interact() {
    if (!this.isPlaying()) return
    const p = this.player
    if (p.inVehicle) { this.exitVehicle(); return }
    const v = this.findNearbyVehicle()
    if (v) this.enterVehicle(v)
  }

  onPlayerEnteredVehicle(v) {
    const m = this.mission
    if (!m || this.mode !== 'story') return
    if (m.id === 0 && m.step === 0 && v === this.hero) {
      m.step = 1
      this.setObjective('Drive to the lockup')
      const l = LOCATIONS.lockup
      this.showMarker(l.x, l.z, 8)
      this.audio.pickup()
      this.toast('Vortex GT acquired', 'gold')
      this.say('RICO', "There she is. The lockup is across town in Puerto Industrial — follow the marker.", 3.8)
    } else if (m.id === 1 && m.step === 1 && v === this.targetCar) {
      m.step = 2
      this.audio.alarm()
      this.targetCar.uses = 0
      this.setWanted(2, 'Grand theft auto')
      this.setObjective('Lose the heat, then deliver the Stingray to the garage')
      const g = LOCATIONS.garage
      this.showMarker(g.x, g.z, 8)
      this.say('RICO', "That's the Stingray! The owner called it in — lose the cops and bring it to the garage.", 4.0)
    }
  }

  onRKey() {
    const p = this.player
    if (p.inVehicle) {
      const v = p.inVehicle
      if (v.speed < 4) {
        v.yaw = Math.round(v.yaw / (Math.PI / 2)) * (Math.PI / 2)
        v.vx = 0; v.vz = 0; v.yawVel = 0
        v.groundY = this.groundHeight(v.x, v.z)
        this.audio.ui(); this.toast('Vehicle recovered')
      }
      return
    }
    this.reload()
  }

  reload() {
    const p = this.player
    if (p.reloading > 0 || p.ammo >= p.mag || p.reserve <= 0) return
    p.reloading = 1.15
    this.audio.reload()
  }

  tryJump() {
    const p = this.player
    if (!p.onGround || p.inVehicle) return
    p.vy = 6.4; p.onGround = false
  }

  // ======================================================================
  // Combat
  // ======================================================================
  updateCombat(dt) {
    const p = this.player
    p.fireCd = Math.max(0, p.fireCd - dt)
    p.shootFace = Math.max(0, (p.shootFace || 0) - dt)
    p.carHitCd = Math.max(0, (p.carHitCd || 0) - dt)
    if (p.reloading > 0) {
      p.reloading -= dt
      if (p.reloading <= 0) {
        p.reloading = 0
        const take = Math.min(p.mag - p.ammo, p.reserve)
        p.ammo += take; p.reserve -= take
      }
    }
    const wantAim = this.mouse.aim && !this.isTouch
    p.aiming = wantAim && !p.inVehicle && !p.dead
    const wantFire = this.mouse.fire || (this.isTouch && this.touch.fire)
    if (wantFire && p.fireCd <= 0 && p.reloading <= 0) {
      if (p.ammo > 0) {
        p.fireCd = p.inVehicle ? 0.27 : 0.2
        p.ammo--
        p.shootFace = 1.0
        this.playerShoot()
      } else if (p.reserve > 0) this.reload()
      else { p.fireCd = 0.3; this.audio.ui(); this.toast('Out of ammo', 'danger') }
    }
  }

  playerShoot() {
    const p = this.player, cam = this.camera, veh = p.inVehicle
    const origin = cam.position.clone()
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion).normalize()
    let bestT = 75, hit = null
    const testActor = (a, cy, r) => {
      const ox = a.x - origin.x, oy = cy - origin.y, oz = a.z - origin.z
      const tca = ox * dir.x + oy * dir.y + oz * dir.z
      if (tca < 0.3) return
      const d2 = ox * ox + oy * oy + oz * oz - tca * tca
      if (d2 > r * r) return
      const t = tca - Math.sqrt(r * r - d2)
      if (t > 0.3 && t < bestT) { bestT = t; hit = { type: 'actor', actor: a, x: origin.x + dir.x * t, y: origin.y + dir.y * t, z: origin.z + dir.z * t } }
    }
    for (const a of this.enemies) if (!a.dead) testActor(a, a.groundY + (a.kind === 'boss' ? 1.25 : 1.15), a.kind === 'boss' ? 0.68 : 0.58)
    for (const a of this.peds) if (!a.dead) testActor(a, a.groundY + 1.12, 0.52)
    // vehicles (three spheres along the body)
    for (const v of this.vehicles) {
      if (v.dead || v === veh) continue
      const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw), o = v.spec.length * 0.28, r = v.spec.width * 0.5 + 0.12
      for (const off of [o, 0, -o]) {
        const cx = v.x + fx * off, cz = v.z + fz * off, cy = v.groundY + 0.72
        const ox = cx - origin.x, oy = cy - origin.y, oz = cz - origin.z
        const tca = ox * dir.x + oy * dir.y + oz * dir.z
        if (tca < 0.4) continue
        const d2 = ox * ox + oy * oy + oz * oz - tca * tca
        if (d2 > r * r) continue
        const t = tca - Math.sqrt(r * r - d2)
        if (t > 0.4 && t < bestT) { bestT = t; hit = { type: 'vehicle', v, x: origin.x + dir.x * t, y: origin.y + dir.y * t, z: origin.z + dir.z * t } }
      }
    }
    // world colliders (3D slab test)
    const slab = c => {
      let tmin = 0.2, tmax = bestT
      const h = c.height + 0.17
      const mins = [c.minX, -1, c.minZ], maxs = [c.maxX, h, c.maxZ]
      const o = [origin.x, origin.y, origin.z], d = [dir.x, dir.y, dir.z]
      for (let a = 0; a < 3; a++) {
        if (Math.abs(d[a]) < 1e-6) { if (o[a] < mins[a] || o[a] > maxs[a]) return false }
        else {
          let t1 = (mins[a] - o[a]) / d[a], t2 = (maxs[a] - o[a]) / d[a]
          if (t1 > t2) { const s = t1; t1 = t2; t2 = s }
          tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2)
          if (tmin > tmax) return false
        }
      }
      return tmin
    }
    for (const c of this.colliders) {
      if (c.height < 1.2) continue
      const t = slab(c)
      if (t !== false && t < bestT) { bestT = t; hit = { type: 'world', x: origin.x + dir.x * t, y: origin.y + dir.y * t, z: origin.z + dir.z * t } }
    }
    if (dir.y < -0.001) {
      const t = (0.06 - origin.y) / dir.y
      if (t > 0.3 && t < bestT) { bestT = t; hit = { type: 'world', x: origin.x + dir.x * t, y: origin.y + dir.y * t, z: origin.z + dir.z * t } }
    }
    const hx = hit ? hit.x : origin.x + dir.x * bestT
    const hy = hit ? hit.y : origin.y + dir.y * bestT
    const hz = hit ? hit.z : origin.z + dir.z * bestT
    // muzzle
    let mx, my, mz
    if (veh) {
      const fx = Math.sin(veh.yaw), fz = Math.cos(veh.yaw)
      mx = veh.x - fz * 0.95; my = veh.groundY + 1.3; mz = veh.z + fx * 0.95
    } else {
      const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw)
      mx = p.x + sy * 0.75 - cy * 0.32; my = p.groundY + p.y + 1.45; mz = p.z + cy * 0.75 + sy * 0.32
    }
    this.fx.tracer(mx, my, mz, hx, hy, hz, veh ? 0xffc98a : 0xffe2a0)
    this.fx.muzzleFlash(mx, my, mz)
    this.audio.shoot()
    this.shake = Math.max(this.shake, veh ? 0.08 : 0.16)
    this.panicNear(p.x, p.z, 30)
    if (!hit) return
    if (hit.type === 'actor') {
      const a = hit.actor
      const killed = this.hitPed(a, a.kind === 'boss' ? 34 : 38, true)
      this.fx.spawnGlow(hx, hy, hz, 0, 0.7, 0, { life: 0.28, s0: 0.55, s1: 0.1, color: 0xff5060, drag: 1, opacity: 0.95 })
      this.hitmarker(killed)
      this.audio.hit()
    } else if (hit.type === 'vehicle') {
      const v = hit.v
      v.damage(7)
      this.fx.sparks(hx, hy, hz, -dir.x, -dir.z, 5, 4)
      if (v.driver === 'cop') { this.addWanted(1, 'Shooting at police'); if (v.ai) v.ai.shootCd = Math.min(v.ai.shootCd ?? 1, 0.25) }
      else if (v.driver === 'traffic') v.trafficStun = 2.2
      if (v.disabled && !v.dead) this.explodeVehicle(v)
    } else {
      this.fx.sparks(hx, hy, hz, -dir.x, -dir.z, 4, 3, 0xfff0c8)
      this.fx.spawnSmoke(hx, hy, hz, 0, 0.8, 0, { life: 0.7, s0: 0.3, s1: 1.5, color: 0xb8a898, opacity: 0.5, gravity: 0.1 })
    }
  }

  damagePlayer(amount) {
    const p = this.player
    if (!this.isPlaying() || p.dead) return
    let dmg = amount
    if (p.armor > 0) { const a = Math.min(p.armor, dmg * 0.6); p.armor -= a; dmg -= a }
    p.health -= dmg
    this.damageFlash = Math.min(1, (this.damageFlash || 0) + amount / 40)
    this.shake = Math.max(this.shake, Math.min(0.7, amount * 0.035))
    this.audio.hurt()
    if (p.health <= 0) { p.health = 0; this.onPlayerDeath() }
  }

  onPlayerDeath() {
    const p = this.player
    if (p.dead) return
    p.dead = true
    p.deadTime = 0
    if (p.inVehicle) this.exitVehicle(true)
    const reasons = [
      'You bought it on the streets of Puerto Sol.',
      'The repo run ended in a pool of bad decisions.',
      'Diego\'s crew made sure you never left the park.',
      'El Diablo\'s plaza became your grave.',
    ]
    const reason = this.mode === 'free' ? 'You bought it on the streets of Puerto Sol.' : reasons[this.chapter] || reasons[0]
    this.failMission(reason)
  }

  // ======================================================================
  // Police & wanted level
  // ======================================================================
  desiredCops() { return this.wanted > 0 ? Math.min(4, this.wanted) : 0 }

  findRoadSpawn(minDist, maxDist) {
    const p = this.player
    for (let tries = 0; tries < 140; tries++) {
      const i = Math.floor(Math.random() * 7), j = Math.floor(Math.random() * 7)
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([di, dj]) => i + di >= 0 && i + di < 7 && j + dj >= 0 && j + dj < 7)
      const [di, dj] = pick(dirs)
      const t = 0.12 + Math.random() * 0.76
      const ax = GRID.X[i], az = GRID.Z[j], bx = GRID.X[i + di], bz = GRID.Z[j + dj]
      const rx = -dj, rz = di
      const x = ax + (bx - ax) * t + rx * LANE
      const z = az + (bz - az) * t + rz * LANE
      const d = Math.hypot(x - p.x, z - p.z)
      if (d < minDist || d > maxDist) continue
      if (this.pointBlocked(x, z, 1.5, false)) continue
      if (this.vehicles.some(v => Math.hypot(v.x - x, v.z - z) < 7.5)) continue
      return { x, z, yaw: Math.atan2(Math.sign(bx - ax), Math.sign(bz - az)) }
    }
    return null
  }

  spawnCop(near = null) {
    let sp = null
    if (near) {
      // place directly on a road lane near the player, heading toward them
      for (let tries = 0; tries < 80; tries++) {
        const ang = Math.random() * TAU, dist = 55 + Math.random() * 55
        const x = this.player.x + Math.cos(ang) * dist, z = this.player.z + Math.sin(ang) * dist
        if (x < BOUNDS.minX + 10 || x > BOUNDS.maxX - 10 || z < BOUNDS.minZ + 10 || z > BOUNDS.maxZ - 10 || z > 400) continue
        // snap onto nearest road center line, choose lane by side
        let best = null
        for (let k = 0; k < 7; k++) {
          let vx = GRID.X[k], vz = clamp(z, GRID.Z[0], GRID.Z[6])
          let dd = Math.hypot(vx - x, vz - z)
          if (dd < 9) { const side = x >= vx ? 1 : -1; const c = { x: vx + side * LANE, z: vz, yaw: side > 0 ? 0 : Math.PI, d: dd }; if (!best || c.d < best.d) best = c }
          vx = clamp(x, GRID.X[0], GRID.X[6]); vz = GRID.Z[k]
          dd = Math.hypot(vx - x, vz - z)
          if (dd < 9) { const side = z >= vz ? 1 : -1; const c = { x: vx, z: vz + side * LANE, yaw: side > 0 ? Math.PI / 2 : -Math.PI / 2, d: dd }; if (!best || c.d < best.d) best = c }
        }
        if (!best) continue
        // avoid spawning inside an intersection
        const gx = GRID.X.reduce((m, g) => Math.min(m, Math.abs(best.x - g)), 1e9)
        const gz = GRID.X.reduce((m, g) => Math.min(m, Math.abs(best.z - g)), 1e9)
        if (gx < 11 && gz < 11) continue
        if (this.pointBlocked(best.x, best.z, 1.5, false)) continue
        if (this.vehicles.some(v => Math.hypot(v.x - best.x, v.z - best.z) < 7.5)) continue
        sp = { x: best.x, z: best.z, yaw: Math.atan2(this.player.x - best.x, this.player.z - best.z) }
        break
      }
    }
    if (!sp) sp = this.findRoadSpawn(58, 106)
    if (!sp) return null
    const v = this.spawnVehicle('police', sp.x, sp.z, sp.yaw, { id: 'cop' })
    v.driver = 'cop'
    v.ai = { type: 'cop', shootCd: 1.1 + Math.random() * 0.7, stuck: 0, sees: false, losT: 0 }
    this.cops.push(v)
    return v
  }

  despawnCop(v) {
    const i = this.cops.indexOf(v)
    if (i >= 0) this.cops.splice(i, 1)
    this.fx.spawnSmoke(v.x, v.groundY + 0.8, v.z, 0, 1, 0, { life: 0.8, s0: 1.2, s1: 3.5, color: 0xcfc8e8, opacity: 0.4, gravity: 0.2 })
    this.removeVehicle(v)
  }

  despawnAllCops() {
    for (const v of [...this.cops]) this.despawnCop(v)
    this.cops.length = 0
  }

  syncCops() {
    if (!this.isPlaying()) return
    const want = this.desiredCops()
    // drop the dead or wrecked
    for (const v of [...this.cops]) if (v.dead) { const i = this.cops.indexOf(v); if (i >= 0) this.cops.splice(i, 1) }
    while (this.cops.length > want) this.despawnCop(this.cops[this.cops.length - 1])
    let guard = 0
    while (this.cops.length < want && guard++ < 3) { if (!this.spawnCop()) break }
  }

  updateCops(dt, time) {
    const p = this.player
    for (const v of [...this.cops]) {
      if (!this.cops.includes(v)) continue
      if (v.dead || !v.ai) continue
      const ai = v.ai
      const dx = p.x - v.x, dz = p.z - v.z
      const dist = Math.hypot(dx, dz)
      if (dist > 260) { this.despawnCop(v); continue }
      ai.stuck = v.speed < 0.7 ? ai.stuck + dt : 0
      if (ai.stuck > 5.5) {
        const sp = this.findRoadSpawn(38, 80)
        if (sp) {
          this.resetVehicle(v, sp.x, sp.z, sp.yaw, v.health)
          v.driver = 'cop'
          ai.stuck = 0
        }
      }
      if (dist > 150 && Math.random() < dt * 0.25) { /* keep chasing */ }
      const closeOnFoot = !p.inVehicle && dist < 24
      const maxSp = v.spec.maxSpeed * (closeOnFoot ? 0.28 : 0.6 + this.wanted * 0.03)
      let tx = p.x, tz = p.z
      if (p.inVehicle) { tx += p.inVehicle.vx * 0.32; tz += p.inVehicle.vz * 0.32 }
      const cmd = purePursuit(v, tx, tz, maxSp, 1)
      let thr = cmd.throttle
      if (closeOnFoot && dist < 14) thr = Math.min(thr, 0.05)
      v.setInput(thr, cmd.steer, cmd.handbrake && dist < 90)
      ai.shootCd -= dt
      ai.losT -= dt
      if (ai.losT <= 0) { ai.losT = 0.2; ai.sees = dist < 48 && this.hasLOS(v.x, v.z, p.x, p.z) }
      if (ai.shootCd <= 0 && ai.sees && this.isPlaying()) {
        const range = p.inVehicle ? 44 : 30
        if (dist < range) {
          ai.shootCd = 0.85 + Math.random() * 0.5
          const ox = v.x + Math.sin(v.yaw) * 1.6, oz = v.z + Math.cos(v.yaw) * 1.6, oy = v.groundY + 1.15
          let hx = p.x + (p.inVehicle ? p.inVehicle.vx * 0.12 : 0), hz = p.z + (p.inVehicle ? p.inVehicle.vz * 0.12 : 0)
          const hy = p.inVehicle ? p.inVehicle.groundY + 0.9 : p.groundY + 1.1 + p.y
          const chance = clamp(0.58 - dist * 0.007, 0.22, 0.55)
          const hitChance = Math.random() < chance
          if (!hitChance) { const a = Math.random() * TAU, off = 1.2 + Math.random() * 2.4; hx += Math.cos(a) * off; hz += Math.sin(a) * off }
          this.fx.tracer(ox, oy, oz, hx, hy, hz, 0xffd4a0)
          this.fx.muzzleFlash(ox, oy, oz)
          this.audio.policeShot()
          if (hitChance) {
            if (p.inVehicle) { p.inVehicle.damage(3.2); if (Math.random() < 0.35) this.damagePlayer(4) }
            else this.damagePlayer(6)
          }
        }
      }
    }
  }

  updateWanted(dt) {
    if (this.wanted <= 0) { this.pursuing = false; return }
    const p = this.player
    let seen = false
    for (const c of this.cops) {
      if (c.dead) continue
      const d = Math.hypot(c.x - p.x, c.z - p.z)
      if (d < 46 && this.hasLOS(c.x, c.z, p.x, p.z)) { seen = true; break }
    }
    this.pursuing = seen
    const need = 14 + this.wanted * 1.6
    if (seen) this.evadeTimer = Math.max(0, this.evadeTimer - dt * 2)
    else {
      this.evadeTimer += dt
      if (this.evadeTimer >= need) {
        this.evadeTimer = 0
        const nw = this.wanted - 1
        this.evadeTimer = 0
        this.setWanted(nw, '')
        if (nw > 0) this.toast('Heat dropping — one star lost', 'gold')
        else { this.toast('You lost the cops', 'gold'); this.audio.pickup() }
      }
    }
  }

  // ======================================================================
  // Simulation
  // ======================================================================
  stepSim(dt) {
    this.simTime += dt
    const p = this.player
    if (!this.impactCb) {
      this.impactCb = (v, vn, cpx, cpz, other) => this.handleImpact(v, vn, cpx, cpz, other)
      this.impactCb.bounds = BOUNDS
    }
    const veh = p.inVehicle
    if (veh) { p.x = veh.x; p.z = veh.z }
    if (veh && !veh.dead) {
      const k = this.keys, t = this.touch
      let thr = 0, steer = 0
      if (k.KeyW || k.ArrowUp || t.gas) thr += 1
      if (k.KeyS || k.ArrowDown || t.brake) thr -= 1
      if (k.KeyA || k.ArrowLeft || t.left) steer -= 1
      if (k.KeyD || k.ArrowRight || t.right) steer += 1
      if (this.isTouch && Math.abs(t.joyY) > 0.15) thr = clamp(thr + t.joyY, -1, 1)
      if (this.isTouch && Math.abs(t.joyX) > 0.15) steer = clamp(steer + t.joyX, -1, 1)
      const hb = !!(k.Space || (this.isTouch && t.hand))
      veh.setInput(thr, steer, hb)
    }
    for (const v of this.vehicles) {
      if (v.dead) continue
      if (v.ai && v.ai.type === 'traffic' && v.driver === 'traffic') updateTrafficAI(v, this, dt)
    }
    this.updateCops(dt, this.simTime)
    for (const v of this.vehicles) {
      if (v.dead) continue
      if (v.impactCooldown > 0) v.impactCooldown -= dt
      v.physics(dt)
    }
    resolveVehicleCollisions(this.vehicles, this.colliders, this.impactCb)
    for (const v of this.vehicles) {
      if (v.dead || v.driver !== 'traffic' || !v.ai || v.ai.type !== 'traffic') continue
      if (Math.hypot(v.x - p.x, v.z - p.z) > 330) this.respawnTraffic(v)
    }
    if (this.isPlaying()) this.vehiclesVsActors()
    if (!this.isPlaying()) return
    if (p.inVehicle) { p.x = p.inVehicle.x; p.z = p.inVehicle.z; p.groundY = p.inVehicle.groundY; p.speed = 0 }
    else if (!p.dead) this.updatePlayerOnFoot(dt)
    for (const e of this.enemies) this.updateEnemy(e, dt, this.simTime)
    for (const c of this.peds) this.updateCivilian(c, dt, this.simTime)
    this.cleanupActors()
    this.updateSpawner(dt)
    this.wantedCd = Math.max(0, this.wantedCd - dt)
    if (!this.isPlaying()) return
    this.updateCombat(dt)
    if (!this.isPlaying()) return
    if (this.mode === 'story') this.updateMission(dt)
    if (!this.isPlaying()) return
    this.updateWanted(dt)
    this.copSyncT = (this.copSyncT || 0) - dt
    if (this.copSyncT <= 0) { this.copSyncT = 1.2; this.syncCops() }
    this.areaT = Math.max(0, this.areaT - dt)
    this.updateSubtitle(dt)
  }

  updatePlayerOnFoot(dt) {
    const p = this.player, k = this.keys, t = this.touch
    let mz = 0, mx = 0
    if (k.KeyW || k.ArrowUp) mz += 1
    if (k.KeyS || k.ArrowDown) mz -= 1
    if (k.KeyD || k.ArrowRight) mx += 1
    if (k.KeyA || k.ArrowLeft) mx -= 1
    if (this.isTouch && t.joyMoved) { mx += t.joyX; mz += t.joyY }
    const ml = Math.hypot(mx, mz)
    if (ml > 1) { mx /= ml; mz /= ml }
    const cy = Math.cos(this.cam.yaw), sy = Math.sin(this.cam.yaw)
    // forward = (sy, cy), right = (-cy, sy)
    const wx = sy * mz - cy * mx, wz = cy * mz + sy * mx
    const wl = Math.hypot(wx, wz)
    const sprint = !!(k.ShiftLeft || k.ShiftRight || (this.isTouch && t.sprint))
    let speedT = p.aiming ? 2.3 : (sprint ? 7.4 : 4.4)
    if (wl < 0.05) speedT = 0
    p.speed = lerp(p.speed, speedT, Math.min(1, dt * 11))
    if (p.speed < 0.02 && speedT === 0) p.speed = 0
    if (wl > 0.05) {
      p.x += wx * p.speed * dt; p.z += wz * p.speed * dt
      if (p.aiming || p.shootFace > 0) p.yaw = angleLerp(p.yaw, this.cam.yaw, Math.min(1, dt * 16))
      else p.yaw = angleLerp(p.yaw, Math.atan2(wx, wz), Math.min(1, dt * 12))
    } else if (p.aiming || p.shootFace > 0) {
      p.yaw = angleLerp(p.yaw, this.cam.yaw, Math.min(1, dt * 16))
    }
    p.phase += p.speed * dt * 2.3
    if (!p.onGround || p.y > 0.0001) {
      p.vy -= 19 * dt
      p.y += p.vy * dt
      if (p.y <= 0) { p.y = 0; p.vy = 0; p.onGround = true }
    }
    this.pushOut(p, 0.42, true)
    // vehicles
    for (const v of this.vehicles) {
      if (v.dead) continue
      const ox = p.x - v.x, oz = p.z - v.z
      if (Math.abs(ox) > 5 || Math.abs(oz) > 5) continue
      const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw)
      const lf = clamp(ox * fx + oz * fz, -v.spec.length / 2, v.spec.length / 2)
      const lt = clamp(-ox * fz + oz * fx, -v.spec.width / 2, v.spec.width / 2)
      const cx = v.x + fx * lf - fz * lt, cz = v.z + fz * lf + fx * lt
      const dx = p.x - cx, dz = p.z - cz
      const d = Math.hypot(dx, dz)
      if (d < 0.55) {
        if (v.speed > 4.5 && p.carHitCd <= 0) { p.carHitCd = 0.8; this.damagePlayer(v.speed * 1.5); p.vy = 4.2; p.onGround = false }
        if (d > 1e-3) { p.x += dx / d * (0.55 - d); p.z += dz / d * (0.55 - d) }
        else { p.x += fx * 0.55; p.z += fz * 0.55 }
      }
    }
    // soft ped separation
    for (const c of this.peds) {
      if (c.dead) continue
      const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz)
      if (d > 0.001 && d < 0.75) { p.x += dx / d * (0.75 - d) * 0.5; p.z += dz / d * (0.75 - d) * 0.5 }
    }
    p.groundY = lerp(p.groundY, this.groundHeight(p.x, p.z), Math.min(1, dt * 12))
  }

  vehiclesVsActors() {
    const p = this.player
    for (const v of this.vehicles) {
      if (v.dead || v.speed < 2.2) continue
      const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw)
      const halfL = v.spec.length * 0.5 + 0.3, halfW = v.spec.width * 0.5 + 0.25
      const checkList = list => {
        for (const a of list) {
          if (a.dead) continue
          const ox = a.x - v.x, oz = a.z - v.z
          if (Math.abs(ox) > 6 || Math.abs(oz) > 6) continue
          const lf = ox * fx + oz * fz, lt = -ox * fz + oz * fx
          if (Math.abs(lf) > halfL || Math.abs(lt) > halfW) continue
          const byPlayer = v.driver === 'player'
          if (a.kind === 'civilian') {
            this.hitPed(a, 200, byPlayer)
            this.fx.spawnGlow(a.x, a.groundY + 1, a.z, 0, 0.8, 0, { life: 0.3, s0: 0.7, s1: 0.2, color: 0xff5060, drag: 1 })
            this.audio.hit()
            v.vx *= 0.95; v.vz *= 0.95
          } else {
            const killed = this.hitPed(a, Math.max(55, v.speed * 10), byPlayer)
            if (killed) { this.audio.hit(); if (byPlayer) this.toast((a.kind === 'boss' ? 'El Diablo' : 'Cartel gunman') + ' run down', 'gold') }
          }
        }
      }
      checkList(this.peds); checkList(this.enemies)
      // cop cars can also knock the player down when on foot
      if (!p.inVehicle && v.driver === 'cop' && v.speed > 5 && p.carHitCd <= 0) {
        const ox = p.x - v.x, oz = p.z - v.z
        const lf = ox * fx + oz * fz, lt = -ox * fz + oz * fx
        if (Math.abs(lf) < halfL + 0.3 && Math.abs(lt) < halfW + 0.3) { p.carHitCd = 0.9; this.damagePlayer(v.speed * 1.6); p.vy = 4.2; p.onGround = false }
      }
    }
  }

  cleanupActors() {
    const p = this.player
    for (let i = this.peds.length - 1; i >= 0; i--) {
      const c = this.peds[i]
      if (c.dead) { if (c.deadTime > 18) this.removeActor(this.peds, c); continue }
      if (Math.hypot(c.x - p.x, c.z - p.z) > 185) this.removeActor(this.peds, c)
    }
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i]
      if (e.dead && e.deadTime > 28) this.removeActor(this.enemies, e)
    }
  }

  updateSpawner(dt = 1 / 60) {
    this.pedSpawnT -= dt
    if (this.pedSpawnT > 0) return
    this.pedSpawnT = 2.2
    let alive = 0
    for (const c of this.peds) if (!c.dead) alive++
    if (alive < 18) this.spawnCivilian(false)
  }

  respawnTraffic(v) {
    if (v.driver !== 'traffic' || v.dead) return
    initTrafficAI(v, this)
    v.trafficStun = 0
    v.groundY = this.groundHeight(v.x, v.z)
  }

  handleImpact(v, vn, cpx, cpz, other) {
    const playerVeh = this.player.inVehicle
    const bodies = other ? [v, other] : [v]
    const fresh = v.impactCooldown <= 0
    if (fresh) {
      v.impactCooldown = 0.22
      if (other) other.impactCooldown = 0.22
      this.fx.sparks(cpx, 0.55, cpz, 0, 0, clamp(3 + (vn | 0), 3, 12), 3 + vn * 0.35)
      if (vn > 2) this.audio.crash(clamp(vn / 13, 0.22, 1.2))
    }
    const dmg = Math.max(0, vn - 1.8) * 0.7
    if (dmg > 0.3) {
      for (const b of bodies) {
        if (b.dead) continue
        if (b === playerVeh) {
          b.damage(dmg)
          this.shake = Math.max(this.shake, clamp(vn * 0.035, 0, 0.9))
          if (vn > 10 && this.isPlaying()) this.damagePlayer((vn - 9) * 0.7)
        } else b.damage(dmg * 0.7)
        if (b.disabled && !b.dead) this.explodeVehicle(b)
      }
    }
    if (playerVeh && this.isPlaying() && bodies.includes(playerVeh)) {
      const otherCop = (v.driver === 'cop' && v !== playerVeh) || (other && other.driver === 'cop')
      if (otherCop && vn > 3.5) this.addWanted(1, 'Assaulting an officer')
    }
  }

  explodeVehicle(v) {
    if (v.dead) return
    v.dead = true; v.disabled = true; v.frozen = true
    v.vx = 0; v.vz = 0; v.yawVel = 0
    this.fx.explosion(v.x, v.groundY + 0.6, v.z)
    this.audio.explosion()
    const p = this.player
    const d = Math.hypot(v.x - p.x, v.z - p.z)
    this.shake = Math.max(this.shake, clamp(1.7 - d * 0.02, 0, 1.4))
    this.panicNear(v.x, v.z, 38)
    if (p.inVehicle === v) {
      this.exitVehicle(true)
      this.damagePlayer(40)
      if (this.isPlaying()) this.toast('Your ride just blew up!', 'danger')
    } else if (d < 8.5 && this.isPlaying()) {
      if (p.inVehicle) p.inVehicle.damage(22)
      this.damagePlayer(16)
    }
    if (v.driver === 'cop') {
      const i = this.cops.indexOf(v)
      if (i >= 0) this.cops.splice(i, 1)
      setTimeout(() => { if (this.vehicles.includes(v)) this.removeVehicle(v) }, 2600)
    } else if (v.driver === 'traffic' || v.id === 'traffic') {
      setTimeout(() => { if (this.vehicles.includes(v)) this.removeVehicle(v) }, 16000)
    } else {
      setTimeout(() => { if (this.vehicles.includes(v) && v !== this.hero && v !== this.targetCar) this.removeVehicle(v) }, 20000)
    }
    setTimeout(() => { if (this.vehicles.includes(v)) v.mesh.visible = false }, 1700)
  }

  // ======================================================================
  // Missions
  // ======================================================================
  updateMission(dt) {
    const m = this.mission, p = this.player
    if (!m) return
    const px = p.x, pz = p.z, inV = p.inVehicle
    if (m.id === 0) {
      if (!this.hero || this.hero.dead) {
        this.failMission('The Vortex GT is scrap. Rico is going to have a lot of questions.')
        return
      }
      if (m.step === 0) {
        if (this.hero && !this.hero.dead) this.showMarker(this.hero.x, this.hero.z, 4)
        if (inV === this.hero) this.onPlayerEnteredVehicle(this.hero)
      } else if (m.step === 1) {
        const l = LOCATIONS.lockup
        if (Math.hypot(px - l.x, pz - l.z) < 12) {
          m.step = 2
          this.setObjective('Get out and open the lockup')
          this.say('RICO', "That's it — the roller door on the north side. Step out and open her up.", 3.4)
        }
      }
      if (m.step === 2) {
        const l = LOCATIONS.lockup
        if (!inV && Math.hypot(px - l.x, pz - l.z) < 6) {
          this.completeMission('CHAPTER 1 COMPLETE', 'HOMECOMING', 'The lockup is open and the old crew is back together. Next stop: a teal Stingray parked outside the Flamingo Hotel.', 500)
        }
      }
    } else if (m.id === 1) {
      const t = this.targetCar, g = LOCATIONS.garage
      if (!t || t.dead) { this.failMission('The Stingray was wrecked. The repo needs a car, not a crater.'); return }
      if (m.step === 0) {
        this.showMarker(t.x, t.z, 3)
        if (Math.hypot(px - t.x, pz - t.z) < 15) {
          m.step = 1
          this.setObjective('Steal the Stingray')
          this.audio.pickup()
          this.say('RICO', 'There she is. Clean, teal and begging for a new owner. Hop in.', 3.2)
        }
      } else if (m.step === 1) {
        this.showMarker(t.x, t.z, 3)
        if (inV === t) this.onPlayerEnteredVehicle(t)
      }
      if (m.step === 2) {
        this.showMarker(g.x, g.z, 8)
        if (this.wanted === 0) {
          const carAt = Math.hypot(t.x - g.x, t.z - g.z) < 11
          const playerAt = inV === t || (!inV && Math.hypot(px - g.x, pz - g.z) < 10 && Math.hypot(t.x - g.x, t.z - g.z) < 15)
          if (carAt && playerAt) {
            this.completeMission('CHAPTER 2 COMPLETE', 'REPO RUN', 'The Stingray is tucked away in the garage and the heat has cooled. Rico already has the next job lined up: a meet at Parque Sol.', 900)
          }
        }
      }
    } else if (m.id === 2) {
      if (m.step === 0) {
        this.showMarker(-52, -137, 7)
        if (Math.hypot(px + 52, pz + 137) < 8.5) {
          m.step = 1
          this.hideMarker()
          this.audio.whoosh()
          const spots = [[-61, -129], [-56, -149], [-45, -152], [-46, -128], [-64, -141]]
          for (const [ex, ez] of spots) this.spawnEnemy(ex, ez, { kind: 'enemy', health: 70, tag: 'crew' })
          this.setObjective("Take out Diego's crew (0/5)")
          this.toast('Ambush!', 'danger')
          this.say('DIEGO', 'You came alone, Vega? That was your first mistake.', 3.4)
          this.say('RICO', "It's a setup! Drop those guys and grab the briefcase.", 3.4)
          this.audio.alarm()
        }
      } else if (m.step === 1) {
        const alive = this.enemies.filter(e => e.tag === 'crew' && !e.dead).length
        this.setObjective(`Take out Diego's crew (${5 - alive}/5)`)
        if (alive === 0) {
          m.step = 2
          this.setObjective('Grab the briefcase')
          this._setBriefcase(true)
          this.showMarker(LOCATIONS.briefcase.x, LOCATIONS.briefcase.z, 2.5)
          this.say('RICO', "Crew's down. Grab the briefcase before the cops show.", 3.2)
        }
      } else if (m.step === 2) {
        this._setBriefcase(true)
        if (Math.hypot(px - LOCATIONS.briefcase.x, pz - LOCATIONS.briefcase.z) < 2.9) {
          m.step = 3
          this._setBriefcase(false)
          this.audio.pickup()
          this.toast('Briefcase secured', 'gold')
          this.setWanted(2, 'Shots fired in Parque Sol')
          this.setObjective('Lose the heat, then get the briefcase to the garage')
          this.showMarker(LOCATIONS.garage.x, LOCATIONS.garage.z, 8)
          this.say('RICO', "That's the score. Now lose the heat and get it to the garage.", 3.4)
        }
      } else if (m.step === 3) {
        if (this.wanted === 0 && Math.hypot(px - LOCATIONS.garage.x, pz - LOCATIONS.garage.z) < 10) {
          this.completeMission('CHAPTER 3 COMPLETE', 'BAD DEAL', "Diego's crew is finished and the briefcase is safe. But the money trail leads straight to El Diablo at Torre Salazar.", 1500)
        }
      }
    } else if (m.id === 3) {
      if (m.step === 0) {
        this.showMarker(210, 112, 10)
        if (Math.hypot(px - 210, pz - 112) < 13) {
          m.step = 1
          this.hideMarker()
          const spots = [[193, 108], [227, 108], [198, 121], [222, 121]]
          for (const [ex, ez] of spots) this.spawnEnemy(ex, ez, { kind: 'enemy', health: 85, tag: 'lookout' })
          this.setObjective('Take out the cartel lookouts (0/4)')
          this.toast('Torre Salazar — ambush!', 'danger')
          this.say('EL DIABLO', "Marco Vega. You walk into my plaza carrying nothing but yesterday's reputation.", 4.0)
          this.audio.alarm()
        }
      } else if (m.step === 1) {
        const alive = this.enemies.filter(e => e.tag === 'lookout' && !e.dead).length
        this.setObjective(`Take out the cartel lookouts (${4 - alive}/4)`)
        if (alive === 0) {
          m.step = 2
          this.setObjective('Kill El Diablo')
          this.boss = this.spawnEnemy(210, 99, { kind: 'boss', health: 240, tag: 'boss' })
          this.showMarker(this.boss.x, this.boss.z, 3)
          this.say('EL DIABLO', 'You want the island? Come and take it.', 3.2)
        }
      } else if (m.step === 2) {
        const b = this.boss
        if (b && !b.dead) this.showMarker(b.x, b.z, 3)
        if (!b || b.dead) {
          m.step = 3
          this.setWanted(3, 'El Diablo is dead — every cop in Puerto Sol is coming')
          this.setObjective('Lose the heat, then reach the pier')
          this.showMarker(300, 405, 9)
          this.say('RICO', "That's El Diablo down! Whole force is coming — lose them and meet me at the pier.", 4.2)
        }
      } else if (m.step === 3) {
        if (this.wanted === 0 && Math.hypot(px - 300, pz - 405) < 11) {
          this.completeMission('SAGA COMPLETE', 'SUNSET SHOWDOWN', 'El Diablo is finished, the briefcase is clean, and the sun belongs to you. Puerto Sol will remember the night Marco Vega came home.', 5000, true)
        }
      }
    }
  }

  // ======================================================================
  // Objective marker & HUD
  // ======================================================================
  updateMarkerVisuals(dt) {
    const mg = this.markerGroup
    mg.group.visible = this.marker.active
    if (!this.marker.active) return
    const gy = this.groundHeight(this.marker.x, this.marker.z)
    mg.group.position.set(this.marker.x, gy, this.marker.z)
    const pulse = 0.5 + 0.5 * Math.sin(this.time * 3.6)
    mg.ring.rotation.z += dt * 0.7
    mg.ring2.rotation.z -= dt * 1.1
    mg.ring.scale.setScalar(1 + Math.sin(this.time * 4.4) * 0.06)
    mg.ring2.scale.setScalar(1 + Math.sin(this.time * 4.4 + 1.2) * 0.08)
    mg.dia.rotation.y += dt * 2.1
    mg.dia.position.y = 3.05 + Math.sin(this.time * 2.4) * 0.3
    mg.beam.material.opacity = 0.13 + pulse * 0.15
    mg.glow.material.opacity = 0.55 + pulse * 0.32
  }

  updateHUD(dt) {
    const ui = this.ui, p = this.player, veh = p.inVehicle
    const playing = this.isPlaying()

    // ---- vitals
    ui.healthFill.style.width = clamp(p.health, 0, 100) + '%'
    ui.healthFill.classList.toggle('low', p.health < 28)
    ui.armorFill.style.width = clamp(p.armor, 0, 100) + '%'

    // ---- foot / driving panels
    const driving = !!veh
    if (this._hudDriving !== driving) {
      this._hudDriving = driving
      ui.weaponPanel.classList.toggle('hidden', driving)
      ui.speedo.classList.toggle('hidden', !driving)
      ui.controlHint.textContent = driving
        ? 'W/S Throttle & Brake · A/D Steer · Space Handbrake · H Horn · F Exit · R Recover · Esc Pause'
        : 'WASD Move · Mouse Aim · LMB Fire · RMB Aim · Shift Sprint · Space Jump · R Reload · F Enter · Esc Pause'
    }

    // ---- weapon
    ui.ammoVal.textContent = p.ammo
    ui.reloadHint.classList.toggle('reloading', p.reloading > 0)
    ui.reloadHint.classList.toggle('empty', p.reloading <= 0 && p.ammo <= 0)
    ui.reloadHint.textContent = p.reloading > 0 ? 'RELOADING' : (p.ammo <= 0 ? (p.reserve > 0 ? 'R — RELOAD' : 'OUT OF AMMO') : 'R — RELOAD')

    // ---- speedometer
    if (veh) {
      const kmh = Math.round(Math.abs(veh.longSpeed) * 3.6)
      ui.speedVal.textContent = String(kmh)
      ui.carNameVal.textContent = veh.spec.name.toUpperCase()
      let gear = 'N'
      if (veh.longSpeed < -0.8) gear = 'R'
      else if (kmh > 2) gear = String(clamp(Math.floor(kmh / (veh.spec.maxSpeed * 3.6 / 5)) + 1, 1, 5))
      ui.gearVal.textContent = gear
      const chp = clamp(veh.health, 0, 100)
      ui.carHealthFill.style.width = chp + '%'
      ui.carHealthFill.classList.toggle('low', chp < 30)
    }

    // ---- crosshair
    ui.crosshair.classList.toggle('aiming', !driving && !!p.aiming)
    ui.crosshair.classList.toggle('vehicle', driving)
    ui.crosshair.classList.toggle('off', !playing || p.dead)

    // ---- wanted stars / evade meter
    if (this.wantedFlash > 0) {
      this.wantedFlash -= dt
      if (this.wantedFlash <= 0) ui.wantedRow.classList.remove('flash')
    }
    if (this.wanted > 0) {
      ui.evadeWrap.classList.remove('hidden')
      const need = 14 + this.wanted * 1.6
      ui.evadeWrap.classList.toggle('hot', this.pursuing)
      if (this.pursuing) {
        ui.evadeText.textContent = 'IN PURSUIT'
        ui.evadePct.textContent = 'SPOTTED'
      } else {
        const pct = clamp(this.evadeTimer / need, 0, 1)
        ui.evadeText.textContent = 'EVADING'
        ui.evadePct.textContent = Math.round(pct * 100) + '%'
        ui.evadeFill.style.width = (pct * 100).toFixed(1) + '%'
      }
      const vig = clamp(0.3 + 0.16 * Math.sin(this.time * 7.5) + (this.pursuing ? 0.18 : 0) + (this.wantedFlash > 0 ? 0.3 : 0), 0, 0.9)
      ui.wantedVignette.style.opacity = vig.toFixed(3)
    } else {
      ui.evadeWrap.classList.add('hidden')
      ui.wantedVignette.style.opacity = '0'
    }

    // ---- hitmarker + area banner
    if (this.hitT > 0) {
      this.hitT -= dt
      if (this.hitT <= 0) ui.hitmarker.classList.remove('show')
    }
    if (this.areaT <= 0) ui.areaBanner.classList.remove('show')

    // ---- objective distance
    if (playing && this.marker.active) {
      const d = Math.hypot(p.x - this.marker.x, p.z - this.marker.z) - this.marker.radius
      ui.objectiveDist.textContent = d <= 0 ? 'ARRIVED' : Math.round(d) + 'm'
    } else if (ui.objectiveDist.textContent) {
      ui.objectiveDist.textContent = ''
    }

    // ---- contextual prompt
    if (this.hintT > 0) {
      this.hintT -= dt
      if (this.hintT <= 0) {
        ui.prompt.classList.add('hidden')
        this.promptTarget = null
      }
    } else if (playing && !this.isTouch && !p.dead) {
      if (!veh) {
        const v = this.findNearbyVehicle()
        if (v) {
          if (this.promptTarget !== v) {
            this.promptTarget = v
            ui.promptKey.textContent = 'F'
            ui.promptText.textContent = (v.driver === 'traffic' ? 'Steal ' : 'Enter ') + v.spec.name
            ui.prompt.classList.remove('hidden')
          }
        } else if (this.promptTarget) {
          this.promptTarget = null
          ui.prompt.classList.add('hidden')
        }
      } else if (this.promptTarget) {
        this.promptTarget = null
        ui.prompt.classList.add('hidden')
      }
    }

    // ---- district tracking
    this._distT = (this._distT || 0) - dt
    if (this._distT <= 0) {
      this._distT = 0.25
      if (playing) this.setDistrict(this.districtAt(p.x, p.z))
    }

    // ---- minimap
    this.updateMinimap()
  }

  // ======================================================================
  // Minimap
  // ======================================================================
  _buildMapCanvas() {
    const cv = document.createElement('canvas')
    const w = Math.ceil((BOUNDS.maxX - BOUNDS.minX) * MAP_SCALE)
    const h = Math.ceil((BOUNDS.maxZ - BOUNDS.minZ) * MAP_SCALE)
    cv.width = w; cv.height = h
    const g = cv.getContext('2d')
    const X = x => (x - BOUNDS.minX) * MAP_SCALE
    const Z = z => (z - BOUNDS.minZ) * MAP_SCALE
    const rect = (x0, z0, x1, z1, fill) => { g.fillStyle = fill; g.fillRect(X(x0), Z(z0), (x1 - x0) * MAP_SCALE, (z1 - z0) * MAP_SCALE) }

    // land base
    g.fillStyle = '#0d1022'; g.fillRect(0, 0, w, h)
    // city footprint
    rect(GRID.X[0] - 12, GRID.Z[0] - 12, GRID.X[6] + 12, GRID.Z[6] + 12, '#12162c')
    // city blocks
    for (let bi = 0; bi < 6; bi++) for (let bj = 0; bj < 6; bj++) {
      rect(GRID.X[bi] + 8, GRID.Z[bj] + 8, GRID.X[bi + 1] - 8, GRID.Z[bj + 1] - 8, '#181d38')
    }
    // promenade, sand, ocean
    rect(BOUNDS.minX, 398, BOUNDS.maxX, 420.3, '#2b2846')
    rect(BOUNDS.minX, 420.3, BOUNDS.maxX, 548.5, '#4a3a52')
    rect(BOUNDS.minX, 548.5, BOUNDS.maxX, BOUNDS.maxZ, '#0f3559')
    // park
    rect(-78, -198, 18, -102, '#123a2c')
    g.fillStyle = '#4b4052'
    g.fillRect(X(-30) - 2.5 * MAP_SCALE, Z(-198), 5 * MAP_SCALE, 96 * MAP_SCALE)
    g.fillRect(X(-78), Z(-150) - 2.5 * MAP_SCALE, 96 * MAP_SCALE, 5 * MAP_SCALE)
    g.fillStyle = '#2a6d7a'
    g.beginPath(); g.arc(X(-30), Z(-150), 5 * MAP_SCALE, 0, TAU); g.fill()

    // streets
    const ROAD_FILL = '#2b2f50'
    for (let k = 0; k < 7; k++) {
      g.fillStyle = ROAD_FILL
      g.fillRect(X(GRID.X[k]) - 8 * MAP_SCALE, Z(GRID.Z[0] - 8), 16 * MAP_SCALE, (GRID.Z[6] - GRID.Z[0] + 16) * MAP_SCALE)
      g.fillRect(X(GRID.X[0] - 8), Z(GRID.X[k]) - 8 * MAP_SCALE, (GRID.X[6] - GRID.X[0] + 16) * MAP_SCALE, 16 * MAP_SCALE)
    }
    // road center lines
    g.strokeStyle = 'rgba(160,175,255,0.16)'; g.lineWidth = 1
    g.setLineDash([6, 6])
    for (let k = 0; k < 7; k++) {
      g.beginPath(); g.moveTo(X(GRID.X[k]), Z(GRID.Z[0] - 8)); g.lineTo(X(GRID.X[k]), Z(GRID.Z[6] + 8)); g.stroke()
      g.beginPath(); g.moveTo(X(GRID.X[0] - 8), Z(GRID.X[k])); g.lineTo(X(GRID.X[6] + 8), Z(GRID.X[k])); g.stroke()
    }
    g.setLineDash([])

    // buildings
    for (const c of this.colliders) {
      if (c.wall || c.height < 2.4) continue
      const cw = c.maxX - c.minX, cd = c.maxZ - c.minZ
      if (cw < 1.2 || cd < 1.2 || cw > 190 || cd > 190) continue
      if (c.maxX < BOUNDS.minX || c.minX > BOUNDS.maxX || c.maxZ < BOUNDS.minZ || c.minZ > BOUNDS.maxZ) continue
      g.fillStyle = c.height > 40 ? '#262b52' : '#1e2342'
      g.fillRect(X(c.minX), Z(c.minZ), cw * MAP_SCALE, cd * MAP_SCALE)
      if (c.height > 20) {
        g.strokeStyle = 'rgba(130,145,230,0.22)'; g.lineWidth = 1
        g.strokeRect(X(c.minX) + 0.5, Z(c.minZ) + 0.5, cw * MAP_SCALE - 1, cd * MAP_SCALE - 1)
      }
    }
    this._mapCanvas = cv
  }

  updateMinimap() {
    if (!this._mapCanvas) this._buildMapCanvas()
    const cv = this.ui.minimap, ctx = this.miniCtx
    const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2, R = Math.min(W, H) / 2 - 4
    const p = this.player, S = MINI_SCALE, time = this.time

    ctx.save()
    ctx.clearRect(0, 0, W, H)
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip()
    ctx.fillStyle = '#0a0a18'; ctx.fillRect(0, 0, W, H)

    // static city map, centred on the player
    ctx.save()
    ctx.translate(cx, cy)
    ctx.scale(S / MAP_SCALE, S / MAP_SCALE)
    ctx.translate(-(p.x - BOUNDS.minX) * MAP_SCALE, -(p.z - BOUNDS.minZ) * MAP_SCALE)
    ctx.drawImage(this._mapCanvas, 0, 0)
    ctx.restore()

    const mx = x => cx + (x - p.x) * S
    const mz = z => cy + (z - p.z) * S
    const inView = (x, z, pad = 8) => Math.hypot(x - p.x, z - p.z) * S < R + pad

    // traffic / parked cars
    for (const v of this.vehicles) {
      if (v.dead || v === p.inVehicle) continue
      if (!inView(v.x, v.z, 6)) continue
      if (v.id === 'target') continue
      if (v === this.hero && this.mission && this.mission.id === 0) continue
      ctx.fillStyle = v.driver === 'cop' ? '#ff5f7a' : (v.driver === 'traffic' ? 'rgba(190,195,235,0.55)' : 'rgba(150,155,200,0.4)')
      const s = v.driver === 'traffic' ? 4.2 : 3.6
      ctx.fillRect(mx(v.x) - s / 2, mz(v.z) - s / 2, s, s)
    }
    // pedestrians
    ctx.fillStyle = 'rgba(235,225,210,0.55)'
    for (const c of this.peds) {
      if (c.dead || !inView(c.x, c.z, 4)) continue
      ctx.beginPath(); ctx.arc(mx(c.x), mz(c.z), 1.7, 0, TAU); ctx.fill()
    }
    // hostiles
    for (const e of this.enemies) {
      if (e.dead || !inView(e.x, e.z, 10)) continue
      ctx.beginPath(); ctx.arc(mx(e.x), mz(e.z), e.kind === 'boss' ? 6 : 4.2, 0, TAU)
      ctx.fillStyle = e.kind === 'boss' ? '#ffcf4a' : '#ff3b55'; ctx.fill()
      ctx.lineWidth = 1.5; ctx.strokeStyle = '#1a0810'; ctx.stroke()
    }
    // police cruisers (flashing)
    const flash = Math.floor(time * 6) % 2
    for (const c of this.cops) {
      if (c.dead || !inView(c.x, c.z, 12)) continue
      ctx.beginPath(); ctx.arc(mx(c.x), mz(c.z), 5.4, 0, TAU)
      ctx.fillStyle = flash ? '#ff3b55' : '#3f8cff'; ctx.fill()
      ctx.lineWidth = 1.8; ctx.strokeStyle = flash ? '#3f8cff' : '#ff3b55'; ctx.stroke()
    }
    // mission car / hero car markers
    if (this.targetCar && !this.targetCar.dead) {
      const tx = mx(this.targetCar.x), tz = mz(this.targetCar.z)
      ctx.save(); ctx.translate(tx, tz); ctx.rotate(Math.PI / 4)
      ctx.fillStyle = '#2ff0e6'; ctx.fillRect(-4, -4, 8, 8)
      ctx.strokeStyle = '#062a2c'; ctx.lineWidth = 1.5; ctx.strokeRect(-4, -4, 8, 8)
      ctx.restore()
    }
    if (this.hero && !this.hero.dead && this.hero !== p.inVehicle && this.mission && this.mission.id === 0) {
      const hx = mx(this.hero.x), hz = mz(this.hero.z)
      ctx.beginPath(); ctx.arc(hx, hz, 4.2, 0, TAU); ctx.fillStyle = '#ff8a2e'; ctx.fill()
      ctx.lineWidth = 1.5; ctx.strokeStyle = '#2a1206'; ctx.stroke()
    }

    // objective marker (clamped to the rim when off-map)
    if (this.marker.active) {
      let dx = (this.marker.x - p.x) * S, dz = (this.marker.z - p.z) * S
      const d = Math.hypot(dx, dz), lim = R - 17
      if (d > lim) { dx = dx / d * lim; dz = dz / d * lim }
      const bx = cx + dx, by = cy + dz
      const pulse = 0.5 + 0.5 * Math.sin(time * 5.2)
      ctx.beginPath(); ctx.arc(bx, by, 8 + pulse * 4, 0, TAU)
      ctx.strokeStyle = `rgba(255,209,92,${0.35 + pulse * 0.4})`; ctx.lineWidth = 2; ctx.stroke()
      ctx.save(); ctx.translate(bx, by); ctx.rotate(Math.PI / 4)
      ctx.fillStyle = '#ffd15c'; ctx.fillRect(-4.6, -4.6, 9.2, 9.2)
      ctx.strokeStyle = '#3a2606'; ctx.lineWidth = 1.5; ctx.strokeRect(-4.6, -4.6, 9.2, 9.2)
      ctx.restore()
    }

    // player arrow at the centre
    const yaw = p.inVehicle ? p.inVehicle.yaw : p.yaw
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(Math.PI - yaw)
    ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(8.5, 9); ctx.lineTo(0, 4.6); ctx.lineTo(-8.5, 9); ctx.closePath()
    ctx.fillStyle = '#ffffff'; ctx.fill()
    ctx.lineWidth = 2.6; ctx.strokeStyle = '#ff2d87'; ctx.stroke()
    ctx.restore()

    // inner rim shading
    const grad = ctx.createRadialGradient(cx, cy, R * 0.62, cx, cy, R)
    grad.addColorStop(0, 'rgba(5,4,16,0)'); grad.addColorStop(1, 'rgba(5,4,16,0.62)')
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H)
    ctx.restore()
  }

  // ======================================================================
  // Camera
  // ======================================================================
  updateCamera(dt, snap = false) {
    const cam = this.camera, c = this.cam, p = this.player
    let fovT = 62
    const instant = snap || !c.init

    if (this.mode === 'menu') {
      c.menuT += dt
      const a = c.menuT * 0.045
      _camPos.set(236 + Math.sin(a) * 50, 10.5 + Math.sin(a * 1.7) * 1.8, 505 + Math.cos(a * 0.8) * 9)
      _camLook.set(292 + Math.sin(a * 0.6) * 12, 14 + Math.sin(a * 1.1) * 2, 642)
      cam.position.copy(_camPos)
      c.look.copy(_camLook)
      cam.lookAt(c.look)
      fovT = 58
      this._focus = this._focus || new THREE.Vector3()
      this._focus.set(290, 8, 555)
      if (Math.abs(cam.fov - fovT) > 0.05) { cam.fov = fovT; cam.updateProjectionMatrix() }
      c.fov = fovT
      c.init = true
      return
    }

    const veh = p.inVehicle
    let k = instant ? 1 : 9

    if (veh) {
      // chase camera with free orbit
      c.orbitT = Math.max(0, c.orbitT - dt)
      if (c.orbitT <= 0 && !this.mouse.aim) c.orbitYaw = angleLerp(c.orbitYaw, 0, Math.min(1, dt * 2.4))
      const a = veh.yaw + c.orbitYaw
      const spN = clamp(Math.abs(veh.longSpeed) / veh.spec.maxSpeed, 0, 1)
      const dist = 7.0 + spN * 2.8 + (this.mouse.aim ? 0.8 : 0)
      const elev = clamp(c.orbitPitch + spN * 0.05, -0.05, 0.8)
      const hx = Math.sin(a), hz = Math.cos(a)
      const hy = Math.cos(elev), sy = Math.sin(elev)
      const pivotY = veh.groundY + veh.spec.height * 0.62 + 0.55
      const px = veh.x, pz = veh.z

      // pull the camera in when a building or the ground blocks the view
      let distUse = dist
      for (let i = 1; i <= 9; i++) {
        const t = dist * i / 9
        const sx = px - hx * hy * t, sz = pz - hz * hy * t
        const syy = pivotY + sy * t + 0.3
        if (this.pointBlocked(sx, sz, 0.4, false) || syy < this.groundHeight(sx, sz) + 0.45) {
          distUse = Math.max(2.6, dist * (i - 1) / 9)
          break
        }
      }
      _camPos.set(px - hx * hy * distUse, Math.max(pivotY + sy * distUse + 0.3, this.groundHeight(px - hx * hy * distUse, pz - hz * hy * distUse) + 0.5), pz - hz * hy * distUse)
      _camLook.set(px + hx * 2.2, veh.groundY + veh.spec.height * 0.62 + 0.4, pz + hz * 2.2)
      k = instant ? 1 : 8
      fovT = 63 + spN * 11
      this._focus = this._focus || new THREE.Vector3()
      this._focus.set(veh.x + hx * 10, 5, veh.z + hz * 10)
    } else {
      // third-person over-the-shoulder camera
      const cy = Math.cos(c.yaw), sy = Math.sin(c.yaw)
      const cp = Math.cos(c.pitch), sp = Math.sin(c.pitch)
      const fx = sy * cp, fy = sp, fz = cy * cp
      const rx = -cy, rz = sy
      const aiming = !!p.aiming
      const shoulder = aiming ? 0.6 : 0.4
      const dist = aiming ? 2.9 : 5.1
      const pivotY = p.groundY + p.y + (p.dead ? 0.85 : 1.55)
      const pivotX = p.x + rx * shoulder
      const pivotZ = p.z + rz * shoulder
      const bx = -fx, bz = -fz

      let distUse = dist
      for (let i = 1; i <= 9; i++) {
        const t = dist * i / 9
        const sx = pivotX + bx * t, sz = pivotZ + bz * t
        const syy = pivotY - fy * t + 0.55
        if (this.pointBlocked(sx, sz, 0.32, false) || syy < this.groundHeight(sx, sz) + 0.32 || syy > 60) {
          distUse = Math.max(0.85, dist * (i - 1) / 9)
          break
        }
      }
      const cx2 = pivotX + bx * distUse, cz2 = pivotZ + bz * distUse
      _camPos.set(cx2, Math.max(pivotY - fy * distUse + 0.55, this.groundHeight(cx2, cz2) + 0.38), cz2)
      _camLook.set(pivotX + fx * 14, pivotY + fy * 14, pivotZ + fz * 14)
      k = instant ? 1 : 15
      fovT = aiming ? 46 : 63
      this._focus = this._focus || new THREE.Vector3()
      this._focus.set(p.x, 4, p.z)
    }

    if (instant) { cam.position.copy(_camPos); c.look.copy(_camLook) }
    else {
      const kk = 1 - Math.exp(-dt * k)
      cam.position.lerp(_camPos, kk)
      c.look.lerp(_camLook, kk)
    }

    // camera shake
    if (this.shake > 0.001) {
      const s = this.shake
      cam.position.x += (Math.random() - 0.5) * s * 0.7
      cam.position.y += (Math.random() - 0.5) * s * 0.5
      cam.position.z += (Math.random() - 0.5) * s * 0.7
      c.look.x += (Math.random() - 0.5) * s * 0.35
      c.look.y += (Math.random() - 0.5) * s * 0.3
    }
    cam.lookAt(c.look)

    // dynamic field of view
    c.fov += (fovT - c.fov) * Math.min(1, dt * 6)
    if (Math.abs(cam.fov - c.fov) > 0.02) { cam.fov = c.fov; cam.updateProjectionMatrix() }
    c.init = true
  }

  // ======================================================================
  // Frame update
  // ======================================================================
  update(dt, t) {
    dt = clamp(dt || 0.016, 0.0001, 0.05)
    this.time += dt
    const ui = this.ui, p = this.player

    if (this.mode === 'paused') {
      this.updateCamera(0, true)
      return
    }

    // physics sub-steps for stability at low frame rates
    if (this.mode === 'menu' || this.isPlaying()) {
      let rem = dt, guard = 0
      while (rem > 1e-5 && guard++ < 6) {
        const h = Math.min(rem, 1 / 45)
        this.stepSim(h)
        rem -= h
        if (!(this.mode === 'menu' || this.isPlaying())) break
      }
    }

    // decay visual timers
    this.shake = Math.max(0, this.shake - dt * (1.6 + this.shake * 2.2))
    this.damageFlash = Math.max(0, (this.damageFlash || 0) - dt * 2.2)
    if (this.fade > 0) this.fade = Math.max(0, this.fade - dt * 2.6)
    ui.fadeOverlay.style.opacity = (this.fade > 0.01 ? Math.min(1, this.fade) : 0).toFixed(3)

    // vehicles: mesh sync, skid marks, tyre smoke, damage smoke
    let skidAmt = 0
    const simT = this.simTime
    for (const v of this.vehicles) {
      if (v.dead) continue
      v.groundY = this.groundHeight(v.x, v.z)
      v.syncMesh(dt, v.groundY, simT)
      const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw), rx = -fz, rz = fx
      const lat = v.vx * rx + v.vz * rz
      const sliding = v.speed > 4.5 && (v.handbrake || Math.abs(lat) > 2.7 || (v.driver === 'player' && v.speed > 12 && Math.abs(v.steer) > 0.82))
      if (sliding) {
        v._skidT = (v._skidT || 0) - dt
        if (v._skidT <= 0) {
          v._skidT = 0.024
          const o = v.spec.length * 0.32, w = v.spec.width * 0.36
          for (const s of [-1, 1]) {
            const wx = v.x - fx * o + rx * w * s, wz = v.z - fz * o + rz * w * s
            this.fx.skid(wx, wz, v.yaw, v.groundY + 0.072)
            if (Math.random() < 0.55) {
              this.fx.spawnSmoke(wx, v.groundY + 0.28, wz, (Math.random() - 0.5) * 1.4, 0.5 + Math.random() * 0.7, (Math.random() - 0.5) * 1.4,
                { life: 0.75, s0: 0.35, s1: 1.8, color: v.groundY > 0.03 ? 0xe0ccb4 : 0xcfc8c4, opacity: 0.26, gravity: -0.1 })
            }
          }
        }
        if (v.driver === 'player') skidAmt = Math.max(skidAmt, clamp((Math.abs(lat) * 0.1 + (v.handbrake ? 0.5 : 0)) * Math.min(1, v.speed / 12), 0, 1))
      }
      if (v.health < 38) {
        v._smokeT = (v._smokeT || 0) - dt
        if (v._smokeT <= 0) {
          v._smokeT = 0.075
          const hx = v.x + fx * v.spec.length * 0.34, hz = v.z + fz * v.spec.length * 0.34
          this.fx.spawnSmoke(hx, v.groundY + 0.95, hz, (Math.random() - 0.5) * 0.8, 1.1 + Math.random() * 1.1, (Math.random() - 0.5) * 0.8,
            { life: 1.35, s0: 0.5, s1: 2.7, color: v.health < 18 ? 0x3c3836 : 0x8d8882, opacity: v.health < 18 ? 0.6 : 0.42, gravity: -0.2 })
          if (v.health < 18 && Math.random() < 0.55) {
            this.fx.spawnGlow(hx, v.groundY + 0.82, hz, 0, 0.9, 0, { life: 0.32, s0: 0.75, s1: 0.25, color: 0xff7a2e, drag: 1, opacity: 0.85 })
          }
        }
      }
    }

    // player character
    if (!p.inVehicle) {
      p.model.root.position.set(p.x, p.groundY + p.y, p.z)
      p.model.root.rotation.y = p.yaw
      if (p.dead) p.deadTime += dt
      animateCharacter(p.model, {
        speed: p.dead ? 0 : p.speed, phase: p.phase, aiming: p.aiming, aimPitch: -this.cam.pitch * 0.75,
        dead: p.dead, deadTime: p.deadTime, inAir: !p.onGround,
      }, dt)
    }
    for (const e of this.enemies) this.updateActorTransform(e, dt)
    for (const c of this.peds) this.updateActorTransform(c, dt)

    // mission props + fx
    this.updateMarkerVisuals(dt)
    const bp = this.briefcaseProp
    if (bp.group.visible) {
      bp.group.rotation.y += dt * 1.7
      bp.group.position.y = 1.15 + Math.sin(this.time * 2.6) * 0.1
    }
    this.fx.update(dt)

    // HUD + camera
    if (this.isPlaying()) this.updateHUD(dt)
    else if (this.mode === 'menu') ui.fadeOverlay.style.opacity = '0'
    this.updateCamera(dt, false)

    // procedural audio
    const veh = p.inVehicle
    if (veh && !veh.dead && this.isPlaying()) {
      const gi = this.groundInfo(veh.x, veh.z)
      this.audio.updateEngine(clamp(Math.abs(veh.longSpeed) / veh.spec.maxSpeed, 0, 1), veh.throttle, veh.throttleTarget, true, gi.offroad)
    } else {
      this.audio.updateEngine(0, 0, 0, false)
    }
    this.audio.updateSkid(skidAmt, veh ? veh.speed * 3.6 : 0)
    let sirenOn = false, prox = 0
    if (this.isPlaying() && this.wanted > 0) {
      let md = 1e9
      for (const c of this.cops) if (!c.dead) md = Math.min(md, Math.hypot(c.x - p.x, c.z - p.z))
      if (md < 165) { sirenOn = true; prox = clamp(1 - md / 160, 0, 1) }
    }
    this.audio.updateSiren(sirenOn, prox, this.time)

    // world time-of-day & shared shader animation (sun follows the action for crisp shadows)
    this.world.update(dt, this.time, this._focus)
  }
}
