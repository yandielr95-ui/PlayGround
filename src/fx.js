import * as THREE from 'three'

const _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _m = new THREE.Matrix4(), _s = new THREE.Vector3()

export class FX {
  constructor(scene, glowTex, smokeTex, camera) {
    this.scene = scene
    this.camera = camera
    this.glowTex = glowTex
    this.smokeTex = smokeTex
    this.smoke = []
    this.glow = []
    this.tracers = []
    this.skids = []
    this.smokeIdx = 0
    this.glowIdx = 0
    this.tracerIdx = 0
    this.skidIdx = 0
    this.skidCount = 0
    // smoke pool
    for (let i = 0; i < 54; i++) {
      const mat = new THREE.SpriteMaterial({ map: smokeTex, transparent: true, opacity: 0, depthWrite: false, color: 0xffffff })
      const sp = new THREE.Sprite(mat)
      sp.visible = false
      sp.renderOrder = 6
      scene.add(sp)
      this.smoke.push({ sp, mat, life: 0, max: 1, vx: 0, vy: 0, vz: 0, s0: 1, s1: 3, o0: 0.5, color: 0xffffff, drag: 0.95, gravity: 0 })
    }
    // additive glow / spark / fire pool
    for (let i = 0; i < 40; i++) {
      const mat = new THREE.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffffff, toneMapped: false })
      const sp = new THREE.Sprite(mat)
      sp.visible = false
      sp.renderOrder = 7
      scene.add(sp)
      this.glow.push({ sp, mat, life: 0, max: 1, vx: 0, vy: 0, vz: 0, s0: 1, s1: 0.2, o0: 1, drag: 0.94, gravity: 0 })
    }
    // skidmarks
    this.skidCap = 700
    const sg = new THREE.PlaneGeometry(0.25, 0.95)
    sg.rotateX(-Math.PI / 2)
    const sm = new THREE.MeshBasicMaterial({ color: 0x060608, transparent: true, opacity: 0.62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })
    this.skidMesh = new THREE.InstancedMesh(sg, sm, this.skidCap)
    this.skidMesh.frustumCulled = false
    this.skidMesh.count = this.skidCap
    const zero = new THREE.Matrix4().makeScale(0, 0, 0)
    for (let i = 0; i < this.skidCap; i++) this.skidMesh.setMatrixAt(i, zero)
    this.skidMesh.instanceMatrix.needsUpdate = true
    scene.add(this.skidMesh)
    // tracers
    const tg = new THREE.BoxGeometry(0.035, 0.035, 1)
    tg.translate(0, 0, 0.5)
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
      const m = new THREE.Mesh(tg, mat)
      m.visible = false; m.frustumCulled = false
      scene.add(m)
      this.tracers.push({ m, mat, life: 0 })
    }
  }

  spawnSmoke(x, y, z, vx, vy, vz, opts = {}) {
    const p = this.smoke[this.smokeIdx++ % this.smoke.length]
    p.sp.position.set(x, y, z)
    p.life = p.max = opts.life ?? 0.9
    p.vx = vx; p.vy = vy; p.vz = vz
    p.s0 = opts.s0 ?? 0.7; p.s1 = opts.s1 ?? 2.8
    p.o0 = opts.opacity ?? 0.42
    p.color = opts.color ?? 0xd8d0c8
    p.drag = opts.drag ?? 0.96
    p.gravity = opts.gravity ?? 0.5
    p.mat.color.set(p.color)
    p.mat.rotation = Math.random() * 6.28
    p.sp.visible = true
    p.mat.opacity = p.o0
    p.sp.scale.setScalar(p.s0)
  }

  spawnGlow(x, y, z, vx, vy, vz, opts = {}) {
    const p = this.glow[this.glowIdx++ % this.glow.length]
    p.sp.position.set(x, y, z)
    p.life = p.max = opts.life ?? 0.4
    p.vx = vx; p.vy = vy; p.vz = vz
    p.s0 = opts.s0 ?? 0.6; p.s1 = opts.s1 ?? 0.05
    p.o0 = opts.opacity ?? 1
    p.drag = opts.drag ?? 0.92
    p.gravity = opts.gravity ?? 0
    p.mat.color.set(opts.color ?? 0xffb45a)
    p.sp.visible = true
    p.mat.opacity = p.o0
    p.sp.scale.setScalar(p.s0)
  }

  sparks(x, y, z, nx, nz, count = 7, power = 5, color = 0xffc06a) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, sp = power * (0.3 + Math.random() * 0.8)
      this.spawnGlow(x, y, z, Math.cos(a) * sp + nx * 2, 1.2 + Math.random() * 3.2, Math.sin(a) * sp + nz * 2, { life: 0.25 + Math.random() * 0.3, s0: 0.38 + Math.random() * 0.25, s1: 0.02, color, gravity: 11, drag: 0.985 })
    }
  }

  explosion(x, y, z) {
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2, r = 1.5 + Math.random() * 6
      this.spawnGlow(x, y + 0.4, z, Math.cos(a) * r, 1 + Math.random() * 6, Math.sin(a) * r, { life: 0.5 + Math.random() * 0.6, s0: 1.4 + Math.random() * 2.2, s1: 0.1, color: i % 3 === 0 ? 0xffe08a : i % 3 === 1 ? 0xff7a2a : 0xff3b2a, gravity: -1.5, drag: 0.92, opacity: 0.95 })
    }
    this.spawnGlow(x, y + 1.0, z, 0, 1.5, 0, { life: 0.28, s0: 13, s1: 4, color: 0xffd08a, drag: 1, opacity: 1 })
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2, r = 1.5 + Math.random() * 5
      this.spawnSmoke(x + (Math.random() - 0.5) * 2, y + Math.random(), z + (Math.random() - 0.5) * 2, Math.cos(a) * r, 1.5 + Math.random() * 3, Math.sin(a) * r, { life: 1.8 + Math.random() * 1.6, s0: 1.2, s1: 7 + Math.random() * 4, color: 0x2c2a30, opacity: 0.65, drag: 0.95, gravity: 0.3 })
    }
  }

  tracer(x1, y1, z1, x2, y2, z2, color = 0xffe2a0) {
    const t = this.tracers[this.tracerIdx++ % this.tracers.length]
    _v.set(x2 - x1, y2 - y1, z2 - z1)
    const len = _v.length()
    if (len < 0.01) return
    t.m.position.set(x1, y1, z1)
    t.m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), _v.normalize())
    t.m.scale.set(1, 1, len)
    t.mat.color.set(color)
    t.mat.opacity = 0.95
    t.life = 0.075
    t.m.visible = true
  }

  muzzleFlash(x, y, z) {
    this.spawnGlow(x, y, z, 0, 0, 0, { life: 0.07, s0: 0.9, s1: 0.3, color: 0xffd27a, drag: 1, opacity: 1 })
  }

  skid(x, z, yaw, y = 0.066) {
    _v.set(x, y, z)
    _q.setFromEuler(new THREE.Euler(0, yaw, 0))
    _s.set(1, 1, 1)
    _m.compose(_v, _q, _s)
    this.skidMesh.setMatrixAt(this.skidIdx++ % this.skidCap, _m)
    this.skidMesh.instanceMatrix.needsUpdate = true
  }

  update(dt) {
    for (const p of this.smoke) {
      if (p.life <= 0) continue
      p.life -= dt
      if (p.life <= 0) { p.sp.visible = false; continue }
      const k = 1 - p.life / p.max
      p.sp.position.x += p.vx * dt; p.sp.position.y += p.vy * dt; p.sp.position.z += p.vz * dt
      p.vy -= p.gravity * dt * 0.4
      const d = Math.pow(p.drag, dt * 60)
      p.vx *= d; p.vz *= d
      const sc = p.s0 + (p.s1 - p.s0) * Math.sqrt(k)
      p.sp.scale.setScalar(sc)
      p.mat.opacity = p.o0 * (1 - k) * Math.min(1, k * 8)
    }
    for (const p of this.glow) {
      if (p.life <= 0) continue
      p.life -= dt
      if (p.life <= 0) { p.sp.visible = false; continue }
      const k = 1 - p.life / p.max
      p.sp.position.x += p.vx * dt; p.sp.position.y += p.vy * dt; p.sp.position.z += p.vz * dt
      p.vy -= p.gravity * dt
      const d = Math.pow(p.drag, dt * 60)
      p.vx *= d; p.vy *= d; p.vz *= d
      p.sp.scale.setScalar(p.s0 + (p.s1 - p.s0) * k)
      p.mat.opacity = p.o0 * (1 - k)
    }
    for (const t of this.tracers) {
      if (t.life <= 0) continue
      t.life -= dt
      t.mat.opacity = Math.max(0, t.life / 0.075) * 0.95
      if (t.life <= 0) t.m.visible = false
    }
  }
}
