// Tiny synthesized sound effects (no audio files to download).

export interface ArenaAudio {
  shoot(): void;
  enemyShot(distance: number): void;
  hit(headshot: boolean): void;
  hurt(): void;
  flagTaken(good: boolean): void;
  capture(good: boolean): void;
  pickup(): void;
  toggleMute(): boolean;
  dispose(): void;
}

export function createAudio(): ArenaAudio {
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = 0.22;
  master.connect(ctx.destination);
  let muted = false;

  const tone = (freq: number, dur: number, type: OscillatorType, gain: number, slideTo?: number, delay = 0) => {
    if (muted) return;
    void ctx.resume();
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp).connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  };

  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.25, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  const noise = (dur: number, gain: number, cutoff: number) => {
    if (muted) return;
    void ctx.resume();
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter).connect(amp).connect(master);
    src.start(t);
    src.stop(t + dur);
  };

  return {
    shoot() {
      noise(0.07, 0.5, 3200);
      tone(240, 0.09, "square", 0.08, 80);
    },
    enemyShot(distance) {
      const gain = Math.max(0.04, 0.3 - distance / 120);
      noise(0.06, gain, 1400);
    },
    hit(headshot) {
      tone(headshot ? 1650 : 1150, 0.06, "triangle", 0.22);
    },
    hurt() {
      tone(180, 0.16, "sawtooth", 0.12, 70);
    },
    flagTaken(good) {
      tone(good ? 523 : 392, 0.12, "triangle", 0.22);
      tone(good ? 784 : 262, 0.18, "triangle", 0.22, undefined, 0.12);
    },
    capture(good) {
      const notes = good ? [523, 659, 784, 1047] : [392, 330, 262, 196];
      notes.forEach((n, i) => tone(n, 0.2, "triangle", 0.2, undefined, i * 0.11));
    },
    pickup() {
      tone(660, 0.1, "sine", 0.2, 990);
    },
    toggleMute() {
      muted = !muted;
      master.gain.value = muted ? 0 : 0.22;
      return muted;
    },
    dispose() {
      void ctx.close();
    },
  };
}
