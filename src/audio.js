// Fully procedural WebAudio: synthwave soundtrack, engine, tyres, siren and SFX.
export class AudioEngine {
  constructor() {
    this.ctx = null
    this.muted = false
    this.musicOn = false
    this.engineOn = false
    this.started = false
    this.musicVol = 0.55
  }

  init() {
    if (this.ctx) return
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    this.ctx = new AC()
    const c = this.ctx
    this.master = c.createGain()
    this.master.gain.value = this.muted ? 0 : 0.62
    this.comp = c.createDynamicsCompressor()
    this.comp.threshold.value = -16; this.comp.knee.value = 18; this.comp.ratio.value = 4; this.comp.attack.value = 0.004; this.comp.release.value = 0.18
    this.master.connect(this.comp); this.comp.connect(c.destination)
    this.musicBus = c.createGain(); this.musicBus.gain.value = 0.0; this.musicBus.connect(this.master)
    this.sfxBus = c.createGain(); this.sfxBus.gain.value = 0.9; this.sfxBus.connect(this.master)
    // noise buffer
    const len = c.sampleRate * 2
    this.noiseBuf = c.createBuffer(1, len, c.sampleRate)
    const data = this.noiseBuf.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
    // simple delay for arp
    this.delay = c.createDelay(1.0); this.delay.delayTime.value = 0.42
    this.delayFb = c.createGain(); this.delayFb.gain.value = 0.3
    this.delayFilter = c.createBiquadFilter(); this.delayFilter.type = 'lowpass'; this.delayFilter.frequency.value = 2400
    this.delay.connect(this.delayFilter); this.delayFilter.connect(this.delayFb); this.delayFb.connect(this.delay); this.delayFilter.connect(this.musicBus)
    this.arpBus = c.createGain(); this.arpBus.gain.value = 0.10; this.arpBus.connect(this.musicBus); this.arpBus.connect(this.delay)
    this.bassBus = c.createGain(); this.bassBus.gain.value = 0.2; this.bassBus.connect(this.musicBus)
    this.padBus = c.createGain(); this.padBus.gain.value = 0.13; this.padBus.connect(this.musicBus)
    this.drumBus = c.createGain(); this.drumBus.gain.value = 0.35; this.drumBus.connect(this.musicBus)

    this._setupEngine()
    this._setupSkid()
    this._setupSiren()
  }

  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}) }
  setMuted(m) {
    this.muted = m
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.62, this.ctx.currentTime, 0.05)
  }

  startMusic() {
    if (!this.ctx || this.musicOn) return
    this.musicOn = true
    this.musicBus.gain.setTargetAtTime(this.musicVol, this.ctx.currentTime, 1.2)
    this.step = 0
    this.nextStepTime = this.ctx.currentTime + 0.1
    this.timer = setInterval(() => this._scheduleMusic(), 30)
  }
  setMusicVolume(v) { this.musicVol = v; if (this.ctx && this.musicOn) this.musicBus.gain.setTargetAtTime(v, this.ctx.currentTime, 0.2) }

  _scheduleMusic() {
    const c = this.ctx
    if (!c) return
    const bpm = 96, stepDur = 60 / bpm / 4
    while (this.nextStepTime < c.currentTime + 0.14) {
      this._musicStep(this.step, this.nextStepTime)
      this.step++
      this.nextStepTime += stepDur
    }
  }

  _musicStep(step, t) {
    const bar = Math.floor(step / 16) % 4
    const s = step % 16
    // chords: Am, F, C, G (moody synthwave)
    const chords = [
      { root: 55.0, notes: [220.0, 261.63, 329.63] },
      { root: 43.65, notes: [174.61, 220.0, 261.63] },
      { root: 65.41, notes: [196.0, 246.94, 329.63] },
      { root: 49.0, notes: [196.0, 246.94, 293.66] },
    ]
    const ch = chords[bar]
    // pad at bar start
    if (s === 0) {
      for (const n of ch.notes) for (const det of [-7, 6]) {
        const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = n; o.detune.value = det
        const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1250, t + 1.2); f.Q.value = 0.7
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.15, t + 0.5); g.gain.linearRampToValueAtTime(0.12, t + 1.9); g.gain.linearRampToValueAtTime(0, t + 2.5)
        o.connect(f); f.connect(g); g.connect(this.padBus); o.start(t); o.stop(t + 2.6)
      }
    }
    // bass line
    const bassSteps = [0, 3, 6, 8, 11, 14]
    if (bassSteps.includes(s)) {
      const f = ch.root * (s === 6 || s === 14 ? 2 : 1)
      const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f
      const o2 = this.ctx.createOscillator(); o2.type = 'square'; o2.frequency.value = f / 2
      const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(420, t); lp.frequency.exponentialRampToValueAtTime(110, t + 0.22); lp.Q.value = 3
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.42, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26)
      const g2 = this.ctx.createGain(); g2.gain.value = 0.3
      o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(this.bassBus); o.start(t); o2.start(t); o.stop(t + 0.3); o2.stop(t + 0.3)
    }
    // arpeggio
    const arpPat = [0, 1, 2, 1, 0, 2, 1, 2, 0, 1, 2, 1, 2, 0, 1, 2]
    if (bar !== 0 || s >= 8) {
      const idx = arpPat[s]
      const oct = (s % 8 === 3 || s % 8 === 6) ? 2 : 1
      const n = ch.notes[idx] * oct
      const o = this.ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = n
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.32, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18)
      o.connect(g); g.connect(this.arpBus); o.start(t); o.stop(t + 0.22)
    }
    // drums
    if (s === 0 || s === 8 || s === 10 || (bar === 3 && s === 14)) this._kick(t)
    if (s === 4 || s === 12) this._snare(t)
    if (s % 2 === 1) this._hat(t, s % 4 === 3 ? 0.9 : 0.55)
    if (bar === 3 && s >= 12) this._hat(t + 0.08, 0.4)
  }

  _kick(t) {
    const c = this.ctx
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12)
    const g = c.createGain(); g.gain.setValueAtTime(0.95, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.28)
    o.connect(g); g.connect(this.drumBus); o.start(t); o.stop(t + 0.3)
  }
  _snare(t) {
    const c = this.ctx
    const src = c.createBufferSource(); src.buffer = this.noiseBuf
    const hp = c.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = 1800; hp.Q.value = 0.6
    const g = c.createGain(); g.gain.setValueAtTime(0.55, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2)
    src.connect(hp); hp.connect(g); g.connect(this.drumBus); src.start(t, Math.random()); src.stop(t + 0.22)
    const o = c.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(120, t + 0.1)
    const g2 = c.createGain(); g2.gain.setValueAtTime(0.35, t); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.12)
    o.connect(g2); g2.connect(this.drumBus); o.start(t); o.stop(t + 0.14)
  }
  _hat(t, vel) {
    const c = this.ctx
    const src = c.createBufferSource(); src.buffer = this.noiseBuf
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7200
    const g = c.createGain(); g.gain.setValueAtTime(0.2 * vel, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.045)
    src.connect(hp); hp.connect(g); g.connect(this.drumBus); src.start(t, Math.random()); src.stop(t + 0.06)
  }

  // ----------------------------------------------------------------- engine
  _setupEngine() {
    const c = this.ctx
    this.engOsc1 = c.createOscillator(); this.engOsc1.type = 'sawtooth'; this.engOsc1.frequency.value = 55
    this.engOsc2 = c.createOscillator(); this.engOsc2.type = 'square'; this.engOsc2.frequency.value = 27.5
    this.engFilter = c.createBiquadFilter(); this.engFilter.type = 'lowpass'; this.engFilter.frequency.value = 380; this.engFilter.Q.value = 1.6
    this.engGain = c.createGain(); this.engGain.gain.value = 0
    const g2 = c.createGain(); g2.gain.value = 0.35
    this.engOsc1.connect(this.engFilter); this.engOsc2.connect(g2); g2.connect(this.engFilter); this.engFilter.connect(this.engGain); this.engGain.connect(this.master)
    this.engOsc1.start(); this.engOsc2.start()
    this.engNoise = c.createBufferSource(); this.engNoise.buffer = this.noiseBuf; this.engNoise.loop = true
    this.engNoiseF = c.createBiquadFilter(); this.engNoiseF.type = 'bandpass'; this.engNoiseF.frequency.value = 700; this.engNoiseF.Q.value = 0.8
    this.engNoiseG = c.createGain(); this.engNoiseG.gain.value = 0
    this.engNoise.connect(this.engNoiseF); this.engNoiseF.connect(this.engNoiseG); this.engNoiseG.connect(this.master); this.engNoise.start()
  }
  updateEngine(speedNorm, throttle, load, active, offroad = false) {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    if (!active) {
      this.engGain.gain.setTargetAtTime(0, t, 0.12)
      this.engNoiseG.gain.setTargetAtTime(0, t, 0.15)
      return
    }
    // fake 5-speed gearbox rpm
    const sp = Math.max(0, Math.min(1, speedNorm))
    const gear = Math.min(4, Math.floor(sp * 4.6))
    const inGear = (sp * 4.6) - gear
    const rpm = 0.22 + inGear * 0.72 + (load > 0.05 ? 0.05 : 0) + (gear === 0 ? 0.08 : 0)
    const f = 42 + rpm * 168
    this.engOsc1.frequency.setTargetAtTime(f, t, 0.035)
    this.engOsc2.frequency.setTargetAtTime(f * 0.5, t, 0.035)
    this.engFilter.frequency.setTargetAtTime(280 + rpm * 1100 + load * 500, t, 0.05)
    this.engGain.gain.setTargetAtTime(0.035 + Math.abs(load) * 0.075 + rpm * 0.03, t, 0.06)
    this.engNoiseF.frequency.setTargetAtTime(500 + rpm * 1400, t, 0.08)
    this.engNoiseG.gain.setTargetAtTime((offroad ? 0.06 : 0.012) * sp + rpm * 0.012, t, 0.08)
  }
  revEngine(load, speedNorm = 0) {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    const f = 42 + (0.22 + load * 0.55 + speedNorm * 0.4) * 168
    this.engOsc1.frequency.setTargetAtTime(f, t, 0.04)
    this.engOsc2.frequency.setTargetAtTime(f * 0.5, t, 0.04)
    this.engFilter.frequency.setTargetAtTime(400 + load * 900, t, 0.06)
    this.engGain.gain.setTargetAtTime(0.035 + Math.abs(load) * 0.075, t, 0.08)
  }

  _setupSkid() {
    const c = this.ctx
    const src = c.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 880; f.Q.value = 2.4
    const g = c.createGain(); g.gain.value = 0
    src.connect(f); f.connect(g); g.connect(this.master); src.start()
    this.skidGain = g; this.skidFilter = f
  }
  updateSkid(amount, speed = 0) {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    this.skidGain.gain.setTargetAtTime(Math.min(0.15, amount * 0.15), t, 0.04)
    this.skidFilter.frequency.setTargetAtTime(700 + speed * 9, t, 0.08)
  }

  _setupSiren() {
    const c = this.ctx
    this.sirenOsc = c.createOscillator(); this.sirenOsc.type = 'sawtooth'; this.sirenOsc.frequency.value = 760
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 1.6
    this.sirenGain = c.createGain(); this.sirenGain.gain.value = 0
    this.sirenOsc.connect(f); f.connect(this.sirenGain); this.sirenGain.connect(this.master); this.sirenOsc.start()
  }
  updateSiren(active, proximity, time) {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    const hi = Math.sin(time * 7.2) > 0
    this.sirenOsc.frequency.setTargetAtTime(hi ? 960 : 690, t, 0.03)
    this.sirenGain.gain.setTargetAtTime(active ? Math.min(0.05, 0.012 + proximity * 0.04) : 0, t, 0.15)
  }

  // ----------------------------------------------------------------- SFX
  _burst(dur, vol, filterType, freq, q = 0.8, sweepTo = null) {
    if (!this.ctx) return
    const c = this.ctx, t = c.currentTime
    const src = c.createBufferSource(); src.buffer = this.noiseBuf
    const f = c.createBiquadFilter(); f.type = filterType; f.frequency.setValueAtTime(freq, t); f.Q.value = q
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur)
    const g = c.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur)
    src.connect(f); f.connect(g); g.connect(this.sfxBus); src.start(t, Math.random()); src.stop(t + dur + 0.02)
  }
  _tone(type, f0, f1, dur, vol, when = 0) {
    if (!this.ctx) return
    const c = this.ctx, t = c.currentTime + when
    const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t)
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur)
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g); g.connect(this.sfxBus); o.start(t); o.stop(t + dur + 0.02)
  }
  shoot() {
    this._burst(0.16, 0.5, 'bandpass', 1900, 0.7, 420)
    this._tone('square', 150, 48, 0.12, 0.28)
    this._burst(0.35, 0.12, 'lowpass', 1200, 0.5, 200)
  }
  policeShot() {
    this._burst(0.15, 0.42, 'bandpass', 1700, 0.7, 520)
    this._tone('square', 170, 60, 0.1, 0.2)
  }
  enemyShoot() {
    this._burst(0.14, 0.34, 'bandpass', 1500, 0.7, 420)
    this._tone('square', 145, 52, 0.1, 0.18)
  }
  crash(intensity = 1) {
    const v = Math.min(1.4, intensity)
    this._burst(0.28, 0.32 * v, 'lowpass', 900, 0.5, 180)
    this._tone('sine', 95, 38, 0.24, 0.38 * v)
    this._burst(0.08, 0.14 * v, 'highpass', 3200, 0.4)
  }
  explosion() {
    this._burst(1.4, 0.65, 'lowpass', 1400, 0.4, 90)
    this._tone('sine', 80, 26, 0.9, 0.65)
    this._burst(0.3, 0.35, 'highpass', 2800, 0.4)
  }
  hit() { this._tone('square', 520, 240, 0.08, 0.16) }
  hurt() { this._tone('sawtooth', 130, 60, 0.25, 0.24); this._burst(0.2, 0.2, 'lowpass', 500) }
  pickup() { this._tone('triangle', 660, 660, 0.12, 0.2); this._tone('triangle', 990, 990, 0.22, 0.2, 0.11) }
  ui() { this._tone('triangle', 740, 740, 0.07, 0.12) }
  mission() { [523, 659, 784, 1046].forEach((f, i) => this._tone('triangle', f, f, 0.4, 0.16, i * 0.13)) }
  fail() { [392, 330, 262, 196].forEach((f, i) => this._tone('sawtooth', f, f * 0.98, 0.45, 0.14, i * 0.18)) }
  horn() { this._tone('square', 392, 392, 0.38, 0.1); this._tone('square', 494, 494, 0.38, 0.08) }
  reload() { this._tone('square', 220, 180, 0.05, 0.1); this._tone('square', 320, 280, 0.06, 0.1, 0.16) }
  alarm() { for (let i = 0; i < 4; i++) { this._tone('square', i % 2 ? 880 : 660, i % 2 ? 880 : 660, 0.12, 0.1, i * 0.14) } }
  whoosh() { this._burst(0.35, 0.14, 'bandpass', 400, 1.5, 1600) }
}
