import * as THREE from 'three'

let ANISO = 8
export function setAnisotropy(v) { ANISO = Math.min(8, v || 1) }

export function rng(seed = 1) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export function makeCanvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

export function toTexture(canvas, { srgb = true, repeat = null } = {}) {
  const t = new THREE.CanvasTexture(canvas)
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace
  t.anisotropy = ANISO
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(repeat[0], repeat[1])
  }
  t.needsUpdate = true
  return t
}

const hex = (c) => new THREE.Color(c)
function shade(color, amt) {
  const c = hex(color)
  if (amt >= 0) c.lerp(new THREE.Color('#ffffff'), amt)
  else c.lerp(new THREE.Color('#000000'), -amt)
  return '#' + c.getHexString()
}
function rgba(color, a) {
  const c = hex(color)
  return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`
}

// Reusable grainy overlay for painted / weathered surfaces
let _grain = null
function grainPattern(ctx, alpha = 0.08, scale = 1) {
  if (!_grain) {
    const c = makeCanvas(128, 128)
    const g = c.getContext('2d')
    const img = g.createImageData(128, 128)
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v
      img.data[i + 3] = 255
    }
    g.putImageData(img, 0, 0)
    _grain = c
  }
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.globalCompositeOperation = 'overlay'
  const p = ctx.createPattern(_grain, 'repeat')
  ctx.fillStyle = p
  ctx.scale(scale, scale)
  ctx.fillRect(0, 0, ctx.canvas.width / scale, ctx.canvas.height / scale)
  ctx.restore()
}

function grime(ctx, w, h, color, r, strength = 0.18) {
  for (let i = 0; i < 26; i++) {
    const x = r() * w
    const len = 30 + r() * h * 0.5
    const g = ctx.createLinearGradient(0, 0, 0, len)
    g.addColorStop(0, rgba(color, strength * (0.4 + r() * 0.8)))
    g.addColorStop(1, rgba(color, 0))
    ctx.fillStyle = g
    ctx.save()
    ctx.translate(x, r() * h * 0.4)
    ctx.fillRect(-2 - r() * 5, 0, 4 + r() * 8, len)
    ctx.restore()
  }
}

// ---------------------------------------------------------------------------
// Building facades: each texture tiles 4 bays x 4 floors
// ---------------------------------------------------------------------------
export function makeFacade(opts) {
  const {
    style = 'deco',
    base = '#e7a0a5',
    accent = '#ff4f8b',
    trim = '#f8ead6',
    glass = '#15333e',
    litRatio = 0.42,
    seed = 1,
  } = opts
  const S = 512, N = 4, cell = S / N
  const c = makeCanvas(S, S), e = makeCanvas(S, S)
  const ctx = c.getContext('2d'), ex = e.getContext('2d')
  const r = rng(seed * 9173 + 7)
  ctx.fillStyle = base
  ctx.fillRect(0, 0, S, S)
  ex.fillStyle = '#000'
  ex.fillRect(0, 0, S, S)

  // Background vertical light falloff
  const bg = ctx.createLinearGradient(0, 0, 0, S)
  bg.addColorStop(0, 'rgba(255,255,255,0.10)')
  bg.addColorStop(0.6, 'rgba(0,0,0,0.02)')
  bg.addColorStop(1, 'rgba(0,0,0,0.22)')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, S, S)

  if (style === 'brick') {
    const bh = 16, bw = 32
    for (let row = 0; row < S / bh; row++) {
      const off = (row % 2) * (bw / 2)
      for (let x = -bw; x < S + bw; x += bw) {
        const v = (r() - 0.5) * 0.16
        ctx.fillStyle = shade(base, v)
        ctx.fillRect(x + off + 1, row * bh + 1, bw - 2, bh - 2)
        if (r() < 0.08) {
          ctx.fillStyle = rgba(shade(base, -0.35), 0.35)
          ctx.fillRect(x + off + 1, row * bh + 1, bw - 2, bh - 2)
        }
      }
    }
    ctx.strokeStyle = rgba(shade(base, 0.28), 0.35)
    ctx.lineWidth = 1
    for (let row = 0; row <= S / bh; row++) {
      ctx.beginPath(); ctx.moveTo(0, row * bh); ctx.lineTo(S, row * bh); ctx.stroke()
    }
  } else if (style === 'warehouse') {
    for (let x = 0; x < S; x += 8) {
      ctx.fillStyle = x % 16 === 0 ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.12)'
      ctx.fillRect(x, 0, 3, S)
    }
    for (let i = 0; i < 16; i++) {
      const x = r() * S, y = r() * S, rr = 20 + r() * 60
      const g = ctx.createRadialGradient(x, y, 0, x, y, rr)
      g.addColorStop(0, 'rgba(92,42,18,0.30)')
      g.addColorStop(1, 'rgba(92,42,18,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2)
    }
  }

  const litColors = ['#ffd694', '#ffc078', '#ffe3b0', '#ff9f6e', '#b9e6ff', '#ffd0e6']

  for (let row = 0; row < N; row++) {
    for (let col = 0; col < N; col++) {
      const x = col * cell, y = row * cell
      const lit = r() < litRatio
      const lc = litColors[Math.floor(r() * litColors.length)]
      let wx, wy, ww, wh // window rect
      if (style === 'glass') {
        wx = x + 3; wy = y + 5; ww = cell - 6; wh = cell - 22
      } else if (style === 'deco' || style === 'hotel') {
        ww = 54; wh = 78; wx = x + (cell - ww) / 2; wy = y + 28
      } else if (style === 'brick') {
        ww = 60; wh = 76; wx = x + (cell - ww) / 2; wy = y + 30
      } else if (style === 'warehouse') {
        ww = 86; wh = 34; wx = x + (cell - ww) / 2; wy = y + 18
      } else {
        ww = 62; wh = 72; wx = x + (cell - ww) / 2; wy = y + 30
      }

      // ---------- style-specific surround ----------
      if (style === 'deco' || style === 'hotel') {
        // vertical pilaster + speed lines
        ctx.fillStyle = rgba(shade(base, 0.22), 0.4)
        ctx.fillRect(x, 0, 5, S)
        ctx.fillStyle = rgba(shade(base, -0.28), 0.3)
        ctx.fillRect(x + 5, 0, 2, S)
        // floor band
        ctx.fillStyle = rgba(shade(trim, -0.05), 0.75)
        ctx.fillRect(x, y + cell - 9, cell, 5)
        ctx.fillStyle = 'rgba(0,0,0,0.2)'
        ctx.fillRect(x, y + cell - 4, cell, 3)
        // eyebrow ledge
        ctx.fillStyle = 'rgba(0,0,0,0.28)'
        ctx.fillRect(wx - 13, wy - 11, ww + 26, 9)
        ctx.fillStyle = trim
        ctx.fillRect(wx - 15, wy - 16, ww + 30, 7)
        ctx.fillStyle = 'rgba(255,255,255,0.28)'
        ctx.fillRect(wx - 15, wy - 16, ww + 30, 2)
        // frame
        ctx.fillStyle = trim
        ctx.fillRect(wx - 5, wy - 4, ww + 10, wh + 12)
        ctx.fillStyle = 'rgba(0,0,0,0.25)'
        ctx.fillRect(wx + ww + 2, wy, 3, wh + 8)
        // awning on some
        if (r() < 0.35) {
          const ac = [accent, '#1fb5a8', '#f2b84b', '#f7f1e3'][Math.floor(r() * 4)]
          ctx.fillStyle = ac
          ctx.fillRect(wx - 8, wy - 2, ww + 16, 14)
          ctx.fillStyle = 'rgba(0,0,0,0.25)'
          ctx.fillRect(wx - 8, wy + 11, ww + 16, 4)
        }
      } else if (style === 'brick') {
        ctx.fillStyle = trim
        ctx.fillRect(wx - 10, wy - 15, ww + 20, 11)
        ctx.fillStyle = 'rgba(0,0,0,0.32)'
        ctx.fillRect(wx - 12, wy - 4, ww + 24, 5)
        ctx.fillRect(wx - 8, wy + wh + 5, ww + 16, 8)
        ctx.fillStyle = trim
        ctx.fillRect(wx - 6, wy - 2, ww + 12, wh + 10)
        ctx.fillStyle = '#2a1d1a'
        ctx.fillRect(wx - 1, wy + 2, ww + 2, wh + 2)
        // AC unit
        if (r() < 0.4) {
          const ax = x + 12 + r() * 60, ay = y + cell - 32
          ctx.fillStyle = '#8a8f93'
          ctx.fillRect(ax, ay, 34, 22)
          ctx.fillStyle = '#5a5f64'
          for (let k = 0; k < 4; k++) ctx.fillRect(ax + 4, ay + 4 + k * 4, 26, 2)
          ctx.fillStyle = 'rgba(0,0,0,0.25)'
          ctx.fillRect(ax, ay + 22, 34, 4)
        }
      } else if (style === 'stucco') {
        ctx.fillStyle = rgba(shade(base, -0.22), 0.55)
        ctx.fillRect(wx - 8, wy - 10, ww + 16, 6)
        ctx.fillStyle = shade(trim, -0.08)
        ctx.fillRect(wx - 5, wy - 4, ww + 10, wh + 10)
        // shutters
        const sc = r() < 0.5 ? accent : shade(base, 0.55)
        ctx.fillStyle = sc
        ctx.fillRect(wx - 20, wy, 14, wh)
        ctx.fillRect(wx + ww + 6, wy, 14, wh)
        ctx.fillStyle = 'rgba(0,0,0,0.22)'
        for (let s = 0; s < 4; s++) {
          ctx.fillRect(wx - 19, wy + 4 + s * (wh / 4), 12, 2)
          ctx.fillRect(wx + ww + 7, wy + 4 + s * (wh / 4), 12, 2)
        }
        // little balcony rail on some
        if (r() < 0.3) {
          ctx.fillStyle = 'rgba(20,20,26,0.75)'
          ctx.fillRect(wx - 14, wy + wh + 2, ww + 28, 4)
          for (let b = 0; b <= 8; b++) ctx.fillRect(wx - 14 + b * ((ww + 28) / 8), wy + wh - 16, 2, 20)
        }
      } else if (style === 'warehouse') {
        ctx.fillStyle = 'rgba(0,0,0,0.22)'
        ctx.fillRect(wx - 4, wy - 4, ww + 8, wh + 8)
        ctx.fillStyle = '#10151a'
        ctx.fillRect(wx, wy, ww, wh)
        ctx.fillStyle = 'rgba(255,255,255,0.16)'
        for (let k = 1; k < 4; k++) ctx.fillRect(wx + k * (ww / 4), wy, 2, wh)
      } else if (style === 'glass') {
        // spandrel band
        ctx.fillStyle = shade(base, -0.25)
        ctx.fillRect(x, y + cell - 18, cell, 18)
        ctx.fillStyle = 'rgba(255,255,255,0.10)'
        ctx.fillRect(x, y + cell - 18, cell, 2)
        ctx.fillStyle = rgba(trim, 0.75)
        ctx.fillRect(x, y, 4, cell)
      }

      // ---------- glass ----------
      if (style === 'glass') {
        const g = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh)
        const gTop = shade(glass, 0.25 + r() * 0.1)
        g.addColorStop(0, gTop)
        g.addColorStop(0.45, shade(glass, 0.02))
        g.addColorStop(1, shade(glass, -0.22))
        ctx.fillStyle = g
        ctx.fillRect(wx, wy, ww, wh)
        // reflection slash
        ctx.save()
        ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip()
        ctx.globalAlpha = 0.10 + r() * 0.12
        ctx.fillStyle = '#ffd9b0'
        ctx.beginPath()
        ctx.moveTo(wx + 18 + r() * 30, wy); ctx.lineTo(wx + 50 + r() * 20, wy)
        ctx.lineTo(wx + 10, wy + wh); ctx.lineTo(wx - 22, wy + wh); ctx.closePath(); ctx.fill()
        ctx.restore()
        // interior blinds if not lit
        if (!lit && r() < 0.35) {
          ctx.fillStyle = 'rgba(205,215,220,0.22)'
          ctx.fillRect(wx, wy, ww, 10 + r() * 34)
        }
        ctx.fillStyle = lit ? lc : 'rgba(0,0,0,0.25)'
        ctx.fillRect(wx, wy + wh - 5, ww, 5)
      } else if (style !== 'warehouse') {
        const g = ctx.createLinearGradient(wx, wy, wx + ww * 0.4, wy + wh)
        g.addColorStop(0, shade(glass, 0.35))
        g.addColorStop(0.45, glass)
        g.addColorStop(1, shade(glass, -0.25))
        ctx.fillStyle = g
        ctx.fillRect(wx, wy, ww, wh)
        // diagonal reflection
        ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip()
        ctx.fillStyle = 'rgba(255,220,190,0.13)'
        ctx.beginPath(); ctx.moveTo(wx + ww * 0.25, wy); ctx.lineTo(wx + ww * 0.65, wy); ctx.lineTo(wx + ww * 0.15, wy + wh); ctx.lineTo(wx - ww * 0.25, wy + wh); ctx.fill()
        ctx.restore()
        // mullions
        ctx.fillStyle = style === 'brick' ? '#241b18' : trim
        const mw = style === 'brick' ? 4 : 3
        ctx.fillRect(wx + ww / 2 - mw / 2, wy, mw, wh)
        ctx.fillRect(wx, wy + wh * 0.48, ww, mw)
      } else {
        if (lit) {
          ctx.fillStyle = rgba(lc, 0.5)
          ctx.fillRect(wx, wy, ww, wh)
        }
      }

      // ---------- lit window ----------
      if (lit && style !== 'warehouse') {
        const ir = 6
        const gg = ctx.createLinearGradient(wx, wy, wx, wy + wh)
        gg.addColorStop(0, '#fff2c9')
        gg.addColorStop(0.55, lc)
        gg.addColorStop(1, '#c96a3b')
        ctx.fillStyle = gg
        ctx.fillRect(wx + 3, wy + 3, ww - 6, wh - 6)
        // curtains / blinds / silhouettes
        const kind = r()
        if (kind < 0.45) {
          ctx.fillStyle = 'rgba(80,38,30,0.35)'
          for (let b = 0; b < 5; b++) ctx.fillRect(wx + 3, wy + 3 + b * 8, ww - 6, 2)
        } else if (kind < 0.75) {
          ctx.fillStyle = 'rgba(110,50,40,0.45)'
          ctx.fillRect(wx + 3, wy + 3, ww * 0.24, wh - 6)
          ctx.fillRect(wx + ww - 3 - ww * 0.24, wy + 3, ww * 0.24, wh - 6)
        } else {
          ctx.fillStyle = 'rgba(50,25,25,0.55)'
          ctx.beginPath(); ctx.arc(wx + ww * (0.35 + r() * 0.3), wy + wh * 0.62, 10, 0, Math.PI * 2); ctx.fill()
          ctx.fillRect(wx + ww * 0.5 - 15, wy + wh * 0.72, 30, wh)
        }
        // emissive map
        const eg = ex.createLinearGradient(wx, wy, wx, wy + wh)
        eg.addColorStop(0, '#fff0c8')
        eg.addColorStop(1, lc)
        ex.fillStyle = eg
        ex.fillRect(wx + 3, wy + 3, ww - 6, wh - 6)
        if (kind < 0.45) {
          ex.fillStyle = 'rgba(40,14,10,0.45)'
          for (let b = 0; b < 5; b++) ex.fillRect(wx + 3, wy + 3 + b * 8, ww - 6, 2)
        } else if (kind < 0.75) {
          ex.fillStyle = 'rgba(30,10,8,0.55)'
          ex.fillRect(wx + 3, wy + 3, ww * 0.24, wh - 6)
          ex.fillRect(wx + ww - 3 - ww * 0.24, wy + 3, ww * 0.24, wh - 6)
        } else {
          ex.fillStyle = 'rgba(20,8,8,0.62)'
          ex.beginPath(); ex.arc(wx + ww * 0.5, wy + wh * 0.62, 10, 0, Math.PI * 2); ex.fill()
          ex.fillRect(wx + ww * 0.5 - 15, wy + wh * 0.72, 30, wh)
        }
        // re-draw mullions over the lit glass
        ex.fillStyle = '#000'
        if (style === 'glass') {
          ex.fillRect(x, y + cell - 18, cell, 18)
          ex.fillRect(x, y, 4, cell)
        } else if (style !== 'warehouse') {
          const mw = style === 'brick' ? 4 : 3
          ex.fillRect(wx + ww / 2 - mw / 2, wy, mw, wh)
          ex.fillRect(wx, wy + wh * 0.48, ww, mw)
        }
      }
      // dark unlit mullions too for glass
      if (!lit && style === 'glass') {
        ctx.fillStyle = rgba(trim, 0.5)
        ctx.fillRect(x, y, 4, cell)
        ctx.fillRect(x, y + cell - 18, cell, 2)
      }
    }
  }

  if (style === 'warehouse') {
    // roll-up doors along bottom of some cells
    for (let col = 0; col < N; col++) {
      const x = col * cell + 14, y = S - 86
      ctx.fillStyle = '#232a2f'; ctx.fillRect(x, y, cell - 28, 86)
      ctx.fillStyle = 'rgba(255,255,255,0.10)'
      for (let k = 0; k < 12; k++) ctx.fillRect(x, y + k * 7, cell - 28, 2)
      ctx.strokeStyle = '#c7a23a'; ctx.lineWidth = 4; ctx.strokeRect(x + 7, y + 7, cell - 42, 72)
    }
  }

  grime(ctx, S, S, '#1c1614', r, style === 'deco' || style === 'hotel' ? 0.12 : 0.2)
  grainPattern(ctx, style === 'glass' ? 0.07 : 0.16)

  const map = toTexture(c, { repeat: [1, 1] })
  const emissiveMap = toTexture(e, { repeat: [1, 1] })
  map.wrapS = map.wrapT = emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping
  return { map, emissiveMap }
}

// Storefront strip: two shop bays, tiles horizontally. 4.2m tall per tile repeat.
export function makeShopfront(palette = 0, seed = 1) {
  const W = 512, H = 256
  const c = makeCanvas(W, H), e = makeCanvas(W, H)
  const ctx = c.getContext('2d'), ex = e.getContext('2d')
  const r = rng(seed * 331 + 11)
  const awnings = [['#e83e6d', '#fff1e0'], ['#16a6a0', '#fff1e0'], ['#f0a72f', '#2a1a35'], ['#7b4bd6', '#ffe8f2'], ['#1a1f36', '#ffcf5c']]
  const [a1, a2] = awnings[palette % awnings.length]
  ctx.fillStyle = '#1a171d'; ctx.fillRect(0, 0, W, H)
  ex.fillStyle = '#000'; ex.fillRect(0, 0, W, H)
  for (let s = 0; s < 2; s++) {
    const x = s * 256
    const top = 50
    // pilasters
    ctx.fillStyle = '#2a252e'; ctx.fillRect(x, 0, 12, H); ctx.fillRect(x + 244, 0, 12, H)
    // awning
    const stripes = 8
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 ? a2 : a1
      ctx.fillRect(x + 12 + i * (232 / stripes), 14, 232 / stripes + 1, 42)
    }
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x + 12, 52, 232, 8)
    // glass shop window
    const gx = x + 26, gy = top + 18, gw = 148, gh = 160
    const g = ctx.createLinearGradient(0, gy, 0, gy + gh)
    const warm = [['#ffdf9e', '#e8843c', '#3a1e1a'], ['#c9f4ff', '#3aa2ba', '#132a36'], ['#ffd1e8', '#c25598', '#2a1328']][palette % 3]
    g.addColorStop(0, warm[0]); g.addColorStop(0.5, warm[1]); g.addColorStop(1, warm[2])
    ctx.fillStyle = g; ctx.fillRect(gx, gy, gw, gh)
    ex.fillStyle = g; ex.fillRect(gx, gy, gw, gh)
    // shelves / silhouettes
    for (let k = 0; k < 4; k++) {
      const sy = gy + 34 + k * 34
      ctx.fillStyle = 'rgba(30,15,15,0.42)'; ctx.fillRect(gx, sy, gw, 5)
      for (let b = 0; b < 8; b++) {
        ctx.fillStyle = `hsla(${r() * 360},55%,60%,0.55)`
        ctx.fillRect(gx + 6 + b * 18 + r() * 4, sy - 12 - r() * 6, 9, 12 + r() * 6)
      }
    }
    // mannequin / patron silhouette
    ctx.fillStyle = 'rgba(18,8,12,0.75)'
    const mx = gx + 40 + r() * 70
    ctx.beginPath(); ctx.arc(mx, gy + 72, 12, 0, Math.PI * 2); ctx.fill()
    ctx.fillRect(mx - 16, gy + 84, 32, 76)
    // mullions
    ctx.fillStyle = '#141116'; ctx.fillRect(gx + gw / 2 - 3, gy, 6, gh); ctx.fillRect(gx, gy + 72, gw, 5)
    ctx.strokeStyle = '#3a323a'; ctx.lineWidth = 4; ctx.strokeRect(gx, gy, gw, gh)
    // door
    const dx = x + 186, dw = 50, dy = top + 18, dh = 180
    ctx.fillStyle = '#241c23'; ctx.fillRect(dx, dy, dw, dh)
    const dg = ctx.createLinearGradient(0, dy, 0, dy + dh)
    dg.addColorStop(0, warm[0]); dg.addColorStop(1, warm[2])
    ctx.fillStyle = dg; ctx.fillRect(dx + 7, dy + 8, dw - 14, dh - 26)
    ex.fillStyle = dg; ex.fillRect(dx + 7, dy + 8, dw - 14, dh - 26)
    ctx.fillStyle = '#b9a67c'; ctx.fillRect(dx + dw - 14, dy + 98, 4, 18)
    // transom light
    ctx.fillStyle = rgba(a1, 0.9); ctx.fillRect(x + 18, H - 22, 220, 6)
    ex.fillStyle = a1; ex.fillRect(x + 18, H - 22, 220, 6)
    ex.fillStyle = '#000'; ex.fillRect(x, 0, 12, H); ex.fillRect(x + 244, 0, 12, H)
  }
  grainPattern(ctx, 0.1)
  const map = toTexture(c)
  const emissiveMap = toTexture(e)
  map.wrapS = emissiveMap.wrapS = THREE.RepeatWrapping
  return { map, emissiveMap }
}

// Neon sign texture
export function makeSign(text, opts = {}) {
  const { color = '#ff2d87', color2 = '#ffb347', vertical = false, script = false, size = 1 } = opts
  const W = vertical ? 192 : 640, H = vertical ? 640 : 176
  const c = makeCanvas(W, H)
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, W, H)
  // backing plate
  const pad = 10
  ctx.fillStyle = 'rgba(9,7,22,0.78)'
  roundRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 18)
  ctx.fill()
  // neon frame
  ctx.save()
  ctx.shadowColor = color; ctx.shadowBlur = 22
  ctx.strokeStyle = color; ctx.lineWidth = 6
  roundRect(ctx, pad + 7, pad + 7, W - pad * 2 - 14, H - pad * 2 - 14, 14)
  ctx.stroke()
  ctx.shadowBlur = 10; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2
  roundRect(ctx, pad + 7, pad + 7, W - pad * 2 - 14, H - pad * 2 - 14, 14)
  ctx.stroke()
  ctx.restore()

  const drawText = (t, x, y, fs, fill, stroke) => {
    ctx.save()
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.font = `${script ? '400' : '400'} ${fs}px ${script ? '"Pacifico", "Brush Script MT", cursive' : '"Bebas Neue", Impact, "Arial Narrow", sans-serif'}`
    ctx.shadowColor = stroke; ctx.shadowBlur = 24
    ctx.fillStyle = fill
    // glow passes
    ctx.fillText(t, x, y)
    ctx.shadowBlur = 8
    ctx.fillText(t, x, y)
    ctx.restore()
  }

  if (vertical) {
    const chars = text.replace(/\s+/g, '').split('')
    const fs = Math.min(110, (H - 90) / chars.length * 0.92)
    chars.forEach((ch, i) => {
      const y = 62 + (i + 0.5) * ((H - 124) / chars.length)
      const g = ctx.createLinearGradient(0, y - fs / 2, 0, y + fs / 2)
      g.addColorStop(0, '#fff3e6'); g.addColorStop(0.5, color2); g.addColorStop(1, color)
      drawText(ch, W / 2, y, fs, g, color)
    })
  } else {
    let fs = 108 * size
    ctx.font = `400 ${fs}px ${script ? '"Pacifico", cursive' : '"Bebas Neue", Impact, sans-serif'}`
    while (ctx.measureText(text).width > W - 90 && fs > 24) {
      fs -= 4
      ctx.font = `400 ${fs}px ${script ? '"Pacifico", cursive' : '"Bebas Neue", Impact, sans-serif'}`
    }
    const g = ctx.createLinearGradient(0, H * 0.2, 0, H * 0.8)
    g.addColorStop(0, '#fff6e8'); g.addColorStop(0.45, color2); g.addColorStop(1, color)
    drawText(text, W / 2, H / 2 + 4, fs, g, color)
  }
  const t = toTexture(c)
  return t
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

// ---------------------------------------------------------------------------
// Ground / road materials
// ---------------------------------------------------------------------------
export function makeRoadTexture(seed = 1) {
  const W = 256, H = 1024
  const c = makeCanvas(W, H), r = rng(seed * 71 + 3)
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#202127'
  ctx.fillRect(0, 0, W, H)
  // patches
  for (let i = 0; i < 22; i++) {
    ctx.fillStyle = `rgba(${r() < 0.5 ? 10 : 60},${r() < 0.5 ? 10 : 62},${r() < 0.5 ? 14 : 68},${0.10 + r() * 0.14})`
    ctx.fillRect(r() * W, r() * H, 20 + r() * 70, 30 + r() * 110)
  }
  // cracks
  ctx.strokeStyle = 'rgba(6,6,9,0.5)'; ctx.lineWidth = 1.4
  for (let i = 0; i < 12; i++) {
    let x = r() * W, y = r() * H
    ctx.beginPath(); ctx.moveTo(x, y)
    for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 28; y += 12 + r() * 30; ctx.lineTo(x, y) }
    ctx.stroke()
  }
  grainPattern(ctx, 0.22, 2)

  // lane markings - 16px per metre
  const mark = (x, w, color, alpha) => {
    ctx.fillStyle = color; ctx.globalAlpha = alpha
    ctx.fillRect(x - w / 2, 0, w, H)
    ctx.globalAlpha = 1
  }
  mark(8, 4, '#e9e4d4', 0.72)
  mark(W - 8, 4, '#e9e4d4', 0.72)
  mark(W / 2 - 4, 4, '#e8b63a', 0.9)
  mark(W / 2 + 4, 4, '#e8b63a', 0.9)
  // dashed lane dividers (4m and 12m -> x=64,192): 4m paint, 4m gap over 32m -> 128px / 128px repeat 4x
  for (const x of [64, 192]) {
    for (let k = 0; k < 4; k++) {
      ctx.fillStyle = 'rgba(235,231,218,0.78)'
      ctx.fillRect(x - 2.5, k * 256 + 32, 5, 128)
    }
  }
  // wear on paint
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = 'rgba(26,27,32,0.35)'
    const mx = r() < 0.5 ? 8 : r() < 0.5 ? W - 8 : W / 2 + (r() - 0.5) * 14
    ctx.fillRect(mx - 4, r() * H, 8, 4 + r() * 22)
  }
  const t = toTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}

export function makeAsphaltPlain(seed = 2) {
  const S = 256, c = makeCanvas(S, S), ctx = c.getContext('2d'), r = rng(seed * 19)
  ctx.fillStyle = '#222329'; ctx.fillRect(0, 0, S, S)
  for (let i = 0; i < 18; i++) {
    ctx.fillStyle = `rgba(${r() < 0.5 ? 8 : 66},${r() < 0.5 ? 8 : 68},${r() < 0.5 ? 12 : 74},${0.12 + r() * 0.14})`
    ctx.fillRect(r() * S, r() * S, 30 + r() * 80, 30 + r() * 80)
  }
  ctx.strokeStyle = 'rgba(5,5,8,0.5)'; ctx.lineWidth = 1.5
  for (let i = 0; i < 7; i++) {
    let x = r() * S, y = r() * S
    ctx.beginPath(); ctx.moveTo(x, y)
    for (let k = 0; k < 5; k++) { x += (r() - 0.5) * 45; y += (r() - 0.5) * 45; ctx.lineTo(x, y) }
    ctx.stroke()
  }
  grainPattern(ctx, 0.24, 2)
  return toTexture(c, { repeat: [4, 4] })
}

export function makeConcrete(seed = 4, base = '#a39a8e') {
  const S = 256, c = makeCanvas(S, S), ctx = c.getContext('2d'), r = rng(seed * 53)
  ctx.fillStyle = base; ctx.fillRect(0, 0, S, S)
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = `rgba(${r() < 0.5 ? 40 : 230},${r() < 0.5 ? 36 : 224},${r() < 0.5 ? 34 : 214},${0.04 + r() * 0.06})`
    ctx.beginPath(); ctx.ellipse(r() * S, r() * S, 15 + r() * 50, 10 + r() * 30, r() * 3, 0, 7); ctx.fill()
  }
  // slab joints
  ctx.strokeStyle = 'rgba(30,26,24,0.55)'; ctx.lineWidth = 3
  ctx.strokeRect(1.5, 1.5, S - 3, S - 3)
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.5
  ctx.strokeRect(4, 4, S - 8, S - 8)
  // crack
  ctx.strokeStyle = 'rgba(25,22,20,0.5)'; ctx.lineWidth = 1.2
  let x = r() * S, y = r() * S
  ctx.beginPath(); ctx.moveTo(x, y)
  for (let k = 0; k < 5; k++) { x += (r() - 0.5) * 34; y += (r() - 0.3) * 26; ctx.lineTo(x, y) }
  ctx.stroke()
  grainPattern(ctx, 0.2, 1.2)
  const t = toTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}

export function makeRoofTexture() {
  const S = 128, c = makeCanvas(S, S), ctx = c.getContext('2d')
  ctx.fillStyle = '#3a383e'; ctx.fillRect(0, 0, S, S)
  grainPattern(ctx, 0.28, 1.5)
  const t = toTexture(c, { repeat: [4, 4] })
  return t
}

export function makeSandTexture() {
  const S = 512, c = makeCanvas(S, S), ctx = c.getContext('2d'), r = rng(31)
  ctx.fillStyle = '#c99663'; ctx.fillRect(0, 0, S, S)
  for (let y = 0; y < S; y++) {
    const v = Math.sin(y * 0.13) * 0.5 + Math.sin(y * 0.31 + 1.2) * 0.5
    ctx.fillStyle = `rgba(${v > 0 ? 255 : 70},${v > 0 ? 225 : 48},${v > 0 ? 180 : 36},${Math.abs(v) * 0.09})`
    ctx.fillRect(0, y, S, 2)
  }
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = r() < 0.5 ? 'rgba(255,240,210,0.16)' : 'rgba(80,50,30,0.16)'
    ctx.fillRect(r() * S, r() * S, 1.5, 1.5)
  }
  const t = toTexture(c, { repeat: [20, 4] })
  return t
}

export function makeGrassTexture() {
  const S = 256, c = makeCanvas(S, S), ctx = c.getContext('2d'), r = rng(77)
  ctx.fillStyle = '#3d6b3d'; ctx.fillRect(0, 0, S, S)
  for (let i = 0; i < 2600; i++) {
    ctx.strokeStyle = `rgba(${40 + r() * 50},${90 + r() * 70},${40 + r() * 40},${0.35})`
    const x = r() * S, y = r() * S
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - 0.5) * 3, y - 3 - r() * 5); ctx.stroke()
  }
  const t = toTexture(c, { repeat: [14, 14] })
  return t
}

export function makeWaterNormal() {
  const S = 256, c = makeCanvas(S, S), ctx = c.getContext('2d'), img = ctx.createImageData(S, S)
  const h = new Float32Array(S * S)
  const r = rng(9)
  const waves = []
  for (let i = 0; i < 14; i++) waves.push({ kx: (Math.floor(r() * 5) - 2) * 2 * Math.PI / S, ky: (Math.floor(r() * 5) + 1) * 2 * Math.PI / S, a: 0.3 + r() * 0.7, p: r() * 6.28 })
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let v = 0
    for (const w of waves) v += Math.sin(w.kx * x + w.ky * y + w.p) * w.a
    h[y * S + x] = v
  }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = h[y * S + ((x + 1) % S)] - h[y * S + ((x - 1 + S) % S)]
    const dy = h[((y + 1) % S) * S + x] - h[((y - 1 + S) % S) * S + x]
    const i = (y * S + x) * 4
    img.data[i] = 128 - dx * 36; img.data[i + 1] = 128 - dy * 36; img.data[i + 2] = 255; img.data[i + 3] = 255
  }
  ctx.putImageData(img, 0, 0)
  const t = toTexture(c, { srgb: false, repeat: [70, 34] })
  return t
}

// ---------------------------------------------------------------------------
// FX sprite textures
// ---------------------------------------------------------------------------
export function makeGlowTexture(hard = 0.1) {
  const S = 128, c = makeCanvas(S, S), ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(S / 2, S / 2, S * hard * 0.5, S / 2, S / 2, S / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,255,255,0.65)')
  g.addColorStop(0.55, 'rgba(255,255,255,0.18)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S)
  return toTexture(c, { srgb: false })
}

export function makeSmokeTexture() {
  const S = 128, c = makeCanvas(S, S), ctx = c.getContext('2d')
  for (let i = 0; i < 9; i++) {
    const x = 64 + (Math.random() - 0.5) * 34, y = 64 + (Math.random() - 0.5) * 34, rad = 22 + Math.random() * 24
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad)
    g.addColorStop(0, 'rgba(255,255,255,0.34)')
    g.addColorStop(0.6, 'rgba(255,255,255,0.12)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S)
  }
  return toTexture(c, { srgb: false })
}

export function makeRadialAlpha() {
  const S = 128, c = makeCanvas(S, S), ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.55, 'rgba(255,255,255,0.85)')
  g.addColorStop(0.82, 'rgba(255,255,255,0.3)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S)
  return toTexture(c, { srgb: false })
}

export function makeBillboard(text, sub, palette = 0) {
  const W = 512, H = 256, c = makeCanvas(W, H), ctx = c.getContext('2d')
  const bgs = [['#ff3d81', '#5a1a7a', '#ffd36e'], ['#12b5c9', '#123c79', '#ffe36e'], ['#ff8c2e', '#b21e57', '#fff0cf']]
  const [a, b, d] = bgs[palette % bgs.length]
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, a); g.addColorStop(1, b)
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
  // sun stripes
  ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = d
  for (let i = 0; i < 8; i++) ctx.fillRect(0, H * 0.62 + i * 14, W, 4 + i)
  ctx.restore()
  ctx.fillStyle = d; ctx.textAlign = 'center'
  ctx.font = '400 120px "Bebas Neue", Impact, sans-serif'
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 6
  ctx.fillText(text, W / 2, H * 0.54)
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0
  ctx.font = '800 26px "Inter", Arial, sans-serif'
  ctx.fillStyle = '#fff6e6'
  ctx.fillText(sub, W / 2, H * 0.82)
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 8; ctx.strokeRect(10, 10, W - 20, H - 20)
  return toTexture(c)
}

export function makePalmLeafGeometry() {
  // not a texture - kept elsewhere
  return null
}
