/**
 * Zero-dependency Web Audio synthesizer for tactile Cremello 3D game feedback.
 */

class CremelloSoundSynth {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public playStartJingle(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this.triggerTone(ctx, freq, ctx.currentTime + i * 0.06, 0.14, 'triangle', 0.09);
    });
  }

  public playCatchChime(combo: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const semitoneOffset = Math.min(12, combo) * 1.05946;
    const baseFreq = 440 * Math.pow(2, Math.min(12, combo) / 12);
    void semitoneOffset;
    this.triggerTone(ctx, baseFreq, ctx.currentTime, 0.11, 'sine', 0.11);
    this.triggerTone(ctx, baseFreq * 1.25, ctx.currentTime + 0.04, 0.12, 'triangle', 0.07);
  }

  public playBonusSparkle(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [659.25, 880, 1174.66, 1318.5];
    notes.forEach((freq, i) => {
      this.triggerTone(ctx, freq, ctx.currentTime + i * 0.045, 0.13, 'sine', 0.09);
    });
  }

  public playDashWhoosh(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  public playHazardHit(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(58, now + 0.24);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  public playServeBell(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // Cheerful brass service bell ding-ding + customer delight chord
    this.triggerTone(ctx, 1396.91, ctx.currentTime, 0.22, 'sine', 0.12);
    this.triggerTone(ctx, 1760.0, ctx.currentTime + 0.08, 0.28, 'triangle', 0.1);
    this.triggerTone(ctx, 2093.0, ctx.currentTime + 0.16, 0.34, 'sine', 0.08);
  }

  public playEspressoBoost(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((freq, i) => {
      this.triggerTone(ctx, freq, ctx.currentTime + i * 0.04, 0.14, 'triangle', 0.09);
    });
  }

  public playTossClear(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.triggerTone(ctx, 320, ctx.currentTime, 0.09, 'sine', 0.06);
  }

  public playVictoryFanfare(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, i) => {
      this.triggerTone(ctx, freq, ctx.currentTime + i * 0.09, 0.24, 'triangle', 0.1);
    });
  }

  private triggerTone(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    volume: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }
}

export const soundSynth = new CremelloSoundSynth();
