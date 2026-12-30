import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from './textures.js'
import { GRID, LOCATIONS, PARK_CENTER, BOUNDS, SUN_DIR } from './world.js'

const SIGN_COLORS = [
  ['#ff2d87', '#ffb347'], ['#22e3ff', '#ff4fd8'], ['#ffd23f', '#ff7a2e'], ['#7dff9a', '#22e3ff'],
  ['#ff5a3c', '#ffe66d'], ['#ff8cff', '#5ad7ff'], ['#ffb347', '#ff3d6e'], ['#65ffda', '#ffe066'],
]
const TRIM_COLORS = ['#f4e8d4', '#d9c7ad', '#2e2a38', '#bfd3cf', '#edc9a3']
const ACCENTS = ['#ff3d81', '#19b8ad', '#ffbf3f', '#7b4bd6', '#2c355f', '#ff6b3d', '#e8e2d4']

export function buildCity(world, scene) {
  const { colliders, windowMats, rand, mat4, freeze, colorGeo, T } = world
  const neonMats = []
  const signCache = new Map()
  const trimMats = TRIM_COLORS.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.82, metalness: 0.05 }))
  const accentMats = {}
  for (const c of ACCENTS) accentMats[c] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.62, metalness: 0.12 })
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x252833, roughness: 0.48, metalness: 0.65, envMapIntensity: 0.7 })
  const acMat = new THREE.MeshStandardMaterial({ color: 0x8d939c, roughness: 0.6, metalness: 0.45 })
  const roofMat = new THREE.MeshStandardMaterial({ map: world.roofTex, roughness: 0.93, metalness: 0.02 })
  const tankMat = new THREE.MeshStandardMaterial({ color: 0x7a5b40, roughness: 0.9 })
  const voidDark = new THREE.MeshBasicMaterial({ color: 0x05060c })

  // ------------------------------------------------------------------ facade library
  const facadeLib = { glass: [], deco: [], brick: [], stucco: [], hotel: [], warehouse: [] }
  const glassBases = ['#1d3d52', '#243452', '#173f47', '#332f56', '#30384d', '#3f2f44']
  glassBases.forEach((base, i) => facadeLib.glass.push({
    style: 'glass', base, ...T.makeFacade({ style: 'glass', base, trim: i === 3 ? '#c7a97a' : '#9fb3c0', glass: i === 3 ? '#2a5361' : '#1a4658', litRatio: 0.23, seed: 10 + i }),
  }))
  const decoBases = ['#f3a6b1', '#8fd6c6', '#f6e4c3', '#f2b47a', '#c9b4ef', '#f08f7e']
  decoBases.forEach((base, i) => facadeLib.deco.push({
    style: 'deco', base, ...T.makeFacade({ style: 'deco', base, accent: ACCENTS[i % ACCENTS.length], trim: '#fff3df', glass: '#173943', litRatio: 0.27, seed: 30 + i }),
  }))
  const brickBases = ['#8f4a3a', '#a56248', '#764a3e', '#9b5c4a', '#6e4a52']
  brickBases.forEach((base, i) => facadeLib.brick.push({
    style: 'brick', base, ...T.makeFacade({ style: 'brick', base, trim: '#d8c3a3', accent: '#2a7f83', glass: '#142c36', litRatio: 0.25, seed: 50 + i }),
  }))
  const stuccoBases = ['#e8c58f', '#d6a07a', '#f1d1ad', '#b8cf9e', '#e4a8a0']
  stuccoBases.forEach((base, i) => facadeLib.stucco.push({
    style: 'stucco', base, ...T.makeFacade({ style: 'stucco', base, accent: ['#2a9d8f', '#c8553d', '#3d5a80', '#e76f51', '#7b4bd6'][i], trim: '#f7ead7', glass: '#16313c', litRatio: 0.24, seed: 70 + i }),
  }))
  const hotelBases = ['#ff7fae', '#ffd27d', '#8fe0d0', '#f7a8c4', '#c7b2ff', '#ffa46d']
  const hotelAccents = ['#ff2d87', '#16b5a8', '#ffb347', '#22c8ff', '#ff5a3c', '#ff4fd8']
  hotelBases.forEach((base, i) => facadeLib.hotel.push({
    style: 'hotel', base, ...T.makeFacade({ style: 'hotel', base, accent: hotelAccents[i], trim: '#fff6e8', glass: '#16404b', litRatio: 0.32, seed: 90 + i }),
  }))
  const whBases = ['#566b74', '#6d5f58', '#4a5a68']
  whBases.forEach((base, i) => facadeLib.warehouse.push({
    style: 'warehouse', base, ...T.makeFacade({ style: 'warehouse', base, trim: '#c8b489', glass: '#0f1c22', litRatio: 0.15, seed: 110 + i }),
  }))

  const shopSet = [0, 1, 2, 3, 4].map((p, i) => T.makeShopfront(p, 400 + i))

  // ------------------------------------------------------------------ helpers
  function pickFacade(style, idx) {
    const lib = facadeLib[style]
    return lib[((idx % lib.length) + lib.length) % lib.length]
  }

  function signMaterial(text, opts) {
    const key = text + '|' + (opts.color || '') + '|' + (opts.vertical ? 'v' : 'h') + '|' + (opts.script ? 's' : 'd')
    if (signCache.has(key)) return signCache.get(key)
    const tex = T.makeSign(text, opts)
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })
    mat.color.setRGB(1.32, 1.32, 1.32)
    signCache.set(key, mat)
    neonMats.push(mat)
    return mat
  }

  function addSign(text, opts, face, x, y, z, width = 8.2) {
    const vertical = !!opts.vertical
    const mat = signMaterial(text, opts)
    const w = width, h = vertical ? w * 640 / 192 : w * 176 / 640
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
    const off = 0.12
    if (face === 'S') { mesh.position.set(x, y, z + off) }
    else if (face === 'N') { mesh.position.set(x, y, z - off); mesh.rotation.y = Math.PI }
    else if (face === 'E') { mesh.position.set(x + off, y, z); mesh.rotation.y = Math.PI / 2 }
    else { mesh.position.set(x - off, y, z); mesh.rotation.y = -Math.PI / 2 }
    mesh.renderOrder = 3
    scene.add(freeze(mesh))
    return mesh
  }

  function wallSet(entry, w, h, d) {
    const st = entry.style
    const rough = st === 'glass' ? 0.28 : st === 'warehouse' ? 0.62 : 0.84
    const metal = st === 'glass' ? 0.42 : 0.04
    const env = st === 'glass' ? 1.05 : 0.35
    const repY = Math.max(0.35, h / (4 * 3.15))
    const mk = (ru) => {
      const map = entry.map.clone(); map.repeat.set(ru, repY); map.offset.set(rand(), rand()); map.needsUpdate = true
      const em = entry.emissiveMap.clone(); em.repeat.set(ru, repY); em.offset.copy(map.offset); em.needsUpdate = true
      const m = new THREE.MeshStandardMaterial({
        map, emissiveMap: em, emissive: 0xffdcb0, emissiveIntensity: 0.72, roughness: rough, metalness: metal, envMapIntensity: env,
      })
      windowMats.push(m)
      return m
    }
    const mx = mk(Math.max(0.35, d / (4 * 3.35)))
    const mz = mk(Math.max(0.35, w / (4 * 3.35)))
    return [mx, mx, roofMat, roofMat, mz, mz]
  }

  function addBox(cx, baseY, cz, w, h, d, entry, { collide = true, shadow = true, meta = {} } = {}) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallSet(entry, w, h, d))
    mesh.position.set(cx, baseY + h / 2, cz)
    mesh.castShadow = shadow; mesh.receiveShadow = true
    scene.add(freeze(mesh))
    if (collide) colliders.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, height: baseY + h, building: true, ...meta })
    return mesh
  }

  function shopMat(palette, rep) {
    const e = shopSet[((palette % shopSet.length) + shopSet.length) % shopSet.length]
    const map = e.map.clone(); map.repeat.set(rep, 1); map.needsUpdate = true
    const em = e.emissiveMap.clone(); em.repeat.set(rep, 1); em.needsUpdate = true
    const m = new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: 0xffd9b0, emissiveIntensity: 1.0, roughness: 0.36, metalness: 0.15, envMapIntensity: 0.7 })
    windowMats.push(m)
    return m
  }

  // faces: array of 'N','S','E','W'
  function addShopfronts(cx, baseY, cz, w, d, faces, palette, accent, h) {
    const sh = Math.min(4.2, h - 1)
    if (sh < 2.6) return
    for (const face of faces) {
      const along = face === 'N' || face === 'S' ? w : d
      const len = along - 0.7
      let geo, px = cx, pz = cz, y = baseY + sh / 2 + 0.01
      const mat = shopMat(palette + (face === 'E' || face === 'W' ? 1 : 0), Math.max(0.7, len / 8))
      if (face === 'S') { geo = new THREE.BoxGeometry(len, sh, 0.24); pz = cz + d / 2 + 0.07 }
      else if (face === 'N') { geo = new THREE.BoxGeometry(len, sh, 0.24); pz = cz - d / 2 - 0.07 }
      else if (face === 'E') { geo = new THREE.BoxGeometry(0.24, sh, len); px = cx + w / 2 + 0.07 }
      else { geo = new THREE.BoxGeometry(0.24, sh, len); px = cx - w / 2 - 0.07 }
      const m = new THREE.Mesh(geo, mat)
      m.position.set(px, y, pz)
      scene.add(freeze(m))
      // awning
      const am = accentMats[accent] || accentMats[ACCENTS[0]]
      const ag = face === 'N' || face === 'S' ? new THREE.BoxGeometry(len - 0.4, 0.14, 1.15) : new THREE.BoxGeometry(1.15, 0.14, len - 0.4)
      const awn = new THREE.Mesh(ag, am)
      const out = 0.52
      if (face === 'S') awn.position.set(cx, baseY + sh + 0.17, cz + d / 2 + out)
      else if (face === 'N') awn.position.set(cx, baseY + sh + 0.17, cz - d / 2 - out)
      else if (face === 'E') awn.position.set(cx + w / 2 + out, baseY + sh + 0.17, cz)
      else awn.position.set(cx - w / 2 - out, baseY + sh + 0.17, cz)
      awn.castShadow = true
      scene.add(freeze(awn))
      // valance lip
      const lg = face === 'N' || face === 'S' ? new THREE.BoxGeometry(len - 0.4, 0.32, 0.08) : new THREE.BoxGeometry(0.08, 0.32, len - 0.4)
      const lip = new THREE.Mesh(lg, am)
      const lo = 1.08
      if (face === 'S') lip.position.set(cx, baseY + sh - 0.02, cz + d / 2 + lo)
      else if (face === 'N') lip.position.set(cx, baseY + sh - 0.02, cz - d / 2 - lo)
      else if (face === 'E') lip.position.set(cx + w / 2 + lo, baseY + sh - 0.02, cz)
      else lip.position.set(cx - w / 2 - lo, baseY + sh - 0.02, cz)
      scene.add(freeze(lip))
    }
  }

  function addRooftop(cx, topY, cz, w, d, kind = 'ac') {
    const n = 1 + Math.floor(rand() * 2)
    for (let i = 0; i < n; i++) {
      const bw = 2.2 + rand() * 2.8, bh = 1.1 + rand() * 1.3, bd = 2 + rand() * 2.4
      const bx = cx + (rand() - 0.5) * (w * 0.45), bz = cz + (rand() - 0.5) * (d * 0.45)
      const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), acMat)
      m.position.set(bx, topY + bh / 2 + 0.05, bz); m.castShadow = true
      scene.add(freeze(m))
    }
    if (kind === 'tank' && rand() < 0.6) {
      const tx = cx + (rand() - 0.5) * w * 0.3, tz = cz + (rand() - 0.5) * d * 0.3
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 2.8, 10), tankMat)
      tank.position.set(tx, topY + 2.2, tz); tank.castShadow = true
      scene.add(freeze(tank))
      const cap = new THREE.Mesh(new THREE.ConeGeometry(1.45, 1.0, 10), roofMat)
      cap.position.set(tx, topY + 4.1, tz)
      scene.add(freeze(cap))
    }
  }
  // ------------------------------------------------------------------ landmark neon glow strips
  const stripMats = {}
  function stripMat(color) {
    if (!stripMats[color]) {
      const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.9), toneMapped: false })
      stripMats[color] = m
      neonMats.push(m)
    }
    return stripMats[color]
  }
  function addStrip(x, y, z, w, h, d, color) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), stripMat(color))
    m.position.set(x, y, z)
    scene.add(freeze(m))
  }

  const PALM_SPOTS = []
  const BEACONS = []
  world.palmSpots = PALM_SPOTS
  world.beacons = BEACONS

  const SIGN_NAMES = {
    coral: ['CAFE CORAL', 'EL TIKI', 'CASA LUNA', 'HOTEL MIRAMAR', 'SODA ROSA', 'PALMAS', 'LA TERRAZA', 'FLAMINGO', 'BAR AZUL', 'SOL Y MAR'],
    barrio: ['EL SOL', 'MERCADO', 'CAFE CUBANO', 'TALLER VEGA', 'PAWN SHOP', 'LICORES', 'SALSAS', 'LA ESQUINA', 'BARBERIA', 'TATTOO', 'PANADERIA', 'PESCADERIA', 'RADIO 86', 'PALMA REAL'],
    neon: ['ARCADE', 'TIKI BAR', 'COCKTAILS', 'DINER', 'VIDEO', 'ROLLER', 'PIZZA', 'SURF SHOP', 'NIGHT OWL', 'CLUB 86', 'VINYL', 'NEON COLA', 'CASINO', 'STARLITE', 'DRIVE-IN'],
    midtown: ['LAUNDRY', 'LIQUOR', 'DINER', 'HARDWARE', 'MOTEL', 'AUTO PARTS', 'PIZZA', 'RECORDS', 'CAFE', 'EL REY', 'BOOKS', '24H'],
    warehouse: ['PIER 9', 'SALAZAR IMPORTS', 'COLD STORAGE', 'DOCK 7', 'PUERTO SOL', 'CARGA', 'MARITIMO', 'CUSTOMS'],
  }
  const TOWER_SIGNS = ['BANCO SOL', 'HOTEL ORO', 'TEATRO', 'RADIO 98', 'CLUB NEON', 'GALERIA', 'TORRE MAR', 'FINANZAS', 'AEROLINEAS', 'CINE SOL']
  const HOTEL_NAMES = ['FLAMINGO', 'CORAL SANDS', 'HOTEL LUNA', 'CASA DEL MAR', 'MIRAMAR', 'THE PALMS', 'TROPIC', 'SOLAR', 'AURORA', 'EL REY', 'LA PLAYA', 'NEON BAY']

  function pickSign(theme, idx) {
    const arr = SIGN_NAMES[theme] || SIGN_NAMES.midtown
    const text = arr[((idx % arr.length) + arr.length) % arr.length]
    const col = SIGN_COLORS[(idx * 3 + 1) % SIGN_COLORS.length]
    return { text, color: col[0], color2: col[1] }
  }

  function outwardFaces(li, lj) {
    const faces = []
    if (lj === 1) faces.push('S')
    if (li === 0) faces.push('W')
    if (li === 1) faces.push('E')
    if (lj === 0) faces.push('N')
    return faces
  }

  function faceLen(face, w, d) { return face === 'N' || face === 'S' ? w : d }

  // ------------------------------------------------------------------ generic street building
  function buildGenericLot(cx, cz, li, lj, theme, idx, opts = {}) {
    const baseY = 0.16
    let style, w, d, h
    if (theme === 'coral') {
      style = 'deco'; w = 32 + rand() * 6; d = 32 + rand() * 6; h = 17 + rand() * 23
    } else if (theme === 'barrio') {
      style = rand() < 0.5 ? 'brick' : 'stucco'; w = 33 + rand() * 6; d = 32 + rand() * 6; h = 10 + rand() * 15
    } else if (theme === 'neon') {
      style = rand() < 0.52 ? 'deco' : 'brick'; w = 33 + rand() * 6; d = 32 + rand() * 6; h = 24 + rand() * 34
    } else if (theme === 'midtown') {
      const r = rand(); style = r < 0.42 ? 'brick' : r < 0.82 ? 'stucco' : 'deco'; w = 33 + rand() * 6; d = 32 + rand() * 6; h = 16 + rand() * 26
    } else if (theme === 'industrial') {
      if (opts.warehouse) {
        style = 'warehouse'; w = 54 + rand() * 14; d = 34 + rand() * 8; h = 12 + rand() * 4
      } else {
        style = rand() < 0.6 ? 'brick' : 'warehouse'; w = 34 + rand() * 5; d = 33 + rand() * 5; h = 13 + rand() * 14
      }
    } else if (theme === 'civic') {
      style = 'brick'; w = 36; d = 36; h = 22 + rand() * 16
    } else {
      style = 'deco'; w = 34; d = 34; h = 24 + rand() * 16
    }
    if (opts.h) h = opts.h
    const entry = pickFacade(style, idx + (style === 'deco' ? 1 : 0))
    addBox(cx, baseY, cz, w, h, d, entry)
    const topY = baseY + h
    // cornice
    if (style !== 'warehouse') {
      const tm = trimMats[(idx + 1 + (style === 'brick' ? 1 : 0)) % trimMats.length]
      const cor = new THREE.Mesh(new THREE.BoxGeometry(w + 0.7, 0.55, d + 0.7), tm)
      cor.position.set(cx, topY + 0.12, cz); cor.castShadow = true
      scene.add(freeze(cor))
      addRooftop(cx, topY + 0.4, cz, w, d, style === 'brick' || style === 'stucco' ? 'tank' : 'ac')
    } else {
      addRooftop(cx, topY, cz, w, d, 'ac')
    }
    // deco crown + roof neon
    const accent = ACCENTS[(idx * 2 + (theme === 'coral' ? 1 : 0)) % ACCENTS.length]
    if (style === 'deco' && h > 16) {
      const cw = w * 0.42, cd = d * 0.42, ch = 2.6 + rand() * 2.2
      addBox(cx, topY + 0.35, cz, cw, ch, cd, entry, { collide: false })
      const sc = SIGN_COLORS[(idx + 2) % SIGN_COLORS.length][0]
      addStrip(cx, topY + 0.75, cz + cd / 2 + 0.08, cw * 0.92, 0.14, 0.1, sc)
      addStrip(cx, topY + 0.75, cz - cd / 2 - 0.08, cw * 0.92, 0.14, 0.1, sc)
    }
    if (style !== 'warehouse') {
      const faces = outwardFaces(li, lj)
      const pal = (idx + (theme === 'barrio' ? 2 : 0)) % 5
      addShopfronts(cx, baseY, cz, w, d, faces, pal, accent, h)
      // main sign on primary face
      const primary = faces[0]
      const sgn = pickSign(theme === 'coral' ? 'coral' : theme === 'midtown' ? 'midtown' : theme, idx)
      const plen = faceLen(primary, w, d)
      const sw = Math.min(9.6, plen * 0.68)
      const sy = baseY + 4.2 + 0.55 + (sw * 176 / 640) / 2 + 0.1
      const script = (theme === 'coral' || theme === 'neon') && idx % 3 === 0
      const px = primary === 'E' ? cx + w / 2 : primary === 'W' ? cx - w / 2 : cx
      const pz = primary === 'S' ? cz + d / 2 : primary === 'N' ? cz - d / 2 : cz
      addSign(sgn.text, { color: sgn.color, color2: sgn.color2, script }, primary, px, sy, pz, sw)
      // secondary sign on other outward face
      if (faces.length > 1 && h > 12) {
        const f2 = faces[1]
        const s2 = pickSign(theme, idx + 3)
        const sw2 = Math.min(7.2, faceLen(f2, w, d) * 0.55)
        const p2x = f2 === 'E' ? cx + w / 2 : f2 === 'W' ? cx - w / 2 : cx
        const p2z = f2 === 'S' ? cz + d / 2 : f2 === 'N' ? cz - d / 2 : cz
        addSign(s2.text, { color: s2.color, color2: s2.color2 }, f2, p2x, sy - 0.2, p2z, sw2)
      }
      // vertical blade neon
      if ((theme === 'neon' || theme === 'coral' || idx % 4 === 1) && h > 19) {
        const vf = primary
        const vlen = 5.4 + rand() * 1.8
        const word = sgn.text.split(' ')[0].slice(0, 7)
        const along = faceLen(vf, w, d) / 2 - 2.4
        let vx = cx, vz = cz
        if (vf === 'S') { vz = cz + d / 2 + 0.08; vx = cx + along }
        else if (vf === 'N') { vz = cz - d / 2 - 0.08; vx = cx - along }
        else if (vf === 'E') { vx = cx + w / 2 + 0.08; vz = cz + along }
        else { vx = cx - w / 2 - 0.08; vz = cz - along }
        const vy = Math.min(topY - vlen * 0.55, baseY + 6.5 + vlen * 0.6)
        addSign(word, { color: sgn.color2, color2: sgn.color, vertical: true }, vf, vx, vy, vz, 2.0)
      }
    } else {
      // warehouse sign
      const sgn = pickSign('warehouse', idx)
      addSign(sgn.text, { color: sgn.color, color2: sgn.color2 }, 'S', cx, baseY + Math.min(h - 2.6, 8.4), cz + d / 2, Math.min(11, w * 0.55))
    }
    return { cx, cz, w, d, h, topY, style }
  }

  // ------------------------------------------------------------------ downtown tower
  function buildTowerLot(cx, cz, li, lj, idx) {
    const baseY = 0.16
    const w = 34 + rand() * 4, d = 34 + rand() * 4
    const h = 80 + rand() * 74
    const entry = pickFacade('glass', idx)
    const h1 = h * 0.78
    addBox(cx, baseY, cz, w, h1, d, entry)
    const w2 = w * 0.72, d2 = d * 0.72, h2 = h * 0.15
    addBox(cx, baseY + h1, cz, w2, h2, d2, entry, { collide: false })
    const w3 = w * 0.42, d3 = d * 0.42, h3 = h * 0.07
    addBox(cx, baseY + h1 + h2, cz, w3, h3, d3, pickFacade('glass', idx + 2), { collide: false })
    const topY = baseY + h1 + h2 + h3
    // crown penthouse + spire
    const crown = new THREE.Mesh(new THREE.BoxGeometry(w3 * 0.55, 2.2, d3 * 0.55), darkMetal)
    crown.position.set(cx, topY + 1.1, cz); scene.add(freeze(crown))
    const spireH = 8 + rand() * 10
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.32, spireH, 6), darkMetal)
    spire.position.set(cx, topY + 2.2 + spireH / 2, cz); scene.add(freeze(spire))
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.38, 8, 6), stripMat('#ff3b3b'))
    beacon.position.set(cx, topY + 2.2 + spireH, cz); scene.add(freeze(beacon))
    BEACONS.push(new THREE.Vector3(cx, topY + 2.2 + spireH, cz))
    // roofline light bands at the first setback
    const col = SIGN_COLORS[(idx + 1) % SIGN_COLORS.length][0]
    addStrip(cx, baseY + h1 - 0.18, cz + d / 2 + 0.08, w + 0.1, 0.22, 0.12, col)
    addStrip(cx, baseY + h1 - 0.18, cz - d / 2 - 0.08, w + 0.1, 0.22, 0.12, col)
    addStrip(cx + w / 2 + 0.08, baseY + h1 - 0.18, cz, 0.12, 0.22, d + 0.1, col)
    addStrip(cx - w / 2 - 0.08, baseY + h1 - 0.18, cz, 0.12, 0.22, d + 0.1, col)
    const faces = outwardFaces(li, lj)
    addShopfronts(cx, baseY, cz, w, d, faces, 1 + (idx % 3), idx % 2 ? '#ffbf3f' : '#19b8ad', h1)
    const sgn = TOWER_SIGNS[idx % TOWER_SIGNS.length]
    const c = SIGN_COLORS[(idx * 2 + 2) % SIGN_COLORS.length]
    for (let fi = 0; fi < faces.length; fi++) {
      const f = faces[fi]
      const p = f === 'E' ? [cx + w / 2, cz] : f === 'W' ? [cx - w / 2, cz] : f === 'S' ? [cx, cz + d / 2] : [cx, cz - d / 2]
      addSign(sgn, { color: c[0], color2: c[1], script: fi === 0 && idx % 2 === 0 }, f, p[0], baseY + 6.25, p[1], Math.min(9.4, faceLen(f, w, d) * 0.62))
    }
    // crown logo near the top
    if (rand() < 0.7) {
      const f = faces[0]
      const p = f === 'E' ? [cx + w2 / 2, cz] : f === 'W' ? [cx - w2 / 2, cz] : f === 'S' ? [cx, cz + d2 / 2] : [cx, cz - d2 / 2]
      addSign(sgn.split(' ')[0], { color: c[0], color2: c[1] }, f, p[0], baseY + h1 + h2 * 0.55, p[1], Math.min(6.0, faceLen(f, w2, d2) * 0.62))
    }
    return { cx, cz, w, d, h: h1 + h2 + h3, topY }
  }

  // ------------------------------------------------------------------ beach hotel
  function buildHotel(cx, cz, name, idx, accentCol) {
    const baseY = 0.16
    const w = 42, d = 58
    const h = 26 + (idx % 4) * 4 + rand() * 4
    const entry = pickFacade('hotel', idx === 10 ? 0 : idx)
    addBox(cx, baseY, cz, w, h, d, entry)
    const topY = baseY + h
    // stepped crown
    const cw = w * 0.42, cd = d * 0.5, ch = 4.2 + (idx % 3) * 1.2
    addBox(cx, topY, cz - 2, cw, ch, cd, entry, { collide: false })
    addBox(cx, topY + ch, cz - 2, cw * 0.55, 2.4, cd * 0.55, entry, { collide: false })
    const fin = new THREE.Mesh(new THREE.ConeGeometry(1.0, 7, 4), stripMat(accentCol))
    fin.position.set(cx, topY + ch + 2.4 + 3.5, cz - 2); fin.rotation.y = Math.PI / 4
    scene.add(freeze(fin))
    const tm = trimMats[idx % trimMats.length]
    const cor = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, 0.6, d + 1.2), tm)
    cor.position.set(cx, topY + 0.16, cz); cor.castShadow = true; scene.add(freeze(cor))
    addRooftop(cx, topY + 0.45, cz, w, d, 'ac')
    // neon roof trim
    addStrip(cx, topY + 0.55, cz + d / 2 + 0.55, w + 0.9, 0.2, 0.12, accentCol)
    addStrip(cx - w / 2 - 0.55, topY + 0.55, cz, 0.12, 0.2, d + 0.9, accentCol)
    addStrip(cx + w / 2 + 0.55, topY + 0.55, cz, 0.12, 0.2, d + 0.9, accentCol)
    // ground lobby + sign
    addShopfronts(cx, baseY, cz, w, d, ['S'], 1 + (idx % 3), accentCol, h)
    const col = SIGN_COLORS[(idx * 2 + 3) % SIGN_COLORS.length]
    addSign(name, { color: accentCol, color2: col[1], script: idx === 0 || idx % 3 === 1 }, 'S', cx, topY - 3.6, cz + d / 2, Math.min(15, w * 0.82))
    addSign(name.split(' ')[0].slice(0, 7), { color: col[1], color2: accentCol, vertical: true }, 'W', cx - w / 2, baseY + h * 0.6, cz - d / 2 + 5.2, 2.3)
    addSign('HOTEL', { color: '#f6e8ff', color2: accentCol }, 'W', cx - w / 2, baseY + 6.1, cz + 7, 6.4)
    // pool terrace on the south plaza
    const poolZ = cz + d / 2 + 19
    const deck = new THREE.Mesh(new THREE.BoxGeometry(w - 2, 0.18, 15), new THREE.MeshStandardMaterial({ map: world.roofTex, color: 0xcbb7a1, roughness: 0.86 }))
    deck.position.set(cx, baseY + 0.09, poolZ + 1)
    deck.receiveShadow = true; scene.add(freeze(deck))
    const water = new THREE.Mesh(new THREE.BoxGeometry(w - 11, 0.2, 8), new THREE.MeshStandardMaterial({ color: 0x17a9c9, roughness: 0.08, metalness: 0.4, envMapIntensity: 1.4, emissive: 0x0a3c52, emissiveIntensity: 0.5 }))
    water.position.set(cx, baseY + 0.2, poolZ)
    scene.add(freeze(water))
    colliders.push({ minX: cx - (w - 2) / 2, maxX: cx + (w - 2) / 2, minZ: poolZ - 7.5, maxZ: poolZ + 8.5, height: 0.5, pool: true })
    PALM_SPOTS.push({ x: cx - w / 2 - 3.2, z: poolZ - 1, s: 0.95 + rand() * 0.25 })
    PALM_SPOTS.push({ x: cx + w / 2 + 3.2, z: poolZ - 1, s: 0.95 + rand() * 0.25 })
    for (let k = 0; k < 4; k++) {
      const chair = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.25, 2.2), accentMats[accentCol] || accentMats[ACCENTS[0]])
      chair.position.set(cx - w / 2 + 4 + k * 2.6, baseY + 0.33, poolZ - 5.4)
      chair.rotation.y = (k % 2) * Math.PI
      scene.add(freeze(chair))
    }
    return { cx, cz, w, d, h: h + ch + 2.4, topY }
  }

  // ------------------------------------------------------------------ warehouse
  function buildWarehouse(cx, cz, w, d, h, idx, name, faces = ['S']) {
    const baseY = 0.16
    const entry = pickFacade('warehouse', idx)
    addBox(cx, baseY, cz, w, h, d, entry)
    const topY = baseY + h
    const cor = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.5, d + 0.8), accentMats['#2c355f'])
    cor.position.set(cx, topY + 0.1, cz); cor.castShadow = true; scene.add(freeze(cor))
    addRooftop(cx, topY + 0.35, cz, w, d, 'ac')
    const col = SIGN_COLORS[idx % SIGN_COLORS.length]
    for (const f of faces) {
      const p = f === 'E' ? [cx + w / 2, cz] : f === 'W' ? [cx - w / 2, cz] : f === 'S' ? [cx, cz + d / 2] : [cx, cz - d / 2]
      addSign(name, { color: col[0], color2: col[1] }, f, p[0], baseY + Math.min(h - 2.4, 8.2), p[1], Math.min(13, faceLen(f, w, d) * 0.58))
    }
    return { cx, cz, w, d, h, topY }
  }

  // ------------------------------------------------------------------ park
  function buildPark(x0, z0, x1, z1) {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2
    const grass = new THREE.Mesh(new THREE.PlaneGeometry(96, 96), new THREE.MeshStandardMaterial({ map: T.makeGrassTexture(), roughness: 1 }))
    grass.rotation.x = -Math.PI / 2
    grass.position.set(cx, 0.172, cz)
    grass.receiveShadow = true
    scene.add(freeze(grass))
    // crossing paths
    const pathMat = new THREE.MeshStandardMaterial({ map: T.makeConcrete(13, '#c9b79c'), roughness: 0.85 })
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(5, 96), pathMat); p1.rotation.x = -Math.PI / 2; p1.position.set(cx, 0.18, cz); scene.add(freeze(p1))
    const p2 = new THREE.Mesh(new THREE.PlaneGeometry(96, 5), pathMat); p2.rotation.x = -Math.PI / 2; p2.position.set(cx, 0.181, cz); scene.add(freeze(p2))
    // fountain
    const stone = new THREE.MeshStandardMaterial({ color: 0xd8c9b6, roughness: 0.72 })
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 5.0, 1.0, 20), stone)
    basin.position.set(PARK_CENTER.x, 0.67, PARK_CENTER.z); basin.castShadow = true; basin.receiveShadow = true
    scene.add(freeze(basin))
    const pool = new THREE.Mesh(new THREE.CylinderGeometry(4.1, 4.1, 0.2, 20), new THREE.MeshStandardMaterial({ color: 0x2fb7cf, roughness: 0.06, metalness: 0.4, envMapIntensity: 1.6, emissive: 0x0a4a60, emissiveIntensity: 0.6 }))
    pool.position.set(PARK_CENTER.x, 1.13, PARK_CENTER.z); scene.add(freeze(pool))
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.85, 3.4, 12), stone)
    pillar.position.set(PARK_CENTER.x, 2.6, PARK_CENTER.z); pillar.castShadow = true; scene.add(freeze(pillar))
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 0.7, 0.5, 16), stone)
    bowl.position.set(PARK_CENTER.x, 4.45, PARK_CENTER.z); bowl.castShadow = true; scene.add(freeze(bowl))
    const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 2.1, 8), new THREE.MeshBasicMaterial({ color: 0xc9f4ff, transparent: true, opacity: 0.65 }))
    jet.position.set(PARK_CENTER.x, 5.7, PARK_CENTER.z); scene.add(jet)
    colliders.push({ minX: PARK_CENTER.x - 5.1, maxX: PARK_CENTER.x + 5.1, minZ: PARK_CENTER.z - 5.1, maxZ: PARK_CENTER.z + 5.1, height: 1.2, building: true })
    // palms around the edges
    const pp = [[-76, -111], [16, -111], [-76, -189], [16, -189], [-56, -189], [-4, -189], [-76, -158], [16, -142]]
    for (const [px, pz] of pp) PALM_SPOTS.push({ x: px, z: pz, s: 0.95 + rand() * 0.25 })
    // benches
    for (let k = 0; k < 4; k++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.16, 0.9), tankMat)
      const ang = k * Math.PI / 2 + Math.PI / 4
      b.position.set(cx + Math.cos(ang) * 13, 0.62, cz + Math.sin(ang) * 13)
      b.rotation.y = -ang
      b.castShadow = true; scene.add(freeze(b))
    }
    // low hedge ring
    for (let k = 0; k < 12; k++) {
      const ang = k / 12 * Math.PI * 2
      if (k === 0 || k === 3 || k === 6 || k === 9) continue
      const hx = cx + Math.cos(ang) * 40.5, hz = cz + Math.sin(ang) * 40.5
      const hedge = new THREE.Mesh(new THREE.BoxGeometry(6, 1.0, 1.6), new THREE.MeshStandardMaterial({ color: 0x2d5632, roughness: 1 }))
      hedge.position.set(hx, 0.67, hz); hedge.rotation.y = -ang + Math.PI / 2; hedge.castShadow = true
      scene.add(freeze(hedge))
    }
    // park lamps
    world.parkLightSpots = [[cx - 20, cz], [cx + 20, cz], [cx, cz - 20], [cx, cz + 20]]
  }

  // ------------------------------------------------------------------ Torre Salazar (final landmark)
  function buildTorre(block) {
    const baseY = 0.16
    const cx = 210, cz = 63
    const w = 52, d = 46
    const entry = { style: 'glass', base: '#2c2a3d', ...T.makeFacade({ style: 'glass', base: '#2c2a3d', trim: '#d3b37a', glass: '#183a4e', litRatio: 0.4, seed: 222 }) }
    // ensure textures tile
    entry.map.wrapS = entry.map.wrapT = THREE.RepeatWrapping
    entry.emissiveMap.wrapS = entry.emissiveMap.wrapT = THREE.RepeatWrapping
    const h1 = 104, h2 = 30, h3 = 14
    addBox(cx, baseY, cz, w, h1, d, entry)
    addBox(cx, baseY + h1, cz, 38, h2, 34, pickFacade('glass', 3), { collide: false })
    addBox(cx, baseY + h1 + h2, cz, 22, h3, 20, entry, { collide: false })
    const topY = baseY + h1 + h2 + h3
    // gold trim bands
    const gold = new THREE.MeshStandardMaterial({ color: 0xd8ae5c, roughness: 0.3, metalness: 0.9, envMapIntensity: 1.3 })
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.8, d + 0.8), gold); b1.position.set(cx, baseY + h1, cz); scene.add(freeze(b1))
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(38 + 0.7, 0.7, 34 + 0.7), gold); b2.position.set(cx, baseY + h1 + h2, cz); scene.add(freeze(b2))
    const b3 = new THREE.Mesh(new THREE.BoxGeometry(22.7, 0.6, 20.7), gold); b3.position.set(cx, topY, cz); scene.add(freeze(b3))
    // crown + spire
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(7, 9.5, 6, 8), darkMetal); crown.position.set(cx, topY + 3.3, cz); scene.add(freeze(crown))
    const spireH = 22
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.55, spireH, 8), gold); spire.position.set(cx, topY + 6 + spireH / 2, cz); scene.add(freeze(spire))
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), stripMat('#ff3b3b')); beacon.position.set(cx, topY + 6 + spireH, cz); scene.add(freeze(beacon))
    BEACONS.push(new THREE.Vector3(cx, topY + 6 + spireH, cz))
    // neon bands
    addStrip(cx, baseY + h1 + 0.7, cz + d / 2 + 0.5, w + 0.6, 0.22, 0.14, '#e8b85a')
    addStrip(cx, baseY + h1 + h2 + 0.6, cz + 17.3, 38.4, 0.22, 0.14, '#ff2d87')
    addStrip(cx, baseY + h1 + 0.7, cz - d / 2 - 0.5, w + 0.6, 0.22, 0.14, '#e8b85a')
    // facade neon strips corner
    for (const sx of [-1, 1]) {
      addStrip(cx + sx * (w / 2 + 0.12), baseY + h1 * 0.55, cz + d / 2 - 1, 0.2, h1 * 0.86, 0.2, '#ff2d87')
    }
    // entrance
    addShopfronts(cx, baseY, cz, w, d, ['S'], 1, '#e8b85a', h1)
    addSign('TORRE SALAZAR', { color: '#e8b85a', color2: '#fff1cf' }, 'S', cx, baseY + 6.4, cz + d / 2, 14)
    addSign('SALAZAR', { color: '#e8b85a', color2: '#ff2d87', vertical: true }, 'S', cx, baseY + 24, cz + d / 2 + 0.15, 2.8)
    addSign('SOL', { color: '#ff2d87', color2: '#ffcf6b', script: true }, 'S', cx, baseY + h1 + h2 * 0.55, cz + 17.2, 11)
    // plaza details: entry canopy, gold planters, twin flaming braziers
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(22, 0.5, 7), gold); canopy.position.set(cx, baseY + 5.0, cz + d / 2 + 3.4); canopy.castShadow = true; scene.add(freeze(canopy))
    for (const sx of [-10, 10]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 5, 10), gold); col.position.set(cx + sx, baseY + 2.5, cz + d / 2 + 6.2); scene.add(freeze(col))
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.8, 8), stripMat('#ff9a2e')); flame.position.set(cx + sx * 1.7, baseY + 2.0, cz + d / 2 + 13); scene.add(freeze(flame))
      const baseB = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 1.1, 10), darkMetal); baseB.position.set(cx + sx * 1.7, baseY + 0.55, cz + d / 2 + 13); scene.add(freeze(baseB))
      colliders.push({ minX: cx + sx * 1.7 - 0.8, maxX: cx + sx * 1.7 + 0.8, minZ: cz + d / 2 + 12.2, maxZ: cz + d / 2 + 13.8, height: 2, building: false })
      PALM_SPOTS.push({ x: cx + sx * 23, z: cz + d / 2 + 22, s: 1.15 })
    }
    // polished plaza inlay
    const plaza = new THREE.Mesh(new THREE.PlaneGeometry(68, 30), new THREE.MeshStandardMaterial({ color: 0x2b2233, roughness: 0.22, metalness: 0.55, envMapIntensity: 1.1 }))
    plaza.rotation.x = -Math.PI / 2; plaza.position.set(cx, 0.168, 114); plaza.receiveShadow = true; scene.add(freeze(plaza))
    return { cx, cz, w, d, topY }
  }

  // ------------------------------------------------------------------ city blocks
  const slabConcrete = T.makeConcrete(3, '#a69d90')
  const containerTex = makeContainerTex()
  const hotelMeta = []
  for (let bi = 0; bi < 6; bi++) {
    for (let bj = 0; bj < 6; bj++) {
      const x0 = GRID.X[bi], x1 = GRID.X[bi + 1], z0 = GRID.Z[bj], z1 = GRID.Z[bj + 1]
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2
      // sidewalk slab (104 x 104, top y=0.16)
      const stx = slabConcrete.clone(); stx.repeat.set(26, 26); stx.needsUpdate = true
      const slab = new THREE.Mesh(new THREE.BoxGeometry(104, 0.16, 104), new THREE.MeshStandardMaterial({ map: stx, roughness: 0.88, metalness: 0.03 }))
      slab.position.set(cx, 0.08, cz)
      slab.receiveShadow = true
      scene.add(freeze(slab))

      // special blocks
      if (bi === 2 && bj === 1) { buildPark(x0, z0, x1, z1); continue }
      if (bi === 4 && bj === 3) { buildTorre(); continue }
      if (bi === 5 && bj === 0) {
        buildWarehouse(330, -288, 84, 30, 13.5, 2, 'SALAZAR IMPORTS', ['S'])
        // container yard in front
        const cols = ['#b8402f', '#1e6f8a', '#d08a2f', '#2f7d5b', '#7a3b7a', '#b8402f']
        const cs = [[292, -242, 0], [301.2, -242, 0], [356, -242, 0], [368, -242, 0], [344, -232, Math.PI / 2], [320, -256, Math.PI / 2]]
        cs.forEach(([x, z, rot], k) => addContainer(x, z, 9.2, rot, cols[k % cols.length]))
        PALM_SPOTS.push({ x: 282, z: -226, s: 0.95 }, { x: 380, z: -310, s: 1.05 })
        continue
      }
      if (bi === 5 && bj === 1) {
        buildWarehouse(330, -152, 80, 62, 15.5, 1, 'PUERTO SOL CARGA', ['S', 'N'])
        PALM_SPOTS.push({ x: 282, z: -218 + 100, s: 1.0 })
        continue
      }
      if (bi === 4 && bj === 0) {
        buildWarehouse(210, -274, 86, 44, 14, 0, 'COLD STORAGE', ['S', 'N'])
        const cols = ['#1e6f8a', '#d08a2f', '#b8402f', '#2f7d5b']
        addContainer(165, -232, 8.8, 0, cols[0])
        addContainer(255, -232, 8.8, 0, cols[1])
        addContainer(176, -224, 8.8, Math.PI / 2, cols[2])
        addContainer(244, -224, 8.8, Math.PI / 2, cols[3])
        continue
      }
      if (bj === 5) {
        // beach hotel row: two hotels per block, pool terrace facing the beach
        for (let side = 0; side < 2; side++) {
          const idx = bi * 2 + side
          const hx = side === 0 ? x0 + 36 : x1 - 36
          const name = HOTEL_NAMES[idx]
          const accent = idx === 10 ? '#ff2d87' : hotelAccents[idx % hotelAccents.length]
          const hm = buildHotel(hx, 321, name, idx, accent)
          hotelMeta.push(hm)
        }
        // promenade-side palms
        PALM_SPOTS.push({ x: cx - 22, z: 383, s: 0.9 + rand() * 0.2, y: 0.16 }, { x: cx + 22, z: 383, s: 0.9 + rand() * 0.2, y: 0.16 })
        continue
      }

      // standard four-lot blocks
      let baseTheme = 'midtown'
      if (bi <= 1 && bj <= 1) baseTheme = 'coral'
      else if (bi <= 1) baseTheme = 'barrio'
      else if (bi >= 2 && bi <= 4 && bj >= 2 && bj <= 3) baseTheme = 'downtown'
      else if (bi === 5) baseTheme = 'neon'
      else if ((bi === 3 && bj === 0) || (bi === 4 && bj === 1)) baseTheme = 'industrial'

      const lots = []
      for (let li = 0; li < 2; li++) for (let lj = 0; lj < 2; lj++) {
        lots.push({ li, lj, lx: li === 0 ? x0 + 35.5 : x1 - 35.5, lz: lj === 0 ? z0 + 35.5 : z1 - 35.5 })
      }
      if (baseTheme === 'downtown') {
        const flags = lots.map(() => rand() < 0.66)
        flags[2] = true // south-west corner tower on every downtown block
        let tc = flags.filter(Boolean).length
        for (let k = 0; k < 4 && tc < 2; k++) if (!flags[k]) { flags[k] = true; tc++ }
        lots.forEach((lot, k) => {
          const idx = bi * 10 + bj * 3 + k
          if (flags[k]) buildTowerLot(lot.lx, lot.lz, lot.li, lot.lj, idx)
          else {
            addGenericMidrise(lot.lx, lot.lz, lot.li, lot.lj, idx)
          }
        })
      } else {
        lots.forEach((lot, k) => {
          const idx = bi * 17 + bj * 5 + k * 3 + 1
          buildGenericLot(lot.lx, lot.lz, lot.li, lot.lj, baseTheme, idx, baseTheme === 'industrial' && k === 0 ? { warehouse: true } : {})
        })
      }
      // a couple of sidewalk palms on the ring
      if (rand() < 0.7) PALM_SPOTS.push({ x: x0 + 10.4, z: z0 + 12, s: 0.8 + rand() * 0.25, y: 0.16 })
      if (rand() < 0.7) PALM_SPOTS.push({ x: x1 - 10.4, z: z1 - 12, s: 0.8 + rand() * 0.25, y: 0.16 })
    }
  }

  function addContainer(x, z, len, rot, color) {
    const mat = new THREE.MeshStandardMaterial({ map: containerTex, color, roughness: 0.52, metalness: 0.38, envMapIntensity: 0.65 })
    const m = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, len), mat)
    m.position.set(x, 0.16 + 1.3 + (rot === 0 ? 0 : 0), z)
    m.rotation.y = rot
    m.castShadow = true; m.receiveShadow = true
    scene.add(freeze(m))
    const hw = rot === 0 ? 1.3 : len / 2, hd = rot === 0 ? len / 2 : 1.3
    colliders.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd, height: 2.76, building: false })
  }
  // container texture (corrugated)
  function makeContainerTex() {
    const c = T.makeCanvas(128, 128), g = c.getContext('2d'), r = T.rng(55)
    g.fillStyle = '#c9c9c9'; g.fillRect(0, 0, 128, 128)
    for (let x = 0; x < 128; x += 8) {
      g.fillStyle = 'rgba(0,0,0,0.24)'; g.fillRect(x, 0, 3, 128)
      g.fillStyle = 'rgba(255,255,255,0.26)'; g.fillRect(x + 3, 0, 2, 128)
    }
    for (let i = 0; i < 40; i++) {
      g.fillStyle = `rgba(40,25,15,${0.05 + r() * 0.12})`
      g.fillRect(r() * 128, r() * 128, 5 + r() * 26, 2 + r() * 8)
    }
    g.strokeStyle = 'rgba(20,20,25,0.5)'; g.lineWidth = 5; g.strokeRect(2, 2, 124, 124)
    return T.toTexture(c)
  }

  function addGenericMidrise(cx, cz, li, lj, idx) {
    const w = 35 + rand() * 3, d = 34 + rand() * 4, h = 44 + rand() * 22
    const style = rand() < 0.55 ? 'deco' : 'brick'
    const entry = pickFacade(style, idx + 2)
    const baseY = 0.16
    addBox(cx, baseY, cz, w, h, d, entry)
    const topY = baseY + h
    addRooftop(cx, topY, cz, w, d, 'ac')
    const faces = outwardFaces(li, lj)
    const accent = ACCENTS[(idx + 2) % ACCENTS.length]
    addShopfronts(cx, baseY, cz, w, d, faces, idx % 5, accent, h)
    const sgn = pickSign('midtown', idx + 5)
    const f = faces[0]
    const p = f === 'E' ? [cx + w / 2, cz] : f === 'W' ? [cx - w / 2, cz] : f === 'S' ? [cx, cz + d / 2] : [cx, cz - d / 2]
    addSign(sgn.text, { color: sgn.color, color2: sgn.color2 }, f, p[0], baseY + 6.25, p[1], Math.min(9.4, faceLen(f, w, d) * 0.65))
    // roof neon band
    addStrip(cx, topY + 0.3, cz + d / 2 + 0.1, w * 0.9, 0.16, 0.1, sgn.color)
  }

  // ------------------------------------------------------------------ palm forest (instanced)
  function buildPalmGeometry() {
    const tr = colorGeo(new THREE.CylinderGeometry(0.15, 0.3, 6.4, 7, 5), '#7d5c3d')
    // subtle darker ring bands
    const p = tr.attributes.position, col = tr.attributes.color
    for (let i = 0; i < p.count; i++) {
      const band = Math.sin(p.getY(i) * 9.0) * 0.5 + 0.5
      const k = 0.72 + band * 0.35
      col.setXYZ(i, col.getX(i) * k, col.getY(i) * k, col.getZ(i) * k)
    }
    tr.translate(0, 3.2, 0)
    const fronds = 11, segs = 6
    const pos = [], colArr = [], idx = []
    const c1 = new THREE.Color('#265c2e'), c2 = new THREE.Color('#78b34a')
    for (let f = 0; f < fronds; f++) {
      const ang = (f / fronds) * Math.PI * 2 + (f % 2) * 0.2
      const len = 3.7 + ((f * 37) % 10) * 0.09
      const droop = 1.5 + ((f * 13) % 7) * 0.1
      const lift = 0.85 + ((f * 7) % 5) * 0.1
      const base = pos.length / 3
      for (let s = 0; s <= segs; s++) {
        const t = s / segs
        const rr = t * len
        const y = 6.32 + Math.sin(t * 1.45) * lift - t * t * droop
        const w = (0.5 * Math.sin(Math.PI * Math.min(1, t * 1.1 + 0.08)) + 0.04) * (1 - t * 0.3)
        const dx = Math.cos(ang) * rr, dz = Math.sin(ang) * rr
        const sx = -Math.sin(ang) * w, sz = Math.cos(ang) * w
        pos.push(dx - sx, y - w * 0.25, dz - sz, dx + sx, y - w * 0.25, dz + sz)
        const cc = c1.clone().lerp(c2, Math.min(1, t * 1.15 + 0.08))
        colArr.push(cc.r, cc.g, cc.b, cc.r, cc.g, cc.b)
        if (s < segs) {
          const a = base + s * 2
          idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
        }
      }
    }
    const fg = new THREE.BufferGeometry()
    fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    fg.setAttribute('color', new THREE.Float32BufferAttribute(colArr, 3))
    fg.setIndex(idx)
    fg.computeVertexNormals()
    return { trunk: tr, fronds: fg.toNonIndexed() }
  }

  const palmPts = PALM_SPOTS
  // beachfront promenade row
  for (let x = -352; x <= 442; x += 28.5) palmPts.push({ x: x + (rand() - 0.5) * 3, z: 426 + (rand() - 0.5) * 2, s: 0.85 + rand() * 0.35, y: 0.04 })
  // beach clusters
  for (let i = 0; i < 28; i++) {
    const x = -360 + rand() * 800, z = 442 + rand() * 76
    if (Math.abs(x - 300) < 16) continue
    palmPts.push({ x, z, s: 0.85 + rand() * 0.4, y: 0.04 })
  }
  // outer green belts
  for (let z = -360; z <= 390; z += 42) palmPts.push({ x: -364 + (rand() - 0.5) * 8, z, s: 0.95 + rand() * 0.4, y: 0.01 })
  for (let z = -360; z <= 390; z += 45) palmPts.push({ x: 424 + (rand() - 0.5) * 8, z, s: 0.95 + rand() * 0.4, y: 0.01 })
  for (let x = -330; x <= 400; x += 41) palmPts.push({ x, z: -362 + (rand() - 0.5) * 8, s: 0.95 + rand() * 0.4, y: 0.01 })
  const palmGeos = buildPalmGeometry()
  const palmTrunkMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 })
  const palmFrondMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0, side: THREE.DoubleSide })
  const trunkInst = new THREE.InstancedMesh(palmGeos.trunk, palmTrunkMat, palmPts.length)
  const frondInst = new THREE.InstancedMesh(palmGeos.fronds, palmFrondMat, palmPts.length)
  const dummy = new THREE.Object3D()
  palmPts.forEach((p, i) => {
    dummy.position.set(p.x, p.y ?? 0.14, p.z)
    dummy.rotation.set((rand() - 0.5) * 0.08, rand() * 6.28, (rand() - 0.5) * 0.08)
    const sc = p.s || 1
    dummy.scale.set(sc, sc * (0.92 + rand() * 0.2), sc)
    dummy.updateMatrix()
    trunkInst.setMatrixAt(i, dummy.matrix)
    frondInst.setMatrixAt(i, dummy.matrix)
  })
  trunkInst.castShadow = true; trunkInst.receiveShadow = true
  frondInst.castShadow = true
  trunkInst.frustumCulled = false; frondInst.frustumCulled = false
  scene.add(trunkInst, frondInst)
  world.palmCount = palmPts.length

  // ------------------------------------------------------------------ street lights (instanced + glow points)
  const poleGeo = mergeGeometries([
    colorGeo(new THREE.CylinderGeometry(0.085, 0.14, 6.9, 6), '#262835', mat4(0, 3.45, 0)),
    colorGeo(new THREE.CylinderGeometry(0.055, 0.065, 2.5, 6), '#262835', mat4(-1.2, 6.72, 0, 0, 0, Math.PI / 2)),
    colorGeo(new THREE.BoxGeometry(0.7, 0.16, 0.3), '#ffe9c4', mat4(-2.3, 6.6, 0)),
    colorGeo(new THREE.CylinderGeometry(0.22, 0.3, 0.5, 6), '#1d1f29', mat4(0, 0.25, 0)),
  ])
  const poleMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.6, envMapIntensity: 0.8 })
  const poles = []
  for (let i = 0; i < 7; i++) {
    for (let b = 0; b < 6; b++) {
      for (let k = 0; k < 2; k++) {
        const off = k === 0 ? 34 : 86
        const sx = ((i + b + k) % 2 === 0) ? 1 : -1
        poles.push({ x: GRID.X[i] + sx * 9.7, z: GRID.Z[b] + off, y: 0.16, rot: sx > 0 ? 0 : Math.PI })
        const sz = ((i + b + k + 1) % 2 === 0) ? 1 : -1
        poles.push({ x: GRID.X[b] + off, z: GRID.Z[i] + sz * 9.7, y: 0.16, rot: sz > 0 ? -Math.PI / 2 : Math.PI / 2 })
      }
    }
  }
  const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, poles.length)
  const lampPositions = []
  poles.forEach((p, i) => {
    dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(0, p.rot, 0); dummy.scale.setScalar(1); dummy.updateMatrix()
    poleInst.setMatrixAt(i, dummy.matrix)
    const dx = Math.cos(p.rot) * -2.3, dz = -Math.sin(p.rot) * -2.3
    lampPositions.push(p.x + dx, p.y + 6.55, p.z + dz)
    // small pool of light on pavement via additive sprite-like flat disc is skipped for perf
  })
  poleInst.castShadow = true
  poleInst.frustumCulled = false
  scene.add(poleInst)
  // park lamp glow points
  for (const [px, pz] of (world.parkLightSpots || [])) lampPositions.push(px + 3, 4.2, pz + 3)
  const lampGeo = new THREE.BufferGeometry()
  lampGeo.setAttribute('position', new THREE.Float32BufferAttribute(lampPositions, 3))
  const lampMat = new THREE.PointsMaterial({ map: world.glowTex, color: 0xffd49a, size: 2.9, sizeAttenuation: true, transparent: true, opacity: 0.72, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })
  const lamps = new THREE.Points(lampGeo, lampMat)
  lamps.frustumCulled = false
  scene.add(lamps)
  // red aircraft beacons glow
  if (BEACONS.length) {
    const bg = new THREE.BufferGeometry()
    bg.setAttribute('position', new THREE.Float32BufferAttribute(BEACONS.flatMap(v => [v.x, v.y, v.z]), 3))
    const bp = new THREE.Points(bg, new THREE.PointsMaterial({ map: world.glowTex, color: 0xff3648, size: 6.5, sizeAttenuation: true, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }))
    bp.frustumCulled = false
    scene.add(bp)
    world.beaconPoints = bp
  }

  // ------------------------------------------------------------------ beach umbrellas + lifeguard huts
  const umbGeo = mergeGeometries([
    colorGeo(new THREE.CylinderGeometry(0.045, 0.045, 2.5, 5), '#ffffff', mat4(0, 1.25, 0)),
    colorGeo(new THREE.ConeGeometry(1.9, 0.72, 10, 1, true), '#ffffff', mat4(0, 2.55, 0)),
  ])
  const umbMat = new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0.05, side: THREE.DoubleSide })
  const umbCols = ['#ff3d81', '#19b8ad', '#ffbf3f', '#7b4bd6', '#ff6b3d', '#e8e2d4', '#38a2ff']
  const umbrellas = []
  for (let i = 0; i < 30; i++) {
    const x = -350 + rand() * 790, z = 448 + rand() * 68
    if (Math.abs(x - 300) < 22 || Math.abs(x + 130) < 10 || Math.abs(x - 95) < 10 || Math.abs(x - 400) < 10) continue
    umbrellas.push({ x, z, rot: rand() * 6.28, s: 0.85 + rand() * 0.3, c: umbCols[Math.floor(rand() * umbCols.length)] })
  }
  const umbInst = new THREE.InstancedMesh(umbGeo, umbMat, umbrellas.length)
  umbrellas.forEach((u, i) => {
    dummy.position.set(u.x, 0.04, u.z); dummy.rotation.set(0, u.rot, 0); dummy.scale.setScalar(u.s); dummy.updateMatrix()
    umbInst.setMatrixAt(i, dummy.matrix)
    umbInst.setColorAt(i, new THREE.Color(u.c))
  })
  umbInst.castShadow = true; umbInst.frustumCulled = false
  scene.add(umbInst)
  // towels
  for (let i = 0; i < Math.min(14, umbrellas.length); i++) {
    const u = umbrellas[i]
    const t = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.03, 2.0), new THREE.MeshStandardMaterial({ color: umbCols[(i * 3 + 1) % umbCols.length], roughness: 0.95 }))
    t.position.set(u.x + 1.2, 0.055, u.z + 0.5); t.rotation.y = u.rot; scene.add(freeze(t))
  }
  function addLifeguard(x, z, color) {
    const g = new THREE.Group()
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.75 })
    const white = new THREE.MeshStandardMaterial({ color: 0xf4ead8, roughness: 0.8 })
    const legGeo = new THREE.BoxGeometry(0.22, 2.1, 0.22)
    for (const [lx, lz] of [[-1.7, -1.3], [1.7, -1.3], [-1.7, 1.3], [1.7, 1.3]]) {
      const leg = new THREE.Mesh(legGeo, white); leg.position.set(lx, 1.05, lz); leg.castShadow = true; g.add(leg)
    }
    const deck = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.24, 3.6), white); deck.position.set(0, 2.16, 0); deck.castShadow = true; g.add(deck)
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.3, 2.7), mat); cabin.position.set(0, 3.43, -0.2); cabin.castShadow = true; g.add(cabin)
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.0, 1.5, 4), new THREE.MeshStandardMaterial({ color: '#fff2df', roughness: 0.7 }))
    roof.position.set(0, 5.3, -0.2); roof.rotation.y = Math.PI / 4; roof.castShadow = true; g.add(roof)
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 5.2), white); ramp.position.set(0, 1.5, 3.7); ramp.rotation.x = 0.62; ramp.castShadow = true; g.add(ramp)
    const strip = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.22, 2.8), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff4f93').multiplyScalar(1.7), toneMapped: false }))
    strip.position.set(0, 2.36, -0.2); g.add(strip)
    g.position.set(x, 0.04, z); g.rotation.y = Math.atan2(-x, -z) * 0.08
    g.traverse(o => { if (o.isMesh) freeze(o) })
    scene.add(g)
    colliders.push({ minX: x - 2.4, maxX: x + 2.4, minZ: z - 2.2, maxZ: z + 2.2, height: 3, building: false })
  }
  addLifeguard(-130, 486, '#ff6f9f')
  addLifeguard(95, 492, '#5fd3c4')
  addLifeguard(410, 480, '#ffc857')

  // ------------------------------------------------------------------ billboards
  const billboardDefs = [
    { text: 'SOL 98.6 FM', sub: 'THE SOUND OF SUMMER', pal: 0, x: 210, y: 14.16 + 2.2 + 4.5, z: -251.4, groundTop: 14.16 },
    { text: 'PUERTO SOL', sub: 'LIVE IN COLOR', pal: 1, x: 330, y: 15.66 + 2.2 + 4.5, z: -120.4, groundTop: 15.66 },
    { text: 'VORTEX GT', sub: 'FEEL THE HEAT', pal: 2, x: 114, y: hotelMeta[4].topY + 2.2 + 4.5, z: 350.6, groundTop: hotelMeta[4].topY },
  ]
  for (const b of billboardDefs) {
    const tex = T.makeBillboard(b.text, b.sub, b.pal)
    const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, fog: true })
    mat.color.setRGB(1.18, 1.18, 1.18)
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), mat)
    plane.position.set(b.x, b.y, b.z)
    scene.add(freeze(plane))
    const back = new THREE.Mesh(new THREE.BoxGeometry(18.3, 9.3, 0.3), darkMetal)
    back.position.set(b.x, b.y, b.z - 0.2); scene.add(freeze(back))
    for (const sx of [-6, 6]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.35, b.y - 4.5 - b.groundTop + 4, 0.35), darkMetal)
      leg.position.set(b.x + sx, (b.groundTop + b.y - 4.5) / 2, b.z - 0.7); scene.add(freeze(leg))
    }
  }

  // ------------------------------------------------------------------ pier & ferris wheel
  const pierMat = new THREE.MeshStandardMaterial({ map: T.makeConcrete(21, '#9b8169'), roughness: 0.85 })
  const pier = new THREE.Mesh(new THREE.BoxGeometry(24, 0.7, 176), pierMat)
  pier.position.set(300, 2.5, 548 + 88)
  pier.castShadow = true; pier.receiveShadow = true
  scene.add(freeze(pier))
  const pileGeo = new THREE.CylinderGeometry(0.45, 0.55, 5.5, 8)
  const pileMat = new THREE.MeshStandardMaterial({ color: 0x4a3a32, roughness: 0.9 })
  const piles = []
  for (let z = 556; z <= 716; z += 16) for (const x of [289, 311]) piles.push([x, z])
  const pileInst = new THREE.InstancedMesh(pileGeo, pileMat, piles.length)
  piles.forEach((p, i) => pileInst.setMatrixAt(i, mat4(p[0], 0.2, p[1])))
  pileInst.frustumCulled = false; scene.add(pileInst)
  const railMatP = new THREE.MeshStandardMaterial({ color: 0xe7dac7, roughness: 0.6, metalness: 0.2 })
  for (const x of [288.4, 311.6]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.18, 170), railMatP); rail.position.set(x, 3.95, 635); scene.add(freeze(rail))
    const mid = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 170), railMatP); mid.position.set(x, 3.45, 635); scene.add(freeze(mid))
  }
  // pier lamps glow
  const pierLampPos = []
  for (let z = 560; z <= 706; z += 24) for (const x of [286.8, 313.2]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.2, 6), darkMetal); post.position.set(x, 4.3, z); scene.add(freeze(post))
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), stripMat('#ffd18a')); bulb.position.set(x, 5.95, z); scene.add(freeze(bulb))
    pierLampPos.push(x, 5.95, z)
  }
  const plGeo = new THREE.BufferGeometry(); plGeo.setAttribute('position', new THREE.Float32BufferAttribute(pierLampPos, 3))
  scene.add(new THREE.Points(plGeo, new THREE.PointsMaterial({ map: world.glowTex, color: 0xffd18a, size: 2.6, sizeAttenuation: true, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })))

  // Ferris wheel
  const wheelYaw = Math.atan2(150 - 300, 440 - 650)
  const wheelGroup = new THREE.Group()
  wheelGroup.position.set(300, 24.4, 648)
  wheelGroup.rotation.y = wheelYaw
  const wheelPivot = new THREE.Group()
  wheelGroup.add(wheelPivot)
  const wheelR = 17.5
  const steel = new THREE.MeshStandardMaterial({ color: 0xd9dce8, roughness: 0.36, metalness: 0.72, envMapIntensity: 1.0 })
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(wheelR, 0.4, 10, 64), steel); wheelPivot.add(outerRing)
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(wheelR * 0.76, 0.2, 8, 48), stripMat('#ff2d87')); wheelPivot.add(innerRing)
  const spokeGeos = []
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2
    const m = mat4(Math.cos(a) * wheelR / 2, Math.sin(a) * wheelR / 2, 0, 0, 0, a - Math.PI / 2)
    spokeGeos.push(colorGeo(new THREE.CylinderGeometry(0.07, 0.07, wheelR, 5), '#e6e9f2', m))
  }
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2 + 0.2
    const rm = wheelR * 0.88
    const m = mat4(Math.cos(a) * rm / 2, Math.sin(a) * rm / 2, 0, 0, 0, a - Math.PI / 2)
    spokeGeos.push(colorGeo(new THREE.CylinderGeometry(0.05, 0.05, rm, 5), '#ffd7a0', m))
  }
  wheelPivot.add(new THREE.Mesh(mergeGeometries(spokeGeos), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.65 })))
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 2.1, 16), new THREE.MeshStandardMaterial({ color: 0xe8b85a, roughness: 0.3, metalness: 0.85 }))
  hub.rotation.x = Math.PI / 2; wheelPivot.add(hub)
  // wheel bulbs
  const wlPos = [], wlCol = []
  const bulbCols = ['#ff2d87', '#22e3ff', '#ffd23f', '#ff7a2e', '#b68cff']
  const bulbC = bulbCols.map(c => new THREE.Color(c))
  for (let ring = 0; ring < 2; ring++) {
    const n = ring === 0 ? 40 : 28, rr = ring === 0 ? wheelR + 0.45 : wheelR * 0.76
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2
      wlPos.push(Math.cos(a) * rr, Math.sin(a) * rr, 0.6)
      const c = bulbC[(i + ring * 2) % bulbC.length]
      wlCol.push(c.r * 1.8, c.g * 1.8, c.b * 1.8)
    }
  }
  const wlGeo = new THREE.BufferGeometry()
  wlGeo.setAttribute('position', new THREE.Float32BufferAttribute(wlPos, 3))
  wlGeo.setAttribute('color', new THREE.Float32BufferAttribute(wlCol, 3))
  wheelPivot.add(new THREE.Points(wlGeo, new THREE.PointsMaterial({ map: world.glowTex, size: 2.7, vertexColors: true, sizeAttenuation: true, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })))
  // gondolas
  const gondolas = []
  const gCols = ['#ff5f9e', '#26d6cf', '#ffd257', '#ff8c42', '#a685ff', '#7de08b']
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2 + 0.13
    const g = new THREE.Group()
    g.position.set(Math.cos(a) * wheelR, Math.sin(a) * wheelR, 0)
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.9, 2.1), new THREE.MeshStandardMaterial({ color: gCols[i % gCols.length], roughness: 0.42, metalness: 0.25, envMapIntensity: 0.8 }))
    body.position.y = -1.7; g.add(body)
    const top = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.1, 4), steel); top.position.y = -0.3; top.rotation.y = Math.PI / 4; g.add(top)
    const light = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.22, 2.2), stripMat(gCols[i % gCols.length])); light.position.y = -1.25; g.add(light)
    wheelPivot.add(g); gondolas.push(g)
  }
  // support frame (static within yawed group)
  for (const zz of [-1.7, 1.7]) {
    for (const sx of [-1, 1]) {
      const p1 = new THREE.Vector3(sx * 11, -21.4, zz), p2 = new THREE.Vector3(0, 0, zz)
      const len = p1.distanceTo(p2)
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.75, len, 0.75), steel)
      beam.position.copy(p1).add(p2).multiplyScalar(0.5)
      beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize())
      wheelGroup.add(freeze(beam))
    }
    const cross = new THREE.Mesh(new THREE.BoxGeometry(16, 0.5, 0.5), steel); cross.position.set(0, -13.5, zz); wheelGroup.add(freeze(cross))
  }
  scene.add(wheelGroup)
  world.ferris = { group: wheelGroup, pivot: wheelPivot, gondolas }
  // pier sign arch
  addSign('MUELLE SOL', { color: '#22e3ff', color2: '#ff2d87', script: false }, 'S', 300, 8.2, 541, 12)

  // ------------------------------------------------------------------ colliders for the world edge
  colliders.push(
    { minX: -1200, maxX: BOUNDS.minX, minZ: -1500, maxZ: 1500, height: 20, wall: true },
    { minX: BOUNDS.maxX, maxX: 1600, minZ: -1500, maxZ: 1500, height: 20, wall: true },
    { minX: -1500, maxX: 1800, minZ: -1500, maxZ: BOUNDS.minZ, height: 20, wall: true },
    { minX: -1500, maxX: 1800, minZ: BOUNDS.maxZ, maxZ: 1500, height: 20, wall: true },
  )

  // ------------------------------------------------------------------ runtime
  const _focus = new THREE.Vector3()
  let tAcc = 0
  world.update = (dt, t, focus) => {
    tAcc = t
    world.skyUniforms.uTime.value = t
    world.waterNormal.offset.set(t * 0.011, t * 0.007)
    wheelPivot.rotation.z -= dt * 0.11
    for (const g of gondolas) g.rotation.z = -wheelPivot.rotation.z
    if (focus) {
      _focus.copy(focus)
      world.sun.position.set(_focus.x + SUN_DIR.x * 230, _focus.y + SUN_DIR.y * 230, _focus.z + SUN_DIR.z * 230)
      world.sun.target.position.copy(_focus)
      world.sun.target.updateMatrixWorld()
    }
    // gentle neon shimmer
    const sh = 0.94 + 0.06 * Math.sin(t * 7.3)
    for (let i = 0; i < windowMats.length; i += 9) windowMats[i].emissiveIntensity = windowMats[i].userData.base ? windowMats[i].userData.base * (0.92 + 0.08 * Math.sin(t * 1.7 + i)) : windowMats[i].emissiveIntensity
  }
  for (const m of windowMats) m.userData.base = m.emissiveIntensity
  world.neonMats = neonMats
  world.hotels = hotelMeta
  return world
}
