// Procedural synthwave soundtrack + SFX. No audio files, everything is synthesized live.
export class NeonAudio {
  constructor() {
    this.ctx = null;
    this.started = false;
    this.muted = false;
    this.musicOn = false;
    this.step = 0;
    this.nextNote = 0;
    this.timer = null;
    this.masterGain = null;
    this.targetMusic = 0.19;
  }

  start() {
    if (this.started) { this.ctx?.resume?.(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain(); this.master.gain.value = 1;
      this.comp = this.ctx.createDynamicsCompressor(); this.comp.threshold.value = -16; this.comp.ratio.value = 5;
      this.master.connect(this.comp); this.comp.connect(this.ctx.destination);
      this.musicBus = this.ctx.createGain(); this.musicBus.gain.value = 0; this.musicBus.connect(this.master);
      this.sfxBus = this.ctx.createGain(); this.sfxBus.gain.value = 0.55; this.sfxBus.connect(this.master);
      // delay for arp
      this.delay = this.ctx.createDelay(1.0); this.delay.delayTime.value = 0.33;
      this.delayFb = this.ctx.createGain(); this.delayFb.gain.value = 0.34;
      this.delayGain = this.ctx.createGain(); this.delayGain.gain.value = 0.35;
      this.delay.connect(this.delayFb); this.delayFb.connect(this.delay); this.delay.connect(this.delayGain); this.delayGain.connect(this.musicBus);
      // reusable noise buffer
      const len = this.ctx.sampleRate * 1.2;
      this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.started = true;
      this.musicOn = true;
      this.nextNote = this.ctx.currentTime + 0.08;
      this.timer = setInterval(() => this.schedule(), 25);
      this.fadeMusic(0.19, 2.0);
    } catch (e) { console.warn('audio init failed', e); }
  }

  fadeMusic(v, time = 0.4) {
    this.targetMusic = v;
    if (!this.ctx) return;
    this.musicBus.gain.cancelScheduledValues(this.ctx.currentTime);
    this.musicBus.gain.linearRampToValueAtTime(this.muted ? 0 : v, this.ctx.currentTime + time);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.ctx) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(this.muted ? 0 : 1, this.ctx.currentTime + 0.15);
    }
    return this.muted;
  }

  // ---------------- music sequencer
  schedule() {
    if (!this.ctx || !this.musicOn) return;
    const spb = 60 / 104 / 4; // 16th note at 104 bpm
    while (this.nextNote < this.ctx.currentTime + 0.14) {
      this.playStep(this.step, this.nextNote, spb);
      this.nextNote += spb;
      this.step = (this.step + 1) % 256;
    }
  }

  playStep(step, t, spb) {
    const s = step % 16, bar = Math.floor(step / 16) % 4;
    const roots = [110.0, 87.31, 130.81, 98.0]; // Am F C G
    const chords = [
      [220.0, 261.63, 329.63, 440.0],
      [174.61, 220.0, 261.63, 349.23],
      [261.63, 329.63, 392.0, 523.25],
      [196.0, 246.94, 293.66, 392.0],
    ];
    const root = roots[bar], chord = chords[bar];
    // kick
    if ([0, 6, 8, 11].includes(s)) this.kick(t, s === 0 ? 0.85 : 0.6);
    // snare
    if (s === 4 || s === 12) this.snare(t, 0.42);
    // hats
    if (s % 2 === 0) this.hat(t, s % 4 === 2 ? 0.2 : 0.11);
    else if (s === 7 || s === 15) this.hat(t, 0.08);
    // bass
    if ([0, 2, 3, 6, 8, 10, 11, 14].includes(s)) {
      const oct = [0, 0, 12, 0, 0, 12, 0, 12][[0, 2, 3, 6, 8, 10, 11, 14].indexOf(s)];
      this.bass(t, root * (oct ? 2 : 1), spb * 1.55, s === 0 ? 0.5 : 0.36);
    }
    // pad once per bar
    if (s === 0) for (const f of chord) this.pad(t, f, spb * 17, 0.045);
    // arp
    const arpPat = [0, 1, 2, 3, 2, 1, 2, 3, 0, 2, 1, 3, 2, 3, 1, 2];
    const arpFreq = chord[arpPat[s]] * (s % 5 === 0 ? 2 : 1);
    this.arp(t, arpFreq, spb * 0.9, s % 4 === 0 ? 0.15 : 0.095);
  }

  env(g, t, a, d, peak, sus = 0.0001) {
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, sus), t + a + d);
  }

  kick(t, v) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.13);
    this.env(g, t, 0.004, 0.24, v * 0.9); o.connect(g); g.connect(this.musicBus); o.start(t); o.stop(t + 0.3);
  }
  snare(t, v) {
    const n = this.ctx.createBufferSource(); n.buffer = this.noise;
    const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.8;
    const g = this.ctx.createGain(); this.env(g, t, 0.002, 0.16, v * 0.72);
    n.connect(f); f.connect(g); g.connect(this.musicBus); n.start(t); n.stop(t + 0.22);
    const o = this.ctx.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(120, t + 0.08);
    const og = this.ctx.createGain(); this.env(og, t, 0.002, 0.09, v * 0.35); o.connect(og); og.connect(this.musicBus); o.start(t); o.stop(t + 0.12);
  }
  hat(t, v) {
    const n = this.ctx.createBufferSource(); n.buffer = this.noise;
    const f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7500;
    const g = this.ctx.createGain(); this.env(g, t, 0.001, 0.045, v);
    n.connect(f); f.connect(g); g.connect(this.musicBus); n.start(t, Math.random()); n.stop(t + 0.06);
  }
  bass(t, f, dur, v) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain(), fl = this.ctx.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.setValueAtTime(420, t); fl.frequency.exponentialRampToValueAtTime(180, t + dur); fl.Q.value = 5;
    this.env(g, t, 0.008, dur, v); o.connect(fl); fl.connect(g); g.connect(this.musicBus); o.start(t); o.stop(t + dur + 0.05);
    const o2 = this.ctx.createOscillator(), g2 = this.ctx.createGain(); o2.type = 'triangle'; o2.frequency.value = f * 0.5;
    this.env(g2, t, 0.008, dur, v * 0.55); o2.connect(g2); g2.connect(this.musicBus); o2.start(t); o2.stop(t + dur + 0.05);
  }
  pad(t, f, dur, v) {
    for (const det of [-6, 6]) {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain(), fl = this.ctx.createBiquadFilter();
      o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = det; fl.type = 'lowpass'; fl.frequency.value = 950; fl.Q.value = 1;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.8); g.gain.linearRampToValueAtTime(v * 0.8, t + dur * 0.7); g.gain.linearRampToValueAtTime(0.0001, t + dur);
      o.connect(fl); fl.connect(g); g.connect(this.musicBus); o.start(t); o.stop(t + dur + 0.1);
    }
  }
  arp(t, f, dur, v) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain(), fl = this.ctx.createBiquadFilter();
    o.type = 'square'; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = 2400; fl.Q.value = 2;
    this.env(g, t, 0.004, dur, v);
    o.connect(fl); fl.connect(g); g.connect(this.musicBus); g.connect(this.delay);
    o.start(t); o.stop(t + dur + 0.05);
  }

  // ---------------- SFX
  noiseBurst(dur, type, f0, f1, vol, when = 0, q = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + when;
    const n = this.ctx.createBufferSource(); n.buffer = this.noise;
    const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur); f.Q.value = q;
    const g = this.ctx.createGain(); this.env(g, t, 0.006, dur, vol);
    n.connect(f); f.connect(g); g.connect(this.sfxBus); n.start(t, Math.random() * 0.4); n.stop(t + dur + 0.05);
  }
  tone(type, f0, f1, dur, vol, when = 0) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    this.env(g, t, 0.008, dur, vol); o.connect(g); g.connect(this.sfxBus); o.start(t); o.stop(t + dur + 0.06);
  }
  thwip() { this.noiseBurst(0.16, 'bandpass', 3600, 900, 0.32, 0, 2.5); this.tone('triangle', 1300, 500, 0.09, 0.16); }
  whoosh() { this.noiseBurst(0.34, 'bandpass', 380, 1500, 0.3, 0, 1.2); }
  hit() { this.tone('sine', 170, 46, 0.18, 0.55); this.noiseBurst(0.1, 'lowpass', 2400, 300, 0.35); }
  blast() { this.tone('sawtooth', 720, 48, 0.5, 0.32); this.noiseBurst(0.5, 'lowpass', 3000, 180, 0.5); this.tone('sine', 90, 34, 0.55, 0.5); }
  collect() { [880, 1318.5, 1760].forEach((f, i) => this.tone('triangle', f, f, 0.16, 0.2, i * 0.06)); }
  hurt() { this.tone('sawtooth', 150, 55, 0.24, 0.35); this.noiseBurst(0.16, 'lowpass', 900, 200, 0.4); }
  bomb() { this.noiseBurst(0.4, 'lowpass', 1800, 90, 0.55); this.tone('sine', 120, 36, 0.35, 0.45); }
  crash() { this.noiseBurst(0.35, 'lowpass', 1400, 120, 0.55); this.tone('square', 90, 40, 0.2, 0.25); }
  cash() { [659, 784, 1047, 1319].forEach((f, i) => { this.tone('triangle', f, f, 0.28, 0.22, i * 0.09); this.tone('sine', f * 2, f * 2, 0.2, 0.06, i * 0.09); }); }
  denied() { this.tone('square', 160, 110, 0.12, 0.14); }
  ui() { this.tone('triangle', 640, 940, 0.1, 0.2); }
  siren() { this.tone('sawtooth', 780, 1180, 0.35, 0.07); this.tone('sawtooth', 1180, 780, 0.35, 0.07, 0.36); }
  levelup() { [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone('square', f, f, 0.22, 0.11, i * 0.07)); }
}
