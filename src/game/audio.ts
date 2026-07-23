/**
 * Slalom — Audio System
 * Procedural sound effects using Web Audio API
 */

class AudioSystem {
  private ctx: AudioContext | null = null;
  private enabled = true;

  private init() {
    if (!this.ctx) {
      this.ctx = new AudioContext();
    }
    return this.ctx;
  }

  /** Resume audio context (needed after user interaction) */
  resume() {
    this.ctx?.resume();
  }

  /** Toggle sound */
  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  /** Play a tone with envelope */
  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.3) {
    if (!this.enabled) return;
    const ctx = this.init();
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    
    // Envelope
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  }

  /** Correct answer sound - happy ascending */
  playCorrect() {
    this.playTone(523.25, 0.1, 'sine', 0.2); // C5
    setTimeout(() => this.playTone(659.25, 0.1, 'sine', 0.2), 50); // E5
    setTimeout(() => this.playTone(783.99, 0.15, 'sine', 0.25), 100); // G5
  }

  /** Wrong answer / crash sound */
  playCrash() {
    this.playTone(200, 0.3, 'sawtooth', 0.3);
    setTimeout(() => this.playTone(150, 0.4, 'sawtooth', 0.25), 50);
    setTimeout(() => this.playTone(100, 0.5, 'sawtooth', 0.2), 100);
  }

  /** Combo sound - higher pitch with each combo */
  playCombo(combo: number) {
    const baseFreq = 440 + combo * 50;
    this.playTone(baseFreq, 0.08, 'sine', 0.15);
    setTimeout(() => this.playTone(baseFreq * 1.25, 0.1, 'sine', 0.2), 30);
  }

  /** Gate clear / level up */
  playLevelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.15, 'sine', 0.2), i * 80);
    });
  }

  /** Recovery sound */
  playRecover() {
    this.playTone(392, 0.1, 'sine', 0.2); // G4
    setTimeout(() => this.playTone(523.25, 0.2, 'sine', 0.25), 100); // C5
  }

  /** Menu click */
  playClick() {
    this.playTone(800, 0.05, 'sine', 0.1);
  }

  /** Game over */
  playGameOver() {
    const notes = [392, 349.23, 329.63, 261.63];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.3, 'triangle', 0.2), i * 150);
    });
  }
}

export const audio = new AudioSystem();
