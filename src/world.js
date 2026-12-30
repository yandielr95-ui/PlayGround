import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from './textures.js'
import { buildCity } from './city.js'

export const GRID = {
  X: [-330, -210, -90, 30, 150, 270, 390],
  Z: [-330, -210, -90, 30, 150, 270, 390],
  HALF: 8,
}
export const BOUNDS = { minX: -388, maxX: 448, minZ: -386, maxZ: 524 }
export const LOCATIONS = {
  start: { player: [-99.6, 92.2], car: [-96.4, 96.0], yaw: 0 },
  garage: { x: 36, z: 82 },
  flamingo: { car: [310, 384.2], yaw: Math.PI / 2, marker: [310, 386.5] },
  lockup: { x: 350, z: -323 },
  park: { x: -52, z: -137 },
  briefcase: { x: -41, z: -140 },
  torre: { x: 210, z: 126 },
}
export const PARK_CENTER = { x: -30, z: -150 }
export const TORRE_BLOCK = { x0: 150, z0: 30 }

export const SUN_DIR = new THREE.Vector3(-0.38, 0.4, 0.83).normalize()
const SUN_VISUAL = new THREE.Vector3(-0.42, 0.085, 0.9).normalize()

function freeze(o) {
  o.updateMatrix()
  o.matrixAutoUpdate = false
  return o
}

function colorGeo(geo, color, matrix = null) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone()
  if (matrix) g.applyMatrix4(matrix)
  const col = new THREE.Color(color)
  const n = g.attributes.position.count
  const arr = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3))
  return g
}

const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1)
function mat4(x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _e.set(rx, ry, rz); _q.setFromEuler(_e); _v.set(x, y, z); _s.set(sx, sy, sz)
  return new THREE.Matrix4().compose(_v, _q, _s)
}

const SKY_VERT = /* glsl */`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`

const SKY_FRAG = /* glsl */`
precision highp float;
varying vec3 vDir;
uniform float uTime;
uniform vec3 uSunDir, uTop, uUpper, uHorizon, uSunColor, uGround;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.3, 9.1); a *= 0.5; }
  return v;
}
void main() {
  vec3 dir = normalize(vDir);
  float h = clamp(dir.y, 0.0, 1.0);
  vec3 col = mix(uHorizon, uUpper, smoothstep(0.0, 0.24, h));
  col = mix(col, uTop, smoothstep(0.16, 0.72, h));
  // warm afterglow around the horizon
  float sd = max(dot(dir, uSunDir), 0.0);
  col += vec3(1.0, 0.38, 0.22) * pow(sd, 3.0) * 0.28;
  col += uSunColor * pow(sd, 22.0) * 0.55;
  // clouds on a projected plane
  vec2 cp = dir.xz / (dir.y + 0.16) * 1.15 + vec2(uTime * 0.006, 0.0);
  float n = fbm(cp * 1.2);
  float n2 = fbm(cp * 2.8 + 11.0);
  float cld = smoothstep(0.46, 0.78, n + n2 * 0.22);
  cld *= smoothstep(0.015, 0.16, dir.y) * smoothstep(0.85, 0.3, dir.y);
  vec3 cLit = mix(vec3(0.96, 0.42, 0.36), vec3(1.0, 0.72, 0.42), pow(sd, 1.6));
  vec3 cShade = mix(vec3(0.26, 0.14, 0.42), vec3(0.95, 0.42, 0.52), pow(sd, 2.0));
  vec3 cCol = mix(cShade, cLit, smoothstep(0.35, 0.95, n2) * 0.8 + 0.1);
  col = mix(col, cCol, cld * 0.78);
  // sun disc (soft edges)
  float disc = smoothstep(0.99962, 0.99982, sd);
  col = mix(col, vec3(1.0, 0.93, 0.74) * 2.2, disc);
  // horizon haze
  col = mix(col, uHorizon * 1.05, smoothstep(0.12, 0.0, dir.y) * 0.65);
  if (dir.y < 0.0) col = mix(uHorizon * 0.55, uGround, clamp(-dir.y * 5.0, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

export function buildWorld(scene, renderer, opts = {}) {
  const rand = T.rng(1986)
  const colliders = []
  const windowMats = []
  const quality = opts.quality || 'high'
  const world = { colliders, windowMats, parkPools: [], bounds: BOUNDS, palmCount: 0, quality }
  T.setAnisotropy(renderer.capabilities.getMaxAnisotropy())

  // ------------------------------------------------------------------ sky
  const skyUniforms = {
    uTime: { value: 0 },
    uSunDir: { value: SUN_VISUAL.clone() },
    uTop: { value: new THREE.Color('#140b38') },
    uUpper: { value: new THREE.Color('#6d2a86') },
    uHorizon: { value: new THREE.Color('#ff8a52') },
    uSunColor: { value: new THREE.Color('#ffd08a') },
    uGround: { value: new THREE.Color('#1b1e33') },
  }
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG,
    side: THREE.BackSide, depthWrite: false, fog: false,
  })
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), skyMat)
  sky.frustumCulled = false
  sky.renderOrder = -10
  sky.scale.setScalar(1800)
  scene.add(sky)
  world.sky = sky
  world.skyUniforms = skyUniforms

  // environment reflections: render sky into PMREM
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envScene = new THREE.Scene()
  const envSkyMat = new THREE.ShaderMaterial({ uniforms: skyUniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false })
  const envSky = new THREE.Mesh(new THREE.SphereGeometry(50, 24, 16), envSkyMat)
  envScene.add(envSky)
  const sunBall = new THREE.Mesh(new THREE.SphereGeometry(2.5, 12, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 4.4, 2.6) }))
  sunBall.position.copy(SUN_VISUAL).multiplyScalar(42)
  envScene.add(sunBall)
  const envRT = pmrem.fromScene(envScene, 0.02, 0.1, 200)
  scene.environment = envRT.texture
  scene.environmentIntensity = 0.8
  pmrem.dispose()

  scene.fog = new THREE.FogExp2(0xdd8a70, 0.00075)
  scene.background = new THREE.Color('#1a1235')

  // ------------------------------------------------------------------ lights
  const hemi = new THREE.HemisphereLight(0xb28cff, 0x33201e, 0.62)
  scene.add(hemi)
  const sun = new THREE.DirectionalLight(0xffb478, 2.85)
  sun.position.copy(SUN_DIR).multiplyScalar(240)
  sun.castShadow = quality !== 'low'
  const shadowSize = quality === 'high' ? 2048 : 1024
  sun.shadow.mapSize.set(shadowSize, shadowSize)
  sun.shadow.camera.length = 800
  sun.shadow.camera.left = -95; sun.shadow.camera.right = 95
  sun.shadow.camera.top = 95; sun.shadow.camera.bottom = -95
  sun.shadow.camera.near = 10; sun.shadow.camera.far = 420
  sun.shadow.bias = -0.0004
  sun.shadow.normalBias = 0.06
  scene.add(sun); scene.add(sun.target)
  const fill = new THREE.DirectionalLight(0x5d7bff, 0.4)
  fill.position.set(80, 60, -120)
  scene.add(fill)
  world.sun = sun; world.hemi = hemi; world.fill = fill

  // ------------------------------------------------------------------ shared materials & textures
  const asphaltTex = T.makeAsphaltPlain(2)
  const roadTexA = T.makeRoadTexture(1)
  const roadTexB = T.makeRoadTexture(2)
  const roofTex = T.makeRoofTexture()
  const glowTex = T.makeGlowTexture(0.08)
  const radialAlpha = T.makeRadialAlpha()
  world.fx = { glowTex, radialAlpha }

  const roadMatBase = new THREE.MeshStandardMaterial({ map: null, roughness: 0.42, metalness: 0.22, envMapIntensity: 0.75 })
  function roadMat(along) {
    const tx = (along === 'z' ? roadTexA : roadTexB).clone()
    tx.repeat.set(1, 736 / 32)
    tx.offset.set(along === 'z' ? 0 : 0.37, along === 'z' ? 0.11 : 0.61)
    tx.needsUpdate = true
    return new THREE.MeshStandardMaterial({ map: tx, roughness: 0.4, metalness: 0.25, envMapIntensity: 0.85, color: 0xffffff })
  }
  const interMat = new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.46, metalness: 0.2, envMapIntensity: 0.7, color: 0xdfe2ea })
  const walkBaseMat = new THREE.MeshStandardMaterial({ color: 0x9d958a, roughness: 0.9, metalness: 0.02 })

  // ------------------------------------------------------------------ roads & intersections
  const roadPlane = new THREE.PlaneGeometry(1, 1)
  const gridMin = GRID.X[0], gridMax = GRID.X[6]
  const roadLen = gridMax - gridMin + GRID.HALF * 2
  const roadCenter = (gridMin + gridMax) / 2
  const roadGroup = new THREE.Group()
  for (let i = 0; i < 7; i++) {
    const mx = new THREE.Mesh(roadPlane, roadMat('z'))
    mx.scale.set(16, roadLen, 1)
    mx.rotation.x = -Math.PI / 2
    mx.position.set(GRID.X[i], 0.02, roadCenter)
    mx.receiveShadow = true
    roadGroup.add(freeze(mx))
    const mz = new THREE.Mesh(roadPlane, roadMat('x'))
    mz.scale.set(16, roadLen, 1)
    mz.rotation.order = 'YXZ'
    mz.rotation.y = Math.PI / 2
    mz.rotation.x = -Math.PI / 2
    mz.position.set(roadCenter, 0.021, GRID.Z[i])
    mz.receiveShadow = true
    roadGroup.add(freeze(mz))
  }
  scene.add(roadGroup)

  // intersections
  const interGeo = new THREE.PlaneGeometry(16.05, 16.05)
  interGeo.rotateX(-Math.PI / 2)
  const interMesh = new THREE.InstancedMesh(interGeo, interMat, 49)
  let ii = 0
  for (let a = 0; a < 7; a++) for (let b = 0; b < 7; b++) {
    interMesh.setMatrixAt(ii++, mat4(GRID.X[a], 0.035, GRID.Z[b]))
  }
  interMesh.receiveShadow = true
  interMesh.frustumCulled = false
  scene.add(interMesh)

  // crosswalks
  const stripeGeo = new THREE.PlaneGeometry(0.55, 3.1)
  stripeGeo.rotateX(-Math.PI / 2)
  const stripes = []
  for (let a = 0; a < 7; a++) for (let b = 0; b < 7; b++) {
    const cx = GRID.X[a], cz = GRID.Z[b]
    for (let s = 0; s < 8; s++) {
      const off = -6.3 + s * 1.8
      stripes.push([cx + off, cz - GRID.HALF - 2.3, 0])
      stripes.push([cx + off, cz + GRID.HALF + 2.3, 0])
      stripes.push([cx - GRID.HALF - 2.3, cz + off, Math.PI / 2])
      stripes.push([cx + GRID.HALF + 2.3, cz + off, Math.PI / 2])
    }
  }
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xded9c8, roughness: 0.62, metalness: 0.05, transparent: true, opacity: 0.72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })
  const stripeMesh = new THREE.InstancedMesh(stripeGeo, stripeMat, stripes.length)
  stripes.forEach((s, k) => stripeMesh.setMatrixAt(k, mat4(s[0], 0.055, s[1], 0, s[2], 0)))
  stripeMesh.frustumCulled = false
  stripeMesh.receiveShadow = true
  scene.add(stripeMesh)

  // puddles (wet sunset streets)
  const puddleMat = new THREE.MeshStandardMaterial({
    color: 0x0d1626, roughness: 0.035, metalness: 0.82, envMapIntensity: 2.2,
    alphaMap: radialAlpha, transparent: true, opacity: 0.62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3,
  })
  const puddleGeo = new THREE.CircleGeometry(1, 24)
  puddleGeo.rotateX(-Math.PI / 2)
  const puddles = []
  for (let i = 0; i < 46; i++) {
    const vertical = rand() < 0.5
    const road = GRID.X[Math.floor(rand() * 7)]; const along = -310 + rand() * 680
    const lat = (rand() - 0.5) * 11
    const x = vertical ? road + lat : along
    const z = vertical ? along : GRID.X[Math.floor(rand() * 7)] + lat
    puddles.push({ x, z, sx: 1.2 + rand() * 2.6, sz: 0.6 + rand() * 1.3, rot: rand() * 6.28 })
  }
  const puddleMesh = new THREE.InstancedMesh(puddleGeo, puddleMat, puddles.length)
  puddles.forEach((p, i) => {
    _e.set(0, p.rot, 0); _q.setFromEuler(_e); _v.set(p.x, 0.062, p.z); _s.set(p.sx, 1, p.sz)
    puddleMesh.setMatrixAt(i, new THREE.Matrix4().compose(_v, _q, _s))
  })
  puddleMesh.frustumCulled = false
  scene.add(puddleMesh)

  // ------------------------------------------------------------------ land, beach, promenade, ocean
  const landMat = new THREE.MeshStandardMaterial({ color: 0x3c4636, roughness: 1 })
  const land = new THREE.Mesh(new THREE.BoxGeometry(930, 0.3, 990), landMat)
  land.position.set(30, -0.16, 55)
  land.receiveShadow = true
  scene.add(freeze(land))

  // outer grass strips around city
  const outerGrassTex = T.makeGrassTexture()
  outerGrassTex.repeat.set(8, 8)
  const outerGrass = new THREE.Mesh(new THREE.PlaneGeometry(920, 860), new THREE.MeshStandardMaterial({ map: outerGrassTex, roughness: 1 }))
  outerGrass.rotation.x = -Math.PI / 2
  outerGrass.position.set(30, 0.001, -40)
  outerGrass.receiveShadow = true
  scene.add(freeze(outerGrass))

  // Beach sand
  const sandTex = T.makeSandTexture()
  const sandMat = new THREE.MeshStandardMaterial({ map: sandTex, roughness: 0.92, metalness: 0.02 })
  const sand = new THREE.Mesh(new THREE.PlaneGeometry(940, 136), sandMat)
  sand.rotation.x = -Math.PI / 2
  sand.position.set(30, 0.03, 484)
  sand.receiveShadow = true
  scene.add(freeze(sand))
  // darker wet sand strip by the surf
  const wetSand = new THREE.Mesh(new THREE.PlaneGeometry(940, 16), new THREE.MeshStandardMaterial({ color: 0x8b6548, roughness: 0.28, metalness: 0.25, envMapIntensity: 1.1, transparent: true, opacity: 0.75 }))
  wetSand.rotation.x = -Math.PI / 2
  wetSand.position.set(30, 0.038, 543)
  scene.add(freeze(wetSand))

  // Promenade
  const promTex = T.makeConcrete(7, '#b3a08e')
  promTex.repeat.set(120, 3)
  const promenade = new THREE.Mesh(new THREE.BoxGeometry(940, 0.14, 22), new THREE.MeshStandardMaterial({ map: promTex, roughness: 0.85 }))
  promenade.position.set(30, 0.07, 409)
  promenade.receiveShadow = true
  scene.add(freeze(promenade))
  // low sea wall / railing along beach
  const railMat = new THREE.MeshStandardMaterial({ color: 0xd7c9b8, roughness: 0.6 })
  const seaWall = new THREE.Mesh(new THREE.BoxGeometry(940, 0.55, 0.5), railMat)
  seaWall.position.set(30, 0.28, 420.3)
  seaWall.castShadow = true; seaWall.receiveShadow = true
  scene.add(freeze(seaWall))

  // Ocean
  const waterNormal = T.makeWaterNormal()
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x0b3f56, roughness: 0.075, metalness: 0.42, normalMap: waterNormal,
    normalScale: new THREE.Vector2(0.62, 0.62), envMapIntensity: 1.55,
  })
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(3400, 1500, 1, 1), waterMat)
  ocean.rotation.x = -Math.PI / 2
  ocean.position.set(30, 0.0, 552 + 750)
  scene.add(freeze(ocean))
  // surrounding lower ocean
  const waterMat2 = waterMat.clone(); waterMat2.normalMap = waterNormal.clone(); waterMat2.normalMap.repeat.set(160, 160); waterMat2.normalMap.needsUpdate = true
  const ocean2 = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), waterMat2)
  ocean2.rotation.x = -Math.PI / 2
  ocean2.position.set(30, -0.12, 55)
  scene.add(freeze(ocean2))
  // foam line
  const foamMat = new THREE.MeshBasicMaterial({ color: 0xffe8d4, transparent: true, opacity: 0.35, depthWrite: false })
  const foam = new THREE.Mesh(new THREE.PlaneGeometry(940, 1.6), foamMat)
  foam.rotation.x = -Math.PI / 2
  foam.position.set(30, 0.045, 548.5)
  scene.add(foam)
  world.waterNormal = waterNormal
  world.waterMat = waterMat

  world.roadPlane = roadPlane
  world.roadMatBase = roadMatBase
  world.walkBaseMat = walkBaseMat
  world.roofTex = roofTex
  world.glowTex = glowTex
  world.rand = rand
  world.T = T
  world.freeze = freeze
  world.mat4 = mat4
  world.colorGeo = colorGeo
  scene.add(sky)
  return buildCity(world, scene)
}
