import type { AnimalId } from '../data/curriculumData';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private narratorListeners: Set<(speaking: boolean) => void> = new Set();

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (mute) {
      this.stopSpeaking();
    }
  }

  public onNarratorChange(listener: (speaking: boolean) => void): () => void {
    this.narratorListeners.add(listener);
    return () => {
      this.narratorListeners.delete(listener);
    };
  }

  private notifyNarrator(speaking: boolean): void {
    this.narratorListeners.forEach((fn) => fn(speaking));
  }

  public stopSpeaking(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.notifyNarrator(false);
  }

  public speak(text: string): void {
    if (this.muted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.92;
      utterance.pitch = 1.15;
      utterance.volume = 1;

      const voices = window.speechSynthesis.getVoices();
      const idVoice =
        voices.find((v) => v.lang.toLowerCase().includes('id-id') && v.name.toLowerCase().includes('google')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('id')) ||
        null;

      if (idVoice) {
        utterance.voice = idVoice;
      }

      utterance.onstart = () => this.notifyNarrator(true);
      utterance.onend = () => this.notifyNarrator(false);
      utterance.onerror = () => this.notifyNarrator(false);

      window.speechSynthesis.speak(utterance);
    } catch {
      this.notifyNarrator(false);
    }
  }

  public playTap(pitchOffset = 0): void {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const baseFreq = 523.25 * Math.pow(1.06, pitchOffset);
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.18, now + 0.08);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playCountNote(countIndex: number): void {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    // Major pentatonic ascending scale for cheerful counting 1..10
    const freqs = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];
    const freq = freqs[(countIndex - 1) % freqs.length] || 523.25;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  public playGentleTryAgain(): void {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.22);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playStarFanfare(): void {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    const now = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.16, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  }

  public playAnimalSound(animalId: AnimalId): void {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    switch (animalId) {
      case 'ayam': {
        // Kukuruyuk cheerful 4-note crow
        const steps = [
          { t: 0, f1: 520, f2: 680, d: 0.12 },
          { t: 0.14, f1: 680, f2: 880, d: 0.13 },
          { t: 0.29, f1: 880, f2: 960, d: 0.15 },
          { t: 0.46, f1: 920, f2: 640, d: 0.32 },
        ];
        steps.forEach((s) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(s.f1, now + s.t);
          osc.frequency.exponentialRampToValueAtTime(s.f2, now + s.t + s.d);
          gain.gain.setValueAtTime(0.15, now + s.t);
          gain.gain.exponentialRampToValueAtTime(0.001, now + s.t + s.d);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + s.t);
          osc.stop(now + s.t + s.d + 0.02);
        });
        break;
      }
      case 'bebek': {
        // Kwek-kwek dual nasal quack
        [0, 0.22].forEach((offset) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(340, now + offset);
          osc.frequency.exponentialRampToValueAtTime(260, now + offset + 0.14);
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(950, now + offset);
          filter.Q.setValueAtTime(4, now + offset);
          gain.gain.setValueAtTime(0.22, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.17);
        });
        break;
      }
      case 'kucing': {
        // Sweet "Meong" pitch glide
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.18);
        osc.frequency.exponentialRampToValueAtTime(460, now + 0.55);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.6);
        break;
      }
      case 'sapi': {
        // Deep warm "Mooo"
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.linearRampToValueAtTime(168, now + 0.25);
        osc.frequency.linearRampToValueAtTime(132, now + 0.78);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(480, now);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.82);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.85);
        break;
      }
      case 'kambing': {
        // Playful vibrato "Mbek"
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(290, now);
        lfo.frequency.setValueAtTime(22, now);
        lfoGain.gain.setValueAtTime(28, now);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900, now);

        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        lfo.start(now);
        osc.start(now);
        lfo.stop(now + 0.5);
        osc.stop(now + 0.5);
        break;
      }
      case 'domba': {
        // Soft gentle "Mbeee"
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(260, now);
        lfo.frequency.setValueAtTime(16, now);
        lfoGain.gain.setValueAtTime(18, now);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        gain.gain.setValueAtTime(0.17, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        lfo.start(now);
        osc.start(now);
        lfo.stop(now + 0.62);
        osc.stop(now + 0.62);
        break;
      }
      case 'kelinci': {
        // Cute hopping "Cit-cit-cit"
        [0, 0.14, 0.28].forEach((offset) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, now + offset);
          osc.frequency.exponentialRampToValueAtTime(1280, now + offset + 0.08);
          gain.gain.setValueAtTime(0.14, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.1);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.11);
        });
        break;
      }
      case 'gajah': {
        // Trumpet "Preeet"
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(460, now + 0.22);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.65);
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(750, now);
        filter.Q.setValueAtTime(2.5, now);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.linearRampToValueAtTime(0.24, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.7);
        break;
      }
    }
  }
}

export const soundEngine = new SoundEngine();
