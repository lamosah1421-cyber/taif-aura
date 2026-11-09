/**
 * Procedural Ambient Fairground / Dreamy Music-Box Synthesizer
 * Uses the browser's Web Audio API so there are no broken external MP3 dependencies.
 * Off by default; fades in and out smoothly when toggled.
 */

class AmbientFairgroundAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private intervalId: number | null = null;

  // Dreamy lavender pentatonic/lydian notes in Hz
  private readonly chimeNotes = [
    293.66, // D4
    369.99, // F#4
    440.00, // A4
    493.88, // B4
    554.37, // C#5
    587.33, // D5
    659.25, // E5
    739.99, // F#5
    880.00, // A5
  ];

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Warm ambient pad drone
      const padOsc1 = this.ctx.createOscillator();
      const padOsc2 = this.ctx.createOscillator();
      const padFilter = this.ctx.createBiquadFilter();
      const padGain = this.ctx.createGain();

      padOsc1.type = 'sine';
      padOsc1.frequency.setValueAtTime(146.83, this.ctx.currentTime); // D3
      padOsc2.type = 'triangle';
      padOsc2.frequency.setValueAtTime(220.0, this.ctx.currentTime); // A3

      padFilter.type = 'lowpass';
      padFilter.frequency.setValueAtTime(420, this.ctx.currentTime);

      padGain.gain.setValueAtTime(0.18, this.ctx.currentTime);

      padOsc1.connect(padFilter);
      padOsc2.connect(padFilter);
      padFilter.connect(padGain);
      padGain.connect(this.masterGain);

      padOsc1.start();
      padOsc2.start();
    }
  }

  private playChimeNote() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    const freq = this.chimeNotes[Math.floor(Math.random() * this.chimeNotes.length)];
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.08, now + 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 2.9);
  }

  public toggle(): boolean {
    this.initContext();
    if (!this.ctx || !this.masterGain) return false;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;

    if (!this.isPlaying) {
      this.isPlaying = true;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.28, now + 1.2);

      this.playChimeNote();
      this.intervalId = window.setInterval(() => {
        if (this.isPlaying) {
          this.playChimeNote();
        }
      }, 950);
    } else {
      this.isPlaying = false;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
      if (this.intervalId !== null) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    }

    return this.isPlaying;
  }

  public getStatus(): boolean {
    return this.isPlaying;
  }
}

export const ambientAudio = new AmbientFairgroundAudio();
