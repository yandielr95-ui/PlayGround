import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const charMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.03, envMapIntensity: 0.45 })
const lensMat = new THREE.MeshPhysicalMaterial({ color: 0x070b12, roughness: 0.08, metalness: 0.7, clearcoat: 1, envMapIntensity: 1.6 })

function cg(geo, color, matrix = null) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone()
  if (matrix) g.applyMatrix4(matrix)
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2))
  const col = new THREE.Color(color)
  const n = g.attributes.position.count
  const arr = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3))
  return g
}
const m4 = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(
  new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz),
)

export const OUTFITS = {
  player: { skin: '#b97858', hair: '#1e1714', jacket: '#efe6d4', shirt: '#18a6a0', pants: '#232838', shoes: '#f1ece0', accent: '#e6c15c', glasses: true },
  ped: null, // random
  enemy: { skin: '#a86b50', hair: '#17141a', jacket: '#1c1e28', shirt: '#7d1d2a', pants: '#23242c', shoes: '#111116', accent: '#c72838', bandana: true },
  boss: { skin: '#b07a5c', hair: '#121014', jacket: '#f2eee4', shirt: '#d4a63e', pants: '#ece8de', shoes: '#2a2118', accent: '#d4a63e', glasses: true },
  ped2: { skin: '#8a5a3c', hair: '#0f0c0c', jacket: '#ff5f8f', shirt: '#fff1d6', pants: '#f3e7d0', shoes: '#28b6b0', accent: '#ffbf3f' },
}

const PED_PALETTES = [
  { jacket: '#ff5f8f', shirt: '#fff1d6', pants: '#f3e7d0', shoes: '#28b6b0' },
  { jacket: '#20b8b0', shirt: '#ffe7b0', pants: '#2a3148', shoes: '#f2eee4' },
  { jacket: '#ffd257', shirt: '#242a3c', pants: '#3a4c68', shoes: '#22242c' },
  { jacket: '#f2eee4', shirt: '#ff6a3d', pants: '#2d3142', shoes: '#c9a14a' },
  { jacket: '#8455d6', shirt: '#ffd9e8', pants: '#1e2230', shoes: '#f2eee4' },
  { jacket: '#ff8b3d', shirt: '#143f4a', pants: '#d9cdb8', shoes: '#25352f' },
  { jacket: '#3b6fb5', shirt: '#f1e5d0', pants: '#2c2d36', shoes: '#b9472f' },
  { jacket: '#e84a6b', shirt: '#2c3140', pants: '#e9e2d2', shoes: '#1f2028' },
]
const SKINS = ['#f0c6a0', '#d9a176', '#b97858', '#8a573c', '#6b412d', '#f4d4b6', '#c48a62']
const HAIRS = ['#141014', '#2a1b16', '#4a2f22', '#0c0c10', '#6b5236', '#c7b59a', '#9a3b2a']

export function randomOutfit(seed = Math.random()) {
  const p = PED_PALETTES[Math.floor(seed * 7919) % PED_PALETTES.length]
  return {
    ...p,
    skin: SKINS[Math.floor(seed * 104729) % SKINS.length],
    hair: HAIRS[Math.floor(seed * 15485863) % HAIRS.length],
    accent: p.jacket,
    glasses: seed > 0.62,
    hat: seed > 0.8 ? ['#f1e5c9', '#1e2230', '#e84a6b', '#20b8b0'][Math.floor(seed * 31) % 4] : null,
  }
}

export function buildCharacterModel(o = {}) {
  const root = new THREE.Group()
  const bodyMat = charMat
  const skin = o.skin || '#b97858', jacket = o.jacket || '#e8e2d4', shirt = o.shirt || '#18a6a0'
  const pants = o.pants || '#232838', shoes = o.shoes || '#f1ece0', hair = o.hair || '#1e1714'

  // torso + head + accessories (single merged mesh that bobs)
  const torsoGeos = []
  torsoGeos.push(cg(new RoundedBoxGeometry(0.5, 0.64, 0.29, 3, 0.085), jacket, m4(0, 1.3, 0)))
  torsoGeos.push(cg(new RoundedBoxGeometry(0.19, 0.56, 0.06, 2, 0.02), shirt, m4(0, 1.3, 0.135)))
  // lapels
  torsoGeos.push(cg(new THREE.BoxGeometry(0.07, 0.44, 0.04), jacket, m4(-0.125, 1.33, 0.155, 0, 0, 0.16)))
  torsoGeos.push(cg(new THREE.BoxGeometry(0.07, 0.44, 0.04), jacket, m4(0.125, 1.33, 0.155, 0, 0, -0.16)))
  // belt
  torsoGeos.push(cg(new THREE.BoxGeometry(0.46, 0.085, 0.31), '#18161c', m4(0, 0.99, 0)))
  torsoGeos.push(cg(new THREE.BoxGeometry(0.1, 0.07, 0.04), o.accent || '#e6c15c', m4(0, 0.99, 0.155)))
  // neck
  torsoGeos.push(cg(new THREE.CylinderGeometry(0.075, 0.09, 0.14, 8), skin, m4(0, 1.64, 0)))
  // head
  torsoGeos.push(cg(new THREE.SphereGeometry(0.165, 14, 12), skin, m4(0, 1.83, 0.01, 0, 0, 0, 0.92, 1.08, 0.96)))
  // jaw/chin
  torsoGeos.push(cg(new THREE.SphereGeometry(0.12, 10, 8), skin, m4(0, 1.755, 0.045, 0, 0, 0, 1.0, 0.8, 0.95)))
  // nose
  torsoGeos.push(cg(new THREE.ConeGeometry(0.03, 0.08, 5), skin, m4(0, 1.82, 0.172, Math.PI / 2, 0, 0)))
  // ears
  torsoGeos.push(cg(new THREE.SphereGeometry(0.036, 6, 5), skin, m4(-0.158, 1.82, 0.01)))
  torsoGeos.push(cg(new THREE.SphereGeometry(0.036, 6, 5), skin, m4(0.158, 1.82, 0.01)))
  // hair cap
  torsoGeos.push(cg(new THREE.SphereGeometry(0.176, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.56), hair, m4(0, 1.85, -0.004, -0.08, 0, 0, 0.95, 1.06, 0.98)))
  if (o.hat) torsoGeos.push(cg(new THREE.CylinderGeometry(0.17, 0.19, 0.14, 12), o.hat, m4(0, 1.965, -0.005)))
  if (o.bandana) torsoGeos.push(cg(new THREE.CylinderGeometry(0.172, 0.18, 0.09, 12), o.accent || '#c72838', m4(0, 1.925, -0.005)))
  if (o.bandana) torsoGeos.push(cg(new THREE.BoxGeometry(0.05, 0.09, 0.03), o.accent || '#c72838', m4(0.11, 1.86, 0.14, 0.3, 0, 0.3)))
  const torso = new THREE.Mesh(mergeGeometries(torsoGeos), bodyMat)
  torso.castShadow = true
  torso.position.y = 0
  root.add(torso)

  // glasses as separate glossy mesh
  if (o.glasses) {
    const gg = [
      cg(new THREE.BoxGeometry(0.3, 0.055, 0.035), '#0a0d14', m4(0, 1.845, 0.168)),
      cg(new THREE.BoxGeometry(0.11, 0.07, 0.04), '#0a0d14', m4(-0.078, 1.845, 0.172)),
      cg(new THREE.BoxGeometry(0.11, 0.07, 0.04), '#0a0d14', m4(0.078, 1.845, 0.172)),
    ]
    const glasses = new THREE.Mesh(mergeGeometries(gg), lensMat)
    torso.add(glasses)
  }

  function makeLeg(side) {
    const geos = [
      cg(new RoundedBoxGeometry(0.17, 0.86, 0.2, 2, 0.045), pants, m4(0, -0.43, 0)),
      cg(new RoundedBoxGeometry(0.18, 0.14, 0.33, 2, 0.045), shoes, m4(0, -0.875, 0.055)),
      cg(new THREE.BoxGeometry(0.175, 0.06, 0.21), '#111116', m4(0, -0.84, 0)),
    ]
    const pivot = new THREE.Group()
    const mesh = new THREE.Mesh(mergeGeometries(geos), bodyMat)
    mesh.castShadow = true
    pivot.add(mesh)
    pivot.position.set(side * 0.135, 0.98, 0)
    return pivot
  }
  const legL = makeLeg(-1), legR = makeLeg(1)
  root.add(legL, legR)

  function makeArm(side, withGun) {
    const geos = [
      cg(new RoundedBoxGeometry(0.155, 0.62, 0.18, 2, 0.05), jacket, m4(0, -0.29, 0)),
      cg(new THREE.CylinderGeometry(0.075, 0.075, 0.09, 7), shirt, m4(0, -0.57, 0)),
      cg(new THREE.SphereGeometry(0.075, 8, 6), skin, m4(0, -0.66, 0)),
      cg(new RoundedBoxGeometry(0.135, 0.11, 0.16, 2, 0.03), jacket, m4(0, -0.1, 0)),
    ]
    if (withGun) {
      // pistol in the right hand, points +Z when the arm is raised
      geos.push(cg(new THREE.BoxGeometry(0.055, 0.14, 0.075), '#17181f', m4(0, -0.72, 0.045, 0.25, 0, 0)))
      geos.push(cg(new THREE.BoxGeometry(0.06, 0.075, 0.27), '#1c1d26', m4(0, -0.79, 0.14)))
      geos.push(cg(new THREE.BoxGeometry(0.04, 0.04, 0.1), '#8c919c', m4(0, -0.795, 0.3)))
    }
    const pivot = new THREE.Group()
    const mesh = new THREE.Mesh(mergeGeometries(geos), bodyMat)
    mesh.castShadow = true
    pivot.add(mesh)
    pivot.position.set(side * 0.335, 1.53, 0)
    return pivot
  }
  const armL = makeArm(-1, false)
  const armR = makeArm(1, !!o.gun)
  root.add(armL, armR)
  root.traverse(m => { if (m.isMesh) m.frustumCulled = false })
  return { root, torso, legL, legR, armL, armR, hasGun: !!o.gun }
}

export function animateCharacter(model, st, dt) {
  // st: { speed, phase, aiming, aimPitch, dead, deadTime, inAir }
  const m = model
  if (st.dead) {
    const k = Math.min(1, (st.deadTime || 0) * 4.2)
    m.root.rotation.x = -k * Math.PI * 0.5
    m.armL.rotation.x += (-0.6 - m.armL.rotation.x) * Math.min(1, dt * 6)
    m.armR.rotation.x += (2.4 - m.armR.rotation.x) * Math.min(1, dt * 5)
    m.legL.rotation.x += (0.25 - m.legL.rotation.x) * Math.min(1, dt * 5)
    m.legR.rotation.x += (-0.35 - m.legR.rotation.x) * Math.min(1, dt * 5)
    return
  }
  const sp = st.speed || 0
  const mov = Math.min(1, sp / 3.2)
  const swing = Math.sin(st.phase || 0) * 0.78 * mov * (sp > 6.2 ? 1.08 : 1)
  const k = Math.min(1, dt * 14)
  m.legL.rotation.x += (swing - m.legL.rotation.x) * k
  m.legR.rotation.x += (-swing - m.legR.rotation.x) * k
  if (st.aiming) {
    const ap = st.aimPitch || 0
    m.armR.rotation.x += (-Math.PI / 2 + ap - 0.08 - m.armR.rotation.x) * Math.min(1, dt * 16)
    m.armL.rotation.x += (-Math.PI / 2 + ap + 0.24 - m.armL.rotation.x) * Math.min(1, dt * 14)
    m.armL.rotation.z += (0.42 - m.armL.rotation.z) * Math.min(1, dt * 12)
    m.armR.rotation.z += (-0.04 - m.armR.rotation.z) * Math.min(1, dt * 12)
  } else {
    m.armL.rotation.x += (swing * 0.72 - m.armL.rotation.x) * k
    m.armR.rotation.x += (-swing * 0.72 - m.armR.rotation.x) * k
    m.armL.rotation.z += (0.07 - m.armL.rotation.z) * k
    m.armR.rotation.z += (-0.07 - m.armR.rotation.z) * k
  }
  m.torso.position.y = Math.abs(Math.sin(st.phase || 0)) * 0.03 * mov
  m.torso.rotation.x += ((sp > 5.2 ? 0.12 : 0.015) - m.torso.rotation.x) * Math.min(1, dt * 8)
  m.root.rotation.x = st.inAir ? 0.08 : 0
}
