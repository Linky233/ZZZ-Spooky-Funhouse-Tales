import type { CardFaction } from '../types/game';

/**
 * Studio-grade Web Audio synthesizer & procedural ZZZ Spooky-Electro BGM engine.
 * Includes bespoke SFX for all 6 archetypes (Missile, Fireball, Candy, Tanuki, Cheer, Chain).
 */
export type BgmMood = 'calm' | 'battle';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  public muted = false;
  public bgmEnabled = true;

  private bgmTimer: number | null = null;
  private bgmStep = 0;
  private bgmMood: BgmMood = 'calm';
  private lastHoverAt = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 6;
      comp.attack.value = 0.004;
      comp.release.value = 0.14;

      this.masterGain.connect(comp);
      comp.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private getDest(): AudioNode | null {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return null;
    return this.masterGain;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const len = Math.floor(ctx.sampleRate * 0.6);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buf;
    return buf;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainVal = 0.12,
    delay = 0,
    freqEnd?: number,
    filterFreq?: number,
  ) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    const dest = this.getDest();
    if (!ctx || !dest) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), now);
    if (freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.012, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    if (filterFreq) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterFreq, now);
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }

    gain.connect(dest);
    osc.start(now);
    osc.stop(now + duration + 0.025);
  }

  private playNoise(
    duration: number,
    gainVal = 0.1,
    delay = 0,
    filterType: BiquadFilterType = 'bandpass',
    freqStart = 1200,
    freqEnd = 280,
    q = 1.4,
  ) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    const dest = this.getDest();
    if (!ctx || !dest) return;

    const now = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.setValueAtTime(q, now);
    filter.frequency.setValueAtTime(Math.max(40, freqStart), now);
    if (freqEnd !== freqStart) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  // ================= Procedural Spooky-Funk BGM =================

  public startBgm(mood?: BgmMood) {
    if (mood) this.bgmMood = mood;
    if (this.muted || !this.bgmEnabled) {
      this.stopBgmLoop();
      return;
    }
    this.ensureContext();
    if (this.bgmTimer !== null) return;
    this.scheduleNextBgmTick();
  }

  public setBgmMood(mood: BgmMood) {
    if (this.bgmMood === mood) return;
    this.bgmMood = mood;
  }

  public setMuted(nextMuted: boolean) {
    this.muted = nextMuted;
    if (nextMuted) {
      this.stopBgmLoop();
    } else if (this.bgmEnabled) {
      this.startBgm();
    }
  }

  public setBgmEnabled(enabled: boolean) {
    this.bgmEnabled = enabled;
    if (!enabled) {
      this.stopBgmLoop();
    } else if (!this.muted) {
      this.startBgm();
    }
  }

  private stopBgmLoop() {
    if (this.bgmTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private scheduleNextBgmTick() {
    if (typeof window === 'undefined') return;
    const stepMs = this.bgmMood === 'battle' ? 145 : 190;
    this.bgmTimer = window.setTimeout(() => {
      this.bgmTimer = null;
      if (this.muted || !this.bgmEnabled) return;
      this.playBgmStep(this.bgmStep++);
      this.scheduleNextBgmTick();
    }, stepMs);
  }

  private playBgmStep(step: number) {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;

    const s = step % 16;
    const bar = Math.floor(step / 16) % 4;
    const isBattle = this.bgmMood === 'battle';

    const bassRoots =
      bar === 2
        ? [103.83, 103.83, 123.47, 130.81]
        : bar === 3
          ? [98.0, 98.0, 116.54, 123.47]
          : [65.41, 65.41, 77.78, 98.0];
    const bassPattern = [
      bassRoots[0],
      0,
      bassRoots[0] * 2,
      0,
      bassRoots[1],
      0,
      bassRoots[2],
      0,
      bassRoots[0],
      bassRoots[0],
      0,
      bassRoots[2],
      bassRoots[3],
      0,
      bassRoots[2],
      0,
    ];
    const bassNote = bassPattern[s];
    if (bassNote > 0) {
      this.playTone(
        bassNote,
        isBattle ? 0.13 : 0.16,
        'sawtooth',
        isBattle ? 0.042 : 0.032,
        0,
        bassNote * 0.98,
        isBattle ? 540 : 380,
      );
    }

    if (s % 4 === 0) {
      this.playTone(isBattle ? 105 : 88, 0.09, 'sine', isBattle ? 0.065 : 0.04, 0, 32);
    }
    if (isBattle && (s === 4 || s === 12)) {
      this.playNoise(0.065, 0.028, 0, 'bandpass', 1800, 650, 1.1);
    } else if (s % 2 === 1) {
      this.playNoise(0.03, isBattle ? 0.016 : 0.01, 0, 'highpass', 5200, 5200, 0.8);
    }

    const spookyLeadA = [523.25, 0, 622.25, 0, 783.99, 0, 739.99, 622.25, 587.33, 0, 0, 493.88, 523.25, 0, 0, 0];
    const spookyLeadB = [
      783.99, 0, 932.33, 783.99, 739.99, 0, 622.25, 0, 587.33, 622.25, 587.33, 0, 493.88, 0, 392.0, 0,
    ];
    const leadSeq = bar % 2 === 0 ? spookyLeadA : spookyLeadB;
    const lead = leadSeq[s];
    if (lead > 0) {
      this.playTone(
        lead,
        isBattle ? 0.16 : 0.22,
        isBattle ? 'square' : 'triangle',
        isBattle ? 0.024 : 0.022,
        0,
        lead * 1.004,
        isBattle ? 1900 : 1400,
      );
    }
  }

  // ================= Tactile UI & Gameplay SFX =================

  hover() {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this.lastHoverAt < 55) return;
    this.lastHoverAt = now;
    this.playTone(920, 0.024, 'triangle', 0.025, 0, 1180);
  }

  click() {
    this.playTone(620, 0.045, 'square', 0.048, 0, 880, 2600);
    this.playNoise(0.022, 0.022, 0, 'highpass', 2600, 1800);
  }

  cardPickup() {
    this.playTone(380, 0.065, 'triangle', 0.07, 0, 640);
    this.playNoise(0.045, 0.03, 0, 'bandpass', 1400, 2600, 1.2);
  }

  cardPlace() {
    this.playTone(290, 0.07, 'triangle', 0.085, 0, 170);
    this.playTone(680, 0.045, 'sine', 0.05, 0.015, 520);
    this.playNoise(0.035, 0.035, 0, 'lowpass', 1200, 400);
  }

  bannerPrep() {
    this.playNoise(0.22, 0.055, 0, 'bandpass', 420, 1800, 1.4);
    this.playTone(330, 0.14, 'triangle', 0.09, 0.02, 440);
    this.playTone(494, 0.18, 'triangle', 0.09, 0.09, 659);
  }

  bannerBattle() {
    this.playNoise(0.26, 0.08, 0, 'bandpass', 1800, 320, 1.2);
    this.playTone(196, 0.22, 'sawtooth', 0.1, 0, 98, 900);
    this.playTone(392, 0.12, 'square', 0.065, 0.04, 523, 1800);
    this.playTone(587, 0.2, 'sawtooth', 0.08, 0.11, 523, 2000);
  }

  giftOpen() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.16, 'triangle', 0.095, idx * 0.055);
    });
    this.playNoise(0.16, 0.045, 0.02, 'highpass', 3200, 6000);
  }

  buy() {
    this.playTone(587.33, 0.075, 'triangle', 0.11, 0);
    this.playTone(880, 0.11, 'triangle', 0.11, 0.05);
    this.playTone(1174.66, 0.14, 'sine', 0.085, 0.095);
  }

  refresh() {
    this.playNoise(0.11, 0.045, 0, 'bandpass', 900, 2800, 1.6);
    this.playTone(340, 0.08, 'sawtooth', 0.055, 0, 620, 1800);
    this.playTone(510, 0.09, 'triangle', 0.07, 0.055, 820);
  }

  merge(star: number) {
    const base = 392 + star * 78;
    this.playTone(base, 0.1, 'triangle', 0.12, 0);
    this.playTone(base * 1.25, 0.12, 'triangle', 0.12, 0.06);
    this.playTone(base * 1.5, 0.2, 'sawtooth', 0.09, 0.12, base * 1.52, 2400);
    if (star >= 3) {
      this.playTone(base * 2, 0.28, 'sine', 0.11, 0.18);
      this.playNoise(0.18, 0.05, 0.12, 'highpass', 3600, 7200);
    }
    if (star >= 4) {
      this.playTone(base * 2.5, 0.34, 'triangle', 0.12, 0.24);
    }
  }

  sellCoin() {
    this.playTone(1046.5, 0.065, 'sine', 0.1, 0);
    this.playTone(1396.9, 0.14, 'sine', 0.11, 0.045);
    this.playTone(2093, 0.09, 'triangle', 0.05, 0.08);
  }

  sellCharge() {
    this.playTone(220, 0.18, 'sawtooth', 0.085, 0, 880, 1800);
    this.playTone(554.37, 0.16, 'triangle', 0.1, 0.06, 1108.73);
    this.playTone(1108.73, 0.14, 'sine', 0.08, 0.12, 1480);
  }

  transform() {
    this.playTone(440, 0.14, 'sine', 0.09, 0, 622);
    this.playTone(622, 0.16, 'triangle', 0.09, 0.07, 415);
    this.playTone(830, 0.2, 'sine', 0.09, 0.14, 987);
  }

  buff() {
    this.playTone(440, 0.11, 'triangle', 0.1, 0, 660);
    this.playTone(660, 0.15, 'sine', 0.1, 0.065, 990);
    this.playTone(990, 0.14, 'triangle', 0.07, 0.12, 1320);
  }

  cheerPop() {
    this.playNoise(0.12, 0.05, 0, 'highpass', 2800, 6200, 1.2);
    this.playTone(587.33, 0.09, 'triangle', 0.09, 0, 880);
    this.playTone(880, 0.13, 'sine', 0.09, 0.045, 1174.66);
  }

  powerUp() {
    this.playTone(180, 0.14, 'sawtooth', 0.09, 0, 360, 1200);
    this.playTone(360, 0.14, 'triangle', 0.08, 0.05, 540);
  }

  cardSpawn() {
    this.playTone(698.46, 0.08, 'sine', 0.09, 0, 880);
    this.playTone(1046.5, 0.14, 'triangle', 0.09, 0.05, 1396.9);
  }

  missileLaunch() {
    this.playNoise(0.09, 0.045, 0, 'bandpass', 2400, 700, 1.5);
    this.playTone(360, 0.07, 'triangle', 0.05, 0, 740);
  }

  missileHit(hitIdx = 0) {
    const pitch = 175 + Math.min(hitIdx, 14) * 19;
    this.playTone(pitch, 0.1, 'sawtooth', 0.1, 0, 48, 950);
    this.playTone(pitch * 2.15, 0.055, 'square', 0.052, 0, 105, 2200);
    this.playNoise(0.095, 0.085, 0, 'lowpass', 1500 + Math.min(hitIdx, 10) * 120, 220, 1.2);
  }

  factionLaunch(faction: CardFaction) {
    switch (faction) {
      case 'fireball':
        this.playNoise(0.14, 0.06, 0, 'lowpass', 1100, 320, 1.3);
        this.playTone(220, 0.11, 'sawtooth', 0.07, 0, 520, 1400);
        break;
      case 'candy':
        this.playTone(680, 0.065, 'sine', 0.08, 0, 1240);
        this.playTone(1020, 0.05, 'triangle', 0.05, 0.03, 1560);
        break;
      case 'tanuki':
        this.playNoise(0.08, 0.055, 0, 'bandpass', 1600, 450, 1.6);
        this.playTone(240, 0.08, 'sawtooth', 0.07, 0, 140, 1100);
        break;
      case 'chain':
        this.playNoise(0.07, 0.05, 0, 'highpass', 2600, 5400, 1.4);
        this.playTone(540, 0.07, 'square', 0.06, 0, 960, 2600);
        break;
      case 'cheer':
        this.playNoise(0.09, 0.045, 0, 'bandpass', 2200, 3800, 1.3);
        this.playTone(440, 0.075, 'triangle', 0.065, 0, 820);
        break;
      default:
        this.missileLaunch();
        break;
    }
  }

  factionHit(faction: CardFaction, hitIdx = 0) {
    const step = Math.min(hitIdx, 16);
    switch (faction) {
      case 'fireball':
        this.playTone(145 + step * 14, 0.14, 'sawtooth', 0.11, 0, 42, 820);
        this.playNoise(0.14, 0.095, 0, 'lowpass', 1400, 180, 1.1);
        break;
      case 'candy':
        this.playTone(420 + step * 35, 0.085, 'triangle', 0.095, 0, 190);
        this.playTone(980 + step * 48, 0.06, 'sine', 0.07, 0.015, 1420);
        this.playNoise(0.065, 0.055, 0, 'bandpass', 2200, 900, 1.3);
        break;
      case 'tanuki':
        this.playTone(165 + step * 16, 0.09, 'sawtooth', 0.1, 0, 55, 980);
        this.playNoise(0.08, 0.08, 0, 'bandpass', 1800 + step * 90, 360, 1.5);
        break;
      case 'chain':
        this.playTone(320 + step * 28, 0.075, 'square', 0.075, 0, 120, 2400);
        this.playNoise(0.075, 0.07, 0, 'highpass', 1900, 600, 1.3);
        break;
      default:
        this.missileHit(hitIdx);
        break;
    }
  }

  milestone(tier: 1 | 2 | 3 = 1) {
    const base = tier === 1 ? 784 : tier === 2 ? 932.33 : 1046.5;
    this.playTone(base, 0.08, 'triangle', 0.11, 0);
    this.playTone(base * 1.25, 0.14, 'triangle', 0.11, 0.055);
    if (tier >= 2) {
      this.playTone(base * 1.5, 0.16, 'sine', 0.09, 0.1);
    }
  }

  heartBreak() {
    this.playNoise(0.18, 0.09, 0, 'bandpass', 2200, 380, 1.1);
    this.playTone(310, 0.16, 'sawtooth', 0.1, 0, 130, 1100);
    this.playTone(185, 0.26, 'sawtooth', 0.1, 0.1, 75, 700);
  }

  scoreTick() {
    this.playTone(860, 0.025, 'square', 0.03, 0, 980, 2000);
  }

  victory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, 'triangle', 0.11, idx * 0.075);
      this.playTone(n * 0.5, 0.18, 'sawtooth', 0.045, idx * 0.075, undefined, 900);
    });
    this.playTone(1318.5, 0.32, 'sine', 0.09, 0.3);
  }

  finalVictory() {
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5, 1567.98];
    const delays = [0, 0.08, 0.16, 0.24, 0.38, 0.46, 0.56, 0.68];
    fanfare.forEach((n, idx) => {
      const dur = idx === fanfare.length - 1 ? 0.5 : 0.16;
      this.playTone(n, dur, 'triangle', 0.12, delays[idx]);
      this.playTone(n * 0.5, dur, 'sawtooth', 0.05, delays[idx], undefined, 1100);
    });
    this.playNoise(0.28, 0.05, 0.68, 'highpass', 3500, 7500);
  }

  defeat() {
    this.playTone(349.23, 0.18, 'sawtooth', 0.095, 0, 293.66, 950);
    this.playTone(277.18, 0.2, 'sawtooth', 0.095, 0.16, 220, 850);
    this.playTone(196, 0.36, 'sawtooth', 0.1, 0.34, 110, 650);
  }
}

export const sound = new SoundEngine();
