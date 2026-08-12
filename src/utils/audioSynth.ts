// Web Audio Synthesizer & Ambient Sound Generators

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play standard retro click synth sound from original design
 */
export function playRetroClickSound() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(150, ctx.currentTime);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch (e) {
    console.warn('Audio click error:', e);
  }
}

/**
 * Mechanical tape eject / button snap sound
 */
export function playTapeSnapSound() {
  try {
    const ctx = getAudioContext();
    
    // Quick noise burst for mechanical snap
    const bufferSize = ctx.sampleRate * 0.08;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, ctx.currentTime);
    filter.Q.setValueAtTime(3, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();

    // Thump oscillator
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.09);

    oscGain.gain.setValueAtTime(0.3, ctx.currentTime);
    oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.09);
  } catch (e) {
    console.warn('Audio tape snap error:', e);
  }
}

// Procedural Ambient Engine Class
class ProceduralAmbientEngine {
  private ctx: AudioContext | null = null;
  private rainNode: AudioNode | null = null;
  private rainGain: GainNode | null = null;

  private vinylNode: AudioNode | null = null;
  private vinylGain: GainNode | null = null;

  private hissNode: AudioNode | null = null;
  private hissGain: GainNode | null = null;

  private cricketsGain: GainNode | null = null;
  private cricketsInterval: number | null = null;

  private isInitialized = false;

  public init() {
    if (this.isInitialized) return;
    try {
      this.ctx = getAudioContext();
      this.setupRain();
      this.setupVinyl();
      this.setupHiss();
      this.setupCrickets();
      this.isInitialized = true;
    } catch (err) {
      console.warn('Failed to init procedural ambient engine:', err);
    }
  }

  private setupRain() {
    if (!this.ctx) return;
    // Create 3-second buffer of filtered noise
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
    }

    const rainSource = this.ctx.createBufferSource();
    rainSource.buffer = buffer;
    rainSource.loop = true;

    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = 'lowpass';
    rainFilter.frequency.value = 1000;

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0;

    rainSource.connect(rainFilter);
    rainFilter.connect(this.rainGain);
    this.rainGain.connect(this.ctx.destination);

    rainSource.start();
    this.rainNode = rainSource;
  }

  private setupVinyl() {
    if (!this.ctx) return;
    // Buffer for vinyl pops
    const bufferSize = this.ctx.sampleRate * 4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      // Occasional crackle pops
      if (Math.random() < 0.0004) {
        data[i] = (Math.random() * 2 - 1) * 0.8;
      } else if (Math.random() < 0.003) {
        data[i] = (Math.random() * 2 - 1) * 0.15;
      } else {
        data[i] = (Math.random() * 2 - 1) * 0.008;
      }
    }

    const vinylSource = this.ctx.createBufferSource();
    vinylSource.buffer = buffer;
    vinylSource.loop = true;

    const vinylFilter = this.ctx.createBiquadFilter();
    vinylFilter.type = 'highpass';
    vinylFilter.frequency.value = 1200;

    this.vinylGain = this.ctx.createGain();
    this.vinylGain.gain.value = 0;

    vinylSource.connect(vinylFilter);
    vinylFilter.connect(this.vinylGain);
    this.vinylGain.connect(this.ctx.destination);

    vinylSource.start();
    this.vinylNode = vinylSource;
  }

  private setupHiss() {
    if (!this.ctx) return;
    // Warm analog tape hiss
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.05;
    }

    const hissSource = this.ctx.createBufferSource();
    hissSource.buffer = buffer;
    hissSource.loop = true;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 3200;
    bandpass.Q.value = 0.8;

    this.hissGain = this.ctx.createGain();
    this.hissGain.gain.value = 0;

    hissSource.connect(bandpass);
    bandpass.connect(this.hissGain);
    this.hissGain.connect(this.ctx.destination);

    hissSource.start();
    this.hissNode = hissSource;
  }

  private setupCrickets() {
    if (!this.ctx) return;
    this.cricketsGain = this.ctx.createGain();
    this.cricketsGain.gain.value = 0;
    this.cricketsGain.connect(this.ctx.destination);

    // Periodic cricket chirp generator
    this.cricketsInterval = window.setInterval(() => {
      if (!this.ctx || !this.cricketsGain || this.cricketsGain.gain.value < 0.01) return;
      try {
        const osc = this.ctx.createOscillator();
        const chirpGain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(4500 + Math.random() * 500, this.ctx.currentTime);

        chirpGain.gain.setValueAtTime(0, this.ctx.currentTime);
        chirpGain.gain.linearRampToValueAtTime(0.04 * this.cricketsGain.gain.value, this.ctx.currentTime + 0.02);
        chirpGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

        osc.connect(chirpGain);
        chirpGain.connect(this.cricketsGain);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.16);
      } catch (e) {
        // ignore
      }
    }, 800);
  }

  public setRainVolume(val: number) {
    this.init();
    if (this.rainGain && this.ctx) {
      this.rainGain.gain.setTargetAtTime(val * 0.4, this.ctx.currentTime, 0.1);
    }
  }

  public setVinylVolume(val: number) {
    this.init();
    if (this.vinylGain && this.ctx) {
      this.vinylGain.gain.setTargetAtTime(val * 0.5, this.ctx.currentTime, 0.1);
    }
  }

  public setTapeHissVolume(val: number) {
    this.init();
    if (this.hissGain && this.ctx) {
      this.hissGain.gain.setTargetAtTime(val * 0.35, this.ctx.currentTime, 0.1);
    }
  }

  public setCricketsVolume(val: number) {
    this.init();
    if (this.cricketsGain && this.ctx) {
      this.cricketsGain.gain.setTargetAtTime(val * 0.5, this.ctx.currentTime, 0.1);
    }
  }

  public destroy() {
    if (this.cricketsInterval) {
      clearInterval(this.cricketsInterval);
    }
  }
}

export const ambientEngine = new ProceduralAmbientEngine();
