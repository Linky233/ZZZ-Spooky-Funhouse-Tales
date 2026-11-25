/**
 * Lightweight Web Audio synthesizer for crisp arcade / ZZZ UI feedback.
 * Zero external audio assets needed; gracefully handles autoplay policies and mute toggle.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainVal = 0.12,
    delay = 0,
    freqEnd?: number,
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.playTone(540, 0.06, 'square', 0.05, 0, 720);
  }

  buy() {
    this.playTone(523, 0.08, 'triangle', 0.11, 0);
    this.playTone(784, 0.12, 'triangle', 0.11, 0.06);
  }

  refresh() {
    this.playTone(320, 0.09, 'sawtooth', 0.06, 0, 620);
    this.playTone(480, 0.09, 'triangle', 0.07, 0.06, 760);
  }

  merge(star: number) {
    const base = 392 + star * 70;
    this.playTone(base, 0.1, 'triangle', 0.12, 0);
    this.playTone(base * 1.25, 0.12, 'triangle', 0.13, 0.07);
    this.playTone(base * 1.5, 0.22, 'sawtooth', 0.1, 0.14);
  }

  sellCoin() {
    this.playTone(980, 0.07, 'sine', 0.1, 0);
    this.playTone(1318, 0.14, 'sine', 0.11, 0.05);
  }

  sellCharge() {
    this.playTone(260, 0.14, 'sawtooth', 0.09, 0, 880);
    this.playTone(660, 0.16, 'triangle', 0.1, 0.08, 1180);
  }

  buff() {
    this.playTone(440, 0.12, 'triangle', 0.1, 0, 660);
    this.playTone(660, 0.16, 'sine', 0.1, 0.08, 990);
  }

  missileHit(hitIdx = 0) {
    const pitch = 190 + Math.min(hitIdx, 12) * 18;
    this.playTone(pitch, 0.09, 'sawtooth', 0.09, 0, 65);
    this.playTone(pitch * 2.1, 0.05, 'square', 0.05, 0, 110);
  }

  milestone() {
    this.playTone(880, 0.08, 'triangle', 0.12, 0);
    this.playTone(1174, 0.14, 'triangle', 0.12, 0.06);
  }

  victory() {
    const notes = [523, 659, 784, 1046];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, 'triangle', 0.12, idx * 0.08);
    });
  }

  defeat() {
    this.playTone(340, 0.18, 'sawtooth', 0.1, 0, 220);
    this.playTone(220, 0.28, 'sawtooth', 0.1, 0.16, 120);
  }
}

export const sound = new SoundEngine();
