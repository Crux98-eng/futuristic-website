// Lightweight Web Audio API synthesizer for subtle Trionn-style UI micro-interactions.
// Stays muted until explicitly enabled by user interaction.

class SoundEngine {
  constructor() {
    this.ctx = null
    this.enabled = false
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  setEnabled(next) {
    this.enabled = Boolean(next)
    if (this.enabled) {
      this.ensureContext()
      this.playChime()
    }
    return this.enabled
  }

  isEnabled() {
    return this.enabled
  }

  playHoverTick() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(620, now)
    osc.frequency.exponentialRampToValueAtTime(940, now + 0.04)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(0.035, now + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.06)
  }

  playPluck(intensity = 0.5) {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const baseFreq = 196 + Math.min(1, Math.max(0, intensity)) * 240
    const osc = ctx.createOscillator()
    const oscOver = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'triangle'
    oscOver.type = 'sine'
    osc.frequency.setValueAtTime(baseFreq, now)
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.96, now + 0.45)

    oscOver.frequency.setValueAtTime(baseFreq * 2, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(0.065, now + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52)

    osc.connect(gain)
    oscOver.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    oscOver.start(now)
    osc.stop(now + 0.55)
    oscOver.stop(now + 0.55)
  }

  playChime() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const notes = [440, 554.37, 659.25]
    notes.forEach((freq, idx) => {
      const now = ctx.currentTime + idx * 0.045
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.linearRampToValueAtTime(0.03, now + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.26)
    })
  }
}

export const soundEngine = new SoundEngine()
