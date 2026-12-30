import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { GRID } from './world.js'

export const CAR_SPECS = {
  vortex: {
    name: 'Vortex GT', style: 'muscle', length: 4.55, width: 1.96, height: 1.34, wheelbase: 2.78, wheelR: 0.37,
    mass: 1450, accel: 22.5, brake: 38, maxSpeed: 62, revMax: 17, grip: 7.6, driftGrip: 1.22, steerMax: 0.62, steerSpeed: 3.5,
    color: '#ff6a1f', accent: '#17131a', rim: '#ddd4c5',
  },
  stingray: {
    name: 'Stingray', style: 'sports', length: 4.45, width: 1.98, height: 1.12, wheelbase: 2.66, wheelR: 0.35,
    mass: 1280, accel: 26.5, brake: 41, maxSpeed: 69, revMax: 17, grip: 8.7, driftGrip: 1.12, steerMax: 0.6, steerSpeed: 3.9,
    color: '#14d6d2', accent: '#f4f1e8', rim: '#22242c',
  },
  comet: {
    name: 'Comet S', style: 'sports', length: 4.4, width: 1.94, height: 1.15, wheelbase: 2.6, wheelR: 0.35,
    mass: 1320, accel: 24, brake: 39, maxSpeed: 65, revMax: 16, grip: 8.3, driftGrip: 1.15, steerMax: 0.6, steerSpeed: 3.8,
    color: '#8a4df0', accent: '#f0e9ff', rim: '#cfd3dc',
  },
  sedan: {
    name: 'Regent', style: 'sedan', length: 4.7, width: 1.9, height: 1.44, wheelbase: 2.82, wheelR: 0.36,
    mass: 1520, accel: 14.5, brake: 33, maxSpeed: 45, revMax: 14, grip: 7.2, driftGrip: 1.15, steerMax: 0.6, steerSpeed: 3.0,
    color: '#3f6fb5', accent: '#1a1c24', rim: '#b9bcc4',
  },
  taxi: {
    name: 'Sol Cab', style: 'sedan', length: 4.7, width: 1.9, height: 1.46, wheelbase: 2.82, wheelR: 0.36,
    mass: 1540, accel: 15, brake: 33, maxSpeed: 46, revMax: 14, grip: 7.2, driftGrip: 1.15, steerMax: 0.6, steerSpeed: 3.0,
    color: '#ffc21f', accent: '#16141a', rim: '#b9bcc4',
  },
  suv: {
    name: 'Coaster', style: 'suv', length: 4.8, width: 2.02, height: 1.8, wheelbase: 2.86, wheelR: 0.42,
    mass: 1940, accel: 15.5, brake: 34, maxSpeed: 43, revMax: 13, grip: 6.9, driftGrip: 1.1, steerMax: 0.58, steerSpeed: 2.8,
    color: '#3e5c4a', accent: '#14161a', rim: '#c9ccd2',
  },
  van: {
    name: 'Hauler', style: 'van', length: 5.0, width: 2.04, height: 2.08, wheelbase: 3.0, wheelR: 0.4,
    mass: 2140, accel: 12.5, brake: 32, maxSpeed: 39, revMax: 12, grip: 6.5, driftGrip: 1.05, steerMax: 0.56, steerSpeed: 2.6,
    color: '#e6e0d2', accent: '#202633', rim: '#9fa3ab',
  },
  pickup: {
    name: 'Ranchero', style: 'pickup', length: 4.95, width: 2.0, height: 1.72, wheelbase: 3.0, wheelR: 0.4,
    mass: 1820, accel: 15, brake: 33, maxSpeed: 44, revMax: 14, grip: 6.8, driftGrip: 1.1, steerMax: 0.58, steerSpeed: 2.8,
    color: '#b8472f', accent: '#17181e', rim: '#c4c7ce',
  },
  police: {
    name: 'PSPD Cruiser', style: 'sedan', length: 4.76, width: 1.94, height: 1.46, wheelbase: 2.84, wheelR: 0.37,
    mass: 1700, accel: 22, brake: 40, maxSpeed: 58, revMax: 16, grip: 8.0, driftGrip: 1.18, steerMax: 0.62, steerSpeed: 3.4,
    color: '#f2f0e8', accent: '#121622', rim: '#7f8590', police: true,
  },
}

const PROFILES = {
  muscle: {
    refH: 1.38,
    shape: [[-2.3, 0.34], [-2.32, 0.82], [-2.2, 0.96], [-1.18, 1.0], [-0.72, 1.34], [0.42, 1.37], [0.95, 1.02], [2.08, 0.97], [2.3, 0.82], [2.32, 0.42], [2.1, 0.28], [-2.1, 0.28]],
    sideWin: [
      [[-0.66, 1.02], [-0.43, 1.31], [-0.11, 1.32], [-0.09, 1.02]],
      [[-0.03, 1.02], [-0.05, 1.32], [0.38, 1.33], [0.86, 1.02]],
    ],
    windshield: { bz: 0.93, tz: 0.45, by: 1.02, ty: 1.345, bw: 0.86, tw: 0.7 },
    rearWin: { bz: -1.14, tz: -0.75, by: 1.01, ty: 1.32, bw: 0.84, tw: 0.68 },
    headY: 0.83, tailY: 0.88, spoiler: { y: 1.12, z: -2.03, h: 0.2, w: 0.9 }, stripes: 'dual',
  },
  sports: {
    refH: 1.18,
    shape: [[-2.3, 0.3], [-2.32, 0.7], [-2.05, 0.82], [-1.0, 0.9], [-0.42, 1.12], [0.5, 1.16], [1.08, 0.88], [2.0, 0.78], [2.3, 0.62], [2.32, 0.36], [2.05, 0.24], [-2.05, 0.24]],
    sideWin: [
      [[-0.36, 0.92], [-0.2, 1.09], [0.08, 1.1], [0.1, 0.92]],
      [[0.16, 0.92], [0.14, 1.1], [0.45, 1.1], [0.9, 0.91]],
    ],
    windshield: { bz: 1.05, tz: 0.52, by: 0.91, ty: 1.145, bw: 0.82, tw: 0.66 },
    rearWin: { bz: -1.0, tz: -0.46, by: 0.9, ty: 1.1, bw: 0.8, tw: 0.64 },
    headY: 0.68, tailY: 0.74, spoiler: { y: 0.96, z: -2.05, h: 0.16, w: 0.88 }, stripes: 'single',
  },
  sedan: {
    refH: 1.46,
    shape: [[-2.3, 0.34], [-2.3, 0.86], [-2.05, 0.96], [-1.45, 0.99], [-0.95, 1.41], [-0.25, 1.45], [0.72, 1.42], [1.15, 1.0], [2.1, 0.94], [2.3, 0.8], [2.3, 0.4], [2.05, 0.28], [-2.05, 0.28]],
    sideWin: [
      [[-0.9, 1.01], [-0.72, 1.38], [-0.25, 1.4], [-0.22, 1.01]],
      [[-0.15, 1.01], [-0.18, 1.4], [0.62, 1.38], [1.04, 1.01]],
    ],
    windshield: { bz: 1.13, tz: 0.72, by: 1.01, ty: 1.42, bw: 0.84, tw: 0.7 },
    rearWin: { bz: -1.42, tz: -0.98, by: 1.0, ty: 1.39, bw: 0.82, tw: 0.68 },
    headY: 0.82, tailY: 0.88, spoiler: null, stripes: null,
  },
  suv: {
    refH: 1.8,
    shape: [[-2.3, 0.4], [-2.32, 1.0], [-2.22, 1.68], [-1.2, 1.74], [-0.9, 1.78], [0.52, 1.76], [1.0, 1.12], [2.1, 1.04], [2.3, 0.9], [2.3, 0.44], [2.05, 0.3], [-2.05, 0.3]],
    sideWin: [
      [[-1.05, 1.1], [-1.0, 1.66], [-0.25, 1.69], [-0.23, 1.1]],
      [[-0.16, 1.1], [-0.18, 1.69], [0.42, 1.68], [0.84, 1.1]],
    ],
    windshield: { bz: 0.97, tz: 0.54, by: 1.12, ty: 1.73, bw: 0.86, tw: 0.74 },
    rearWin: { bz: -2.27, tz: -2.22, by: 1.12, ty: 1.6, bw: 0.82, tw: 0.74 },
    headY: 0.98, tailY: 1.03, spoiler: null, stripes: null,
  },
  van: {
    refH: 2.06,
    shape: [[-2.3, 0.4], [-2.32, 1.2], [-2.22, 2.0], [1.1, 2.02], [1.3, 1.3], [2.15, 1.15], [2.3, 0.95], [2.3, 0.44], [2.05, 0.3], [-2.05, 0.3]],
    sideWin: [
      [[-2.0, 1.34], [-1.95, 1.84], [-1.1, 1.86], [-1.1, 1.34]],
      [[-1.0, 1.34], [-1.0, 1.86], [0.92, 1.86], [0.95, 1.34]],
    ],
    windshield: { bz: 1.25, tz: 1.12, by: 1.32, ty: 1.92, bw: 0.86, tw: 0.78 },
    rearWin: null, headY: 1.0, tailY: 1.05, spoiler: null, stripes: null,
  },
  pickup: {
    refH: 1.7,
    shape: [[-2.3, 0.4], [-2.32, 1.0], [-0.72, 1.02], [-0.25, 1.64], [0.5, 1.66], [0.95, 1.08], [2.1, 1.02], [2.3, 0.88], [2.3, 0.44], [2.05, 0.3], [-2.05, 0.3]],
    sideWin: [
      [[-0.62, 1.07], [-0.3, 1.58], [0.08, 1.59], [0.1, 1.07]],
      [[0.16, 1.07], [0.14, 1.59], [0.42, 1.59], [0.82, 1.07]],
    ],
    windshield: { bz: 0.93, tz: 0.52, by: 1.08, ty: 1.62, bw: 0.85, tw: 0.72 },
    rearWin: { bz: -0.26, tz: -0.7, by: 1.1, ty: 1.6, bw: 0.76, tw: 0.68 },
    headY: 0.95, tailY: 0.98, spoiler: null, stripes: null, bed: { z: -1.52, len: 1.45, y: 1.035 },
  },
}

function rawColorGeo(geo, color, matrix = null, boost = 1) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone()
  if (matrix) g.applyMatrix4(matrix)
  const col = new THREE.Color(color)
  const n = g.attributes.position.count
  const arr = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) { arr[i * 3] = col.r * boost; arr[i * 3 + 1] = col.g * boost; arr[i * 3 + 2] = col.b * boost }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3))
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2))
  return g
}
const M = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(
  new THREE.Vector3(x, y, z),
  new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
  new THREE.Vector3(sx, sy, sz),
)

function profileGeometry(points, width = 1.9, bevel = 0.07) {
  const shape = new THREE.Shape()
  shape.moveTo(points[0][0], points[0][1])
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1])
  shape.closePath()
  const depth = width - bevel * 2
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, steps: 1, curveSegments: 2 })
  geo.translate(0, 0, -depth / 2)
  geo.rotateY(-Math.PI / 2)
  return geo
}

function sidePoly(points, x) {
  const shape = new THREE.Shape()
  shape.moveTo(points[0][0], points[0][1])
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1])
  shape.closePath()
  const geo = new THREE.ShapeGeometry(shape)
  geo.rotateY(-Math.PI / 2)
  geo.translate(x, 0, 0)
  return geo
}

function quadGeo(a, b, c, d) {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2))
  g.computeVertexNormals()
  return g
}

function windshieldGeo(w) {
  // quad top edge at ty/tz, bottom edge at by/bz
  const ht = 0.95 * w.tw, hb = 0.95 * w.bw
  const push = 0.012
  return quadGeo(
    [-hb, w.by, w.bz + push], [hb, w.by, w.bz + push],
    [ht, w.ty, w.tz + push], [-ht, w.ty, w.tz + push],
  )
}
function rearWinGeo(w) {
  const ht = 0.95 * w.tw, hb = 0.95 * w.bw
  const push = -0.012
  return quadGeo(
    [hb, w.by, w.bz + push], [-hb, w.by, w.bz + push],
    [-ht, w.ty, w.tz + push], [ht, w.ty, w.tz + push],
  )
}

function makeWheelGeo(r, rimColor, width = 0.27) {
  const geos = [
    rawColorGeo(new THREE.CylinderGeometry(r, r, width, 18, 1), '#0d0d12', M(0, 0, 0, 0, 0, Math.PI / 2)),
    rawColorGeo(new THREE.CylinderGeometry(r * 0.63, r * 0.63, width + 0.025, 14, 1), '#3b3d45', M(0, 0, 0, 0, 0, Math.PI / 2)),
    rawColorGeo(new THREE.TorusGeometry(r * 0.63, r * 0.085, 6, 18), rimColor, M(0, 0, 0, 0, Math.PI / 2, 0)),
  ]
  // five spokes on both faces
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2
    const len = r * 1.18
    geos.push(rawColorGeo(new THREE.BoxGeometry(width + 0.04, 0.055, len), rimColor, M(0, Math.sin(a) * r * 0.28, Math.cos(a) * r * 0.28, a, 0, 0)))
  }
  geos.push(rawColorGeo(new THREE.CylinderGeometry(r * 0.22, r * 0.22, width + 0.05, 10, 1), rimColor, M(0, 0, 0, 0, 0, Math.PI / 2)))
  return mergeGeometries(geos)
}

export function buildCarModel(spec, fx, opts = {}) {
  const cfg = PROFILES[spec.style] || PROFILES.sedan
  const root = new THREE.Group()
  root.name = spec.name
  const body = new THREE.Group()
  root.add(body)
  const sx = spec.length / 4.6, sy = spec.height / cfg.refH, sz = spec.width / 1.9
  const W = spec.width, L = spec.length
  const paintGeos = [], trimGeos = [], glassGeos = [], lightGeos = []
  const bodyColor = opts.color || spec.color
  const accent = spec.accent

  // ---- main painted shell (reference space, scaled per geometry)
  const scale = M(0, 0, 0, 0, 0, 0, sz, sy, sx)
  const addPaint = (geo, color = bodyColor, boost = 1) => {
    const g = geo.clone(); g.applyMatrix4(scale)
    const c = rawColorGeo(g, color, null, boost)
    paintGeos.push(c)
  }
  addPaint(profileGeometry(cfg.shape, 1.9, 0.07))
  // secondary paint blocks (two-tone / livery)
  if (spec.police) {
    // black hood, trunk and lower doors
    addPaint(profileGeometry([[-2.32, 0.34], [-2.3, 0.9], [-1.4, 0.995], [0.2, 0.995], [2.31, 0.84], [2.3, 0.4], [2.05, 0.28], [-2.05, 0.28]], 1.925, 0.02), '#10131c')
    addPaint(new THREE.BoxGeometry(1.93, 0.34, 3.1), '#131725', M(0, 0.62, -0.05, 0, 0, 0, sz, sy, sx))
  }
  if (cfg.stripes) {
    const zs = [{ z: 1.52, len: 1.04, y: 1.0 }, { z: -0.12, len: 1.06, y: 1.365 }, { z: -1.62, len: 0.94, y: 0.985 }]
    for (const s of zs) {
      const y = (cfg.stripes === 'single' && s.z === -0.12 ? cfg.stripeRoofY || s.y : s.y) * sy + 0.018
      if (cfg.stripes === 'dual') {
        for (const x of [-0.21, 0.21]) addPaint(new THREE.BoxGeometry(0.19, 0.022, s.len * sx), accent, M(x, y, s.z * sx))
      } else {
        // single offset racing stripe
        addPaint(new THREE.BoxGeometry(0.34, 0.022, s.len * sx), accent, M(-0.22, y, s.z * sx))
        addPaint(new THREE.BoxGeometry(0.08, 0.022, s.len * sx), accent, M(0.08, y, s.z * sx))
      }
    }
  }
  if (spec.police) {
    addPaint(new THREE.BoxGeometry(0.36, 0.03, 2.2), '#161a26', M(0, (cfg.headY + 0.01) * sy + 0.145, 1.55 * sx))
  }

  // ---- glass (reference space -> scale)
  const addGlass = (geo) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone()
    g.applyMatrix4(scale)
    glassGeos.push(g)
  }
  for (const poly of cfg.sideWin) {
    for (const side of [1, -1]) {
      let g = sidePoly(poly, side * 0.958)
      if (g.index) g = g.toNonIndexed()
      g.applyMatrix4(scale)
      glassGeos.push(g)
    }
  }
  addGlass(windshieldGeo(cfg.windshield))
  if (cfg.rearWin) addGlass(rearWinGeo(cfg.rearWin))

  // ---- trim: bumpers, skirts, mirrors, grille, wheel arches, spoiler, plates
  const addTrim = (geo, color = '#14141a', matrix = null, boost = 1) => {
    trimGeos.push(rawColorGeo(geo, color, matrix, boost))
  }
  // trim uses final world units; create directly with scaled dims
  addTrim(new THREE.BoxGeometry(W * 0.9, 0.09, 0.3), '#101015', M(0, 0.33 * sy + 0.04, L / 2 - 0.02))
  addTrim(new THREE.BoxGeometry(W * 0.86, 0.1, 0.28), '#101015', M(0, 0.35 * sy + 0.04, -L / 2 + 0.02))
  addTrim(new THREE.BoxGeometry(W * 0.44, 0.17, 0.07), '#0b0b10', M(0, (cfg.headY - 0.02) * sy, L / 2 + 0.015))
  for (const side of [1, -1]) {
    addTrim(new THREE.BoxGeometry(0.07, 0.13, L * 0.62), '#0f0f14', M(side * (W / 2 - 0.005), 0.36 * sy + 0.02, 0))
    // mirrors
    const mz = cfg.windshield.bz * sx - 0.2 * sx
    const my = (cfg.windshield.by + 0.09) * sy
    addTrim(new THREE.BoxGeometry(0.19, 0.11, 0.14), bodyColor, M(side * (W / 2 + 0.1), my, mz))
    addTrim(new THREE.BoxGeometry(0.035, 0.03, 0.16), '#0d0d12', M(side * (W / 2 + 0.04), my - 0.045, mz))
  }
  // wheel wells
  const archR = spec.wheelR + 0.115
  for (const side of [1, -1]) for (const cz of [spec.wheelbase / 2, -spec.wheelbase / 2]) {
    const disc = new THREE.CircleGeometry(archR, 22)
    disc.rotateY(side > 0 ? Math.PI / 2 : -Math.PI / 2)
    addTrim(disc, '#07070b', M(side * (W / 2 + 0.004), spec.wheelR + 0.015, cz))
  }
  if (cfg.spoiler) {
    const sp = cfg.spoiler
    const wing = new THREE.BoxGeometry(W * sp.w, 0.055, 0.3)
    addTrim(wing, spec.style === 'sports' ? bodyColor : accent, M(0, (cfg.refH - 0.02) * sy + sp.h * 0.55, sp.z * sx))
    for (const side of [-1, 1]) addTrim(new THREE.BoxGeometry(0.07, sp.h, 0.16), accent, M(side * W * 0.31, (cfg.refH - 0.02) * sy + sp.h * 0.26, sp.z * sx))
  }
  if (cfg.bed) {
    addTrim(new THREE.BoxGeometry(1.62, 0.07, cfg.bed.len), '#16171d', M(0, cfg.bed.y * sy + 0.025, cfg.bed.z * sx))
    addTrim(new THREE.BoxGeometry(1.75, 0.1, 0.08), accent, M(0, cfg.bed.y * sy + 0.07, (-2.25) * sx))
  }
  // license plates
  addTrim(new THREE.BoxGeometry(0.52, 0.15, 0.03), '#f1e7c9', M(0, 0.56 * sy, -L / 2 - 0.03))
  addTrim(new THREE.BoxGeometry(0.46, 0.13, 0.03), '#f1e7c9', M(0, 0.47 * sy, L / 2 + 0.03))

  // ---- lights
  const addLight = (geo, color, boost = 1.8, matrix = null) => lightGeos.push(rawColorGeo(geo, color, matrix, boost))
  const hx = W * 0.31, hy = cfg.headY * sy, hz = L / 2 + 0.035
  for (const side of [-1, 1]) {
    addLight(new THREE.BoxGeometry(0.38, 0.15, 0.07), '#fff3d6', 2.2, M(side * hx, hy, hz))
    addLight(new THREE.BoxGeometry(0.1, 0.08, 0.08), '#ffae2e', 1.7, M(side * (W * 0.43), hy - 0.02, hz - 0.02))
    addLight(new THREE.BoxGeometry(0.36, 0.13, 0.06), '#ff2a33', 2.0, M(side * (W * 0.31), cfg.tailY * sy, -L / 2 - 0.03))
  }
  if (spec.style === 'sports' || spec.style === 'muscle') {
    addLight(new THREE.BoxGeometry(W * 0.42, 0.055, 0.055), '#ff2530', 2.1, M(0, cfg.tailY * sy, -L / 2 - 0.035))
  }

  // ---- materials & meshes
  const paintMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, vertexColors: true, metalness: 0.5, roughness: 0.25, clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.15 })
  const trimMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.4, roughness: 0.48, envMapIntensity: 0.75 })
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x08161f, roughness: 0.07, metalness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.08, transparent: true, opacity: 0.86, envMapIntensity: 0.85, side: THREE.DoubleSide })
  const lightMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, fog: false })
  lightMat.color.setRGB(1.25, 1.25, 1.25)
  const paintMesh = new THREE.Mesh(mergeGeometries(paintGeos), paintMat)
  paintMesh.castShadow = true; paintMesh.receiveShadow = true
  const trimMesh = new THREE.Mesh(mergeGeometries(trimGeos), trimMat)
  trimMesh.castShadow = true
  const glassMesh = new THREE.Mesh(mergeGeometries(glassGeos), glassMat)
  const lightMesh = new THREE.Mesh(mergeGeometries(lightGeos), lightMat)
  body.add(paintMesh, trimMesh, glassMesh, lightMesh)

  // headlight glow sprites (subtle in daylight, strong at dusk)
  const glowMat = new THREE.SpriteMaterial({ map: fx.glowTex, color: 0xffe1b0, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })
  for (const side of [-1, 1]) {
    const sp = new THREE.Sprite(glowMat)
    sp.position.set(side * hx, hy, hz + 0.06)
    sp.scale.set(1.35, 0.85, 1)
    body.add(sp)
  }

  // police lightbar / taxi roof sign
  let siren = null, roofSign = null
  if (spec.police) {
    const roofY = (cfg.refH + 0.01) * sy
    addTrim(new THREE.BoxGeometry(1.15, 0.07, 0.28), '#15161d', M(0, roofY + 0.04, 0.02))
    const redMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.2, 0.25), toneMapped: false, fog: false })
    const blueMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 0.45, 2.6), toneMapped: false, fog: false })
    const rBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.3), redMat); rBox.position.set(-0.3, roofY + 0.16, 0.02)
    const bBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.3), blueMat); bBox.position.set(0.3, roofY + 0.16, 0.02)
    body.add(rBox, bBox)
    const rg = new THREE.Sprite(new THREE.SpriteMaterial({ map: fx.glowTex, color: 0xff3040, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }))
    rg.position.set(-0.3, roofY + 0.2, 0.02); rg.scale.set(3.4, 2.0, 1)
    const bg = new THREE.Sprite(new THREE.SpriteMaterial({ map: fx.glowTex, color: 0x3060ff, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }))
    bg.position.set(0.3, roofY + 0.2, 0.02); bg.scale.set(3.4, 2.0, 1)
    body.add(rg, bg)
    siren = { redMat, blueMat, redGlow: rg.material, blueGlow: bg.material }
  }
  if (opts.taxi || spec.style === 'taxi') {
    const roofY = (cfg.refH + 0.01) * sy
    const tm = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.6, 0.4), toneMapped: false, fog: false })
    const sign = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.19, 0.26), tm); sign.position.set(0, roofY + 0.12, 0.0)
    body.add(sign)
    roofSign = sign
  }

  // wheels
  const wheels = []
  const frontPivots = []
  const wheelGeo = makeWheelGeo(spec.wheelR, spec.rim, 0.27)
  const wheelMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.58, metalness: 0.35, envMapIntensity: 0.8 })
  const track = W / 2 - 0.07
  for (const z of [spec.wheelbase / 2, -spec.wheelbase / 2]) {
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group()
      pivot.position.set(side * track, spec.wheelR, z)
      const wm = new THREE.Mesh(wheelGeo, wheelMat)
      wm.castShadow = true
      // mirror rim face doesn't matter
      pivot.add(wm)
      root.add(pivot)
      wheels.push(wm)
      if (z > 0) frontPivots.push(pivot)
    }
  }
  root.traverse(o => { if (o.isMesh) o.frustumCulled = false })
  return { root, body, wheels, frontPivots, wheelR: spec.wheelR, siren, roofSign, paintMat, bodyColor, dims: { L, W } }
}

// ---------------------------------------------------------------------------
// Vehicle physics
// ---------------------------------------------------------------------------
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const _f = new THREE.Vector2()

export class Vehicle {
  constructor(game, specKey, x, z, yaw = 0, opts = {}) {
    this.game = game
    this.specKey = specKey
    this.spec = CAR_SPECS[specKey] || CAR_SPECS.sedan
    this.x = x; this.z = z; this.yaw = yaw
    this.vx = 0; this.vz = 0; this.yawVel = 0
    this.steer = 0; this.throttle = 0; this.steerTarget = 0; this.throttleTarget = 0; this.handbrake = false
    this.health = 100; this.maxHealth = 100
    this.mass = this.spec.mass
    this.inertia = this.mass * (this.spec.length ** 2 + this.spec.width ** 2) / 12
    this.invMass = 1 / this.mass
    this.color = opts.color || this.spec.color
    this.id = opts.id || null
    this.parked = !!opts.parked
    this.awake = !this.parked
    this.ai = opts.ai || null
    this.isPlayer = false
    this.driver = null // 'player' | 'traffic' | 'cop' | 'none'
    this.uses = 0
    this.disabled = false
    this.wheelSpin = 0
    this.rollVis = 0; this.pitchVis = 0; this.bounceVis = 0; this.rollPhase = Math.random() * 6
    this.lastLongAccel = 0
    this.impactCooldown = 0
    this.smokeTimer = 0
    this.yOffset = 0
    this.vy = 0
    this.frozen = false
    this.trafficStun = 0
    this.model = buildCarModel(this.spec, game.fx, { color: this.color, taxi: specKey === 'taxi' || (opts.taxi && !this.spec.police) })
    this.mesh = this.model.root
    game.scene.add(this.mesh)
    this.syncMesh(0, 0.02, 0)
  }

  get forward() { return { x: Math.sin(this.yaw), z: Math.cos(this.yaw) } }
  get speed() { return Math.hypot(this.vx, this.vz) }
  get kmh() { return Math.abs(this.vx * Math.sin(this.yaw) + this.vz * Math.cos(this.yaw)) * 3.6 }
  get longSpeed() { return this.vx * Math.sin(this.yaw) + this.vz * Math.cos(this.yaw) }

  setInput(throttle, steer, handbrake = false) {
    this.throttleTarget = clamp(throttle, -1, 1)
    this.steerTarget = clamp(steer, -1, 1)
    this.handbrake = !!handbrake
  }

  wake() { this.awake = true; this.parked = false }

  physics(dt) {
    if (this.frozen) return
    const spec = this.spec
    const speed = this.speed
    if (this.parked && !this.awake && speed < 0.05) {
      this.steer = 0; this.steerTarget = 0; this.throttleTarget = 0
      return
    }
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw)
    const rx = -fz, rz = fx // physical right
    let vLong = this.vx * fx + this.vz * fz
    let vLat = this.vx * rx + this.vz * rz
    const absV = Math.abs(vLong)
    let thr = this.throttleTarget
    if (this.disabled) thr = 0
    const steerT = this.disabled ? 0 : this.steerTarget
    // steering speed
    const sRate = spec.steerSpeed * (Math.abs(steerT) < 0.01 ? 1.7 : 1)
    const ds = steerT - this.steer
    this.steer += clamp(ds, -sRate * dt, sRate * dt)
    // speed-sensitive steering lock
    const lock = spec.steerMax * (0.26 + 0.74 / (1 + Math.pow(absV / 23, 1.6)))
    const steerAngle = this.steer * lock

    // engine / brakes
    let accel = 0
    if (thr > 0.01) {
      if (vLong < -0.6) accel = spec.brake * thr
      else {
        const k = clamp(vLong / spec.maxSpeed, 0, 1)
        accel = spec.accel * thr * (1 - Math.pow(k, 2.3))
        if (absV < 4 && thr > 0.6) accel += spec.accel * 0.22 * (1 - absV / 4) // launch kick
        if (absV < 12) accel *= 1.18
      }
    } else if (thr < -0.01) {
      if (vLong > 0.6) accel = spec.brake * thr
      else {
        const k = clamp(-vLong / spec.revMax, 0, 1)
        accel = spec.accel * 0.56 * thr * (1 - Math.pow(k, 2.0))
      }
    } else {
      const roll = 2.3 + absV * 0.055
      accel = -Math.sign(vLong) * Math.min(absV / Math.max(dt, 0.0001), roll)
    }
    if (this.handbrake) {
      accel -= Math.sign(vLong) * Math.min(absV / Math.max(dt, 0.0001), 7.5 + absV * 0.05)
    }
    if (this.disabled) accel -= Math.sign(vLong) * Math.min(absV / Math.max(dt, 0.0001), 9)
    vLong += accel * dt
    const drag = 0.16 + 0.0115 * Math.abs(vLong)
    vLong -= vLong * Math.min(1, drag * dt)
    if (this.handbrake) vLong *= 1 - Math.min(1, 0.6 * dt)

    // yaw dynamics
    let yawTarget = -(vLong / spec.wheelbase) * Math.tan(steerAngle)
    if (this.handbrake && absV > 2.5) yawTarget *= 1.48
    // stability: limit yaw rate at high speed
    const maxYaw = 2.6
    yawTarget = clamp(yawTarget, -maxYaw, maxYaw)
    const yawResp = this.handbrake ? 5.2 : 9.5
    this.yawVel += (yawTarget - this.yawVel) * Math.min(1, yawResp * dt)
    // lateral grip
    const ground = this.game.groundInfo ? this.game.groundInfo(this.x, this.z) : { grip: 1 }
    let grip = this.handbrake ? spec.driftGrip : spec.grip
    grip *= ground.grip
    if (!this.handbrake && Math.abs(this.steer) > 0.72 && absV > 22) grip *= 0.82
    if (this.disabled) grip *= 0.75
    vLat *= Math.exp(-grip * dt)

    // reconstruct velocity, advance yaw
    this.vx = fx * vLong + rx * vLat
    this.vz = fz * vLong + rz * vLat
    this.yaw += this.yawVel * dt
    this.x += this.vx * dt
    this.z += this.vz * dt

    // slow-speed settle
    if (Math.abs(thr) < 0.01 && Math.abs(vLong) < 0.12 && Math.abs(vLat) < 0.12) {
      this.vx = 0; this.vz = 0; this.yawVel *= 0.8
      if (Math.hypot(this.vx, this.vz) < 0.02) { this.vx = 0; this.vz = 0 }
    }
    // wake tracking
    if (this.parked && (Math.abs(thr) > 0.05 || this.speed > 0.25 || Math.abs(this.yawVel) > 0.1)) this.wake()
    if (this.parked && this.awake && this.speed < 0.05 && Math.abs(thr) < 0.01 && !this.driver) {
      this.parkedTimer = (this.parkedTimer || 0) + dt
      if (this.parkedTimer > 1.2) { this.awake = false; this.vx = 0; this.vz = 0; this.yawVel = 0; this.parkedTimer = 0 }
    } else this.parkedTimer = 0
    this.lastLongAccel = accel
    this.uses += dt
  }

  syncMesh(dt, groundY = 0, time = 0) {
    const m = this.model
    const speedLong = this.longSpeed
    // body roll / pitch
    const rollT = clamp(speedLong * this.yawVel * 0.0042 + clamp(-this.steer * Math.min(1, this.speed / 35) * 0.025, -0.03, 0.03), -0.095, 0.095)
    const pitchT = clamp(-this.lastLongAccel * 0.0022, -0.055, 0.065)
    const k = Math.min(1, dt * 7)
    this.rollVis += (rollT - this.rollVis) * k
    this.pitchVis += (pitchT - this.pitchVis) * k
    this.rollPhase += dt * (4 + this.speed * 0.25)
    const bump = Math.sin(this.rollPhase) * 0.006 * Math.min(1, this.speed / 18)
    m.body.rotation.z = this.rollVis
    m.body.rotation.x = this.pitchVis
    m.body.position.y = bump - (this.disabled ? 0.04 : 0)
    // wheels
    const steerAngle = -this.steer * 0.55
    for (const p of m.frontPivots) p.rotation.y = steerAngle
    this.wheelSpin += (speedLong / m.wheelR) * dt
    for (const w of m.wheels) w.rotation.x = this.wheelSpin
    const gy = groundY + this.yOffset
    this.mesh.position.set(this.x, gy, this.z)
    this.mesh.rotation.y = this.yaw
    // siren flash
    if (m.siren) {
      const phase = Math.floor(time * 7) % 2
      const pulse = 0.35 + 0.65 * Math.pow(Math.abs(Math.sin(time * 12)), 1.5)
      m.siren.redMat.color.setRGB(phase ? 2.6 * pulse : 0.35, 0.15, 0.2)
      m.siren.blueMat.color.setRGB(0.2, 0.4, phase ? 0.4 : 2.8 * pulse)
      m.siren.redGlow.opacity = phase ? 0.85 * pulse : 0.08
      m.siren.blueGlow.opacity = phase ? 0.08 : 0.85 * pulse
    }
  }

  damage(amount) {
    if (this.disabled) return
    this.health -= amount
    if (this.health <= 0) { this.health = 0; this.disabled = true }
  }
}

// ---------------------------------------------------------------------------
// Collision resolution: vehicles vs static AABBs and vehicles vs vehicles
// ---------------------------------------------------------------------------
function contactCircles(v) {
  const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw)
  const o = v.spec.length * 0.3
  const r = v.spec.width * 0.5
  return [
    { x: v.x + fx * o, z: v.z + fz * o, r, o },
    { x: v.x, z: v.z, r, o: 0 },
    { x: v.x - fx * o, z: v.z - fz * o, r, o: -o },
  ]
}

export function resolveVehicleCollisions(vehicles, colliders, onImpact) {
  // static AABB collisions
  const active = []
  for (const v of vehicles) if (!v.frozen && !(v.parked && !v.awake)) active.push(v)
  for (const v of active) {
    const circles = contactCircles(v)
    const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw)
    for (const c of circles) {
      // broadphase region query
      const minX = c.x - c.r, maxX = c.x + c.r, minZ = c.z - c.r, maxZ = c.z + c.r
      for (let ci = 0; ci < colliders.length; ci++) {
        const col = colliders[ci]
        if (maxX < col.minX || minX > col.maxX || maxZ < col.minZ || minZ > col.maxZ) continue
        const nx0 = clamp(c.x, col.minX, col.maxX), nz0 = clamp(c.z, col.minZ, col.maxZ)
        let dx = c.x - nx0, dz = c.z - nz0
        let dist2 = dx * dx + dz * dz
        if (dist2 >= c.r * c.r) continue
        let nx, nz, pen
        if (dist2 > 1e-8) {
          const dist = Math.sqrt(dist2)
          nx = dx / dist; nz = dz / dist; pen = c.r - dist
        } else {
          // circle center inside the box: push out through nearest face
          const dl = c.x - col.minX, dr = col.maxX - c.x, dt = c.z - col.minZ, db = col.maxZ - c.z
          const m = Math.min(dl, dr, dt, db)
          if (m === dl) { nx = -1; nz = 0; pen = dl + c.r }
          else if (m === dr) { nx = 1; nz = 0; pen = dr + c.r }
          else if (m === dt) { nx = 0; nz = -1; pen = dt + c.r }
          else { nx = 0; nz = 1; pen = db + c.r }
        }
        // positional correction
        v.x += nx * pen; v.z += nz * pen; c.x += nx * pen; c.z += nz * pen
        // contact point relative to vehicle center
        const cpx = c.x - nx * c.r, cpz = c.z - nz * c.r
        const relx = cpx - (v.x - nx * pen), relz = cpz - (v.z - nz * pen)
        // Hmm rel computed post-push: recompute simple (contact at circle center - n*r relative to v center)
        const rx = (c.x - nx * c.r) - v.x, rz = (c.z - nz * c.r) - v.z
        const vcx = v.vx + v.yawVel * rz
        const vcz = v.vz - v.yawVel * rx
        const vn = vcx * nx + vcz * nz
        if (vn < 0) {
          const rxn = rx * nz - rz * nx
          const denom = v.invMass + (rxn * rxn) / v.inertia
          const e = 0.16
          const j = -(1 + e) * vn / denom
          v.vx += nx * j * v.invMass
          v.vz += nz * j * v.invMass
          v.yawVel += -(rxn * j) / v.inertia
          // tangential friction
          const tx = -nz, tz = nx
          const vt = vcx * tx + vcz * tz
          const jt = clamp(-vt / denom, -Math.abs(j) * 0.32, Math.abs(j) * 0.32)
          v.vx += tx * jt * v.invMass
          v.vz += tz * jt * v.invMass
          v.yawVel += -((rx * tz - rz * tx) * jt) / v.inertia
          if (onImpact && -vn > 1.2) onImpact(v, -vn, cpx, cpz, null)
        }
        // wake parked cars the active car runs into
        if (v.parked) v.wake()
      }
    }
    // hard world bounds safety
    const b = (onImpact && onImpact.bounds) || null
    if (b) {
      if (v.x < b.minX + 1) { v.x = b.minX + 1; if (v.vx < 0) v.vx *= -0.2 }
      if (v.x > b.maxX - 1) { v.x = b.maxX - 1; if (v.vx > 0) v.vx *= -0.2 }
      if (v.z < b.minZ + 1) { v.z = b.minZ + 1; if (v.vz < 0) v.vz *= -0.2 }
      if (v.z > b.maxZ - 1) { v.z = b.maxZ - 1; if (v.vz > 0) v.vz *= -0.2 }
    }
  }

  // vehicle-vehicle collisions
  for (let a = 0; a < active.length; a++) {
    const va = active[a]
    const ca = contactCircles(va)
    for (let b = a + 1; b < active.length; b++) {
      const vb = active[b]
      const dxp = va.x - vb.x, dzp = va.z - vb.z
      const maxD = (va.spec.length + vb.spec.length) / 2 + 0.5
      if (dxp * dxp + dzp * dzp > maxD * maxD) continue
      const cb = contactCircles(vb)
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          let nx = ca[i].x - cb[j].x, nz = ca[i].z - cb[j].z
          const rr = ca[i].r + cb[j].r
          let d2 = nx * nx + nz * nz
          if (d2 >= rr * rr) continue
          if (d2 < 1e-6) { nx = dxp || 0.01; nz = dzp; d2 = nx * nx + nz * nz }
          const dist = Math.sqrt(d2)
          nx /= dist; nz /= dist
          const pen = rr - dist
          // separate (static parked car acts heavier if still asleep)
          const wa = va.parked && !va.awake ? 0.25 : 1, wb = vb.parked && !vb.awake ? 0.25 : 1
          const total = wa + wb
          va.x += nx * pen * (wa / total); va.z += nz * pen * (wa / total)
          vb.x -= nx * pen * (wb / total); vb.z -= nz * pen * (wb / total)
          ca[i].x += nx * pen * (wa / total); ca[i].z += nz * pen * (wa / total)
          cb[j].x -= nx * pen * (wb / total); cb[j].z -= nz * pen * (wb / total)
          if (va.parked && !va.awake) va.wake()
          if (vb.parked && !vb.awake) vb.wake()
          const cpx = cb[j].x + nx * cb[j].r, cpz = cb[j].z + nz * cb[j].r
          const rax = cpx - va.x, raz = cpz - va.z
          const rbx = cpx - vb.x, rbz = cpz - vb.z
          const vax = va.vx + va.yawVel * raz, vaz = va.vz - va.yawVel * rax
          const vbx = vb.vx + vb.yawVel * rbz, vbz = vb.vz - vb.yawVel * rbx
          const rvx = vax - vbx, rvz = vaz - vbz
          const vn = rvx * nx + rvz * nz
          if (vn < 0) {
            const raxn = rax * nz - raz * nx
            const rbxn = rbx * nz - rbz * nx
            const denom = va.invMass + vb.invMass + (raxn * raxn) / va.inertia + (rbxn * rbxn) / vb.inertia
            const e = 0.2
            const jimp = -(1 + e) * vn / denom
            va.vx += nx * jimp * va.invMass; va.vz += nz * jimp * va.invMass
            vb.vx -= nx * jimp * vb.invMass; vb.vz -= nz * jimp * vb.invMass
            va.yawVel += -(raxn * jimp) / va.inertia
            vb.yawVel += (rbxn * jimp) / vb.inertia
            if (onImpact && -vn > 1.3) onImpact(va, -vn, cpx, cpz, vb)
          }
        }
      }
    }
  }
}

// ---------------------------------------------------------------------------
// AI helpers
// ---------------------------------------------------------------------------
export function purePursuit(v, tx, tz, maxSpeed = 20, aggression = 1) {
  const dx = tx - v.x, dz = tz - v.z
  const dist = Math.hypot(dx, dz)
  const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw)
  const rx = -fz, rz = fx
  const lx = dx * rx + dz * rz
  const lz = dx * fx + dz * fz
  const ang = Math.atan2(lx, Math.max(0.001, lz))
  const steer = clamp(ang * 2.2, -1, 1)
  const vLong = v.longSpeed
  let throttle = 0.8 * aggression
  if (vLong > maxSpeed) throttle = -0.25
  else if (Math.abs(ang) > 1.15) throttle = vLong > 7 ? -0.6 : 0.2
  else if (Math.abs(ang) > 0.55) throttle = vLong > maxSpeed * 0.62 ? -0.1 : 0.45
  if (dist < 6) throttle = Math.min(throttle, 0.35)
  return { throttle, steer, handbrake: Math.abs(ang) > 1.5 && vLong > 12 }
}

export function initTrafficAI(v, game, from = null) {
  const nodes = []
  if (from) nodes.push(from)
  else {
    // pick a random edge not too close to the player
    for (let tries = 0; tries < 60; tries++) {
      const i = Math.floor(Math.random() * 7), j = Math.floor(Math.random() * 7)
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([di, dj]) => i + di >= 0 && i + di < 7 && j + dj >= 0 && j + dj < 7)
      const [di, dj] = dirs[Math.floor(Math.random() * dirs.length)]
      const A = { i, j }, B = { i: i + di, j: j + dj }
      const ax = GRID.X[i] + di * (GRID.HALF + 22) + (-dj) * 3.1
      const az = GRID.Z[j] + dj * (GRID.HALF + 22) + di * 3.1
      const p = game.player
      if (Math.hypot(ax - p.x, az - p.z) > 70) { nodes.push({ A, B }); break }
    }
    if (!nodes.length) nodes.push({ A: { i: 0, j: 0 }, B: { i: 1, j: 0 } })
  }
  const edge = nodes[0]
  v.ai = { type: 'traffic', from: edge.A, to: edge.B, cruise: 8.5 + Math.random() * 3.2, stuck: 0, honk: 0 }
  placeOnEdge(v, edge.A, edge.B, from ? 0.35 : 0)
}

export function placeOnEdge(v, A, B, fraction = 0) {
  const ax = GRID.X[A.i], az = GRID.Z[A.j], bx = GRID.X[B.i], bz = GRID.Z[B.j]
  const dx = Math.sign(bx - ax), dz = Math.sign(bz - az)
  const rx = -dz, rz = dx
  const sx = ax + dx * (GRID.HALF + 2) + rx * 3.1, sz = az + dz * (GRID.HALF + 2) + rz * 3.1
  const ex = bx - dx * (GRID.HALF + 3.5) + rx * 3.1, ez = bz - dz * (GRID.HALF + 3.5) + rz * 3.1
  v.x = sx + (ex - sx) * fraction; v.z = sz + (ez - sz) * fraction
  v.yaw = Math.atan2(dx, dz)
  v.vx = dx * (v.ai ? v.ai.cruise * 0.4 : 0); v.vz = dz * (v.ai ? v.ai.cruise * 0.4 : 0)
  v.yawVel = 0; v.steer = 0; v.steerTarget = 0; v.throttleTarget = 0
  if (v.ai) { v.ai.from = A; v.ai.to = B; v.ai.stuck = 0 }
}

export function updateTrafficAI(v, game, dt) {
  const ai = v.ai
  if (!ai || ai.type !== 'traffic') return
  if (v.trafficStun > 0) { v.trafficStun -= dt; v.setInput(0, 0, true); return }
  if (v.speed > 15 || v.yawVel > 3) v.trafficStun = 1.2
  const A = ai.from, B = ai.to
  const bx = GRID.X[B.i], bz = GRID.Z[B.j], ax = GRID.X[A.i], az = GRID.Z[A.j]
  let dx = Math.sign(bx - ax), dz = Math.sign(bz - az)
  const rx = -dz, rz = dx
  let tx = bx - dx * (GRID.HALF + 3.6) + rx * 3.1
  let tz = bz - dz * (GRID.HALF + 3.6) + rz * 3.1
  const dEnd = Math.hypot(tx - v.x, tz - v.z)
  if (dEnd < 5.0) {
    // choose next edge at B
    const opts = []
    for (const [ndi, ndj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (B.i + ndi < 0 || B.i + ndi > 6 || B.j + ndj < 0 || B.j + ndj > 6) continue
      if (ndi === -dx && ndj === -dz) continue
      opts.push([ndi, ndj])
    }
    // prefer going straight if possible
    let pick = opts.find(o => o[0] === dx && o[1] === dz)
    if (!pick || Math.random() < 0.35) pick = opts[Math.floor(Math.random() * opts.length)]
    if (pick) {
      const C = { i: B.i + pick[0], j: B.j + pick[1] }
      ai.from = B; ai.to = C
      return updateTrafficAI(v, game, dt)
    }
  }
  // obstacle scan (cars ahead)
  let block = 0
  const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw)
  for (const o of game.vehicles) {
    if (o === v) continue
    const ox = o.x - v.x, oz = o.z - v.z
    const fwd = ox * fx + oz * fz
    if (fwd <= 0 || fwd > 13) continue
    const lat = Math.abs(ox * rx + oz * rz)
    if (lat < 2.1) block = Math.max(block, 13 - fwd)
  }
  const p = game.player
  if (p && !p.inVehicle) {
    const ox = p.x - v.x, oz = p.z - v.z
    const fwd = ox * fx + oz * fz
    if (fwd > 0 && fwd < 8 && Math.abs(ox * rx + oz * rz) < 1.8) block = Math.max(block, 8 - fwd)
  }
  const cmd = purePursuit(v, tx, tz, ai.cruise, 0.88)
  let thr = cmd.throttle
  if (block > 4.5) thr = -0.9
  else if (block > 0 && v.speed > 3) thr = Math.min(thr, 0.12)
  if (block > 0 && v.speed > 8) thr = -0.3
  v.setInput(thr, cmd.steer, false)
  ai.stuck = v.speed < 0.4 ? ai.stuck + dt : 0
  if (ai.stuck > 7) { ai.stuck = 60; game.respawnTraffic(v) }
}
