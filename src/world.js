import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { glowTexture, mulberry32, TAU } from './util.js';

export const WORLD = {
  ROADS: [-144, -96, -48, 0, 48, 96, 144],
  BLOCKS: [-168, -120, -72, -24, 24, 72, 120, 168],
  HALF: 214, CITY: 186, ROAD_HALF: 5.5,
  SPAWN: new THREE.Vector3(72, 42, 72),
  TOWER: { x: 24, z: 24, h: 78 },
  SUN_DIR: new THREE.Vector3(-0.69, 0.105, -0.70).normalize(),
};

const FACADE_STYLES = {
  coral:   { type: 'deco', wall: '#d9776f', trim: '#ffe0c8', glass: '#1d2942', lit: ['#ffd486', '#ffb15e', '#ff9d7a'], ratio: 0.44, roof: '#6f4c6e', emissive: 0.95, metal: 0.08, rough: 0.72 },
  cream:   { type: 'deco', wall: '#e6c39a', trim: '#fff0d8', glass: '#1b2a45', lit: ['#ffd88b', '#ffe7b0', '#8fe8ff'], ratio: 0.42, roof: '#6f4c6e', emissive: 0.95, metal: 0.08, rough: 0.75 },
  mint:    { type: 'deco', wall: '#7fc4b4', trim: '#e7fff5', glass: '#12263b', lit: ['#9ff4ff', '#ffe09a', '#c7fff2'], ratio: 0.46, roof: '#4a4768', emissive: 1.0, metal: 0.08, rough: 0.7 },
  pink:    { type: 'deco', wall: '#e59ab1', trim: '#ffe6ee', glass: '#1d2245', lit: ['#ffd6a0', '#ff9fd0', '#9df2ff'], ratio: 0.45, roof: '#6f4c6e', emissive: 1.0, metal: 0.08, rough: 0.7 },
  lavender:{ type: 'deco', wall: '#a99bd8', trim: '#f1e8ff', glass: '#151d3d', lit: ['#ffd898', '#b8a6ff', '#8ef1ff'], ratio: 0.43, roof: '#5a4976', emissive: 1.0, metal: 0.1, rough: 0.7 },
  glassTeal:{ type: 'glass', wall: '#123f52', trim: '#2c6f80', glass: '#0d4a63', lit: ['#7ff0ff', '#d8fbff', '#ffd28c', '#ff7ec8'], ratio: 0.3, roof: '#252b4a', emissive: 1.15, metal: 0.55, rough: 0.25 },
  glassViolet:{ type: 'glass', wall: '#241a4d', trim: '#4d3a86', glass: '#2a1d63', lit: ['#ff7ec8', '#a98bff', '#7fe9ff', '#ffe2a0'], ratio: 0.32, roof: '#1e1d3a', emissive: 1.15, metal: 0.55, rough: 0.25 },
};

function makeFacadeTextures(key) {
  const s = FACADE_STYLES[key];
  const S = 512, N = 4, cell = S / N;
  const rng = mulberry32(key.length * 7919 + key.charCodeAt(0) * 131);
  const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  const e = document.createElement('canvas'); e.width = e.height = S;
  const eg = e.getContext('2d');
  eg.fillStyle = '#000'; eg.fillRect(0, 0, S, S);
  g.fillStyle = s.wall; g.fillRect(0, 0, S, S);
  // subtle stucco / panel variation
  for (let i = 0; i < 1400; i++) {
    const x = rng() * S, y = rng() * S;
    g.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.045)';
    g.fillRect(x, y, 2 + rng() * 14, 1);
  }
  for (let r = 0; r < N; r++) {
    for (let col = 0; col < N; col++) {
      const x = col * cell, y = r * cell;
      const lit = rng() < s.ratio;
      const lc = s.lit[Math.floor(rng() * s.lit.length)];
      if (s.type === 'deco') {
        // cornice band
        g.fillStyle = s.trim; g.globalAlpha = 0.55; g.fillRect(x, y + 4, cell, 5); g.globalAlpha = 1;
        const wx = x + 26, wy = y + 28, ww = cell - 52, wh = cell - 58;
        g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(wx - 5, wy - 5, ww + 10, wh + 10);
        g.fillStyle = s.trim; g.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
        const gg = g.createLinearGradient(0, wy, 0, wy + wh);
        if (lit) { gg.addColorStop(0, lc); gg.addColorStop(1, '#ffb469'); }
        else { gg.addColorStop(0, '#41537a'); gg.addColorStop(0.45, s.glass); gg.addColorStop(1, '#0a1024'); }
        g.fillStyle = gg; g.fillRect(wx, wy, ww, wh);
        // mullions
        g.fillStyle = 'rgba(10,10,25,.75)';
        g.fillRect(wx + ww / 2 - 2, wy, 4, wh); g.fillRect(wx, wy + wh * 0.42, ww, 3);
        // little balcony rail
        g.fillStyle = s.trim; g.fillRect(wx - 10, wy + wh + 6, ww + 20, 5);
        for (let b = 0; b < 6; b++) g.fillRect(wx - 8 + b * (ww + 16) / 5, wy + wh - 8, 2, 16);
        if (lit) {
          eg.fillStyle = lc; eg.globalAlpha = 0.85; eg.fillRect(wx + 1, wy + 1, ww - 2, wh - 2);
          eg.globalAlpha = 0.45; eg.fillStyle = '#fff'; eg.fillRect(wx + 4, wy + 4, ww * 0.35, wh * 0.3); eg.globalAlpha = 1;
          eg.fillStyle = '#000'; eg.fillRect(wx + ww / 2 - 2, wy, 4, wh); eg.fillRect(wx, wy + wh * 0.42, ww, 3);
        }
      } else {
        // curtain-wall glass tower
        const px = x + 3, py = y + 3, pw = cell - 6, ph = cell - 6;
        const gg = g.createLinearGradient(px, py, px + pw, py + ph);
        if (lit) { gg.addColorStop(0, lc); gg.addColorStop(1, '#ff9c6e'); }
        else {
          gg.addColorStop(0, '#4d7fa5'); gg.addColorStop(0.35, s.glass); gg.addColorStop(0.72, '#1a1a4e'); gg.addColorStop(1, '#28154f');
        }
        g.fillStyle = gg; g.fillRect(px, py, pw, ph);
        g.fillStyle = s.trim; g.globalAlpha = 0.75; g.fillRect(x, y, cell, 4); g.fillRect(x, y, 4, cell); g.globalAlpha = 1;
        g.fillStyle = 'rgba(8,8,24,.55)'; g.fillRect(px, y + cell * 0.62, pw, 2);
        if (lit) {
          eg.fillStyle = lc; eg.globalAlpha = 0.88; eg.fillRect(px, py, pw, ph);
          eg.globalAlpha = 0.35; eg.fillStyle = '#fff'; eg.fillRect(px + 6, py + 8, pw * 0.35, ph * 0.3); eg.globalAlpha = 1;
          eg.fillStyle = '#000'; eg.fillRect(px, y + cell * 0.62, pw, 2);
        } else if (rng() < 0.35) {
          // faint interior glow
          eg.fillStyle = lc; eg.globalAlpha = 0.16; eg.fillRect(px + 8, py + ph * 0.35, pw - 16, ph * 0.4); eg.globalAlpha = 1;
        }
      }
    }
  }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const emissiveMap = new THREE.CanvasTexture(e); emissiveMap.colorSpace = THREE.SRGBColorSpace;
  for (const t of [map, emissiveMap]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; }
  return { map, emissiveMap };
}

function facadeGeometry(w, h, d) {
  const hw = w / 2, hd = d / 2;
  const uW = Math.max(1, Math.round(w / 11));
  const uD = Math.max(1, Math.round(d / 11));
  const v = Math.max(1, Math.round(h / 11));
  const faces = [
    { n: [1, 0, 0], q: [[hw, 0, hd], [hw, 0, -hd], [hw, h, -hd], [hw, h, hd]], u: uD },
    { n: [-1, 0, 0], q: [[-hw, 0, -hd], [-hw, 0, hd], [-hw, h, hd], [-hw, h, -hd]], u: uD },
    { n: [0, 0, 1], q: [[-hw, 0, hd], [hw, 0, hd], [hw, h, hd], [-hw, h, hd]], u: uW },
    { n: [0, 0, -1], q: [[hw, 0, -hd], [-hw, 0, -hd], [-hw, h, -hd], [hw, h, -hd]], u: uW },
  ];
  const pos = [], nor = [], uv = [], idx = [];
  let base = 0;
  for (const f of faces) {
    for (let i = 0; i < 4; i++) {
      pos.push(...f.q[i]); nor.push(...f.n);
      uv.push(i === 0 || i === 3 ? 0 : f.u, i < 2 ? 0 : v);
    }
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    base += 4;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  return geo;
}

function roofGeometry(x, z, y, w, d, uScale = 0.16) {
  const g = new THREE.PlaneGeometry(w, d);
  g.rotateX(-Math.PI / 2);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w * uScale, uv.getY(i) * d * uScale);
  g.translate(x, y, z);
  return g;
}

function boxGeo(w, h, d, x, y, z) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(x, y, z);
  return g;
}

function textTexture({ title, sub = '', color = '#fff', glow = '#ff2e88', width = 1024, height = 384, vertical = false, panel = true, bg = 'rgba(10,5,26,.86)' }) {
  const c = document.createElement('canvas'); c.width = width; c.height = height;
  const g = c.getContext('2d');
  g.clearRect(0, 0, width, height);
  if (panel) {
    const grd = g.createLinearGradient(0, 0, 0, height);
    grd.addColorStop(0, bg); grd.addColorStop(1, 'rgba(24,8,46,.9)');
    g.fillStyle = grd; g.fillRect(0, 0, width, height);
    g.strokeStyle = glow; g.lineWidth = 7; g.shadowColor = glow; g.shadowBlur = 26;
    g.strokeRect(10, 10, width - 20, height - 20);
    g.shadowBlur = 0; g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2; g.strokeRect(22, 22, width - 44, height - 44);
  }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = glow; g.shadowBlur = 34;
  if (vertical) {
    const chars = title.split('');
    const step = (height - 70) / chars.length;
    const fs = Math.min(width * 0.72, step * 1.12);
    g.font = `${fs}px "Bebas Neue", Impact, sans-serif`;
    chars.forEach((ch, i) => {
      g.fillStyle = color; g.fillText(ch, width / 2, 42 + step * (i + 0.5));
      g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.92)'; g.fillText(ch, width / 2, 42 + step * (i + 0.5)); g.shadowBlur = 34;
    });
  } else {
    const fs = sub ? height * 0.52 : height * 0.7;
    g.font = `${fs}px "Bebas Neue", Impact, sans-serif`;
    g.fillStyle = color;
    g.fillText(title, width / 2, sub ? height * 0.43 : height * 0.52, width - 80);
    g.shadowBlur = 12; g.fillStyle = 'rgba(255,255,255,.9)';
    g.fillText(title, width / 2, sub ? height * 0.43 : height * 0.52, width - 80);
    if (sub) {
      g.shadowBlur = 14; g.shadowColor = glow; g.font = `600 ${height * 0.15}px "Rajdhani", sans-serif`;
      g.fillStyle = '#ffe5ef'; g.fillText(sub, width / 2, height * 0.78, width - 100);
    }
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}

function signGroup(tex, w, opts = {}) {
  const h = w * (opts.aspect || 0.375);
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.FrontSide, toneMapped: false, depthWrite: false });
  const front = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  group.add(front);
  if (opts.doubleSided !== false) {
    const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    back.rotation.y = Math.PI; back.position.z = -0.12;
    group.add(back);
  }
  group.userData.w = w; group.userData.h = h;
  return group;
}

function oceanShader() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: WORLD.SUN_DIR.clone() },
      uFog: { value: new THREE.Color('#6a3277') },
    },
    vertexShader: `
      varying vec3 vW;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `
      precision highp float;
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uFog;
      varying vec3 vW;
      float wave(vec2 p, float t) {
        return sin(p.x * 0.22 + t * 0.9) * 0.5 + sin(p.y * 0.31 - t * 0.7) * 0.35
             + sin((p.x + p.y) * 0.17 + t * 0.5) * 0.4 + sin(p.x * 0.61 - p.y * 0.47 + t * 1.4) * 0.18;
      }
      void main() {
        vec2 p = vW.xz;
        float e = 1.2;
        float h0 = wave(p, uTime);
        float hx = wave(p + vec2(e, 0.0), uTime) - h0;
        float hz = wave(p + vec2(0.0, e), uTime) - h0;
        vec3 N = normalize(vec3(-hx * 0.9, 1.0, -hz * 0.9));
        vec3 V = normalize(cameraPosition - vW);
        float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
        vec3 deep = vec3(0.012, 0.022, 0.085);
        vec3 mid = vec3(0.045, 0.12, 0.22);
        vec3 col = mix(deep, mid, clamp(fres * 1.25 + h0 * 0.06, 0.0, 1.0));
        col = mix(col, vec3(0.38, 0.11, 0.31), fres * 0.5);
        vec3 R = reflect(-uSunDir, N);
        float spec = pow(max(dot(R, V), 0.0), 70.0);
        vec2 vdir = normalize(-V.xz + 1e-5);
        vec2 sdir = normalize(uSunDir.xz);
        float toward = pow(max(dot(vdir, sdir), 0.0), 14.0);
        float glint = smoothstep(0.25, 1.4, h0 + 0.75) * (0.55 + 0.45 * sin(p.x * 1.3 + p.y * 0.9 + uTime * 2.0));
        col += vec3(1.0, 0.46, 0.28) * (spec * 2.6 + toward * glint * 0.9);
        col += vec3(0.9, 0.25, 0.5) * pow(max(h0 * 0.25, 0.0), 2.0) * 0.12;
        float d = length(vW.xz - cameraPosition.xz);
        col = mix(col, uFog, smoothstep(210.0, 720.0, d) * 0.86);
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
}

function skyShader() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: WORLD.SUN_DIR.clone() },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      precision highp float;
      varying vec3 vDir;
      uniform float uTime;
      uniform vec3 uSunDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(13.1, 7.7); a *= 0.5; }
        return v;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 top = vec3(0.022, 0.012, 0.12);
        vec3 mid = vec3(0.25, 0.08, 0.45);
        vec3 low = vec3(1.0, 0.36, 0.42);
        vec3 horizon = vec3(1.0, 0.62, 0.38);
        vec3 col = mix(horizon, low, smoothstep(0.0, 0.085, h));
        col = mix(col, mid, smoothstep(0.05, 0.28, h));
        col = mix(col, top, smoothstep(0.2, 0.7, h));
        if (h < 0.0) col = mix(horizon * 0.8, vec3(0.35, 0.16, 0.42), smoothstep(0.0, -0.25, h));
        // stars in upper sky
        vec2 sp = d.xz / (abs(d.y) + 0.25) * 26.0;
        float star = step(0.9965, hash(floor(sp))) * smoothstep(0.22, 0.55, h) * (0.5 + 0.5 * sin(uTime * 2.0 + hash(floor(sp)) * 40.0));
        col += vec3(0.9, 0.85, 1.0) * star * 0.9;
        // nebula/cloud bands
        float az = atan(d.z, d.x);
        vec2 cp = vec2(az * 3.0 + uTime * 0.006, h * 15.0);
        float cl = fbm(cp * vec2(1.0, 1.0) + vec2(0.0, 1.7));
        float cloud = smoothstep(0.52, 0.78, cl) * smoothstep(0.01, 0.09, h) * (1.0 - smoothstep(0.24, 0.46, h));
        vec3 cloudCol = mix(vec3(0.24, 0.08, 0.36), vec3(1.0, 0.5, 0.42), smoothstep(0.5, 0.95, cl) * (1.0 - smoothstep(0.08, 0.34, h)));
        col = mix(col, cloudCol, cloud * 0.62);
        // sun
        vec3 sun = normalize(uSunDir);
        float sd = dot(d, sun);
        vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), sun));
        vec3 up2 = cross(sun, right);
        vec2 local = vec2(dot(d, right), dot(d, up2));
        float r = length(local);
        float R = 0.082;
        float disc = smoothstep(R, R - 0.004, r);
        // retro sun slits in lower half
        float slits = 1.0;
        if (local.y < 0.018) {
          float band = fract((local.y - 0.018) * 46.0);
          slits = smoothstep(0.16 + 0.32 * smoothstep(0.0, -0.07, local.y), 0.22 + 0.32 * smoothstep(0.0, -0.07, local.y), band);
        }
        vec3 sunTop = vec3(1.0, 0.93, 0.62);
        vec3 sunBot = vec3(1.0, 0.22, 0.46);
        vec3 sunCol = mix(sunBot, sunTop, smoothstep(-0.07, 0.07, local.y));
        float halo = pow(max(sd, 0.0), 900.0) * 1.6 + pow(max(sd, 0.0), 80.0) * 0.55 + pow(max(sd, 0.0), 12.0) * 0.24;
        col += vec3(1.0, 0.4, 0.3) * halo;
        col = mix(col, sunCol * 1.18, disc * slits * step(-0.005, local.y + 0.04));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
}

function makeGroundTexture(maxAnisotropy) {
  const S = 2048, HALF = WORLD.HALF;
  const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  const px = (v) => (v + HALF) / (2 * HALF) * S;
  const m = (v) => v / (2 * HALF) * S;
  const rng = mulberry32(4242);
  // sand
  const sand = g.createLinearGradient(0, 0, S, S);
  sand.addColorStop(0, '#c88f74'); sand.addColorStop(0.5, '#e2b087'); sand.addColorStop(1, '#c98e79');
  g.fillStyle = sand; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = rng() > 0.5 ? 'rgba(255,230,200,.10)' : 'rgba(80,40,50,.10)';
    g.fillRect(rng() * S, rng() * S, 1 + rng() * 3, 1 + rng() * 2);
  }
  // boardwalk ring
  g.strokeStyle = '#5c4258'; g.lineWidth = m(2.2);
  g.strokeRect(px(-188), px(-188), m(376), m(376));
  g.strokeStyle = 'rgba(255,205,170,.35)'; g.lineWidth = m(0.3);
  g.strokeRect(px(-188) - m(1.1), px(-188) - m(1.1), m(376) + m(2.2), m(376) + m(2.2));
  // waterfront foam line
  g.strokeStyle = 'rgba(255,240,235,.55)'; g.lineWidth = m(1.4);
  g.strokeRect(px(-210), px(-210), m(420), m(420));
  g.strokeStyle = 'rgba(255,240,235,.28)'; g.lineWidth = m(0.8);
  g.strokeRect(px(-213), px(-213), m(426), m(426));
  // city slab
  g.fillStyle = '#8a7b9f'; g.fillRect(px(-186), px(-186), m(372), m(372));
  // blocks
  for (const cx of WORLD.BLOCKS) for (const cz of WORLD.BLOCKS) {
    g.fillStyle = '#a08fb4'; g.fillRect(px(cx - 16.6), px(cz - 16.6), m(33.2), m(33.2));
    g.fillStyle = '#6f6188'; g.fillRect(px(cx - 15.6), px(cz - 15.6), m(31.2), m(31.2));
    // decorative paving seams
    g.strokeStyle = 'rgba(30,18,50,.18)'; g.lineWidth = 1;
    for (let k = -15; k <= 15; k += 5) {
      g.beginPath(); g.moveTo(px(cx + k), px(cz - 15.6)); g.lineTo(px(cx + k), px(cz + 15.6)); g.stroke();
      g.beginPath(); g.moveTo(px(cx - 15.6), px(cz + k)); g.lineTo(px(cx + 15.6), px(cz + k)); g.stroke();
    }
  }
  // roads
  const roadW = m(11.2), laneW = m(0.22);
  const drawRoadBase = () => {
    g.fillStyle = '#171a2c';
    for (const c0 of WORLD.ROADS) {
      g.fillRect(px(c0) - roadW / 2, px(-151), roadW, m(302));
      g.fillRect(px(-151), px(c0) - roadW / 2, m(302), roadW);
    }
    // asphalt mottling
    for (let i = 0; i < 4500; i++) {
      const x = px(-150 + rng() * 300), y = px(-150 + rng() * 300);
      g.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,.025)' : 'rgba(0,0,0,.10)';
      g.fillRect(x, y, 2 + rng() * 8, 1 + rng() * 3);
    }
  };
  drawRoadBase();
  // curbs + lane edges
  for (const c0 of WORLD.ROADS) {
    const X = px(c0);
    g.fillStyle = 'rgba(235,205,220,.55)';
    g.fillRect(X - roadW / 2 - 3, px(-150), 3, m(300)); g.fillRect(X + roadW / 2, px(-150), 3, m(300));
    g.fillRect(px(-150), X - roadW / 2 - 3, m(300), 3); g.fillRect(px(-150), X + roadW / 2, m(300), 3);
    g.fillStyle = 'rgba(255,215,150,.30)';
    g.fillRect(X - roadW / 2 + m(0.5), px(-150), laneW, m(300)); g.fillRect(X + roadW / 2 - m(0.5) - laneW, px(-150), laneW, m(300));
    g.fillRect(px(-150), X - roadW / 2 + m(0.5), m(300), laneW); g.fillRect(px(-150), X + roadW / 2 - m(0.5) - laneW, m(300), laneW);
  }
  // pink party lane on Ocean Drive (z=0) and Vice Blvd (x=0)
  for (const c0 of [0]) {
    g.fillStyle = 'rgba(255,44,138,.55)';
    g.fillRect(px(c0) - roadW / 2 + m(1.0), px(-150), m(0.75), m(300));
    g.fillRect(px(c0) + roadW / 2 - m(1.75), px(-150), m(0.75), m(300));
    g.fillRect(px(-150), px(c0) - roadW / 2 + m(1.0), m(300), m(0.75));
    g.fillRect(px(-150), px(c0) + roadW / 2 - m(1.75), m(300), m(0.75));
  }
  // center dashes, skipping intersections
  const nearCross = (v) => WORLD.ROADS.some((r) => Math.abs(v - r) < 8.6);
  g.strokeStyle = 'rgba(255,216,140,.82)'; g.lineWidth = m(0.24); g.lineCap = 'butt';
  for (const c0 of WORLD.ROADS) {
    for (let t = -150; t < 150; t += 5.2) {
      if (nearCross(t + 1.3)) continue;
      g.beginPath(); g.moveTo(px(c0), px(t)); g.lineTo(px(c0), px(t + 2.4)); g.stroke();
      g.beginPath(); g.moveTo(px(t), px(c0)); g.lineTo(px(t + 2.4), px(c0)); g.stroke();
    }
  }
  // intersections + crosswalks
  for (const rx of WORLD.ROADS) for (const rz of WORLD.ROADS) {
    g.fillStyle = '#171a2c'; g.fillRect(px(rx) - roadW / 2, px(rz) - roadW / 2, roadW, roadW);
    // subtle center glow
    const rg = g.createRadialGradient(px(rx), px(rz), 0, px(rx), px(rz), roadW * 0.7);
    rg.addColorStop(0, 'rgba(90,65,130,.35)'); rg.addColorStop(1, 'rgba(90,65,130,0)');
    g.fillStyle = rg; g.fillRect(px(rx) - roadW, px(rz) - roadW, roadW * 2, roadW * 2);
  }
  g.fillStyle = 'rgba(238,224,234,.82)';
  for (const rx of WORLD.ROADS) for (const rz of WORLD.ROADS) {
    for (let k = 0; k < 5; k++) {
      const off = -m(4.2) + k * m(2.1);
      // stripes on north and south approaches
      g.fillRect(px(rx) + off - m(0.55), px(rz - 8.6), m(1.1), m(2.1));
      g.fillRect(px(rx) + off - m(0.55), px(rz + 6.5), m(1.1), m(2.1));
      // east and west approaches
      g.fillRect(px(rx - 8.6), px(rz) + off - m(0.55), m(2.1), m(1.1));
      g.fillRect(px(rx + 6.5), px(rz) + off - m(0.55), m(2.1), m(1.1));
    }
  }
  // road names
  g.save();
  g.fillStyle = 'rgba(255,225,200,.55)'; g.font = '600 23px Rajdhani, sans-serif'; g.textAlign = 'center';
  const drawSpaced = (text, x, y, rot, spacing = 14) => {
    g.save(); g.translate(x, y); g.rotate(rot);
    const chars = text.split(''); let total = chars.length * spacing;
    let cx = -total / 2;
    for (const ch of chars) { g.fillText(ch, cx + spacing / 2, 0); cx += spacing; }
    g.restore();
  };
  for (const rx of [-96, 96]) for (const rz of [-100, 120]) drawSpaced('OCEAN DRIVE', px(rx - 3), px(rz), -Math.PI / 2, 18);
  for (const rx of [-100, 110]) for (const rz of [-96, 96]) drawSpaced('VICE BLVD', px(rx), px(rz + 3), 0, 18);
  g.restore();
  // beach details: towels + umbrellas
  const beachColors = ['#ff3d8e', '#2ee6df', '#ffcf5c', '#f5e8ff', '#ff7c46'];
  for (let i = 0; i < 80; i++) {
    const side = Math.floor(rng() * 4);
    let x, z;
    const t = -196 + rng() * 392;
    const d = 192 + rng() * 15;
    if (side === 0) { x = t; z = -d; } else if (side === 1) { x = t; z = d; }
    else if (side === 2) { x = -d; z = t; } else { x = d; z = t; }
    if (Math.abs(x) > 190 && Math.abs(z) > 190) continue;
    g.save(); g.translate(px(x), px(z)); g.rotate(rng() * TAU);
    g.fillStyle = beachColors[i % beachColors.length]; g.globalAlpha = 0.85;
    g.beginPath(); g.arc(0, 0, m(1.3 + rng()), 0, TAU); g.fill();
    g.globalAlpha = 0.35; g.fillStyle = '#2a1735';
    g.fillRect(-m(1.2), -m(0.3), m(2.4), m(0.6));
    g.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy || 4);
  return tex;
}

function palmGeometry() {
  const trunks = [], leaves = [];
  const rng = mulberry32(777);
  for (let i = 0; i < 46; i++) {
    // ring along the beach + a few sidewalk clusters
    let x, z, h = 5.0 + rng() * 3.4;
    if (i < 34) {
      const t = -182 + rng() * 364;
      const side = i % 4;
      const off = 190.5 + rng() * 4.5;
      if (side === 0) { x = t; z = -off; } else if (side === 1) { x = t; z = off; }
      else if (side === 2) { x = -off; z = t; } else { x = off; z = t; }
    } else {
      const b = WORLD.BLOCKS[Math.floor(rng() * WORLD.BLOCKS.length)];
      const bz = WORLD.BLOCKS[Math.floor(rng() * WORLD.BLOCKS.length)];
      x = b + (rng() > 0.5 ? 16.9 : -16.9); z = bz + (rng() - 0.5) * 14;
    }
    const lean = (rng() - 0.5) * 0.36, dir = rng() * TAU;
    const segs = 7, segH = h / segs;
    let cx = 0, cz = 0;
    for (let s = 0; s < segs; s++) {
      const t = s / segs;
      const rad = 0.32 - t * 0.15;
      const g = new THREE.CylinderGeometry(rad * 0.88, rad, segH * 1.05, 6);
      g.translate(0, segH * 0.5, 0);
      const bend = lean * t * segH * 1.2;
      g.rotateZ(-Math.cos(dir) * bend - Math.cos(dir) * 0.04);
      g.rotateX(Math.sin(dir) * bend + Math.sin(dir) * 0.04);
      g.translate(x + cx, s * segH, z + cz);
      cx += Math.cos(dir) * bend * 0.55; cz += Math.sin(dir) * bend * 0.55;
      trunks.push(g);
    }
    const topX = x + cx, topZ = z + cz, topY = h;
    const nFronds = 8;
    for (let f = 0; f < nFronds; f++) {
      const ang = (f / nFronds) * TAU + rng() * 0.35;
      const len = 2.8 + rng() * 1.1;
      const droop = 1.5 + rng() * 0.9;
      const segsF = 5, wBase = 0.5;
      const pos = [], idx = [], cols = [];
      const dx = Math.cos(ang), dz = Math.sin(ang), pxv = -dz, pzv = dx;
      for (let k = 0; k <= segsF; k++) {
        const t = k / segsF;
        const r = t * len;
        const y = topY + 0.35 + Math.sin(t * Math.PI * 0.55) * 0.75 - t * t * droop;
        const w = wBase * Math.sin(Math.min(1, t * 1.25 + 0.08) * Math.PI) * (1 - t * 0.35);
        const bx = topX + dx * r, bz = topZ + dz * r;
        pos.push(bx - pxv * w, y - 0.12 * t, bz - pzv * w, bx + pxv * w, y - 0.12 * t, bz + pzv * w);
        const c1 = [0.06 + t * 0.1, 0.32 - t * 0.08, 0.26 - t * 0.05];
        cols.push(...c1, ...c1);
        if (k < segsF) {
          const b = k * 2;
          idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
      g.setIndex(idx); g.computeVertexNormals();
      leaves.push(g);
    }
  }
  const tg = mergeGeometries(trunks.map((g) => { g.deleteAttribute('uv'); return g.index ? g.toNonIndexed() : g; }), false);
  const lg = mergeGeometries(leaves.map((g) => { g.deleteAttribute('uv'); return g.index ? g.toNonIndexed() : g; }), false);
  return { trunks: tg, leaves: lg };
}

function makeBlob(name, color = '#fff') {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, color); grd.addColorStop(0.45, 'rgba(40,20,70,.75)'); grd.addColorStop(1, 'rgba(20,10,40,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export function buildWorld(scene, renderer) {
  const rng = mulberry32(20261230);
  const group = new THREE.Group(); scene.add(group);
  const buildings = [], anchors = [], neon = new Map(), glassSignTargets = [];
  const facadeGeos = {}, roofGeos = { dark: [], light: [] }, trimGeos = [];
  const facadeTextures = {};

  const facadeMats = {};
  for (const key of Object.keys(FACADE_STYLES)) {
    const s = FACADE_STYLES[key];
    const tex = makeFacadeTextures(key);
    facadeTextures[key] = tex;
    facadeMats[key] = new THREE.MeshStandardMaterial({
      map: tex.map, emissiveMap: tex.emissiveMap, emissive: 0xffffff, emissiveIntensity: s.emissive,
      roughness: s.rough, metalness: s.metal,
    });
    facadeGeos[key] = [];
  }

  function addRect(x, z, w, d, h, styleKey, opts = {}) {
    const b = {
      minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2,
      h, x, z, w, d, styleKey, landmark: opts.landmark || '', roofAccent: opts.roofAccent || false,
      seed: rng(),
    };
    buildings.push(b);
    const style = FACADE_STYLES[styleKey];
    const geo = facadeGeometry(w, h, d); geo.translate(x, 0, z);
    facadeGeos[styleKey].push(geo);
    const light = styleKey === 'cream' || styleKey === 'coral' || styleKey === 'pink' || styleKey === 'mint' || styleKey === 'lavender';
    if (!opts.noRoof) {
      roofGeos[light ? 'light' : 'dark'].push(roofGeometry(x, z, h + 0.02, w, d));
      // parapet trim
      const t = 0.36, ph = 0.62;
      trimGeos.push(boxGeo(w + 0.4, ph, t, x, h + ph / 2, z - d / 2), boxGeo(w + 0.4, ph, t, x, h + ph / 2, z + d / 2),
        boxGeo(t, ph, d + 0.4, x - w / 2, h + ph / 2, z), boxGeo(t, ph, d + 0.4, x + w / 2, h + ph / 2, z));
    }
    if (opts.anchors !== false) {
      const pts = [
        [x - w / 2, z - d / 2, 0.6, 0.6], [x + w / 2, z - d / 2, -0.6, 0.6],
        [x - w / 2, z + d / 2, 0.6, -0.6], [x + w / 2, z + d / 2, -0.6, -0.6],
        [x, z - d / 2, 0, 0.7], [x, z + d / 2, 0, -0.7], [x - w / 2, z, 0.7, 0], [x + w / 2, z, -0.7, 0],
      ];
      for (const [px, pz, ix, iz] of pts) anchors.push({ pos: new THREE.Vector3(px, h, pz), inX: ix, inZ: iz });
    }
    return b;
  }

  function addNeonBox(x, y, z, w, h, d, color) {
    if (!neon.has(color)) neon.set(color, []);
    neon.get(color).push(boxGeo(w, h, d, x, y, z));
  }

  const NEON_COLORS = ['#ff2e88', '#22e6ff', '#ffc94a', '#a35cff', '#ff7a3c'];

  function addCrown(x, z, w, d, h, styleKey, extraH, color) {
    addRect(x, z, w, d, h + extraH, styleKey, { noRoof: false });
    addNeonBox(x, h + extraH + 0.25, z - d / 2, w + 0.12, 0.16, 0.16, color);
    addNeonBox(x, h + extraH + 0.25, z + d / 2, w + 0.12, 0.16, 0.16, color);
    addNeonBox(x - w / 2, h + extraH + 0.25, z, 0.16, 0.16, d + 0.12, color);
    addNeonBox(x + w / 2, h + extraH + 0.25, z, 0.16, 0.16, d + 0.12, color);
  }

  // Force a few dramatic towers around midtown
  const heroTowers = {
    '-24,-24,-1,-1': { h: 72, style: 'glassViolet' },
    '24,-24,1,-1': { h: 66, style: 'glassTeal' },
    '-24,24,-1,1': { h: 69, style: 'glassViolet' },
    '72,-24,1,-1': { h: 58, style: 'glassTeal' },
    '-72,24,-1,1': { h: 62, style: 'glassViolet' },
    '24,72,1,1': { h: 56, style: 'glassTeal' },
    '-72,-72,-1,-1': { h: 54, style: 'glassViolet' },
  };
  const pastelKeys = ['coral', 'cream', 'mint', 'pink', 'lavender'];

  for (const cx of WORLD.BLOCKS) for (const cz of WORLD.BLOCKS) {
    // Landmark VICE tower
    if (cx === WORLD.TOWER.x && cz === WORLD.TOWER.z) {
      addRect(cx, cz, 28, 28, 78, 'glassViolet', { landmark: 'vice', roofAccent: true });
      for (const [col, off] of [['#ff2e88', 13.7], ['#22e6ff', 13.7]]) {
        addNeonBox(cx - off, 77.4, cz, 0.22, 0.3, 28, col);
        addNeonBox(cx + off, 77.4, cz, 0.22, 0.3, 28, col);
        addNeonBox(cx, 77.4, cz - off, 28, 0.3, 0.22, col);
        addNeonBox(cx, 77.4, cz + off, 28, 0.3, 0.22, col);
      }
      addCrown(cx, cz, 12, 12, 78, 'glassViolet', 8, '#ff2e88');
      addCrown(cx, cz, 7, 7, 86, 'glassViolet', 7, '#22e6ff');
      // spire
      addNeonBox(cx, 96.5, cz, 0.35, 10, 0.35, '#ff2e88');
      addNeonBox(cx, 99, cz, 2.4, 0.18, 0.18, '#22e6ff');
      // decorative vertical neon ribs
      for (let k = 0; k < 6; k++) {
        const t = -10 + k * 4;
        addNeonBox(cx + t, 39, cz + 14.08, 0.12, 70, 0.12, k % 2 ? '#ff2e88' : '#22e6ff');
        addNeonBox(cx + 14.08, 39, cz + t, 0.12, 70, 0.12, k % 2 ? '#22e6ff' : '#ff2e88');
      }
      continue;
    }
    // Spawn hotel (Hotel Avalon)
    if (cx === 72 && cz === 72) {
      const b = addRect(cx, cz, 26, 26, 42, 'pink', { landmark: 'avalon', roofAccent: true });
      for (const c of ['#ff2e88', '#ffc94a']) {
        addNeonBox(cx - 13.05, 41.5, cz, 0.18, 0.22, 26, c);
        addNeonBox(cx + 13.05, 41.5, cz, 0.18, 0.22, 26, c);
        addNeonBox(cx, 41.5, cz - 13.05, 26, 0.22, 0.18, c);
        addNeonBox(cx, 41.5, cz + 13.05, 26, 0.22, 0.18, c);
      }
      glassSignTargets.push({ b, text: 'HOTEL AVALON', color: '#fff0fa', glow: '#ff2e88', sub: 'OCEAN DRIVE · EST. 1986', width: 15, yOff: 3.4, faces: ['+Z', '-Z'] });
      continue;
    }
    const outer = Math.abs(cx) === 168 || Math.abs(cz) === 168;
    if (outer) {
      const style = pastelKeys[Math.floor(rng() * pastelKeys.length)];
      const alongZ = Math.abs(cx) === 168;
      const w = alongZ ? 12.5 + rng() * 1.6 : 27 + rng() * 2.4;
      const d = alongZ ? 27 + rng() * 2.4 : 12.5 + rng() * 1.6;
      const h = 11 + rng() * 11 + (Math.abs(cx) + Math.abs(cz) === 240 ? 3 : 0);
      addRect(cx, cz, w, d, h, style, {});
      if (rng() < 0.42) {
        const c = NEON_COLORS[Math.floor(rng() * NEON_COLORS.length)];
        addNeonBox(cx, h - 0.35, cz - d / 2 - 0.12, w + 0.1, 0.16, 0.14, c);
        addNeonBox(cx, h - 0.35, cz + d / 2 + 0.12, w + 0.1, 0.16, 0.14, c);
        if (alongZ) { addNeonBox(cx - w / 2 - 0.12, h - 0.35, cz, 0.14, 0.16, d + 0.1, c); addNeonBox(cx + w / 2 + 0.12, h - 0.35, cz, 0.14, 0.16, d + 0.1, c); }
      }
      continue;
    }
    const dist = Math.hypot(cx, cz);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      if (rng() < 0.06) continue; // pocket plaza
      const bx = cx + sx * 8.15, bz = cz + sz * 8.15;
      const forced = heroTowers[`${cx},${cz},${sx},${sz}`];
      let w = 11.6 + rng() * 2.2, d = 11.6 + rng() * 2.2;
      let h, styleKey;
      if (forced) { h = forced.h; styleKey = forced.style; w = 13.4; d = 13.4; }
      else {
        const base = 14 + (1 - Math.min(1, dist / 178)) * 36;
        h = base * (0.7 + rng() * 0.62) + rng() * 6;
        h = Math.max(11, Math.min(64, h));
        const towerChance = Math.min(0.72, 0.15 + h / 95);
        styleKey = h > 34 && rng() < towerChance ? (rng() > 0.48 ? 'glassViolet' : 'glassTeal') : pastelKeys[Math.floor(rng() * pastelKeys.length)];
      }
      const b = addRect(bx, bz, w, d, h, styleKey, {});
      const color = NEON_COLORS[Math.floor(rng() * NEON_COLORS.length)];
      if (forced || (h > 36 && rng() < 0.68)) {
        // crown tier + neon rim
        const cw = w * (0.48 + rng() * 0.16), cd = d * (0.48 + rng() * 0.16);
        const eh = 2.6 + rng() * 4.2;
        addCrown(bx, bz, cw, cd, h, styleKey, eh, color);
        anchors.push({ pos: new THREE.Vector3(bx, h + eh, bz), inX: 0, inZ: 0 });
        if (rng() < 0.5) addNeonBox(bx, h + eh + 2.4, bz, 0.22, 5, 0.22, '#ff2e88');
        glassSignTargets.push({ b, text: ['NEON PALMS', 'CLUB EROS', 'SUNSET FM', 'OCEAN DRIVE', '24K', 'NIGHTSHIFT', 'VICE CITY', 'PALMETTO'][Math.floor(rng() * 8)], color: rng() > 0.5 ? '#fff1f8' : '#dffcff', glow: color, width: 9 + rng() * 3, yOff: 2.2, faces: [rng() > 0.5 ? '+Z' : '+X'] });
      } else if (h > 20 && rng() < 0.5) {
        // neon roof line
        addNeonBox(bx, h + 0.45, bz - d / 2, w + 0.1, 0.14, 0.14, color);
        addNeonBox(bx, h + 0.45, bz + d / 2, w + 0.1, 0.14, 0.14, color);
        addNeonBox(bx - w / 2, h + 0.45, bz, 0.14, 0.14, d + 0.1, color);
        addNeonBox(bx + w / 2, h + 0.45, bz, 0.14, 0.14, d + 0.1, color);
      }
      // occasional vertical neon corner blade on street-facing corner
      if (!forced && h > 18 && rng() < 0.24) {
        const off = 0.25;
        addNeonBox(bx + (sx > 0 ? w / 2 + off : -w / 2 - off), h * 0.55, bz + (sz > 0 ? d / 2 : -d / 2), 0.14, h * 0.82, 0.14, color);
      }
    }
  }

  // merge facade geometry by style
  for (const key of Object.keys(facadeGeos)) {
    if (!facadeGeos[key].length) continue;
    const merged = mergeGeometries(facadeGeos[key], false);
    const mesh = new THREE.Mesh(merged, facadeMats[key]);
    mesh.frustumCulled = false; group.add(mesh);
  }
  // roofs
  const roofMats = {
    dark: new THREE.MeshStandardMaterial({ color: '#24243c', roughness: 0.9, metalness: 0.15 }),
    light: new THREE.MeshStandardMaterial({ color: '#6b4a66', roughness: 0.92, metalness: 0.05 }),
  };
  const roofTex = makeBlob('roof', 'rgba(255,255,255,.06)');
  roofTex.wrapS = roofTex.wrapT = THREE.RepeatWrapping;
  for (const k of ['dark', 'light']) {
    if (!roofGeos[k].length) continue;
    roofMats[k].map = roofTex;
    const merged = mergeGeometries(roofGeos[k], false);
    group.add(new THREE.Mesh(merged, roofMats[k]));
  }
  if (trimGeos.length) {
    const trim = new THREE.Mesh(mergeGeometries(trimGeos, false), new THREE.MeshStandardMaterial({ color: '#f0dfe6', roughness: 0.8, metalness: 0.08 }));
    trim.frustumCulled = false; group.add(trim);
  }
  // neon merged by colour
  const neonList = [];
  for (const [color, arr] of neon) {
    const merged = mergeGeometries(arr, false);
    const mat = new THREE.MeshBasicMaterial({ color, toneMapped: false });
    mat.userData.glowColor = color;
    const mesh = new THREE.Mesh(merged, mat);
    mesh.frustumCulled = false; group.add(mesh);
    neonList.push({ color, arr });
  }

  // signs
  const glowPoints = [];
  for (const st of glassSignTargets) {
    if (st.text === 'HOTEL AVALON') {
      const tex = textTexture({ title: st.text, sub: st.sub, color: st.color, glow: st.glow, width: 1024, height: 300 });
      const sg = signGroup(tex, st.width, { aspect: 300 / 1024 });
      sg.position.set(st.b.x, st.b.h + st.yOff, st.b.maxZ - 0.25);
      group.add(sg);
      for (const px of [-st.width * 0.38, st.width * 0.38]) {
        group.add(boxMesh(0.18, st.yOff + 1.2, 0.18, '#1a1430', st.b.x + px, st.b.h + (st.yOff + 1.2) / 2, st.b.maxZ - 0.32));
      }
    } else {
      const tex = textTexture({ title: st.text, color: st.color, glow: st.glow, width: 1024, height: 320 });
      const sg = signGroup(tex, st.width, { aspect: 320 / 1024 });
      const b = st.b;
      let px = b.x, pz = b.maxZ + 0.2, rot = 0;
      if (st.faces[0] === '+X') { px = b.maxX + 0.2; pz = b.z; rot = Math.PI / 2; }
      sg.position.set(px, b.h + st.yOff, pz); sg.rotation.y = rot;
      group.add(sg);
      // support legs
      for (const lx of [-st.width * 0.35, st.width * 0.35]) {
        const lz = rot ? 0 : lx, lxx = rot ? lx : 0;
        group.add(boxMesh(0.16, st.yOff + 1.6, 0.16, '#1a1430', px + lxx, b.h + (st.yOff + 1.6) / 2, pz + lz));
      }
    }
  }

  // VICE tower signs: on +Z and +X faces of the first crown
  {
    const tex = textTexture({ title: 'VICE', sub: 'THE CITY NEVER SLEEPS', color: '#fff2fb', glow: '#ff2e88', width: 1024, height: 320 });
    for (const [px, pz, rot] of [[24, 24 + 6.35, 0], [24 + 6.35, 24, Math.PI / 2]]) {
      const sg = signGroup(tex, 12, { aspect: 320 / 1024 });
      sg.position.set(px, 84.4, pz); sg.rotation.y = rot; group.add(sg);
      glowPoints.push({ p: [px + (rot ? 2 : 0), 84.4, pz + (rot ? 0 : 2)], c: [1, 0.25, 0.55], s: 26 });
    }
    const vtex = textTexture({ title: 'VICE', vertical: true, color: '#ffe9f6', glow: '#ff2e88', width: 256, height: 800 });
    const vg = signGroup(vtex, 4.2, { aspect: 800 / 256 });
    vg.position.set(12.5, 48, 38.25); group.add(vg);
  }

  // ground
  const groundTex = makeGroundTexture(renderer?.capabilities?.getMaxAnisotropy?.() || 4);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(WORLD.HALF * 2, WORLD.HALF * 2), new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.82, metalness: 0.08 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = 0;
  group.add(ground);

  // sky
  const skyMat = skyShader();
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), skyMat);
  sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);

  // ocean
  const oceanMat = oceanShader();
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(3200, 3200, 1, 1), oceanMat);
  ocean.rotation.x = -Math.PI / 2; ocean.position.y = -0.55; scene.add(ocean);
  // sand skirts to hide the seam
  const skirtMat = new THREE.MeshStandardMaterial({ color: '#d6a17c', roughness: 0.95 });
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(WORLD.HALF * 2 + 1, 1.6, WORLD.HALF * 2 + 1), skirtMat);
  skirt.position.y = -0.8; group.add(skirt);

  // lighting
  const hemi = new THREE.HemisphereLight('#ff8dbb', '#2a1650', 1.15); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffb07a', 2.6);
  sun.position.copy(WORLD.SUN_DIR).multiplyScalar(160); scene.add(sun);
  const fill = new THREE.DirectionalLight('#4c7dff', 0.55); fill.position.set(80, 60, 100); scene.add(fill);
  scene.fog = new THREE.Fog(new THREE.Color('#6a3277'), 120, 640);

  // palms
  const pg = palmGeometry();
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#5a3a3f', roughness: 0.95 });
  const leafMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide, emissive: '#0a2a26', emissiveIntensity: 0.45 });
  const palmTrunks = new THREE.Mesh(pg.trunks, trunkMat); palmTrunks.frustumCulled = false; group.add(palmTrunks);
  const palmLeaves = new THREE.Mesh(pg.leaves, leafMat); palmLeaves.frustumCulled = false; group.add(palmLeaves);

  // street lamps along sidewalks (merged poles + points glow)
  const lampGeos = [];
  const lampPositions = [], lampColors = [];
  for (const c of WORLD.ROADS) {
    for (let t = -138; t <= 138; t += 24) {
      for (const side of [-1, 1]) {
        const off = 7.2 * side;
        if (!WORLD.ROADS.some((r) => Math.abs(r - t) < 8)) {
          lampGeos.push(boxGeo(0.14, 5.4, 0.14, c + off, 2.7, t), boxGeo(0.9, 0.1, 0.1, c + off - side * 0.45, 5.35, t));
          lampPositions.push(c + off - side * 0.85, 5.2, t); lampColors.push(1.0, 0.72, 0.42);
          lampGeos.push(boxGeo(0.14, 5.4, 0.14, t, 2.7, c + off), boxGeo(0.1, 0.1, 0.9, t, 5.35, c + off - side * 0.45));
          lampPositions.push(t, 5.2, c + off - side * 0.85); lampColors.push(1.0, 0.72, 0.42);
        }
      }
    }
  }
  const lampMesh = new THREE.Mesh(mergeGeometries(lampGeos, false), new THREE.MeshStandardMaterial({ color: '#211a33', roughness: 0.6, metalness: 0.6 }));
  lampMesh.frustumCulled = false; group.add(lampMesh);
  const lampGeo = new THREE.BufferGeometry();
  lampGeo.setAttribute('position', new THREE.Float32BufferAttribute(lampPositions, 3));
  lampGeo.setAttribute('color', new THREE.Float32BufferAttribute(lampColors, 3));
  const lampPoints = new THREE.Points(lampGeo, new THREE.PointsMaterial({ size: 3.2, map: glowTexture(), vertexColors: true, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, toneMapped: false }));
  lampPoints.frustumCulled = false; group.add(lampPoints);

  // building glow halos (cheap sprites)
  const haloGeos = [];
  let haloCount = 0;
  for (const b of buildings) {
    if (b.landmark === 'vice') {
      for (const [dx, dz] of [[-14, -14], [14, -14], [-14, 14], [14, 14]]) haloGeos.push([b.x + dx, b.h, b.z + dz, [1, 0.2, 0.55], 18]);
      continue;
    }
    if (b.h > 38 && haloCount < 46 && rng() < 0.7) {
      const c = neonList[Math.floor(rng() * neonList.length)].color;
      const col = new THREE.Color(c);
      haloGeos.push([b.x + (rng() > 0.5 ? 1 : -1) * b.w * 0.45, b.h + 0.4, b.z + (rng() > 0.5 ? 1 : -1) * b.d * 0.45, [col.r, col.g, col.b], 12 + rng() * 12]);
      haloCount++;
    }
  }
  for (const g of glowPoints) haloGeos.push([...g.p, g.c, g.s]);
  const haloPos = [], haloC = [];
  for (const [x, y, z, c, s] of haloGeos) {
    haloPos.push(x, y, z); haloC.push(c[0] * (s / 14), c[1] * (s / 14), c[2] * (s / 14));
  }
  const haloGeo = new THREE.BufferGeometry();
  haloGeo.setAttribute('position', new THREE.Float32BufferAttribute(haloPos, 3));
  haloGeo.setAttribute('color', new THREE.Float32BufferAttribute(haloC, 3));
  const haloPoints = new THREE.Points(haloGeo, new THREE.PointsMaterial({ size: 16, map: glowTexture(), vertexColors: true, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, toneMapped: false }));
  haloPoints.frustumCulled = false; group.add(haloPoints);

  // Palmetto Pier + Ferris wheel to the west
  const pier = new THREE.Group(); group.add(pier);
  pier.add(boxMesh(130, 0.7, 11, '#4a3044', -276, 0.25, -24));
  for (let i = 0; i < 13; i++) pier.add(boxMesh(0.5, 2.6, 0.5, '#2c1d33', -216 - i * 10, -1.0, -24 + (i % 2 ? 4 : -4)));
  for (let i = 0; i < 9; i++) {
    for (const side of [-1, 1]) {
      pier.add(boxMesh(0.16, 4.6, 0.16, '#1a1430', -220 - i * 14, 2.5, -24 + side * 5));
      lampPositions.push(-220 - i * 14, 4.9, -24 + side * 5); // not used further, kept for later ref
    }
  }
  const ferris = new THREE.Group();
  ferris.position.set(-326, 19.5, -24);
  pier.add(ferris);
  const ringMat = new THREE.MeshBasicMaterial({ color: '#ff3d9a', toneMapped: false });
  const ringMat2 = new THREE.MeshBasicMaterial({ color: '#2ee6ff', toneMapped: false });
  for (const mat of [ringMat, ringMat2]) {
    for (const off of [-0.9, 0.9]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(16, 0.22, 8, 72), mat);
      ring.rotation.y = Math.PI / 2; ring.position.x = off; ferris.add(ring);
    }
  }
  const spokeGeos = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    const g = new THREE.CylinderGeometry(0.07, 0.07, 16, 5);
    g.rotateX(a); g.translate(0, Math.sin(a) * 8, Math.cos(a) * 8);
    spokeGeos.push(g.toNonIndexed());
  }
  const spokes = new THREE.Mesh(mergeGeometries(spokeGeos, false), new THREE.MeshBasicMaterial({ color: '#9f7bff', toneMapped: false })); ferris.add(spokes);
  const gondolasA = [], gondolasB = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    const y = Math.sin(a) * 16, z = Math.cos(a) * 16;
    (i % 2 ? gondolasA : gondolasB).push(boxGeo(1.4, 1.2, 1.5, 0, y - 1.0, z));
  }
  ferris.add(new THREE.Mesh(mergeGeometries(gondolasA, false), ringMat), new THREE.Mesh(mergeGeometries(gondolasB, false), ringMat2));
  const ferrisPole = boxMesh(1.0, 19.5, 1.0, '#2a1d3a', 0, -10.5, 0); ferris.add(ferrisPole); ferris.position.y = 20;
  // pier sign
  {
    const tex = textTexture({ title: 'PALMETTO PIER', sub: 'NIGHTS · RIDES · SUNSETS', color: '#ffe9f4', glow: '#ff2e88', width: 1024, height: 300 });
    const sg = signGroup(tex, 22, { aspect: 300 / 1024 }); sg.position.set(-228, 7.2, -18.4); group.add(sg);
    for (const dx of [-8, 8]) pier.add(boxMesh(0.22, 7, 0.22, '#1a1430', -228 + dx, 3.5, -18.6));
  }
  // ferris glow point
  const ferrisGlow = new THREE.BufferGeometry();
  ferrisGlow.setAttribute('position', new THREE.Float32BufferAttribute([-326, 20, -24], 3));
  group.add(new THREE.Points(ferrisGlow, new THREE.PointsMaterial({ size: 70, map: glowTexture(), color: '#ff3d9a', transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, toneMapped: false })));

  // Blimp
  const blimp = new THREE.Group();
  const blimpBody = new THREE.Mesh(new THREE.SphereGeometry(14, 24, 16), new THREE.MeshStandardMaterial({ color: '#2c2250', roughness: 0.45, metalness: 0.35, emissive: '#1a0f3a', emissiveIntensity: 0.8 }));
  blimpBody.scale.set(1.0, 0.44, 0.44); blimp.add(blimpBody);
  const finMat = new THREE.MeshBasicMaterial({ color: '#ff2e88', toneMapped: false });
  for (const [y, z, ry] of [[2.6, -10.5, 0], [-2.6, -10.5, 0], [0, -10.5, 0]]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(4, 4.2, 0.25), finMat); fin.position.set(0, y, z); fin.rotation.z = y ? 0.2 * Math.sign(y) : 0; blimp.add(fin);
  }
  const gon = boxMesh(6, 1.6, 2.4, '#141027', 0, -6.2, 0); blimp.add(gon);
  {
    const tex = textTexture({ title: 'VICE//WEB', sub: 'NIGHTSHIFT 98.7 FM', color: '#fff0fb', glow: '#ff2e88', width: 1024, height: 320 });
    for (const side of [1, -1]) {
      const sg = signGroup(tex, 18, { aspect: 320 / 1024, doubleSided: false });
      sg.position.set(0, 0.2, side * 6.35); if (side < 0) sg.rotation.y = Math.PI; blimp.add(sg);
    }
  }
  const blimpLight = new THREE.PointLight('#ff4aa5', 0, 60); blimp.add(blimpLight);
  group.add(blimp);

  // Beacon points on the tallest towers
  const beaconGeo = new THREE.BufferGeometry();
  beaconGeo.setAttribute('position', new THREE.Float32BufferAttribute([24, 101, 24, -24, 78, -24, 24, 72, -24, -24, 75, 24], 3));
  const beacon = new THREE.Points(beaconGeo, new THREE.PointsMaterial({ size: 5, map: glowTexture(), color: '#ff3355', transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, toneMapped: false }));
  group.add(beacon);

  // Pre-rendered minimap
  const mapCanvas = document.createElement('canvas'); mapCanvas.width = mapCanvas.height = 512;
  const mg = mapCanvas.getContext('2d');
  const MH = 210, ms = 512 / (MH * 2);
  const mp = (v) => (v + MH) * ms;
  mg.fillStyle = '#1c2f4a'; mg.fillRect(0, 0, 512, 512);
  mg.fillStyle = '#c79177'; mg.fillRect(mp(-WORLD.HALF), mp(-WORLD.HALF), (WORLD.HALF * 2) * ms, (WORLD.HALF * 2) * ms);
  mg.fillStyle = '#4a3d66'; mg.fillRect(mp(-190), mp(-190), 380 * ms, 380 * ms);
  mg.fillStyle = '#8d6b9a';
  for (const cx of WORLD.BLOCKS) for (const cz of WORLD.BLOCKS) mg.fillRect(mp(cx - 16.5), mp(cz - 16.5), 33 * ms, 33 * ms);
  mg.fillStyle = '#2b2344';
  for (const b of buildings) {
    if (b.landmark === 'vice') mg.fillStyle = '#ff2e88'; else if (b.landmark === 'avalon') mg.fillStyle = '#22e6ff'; else mg.fillStyle = '#5a456f';
    mg.fillRect(mp(b.minX), mp(b.minZ), Math.max(2, b.w * ms), Math.max(2, b.d * ms));
  }
  mg.strokeStyle = '#e9c0d4'; mg.lineWidth = 9.5 * ms; mg.lineCap = 'round';
  for (const c of WORLD.ROADS) {
    mg.beginPath(); mg.moveTo(mp(c), mp(-150)); mg.lineTo(mp(c), mp(150)); mg.stroke();
    mg.beginPath(); mg.moveTo(mp(-150), mp(c)); mg.lineTo(mp(150), mp(c)); mg.stroke();
  }
  mg.strokeStyle = 'rgba(255,208,140,.65)'; mg.lineWidth = 1.2; mg.setLineDash([5, 5]);
  for (const c of WORLD.ROADS) {
    mg.beginPath(); mg.moveTo(mp(c), mp(-150)); mg.lineTo(mp(c), mp(150)); mg.stroke();
    mg.beginPath(); mg.moveTo(mp(-150), mp(c)); mg.lineTo(mp(150), mp(c)); mg.stroke();
  }
  mg.setLineDash([]);

  function boxMesh(w, h, d, color, x, y, z) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0.2 }));
    m.position.set(x, y, z); return m;
  }

  const roofAt = (x, z, belowY = Infinity) => {
    let best = 0;
    for (const b of buildings) {
      if (x > b.minX - 0.25 && x < b.maxX + 0.25 && z > b.minZ - 0.25 && z < b.maxZ + 0.25 && b.h <= belowY + 0.35) best = Math.max(best, b.h);
    }
    return best;
  };
  const topAt = (x, z) => {
    let best = 0;
    for (const b of buildings) if (x > b.minX && x < b.maxX && z > b.minZ && z < b.maxZ) best = Math.max(best, b.h);
    return best;
  };

  return {
    group, buildings, anchors, sky, skyMat, ocean, oceanMat, blimp, ferris, beacon, mapCanvas,
    roofAt, topAt, sunDir: WORLD.SUN_DIR,
    update(t, dt) {
      skyMat.uniforms.uTime.value = t;
      oceanMat.uniforms.uTime.value = t;
      blimp.position.set(Math.cos(t * 0.032) * 118, 68 + Math.sin(t * 0.064) * 2.5, Math.sin(t * 0.032) * 118);
      blimp.rotation.y = -(t * 0.032 + Math.PI / 2);
      blimpLight.intensity = 0;
      ferris.rotation.x = t * 0.18;
      const s = 0.65 + 0.35 * Math.pow(Math.max(0, Math.sin(t * 2.2)), 8);
      beacon.material.opacity = s;
      haloPoints.material.opacity = 0.5 + Math.sin(t * 1.7) * 0.07;
    },
  };
}
