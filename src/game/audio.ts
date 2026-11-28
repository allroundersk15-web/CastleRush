import { SettingsData, WorldId } from './types';

type MusicTheme = 'title' | WorldId | 'boss';

interface NoteStep {
  lead: number | null; // MIDI note
  bass: number | null;
  arp?: number | null;
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const TRACKS: Record<MusicTheme, { tempoMs: number; wave: OscillatorType; steps: NoteStep[] }> = {
  title: {
    tempoMs: 175,
    wave: 'square',
    steps: [
      { lead: 72, bass: 48 }, { lead: 76, bass: null }, { lead: 79, bass: 55 }, { lead: 84, bass: null },
      { lead: 79, bass: 53 }, { lead: 76, bass: null }, { lead: 74, bass: 55 }, { lead: 79, bass: null },
      { lead: 72, bass: 48 }, { lead: 76, bass: null }, { lead: 81, bass: 57 }, { lead: 79, bass: null },
      { lead: 76, bass: 55 }, { lead: 74, bass: null }, { lead: 72, bass: 48 }, { lead: null, bass: 55 },
    ],
  },
  meadows: {
    tempoMs: 165,
    wave: 'square',
    steps: [
      { lead: 76, bass: 48 }, { lead: 79, bass: null }, { lead: 84, bass: 55 }, { lead: 79, bass: null },
      { lead: 81, bass: 53 }, { lead: 79, bass: null }, { lead: 76, bass: 52 }, { lead: 74, bass: null },
      { lead: 72, bass: 48 }, { lead: 74, bass: null }, { lead: 76, bass: 55 }, { lead: 79, bass: null },
      { lead: 74, bass: 50 }, { lead: 76, bass: null }, { lead: 79, bass: 55 }, { lead: null, bass: null },
    ],
  },
  factory: {
    tempoMs: 155,
    wave: 'triangle',
    steps: [
      { lead: 69, bass: 45 }, { lead: 72, bass: null }, { lead: 76, bass: 45 }, { lead: 75, bass: 52 },
      { lead: 72, bass: 48 }, { lead: null, bass: null }, { lead: 69, bass: 43 }, { lead: 71, bass: 50 },
      { lead: 72, bass: 45 }, { lead: 76, bass: null }, { lead: 79, bass: 48 }, { lead: 76, bass: 52 },
      { lead: 74, bass: 47 }, { lead: 71, bass: null }, { lead: 69, bass: 45 }, { lead: null, bass: 40 },
    ],
  },
  sandstorm: {
    tempoMs: 150,
    wave: 'sawtooth',
    steps: [
      { lead: 74, bass: 50 }, { lead: 75, bass: null }, { lead: 78, bass: 50 }, { lead: 75, bass: 57 },
      { lead: 74, bass: 50 }, { lead: 72, bass: null }, { lead: 69, bass: 45 }, { lead: 72, bass: 52 },
      { lead: 74, bass: 50 }, { lead: 78, bass: null }, { lead: 81, bass: 57 }, { lead: 78, bass: null },
      { lead: 75, bass: 53 }, { lead: 74, bass: null }, { lead: 72, bass: 50 }, { lead: 69, bass: 45 },
    ],
  },
  glitchgate: {
    tempoMs: 145,
    wave: 'square',
    steps: [
      { lead: 76, bass: 40 }, { lead: 83, bass: null }, { lead: 79, bass: 47 }, { lead: 86, bass: null },
      { lead: 83, bass: 43 }, { lead: 79, bass: null }, { lead: 78, bass: 42 }, { lead: 83, bass: null },
      { lead: 76, bass: 40 }, { lead: 79, bass: null }, { lead: 88, bass: 48 }, { lead: 86, bass: null },
      { lead: 83, bass: 47 }, { lead: 79, bass: null }, { lead: 76, bass: 40 }, { lead: 74, bass: 38 },
    ],
  },
  tower: {
    tempoMs: 145,
    wave: 'square',
    steps: [
      { lead: 74, bass: 50 }, { lead: 77, bass: null }, { lead: 81, bass: 50 }, { lead: 86, bass: 57 },
      { lead: 84, bass: 53 }, { lead: 81, bass: null }, { lead: 79, bass: 55 }, { lead: 77, bass: 50 },
      { lead: 76, bass: 48 }, { lead: 79, bass: null }, { lead: 81, bass: 52 }, { lead: 84, bass: 57 },
      { lead: 81, bass: 55 }, { lead: 79, bass: null }, { lead: 77, bass: 50 }, { lead: 74, bass: 45 },
    ],
  },
  boss: {
    tempoMs: 125,
    wave: 'sawtooth',
    steps: [
      { lead: 64, bass: 40 }, { lead: 67, bass: 40 }, { lead: 70, bass: 43 }, { lead: 71, bass: 40 },
      { lead: 76, bass: 45 }, { lead: 75, bass: 45 }, { lead: 71, bass: 47 }, { lead: 67, bass: 43 },
      { lead: 64, bass: 40 }, { lead: 71, bass: 40 }, { lead: 76, bass: 43 }, { lead: 79, bass: 47 },
      { lead: 78, bass: 42 }, { lead: 76, bass: 40 }, { lead: 71, bass: 38 }, { lead: 67, bass: 35 },
    ],
  },
};

class RetroAudioManager {
  private ctx: AudioContext | null = null;
  private masterVol = 0.8;
  private musicVol = 0.55;
  private sfxVol = 0.85;
  private currentTheme: MusicTheme | null = null;
  private stepIndex = 0;
  private timerId: number | null = null;
  private musicPaused = false;

  public applySettings(settings: SettingsData): void {
    this.masterVol = settings.masterVolume;
    this.musicVol = settings.musicVolume;
    this.sfxVol = settings.sfxVolume;
  }

  public unlock(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public setMusicTheme(theme: MusicTheme | null): void {
    if (this.currentTheme === theme && this.timerId !== null) return;
    this.stopMusic();
    this.currentTheme = theme;
    if (!theme) return;
    this.stepIndex = 0;
    const track = TRACKS[theme];
    this.timerId = window.setInterval(() => {
      if (this.musicPaused || !this.ctx || this.ctx.state !== 'running') return;
      const effectiveVol = this.masterVol * this.musicVol;
      if (effectiveVol <= 0.01) return;
      const step = track.steps[this.stepIndex % track.steps.length];
      this.stepIndex++;
      if (step.lead !== null) {
        this.playTone(midiToFreq(step.lead), track.wave, track.tempoMs / 1000 * 0.78, effectiveVol * 0.09);
      }
      if (step.bass !== null) {
        this.playTone(midiToFreq(step.bass), 'triangle', track.tempoMs / 1000 * 0.9, effectiveVol * 0.13);
      }
    }, track.tempoMs);
  }

  public setPaused(paused: boolean): void {
    this.musicPaused = paused;
  }

  public stopMusic(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private playTone(
    freq: number,
    type: OscillatorType,
    duration: number,
    gainLevel: number,
    endFreq?: number,
    delay = 0
  ): void {
    if (!this.ctx || gainLevel <= 0.001) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainLevel, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  private playNoise(duration: number, gainLevel: number, delay = 0): void {
    if (!this.ctx || gainLevel <= 0.001) return;
    const sampleCount = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, sampleCount, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime + delay;
    gain.gain.setValueAtTime(gainLevel, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    src.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
  }

  private get sfxGain(): number {
    return this.masterVol * this.sfxVol;
  }

  public playJump(): void {
    this.unlock();
    const g = this.sfxGain * 0.18;
    this.playTone(260, 'square', 0.12, g, 590);
    this.playTone(390, 'triangle', 0.09, g * 0.7, 780, 0.02);
  }

  public playFreeze(): void {
    this.unlock();
    const g = this.sfxGain * 0.16;
    this.playTone(1046, 'triangle', 0.14, g, 1568, 0);
    this.playTone(1318, 'sine', 0.18, g * 0.9, 2093, 0.05);
    this.playTone(880, 'square', 0.12, g * 0.45, 440, 0.1);
  }

  public playPush(): void {
    this.unlock();
    const g = this.sfxGain * 0.22;
    this.playTone(140, 'square', 0.11, g, 72);
    this.playNoise(0.09, g * 0.65);
  }

  public playSwitch(): void {
    this.unlock();
    const g = this.sfxGain * 0.18;
    this.playTone(440, 'square', 0.07, g, 660);
    this.playTone(660, 'square', 0.11, g, 880, 0.07);
  }

  public playTeleport(): void {
    this.unlock();
    const g = this.sfxGain * 0.18;
    this.playTone(320, 'sine', 0.09, g, 1280);
    this.playTone(1280, 'square', 0.1, g * 0.6, 640, 0.07);
  }

  public playAttack(): void {
    this.unlock();
    const g = this.sfxGain * 0.22;
    this.playTone(520, 'sawtooth', 0.09, g, 140);
    this.playNoise(0.07, g * 0.75);
  }

  public playCounter(): void {
    this.unlock();
    const g = this.sfxGain * 0.24;
    this.playTone(587, 'square', 0.08, g, 1174);
    this.playTone(880, 'triangle', 0.14, g, 1760, 0.05);
    this.playNoise(0.06, g * 0.5, 0.02);
  }

  public playSlide(): void {
    this.unlock();
    const g = this.sfxGain * 0.16;
    this.playNoise(0.14, g * 0.7);
    this.playTone(220, 'triangle', 0.12, g * 0.6, 110);
  }

  public playReverse(): void {
    this.unlock();
    const g = this.sfxGain * 0.17;
    this.playTone(540, 'square', 0.06, g, 280, 0);
    this.playTone(320, 'triangle', 0.08, g * 0.9, 640, 0.05);
  }

  public playFlourish(): void {
    this.unlock();
    const g = this.sfxGain * 0.11;
    this.playTone(523, 'triangle', 0.07, g, 659);
  }

  public playStar(): void {
    this.unlock();
    const g = this.sfxGain * 0.18;
    this.playTone(880, 'square', 0.08, g);
    this.playTone(1318, 'square', 0.13, g, 1396, 0.07);
  }

  public playCoin(): void {
    this.unlock();
    const g = this.sfxGain * 0.16;
    this.playTone(988, 'square', 0.055, g);
    this.playTone(1318, 'square', 0.11, g, 1340, 0.05);
  }

  public playTrapPopup(): void {
    this.unlock();
    const g = this.sfxGain * 0.18;
    this.playTone(300, 'sawtooth', 0.07, g, 860);
    this.playNoise(0.05, g * 0.55);
  }

  public playCrumble(): void {
    this.unlock();
    const g = this.sfxGain * 0.18;
    this.playNoise(0.16, g * 0.75);
    this.playTone(150, 'square', 0.14, g * 0.7, 55);
  }

  public playDragonFire(): void {
    this.unlock();
    const g = this.sfxGain * 0.2;
    this.playTone(210, 'sawtooth', 0.18, g, 95);
    this.playNoise(0.18, g * 0.65, 0.02);
  }

  public playFlamethrower(): void {
    this.unlock();
    const g = this.sfxGain * 0.22;
    this.playNoise(0.32, g * 0.85, 0);
    this.playTone(180, 'sawtooth', 0.26, g * 0.75, 78, 0.02);
    this.playTone(340, 'triangle', 0.18, g * 0.45, 140, 0.06);
  }

  public playLightning(): void {
    this.unlock();
    const g = this.sfxGain * 0.22;
    this.playTone(1480, 'sawtooth', 0.06, g, 420, 0);
    this.playTone(1120, 'square', 0.09, g * 0.85, 190, 0.05);
    this.playNoise(0.12, g * 0.75, 0.02);
  }

  public playIceShot(): void {
    this.unlock();
    const g = this.sfxGain * 0.19;
    this.playTone(1180, 'triangle', 0.09, g, 1760, 0);
    this.playTone(920, 'sine', 0.14, g * 0.8, 520, 0.04);
  }

  public playArrowShot(): void {
    this.unlock();
    const g = this.sfxGain * 0.18;
    this.playTone(460, 'triangle', 0.06, g, 190, 0);
    this.playNoise(0.05, g * 0.6, 0.01);
  }

  public playRockFall(): void {
    this.unlock();
    const g = this.sfxGain * 0.22;
    this.playTone(125, 'square', 0.18, g, 45, 0);
    this.playNoise(0.2, g * 0.85, 0.02);
  }

  public playBuy(): void {
    this.unlock();
    const g = this.sfxGain * 0.2;
    [523, 659, 784, 1046].forEach((f, i) => {
      this.playTone(f, 'square', 0.09, g, undefined, i * 0.055);
    });
  }

  public playSecret(): void {
    this.unlock();
    const g = this.sfxGain * 0.2;
    [523, 659, 784, 1046, 1318].forEach((freq, i) => {
      this.playTone(freq, 'square', 0.12, g, undefined, i * 0.065);
    });
  }

  public playChicken(): void {
    this.unlock();
    const g = this.sfxGain * 0.18;
    this.playTone(720, 'square', 0.05, g, 980, 0);
    this.playTone(960, 'square', 0.06, g, 620, 0.06);
    this.playTone(820, 'square', 0.05, g, 1080, 0.13);
  }

  public playHit(): void {
    this.unlock();
    const g = this.sfxGain * 0.22;
    this.playTone(220, 'sawtooth', 0.16, g, 65);
    this.playNoise(0.14, g * 0.8);
  }

  public playBossRoar(): void {
    this.unlock();
    const g = this.sfxGain * 0.22;
    this.playTone(165, 'sawtooth', 0.25, g, 72);
    this.playTone(110, 'square', 0.28, g * 0.8, 55, 0.06);
  }

  public playVictory(): void {
    this.unlock();
    const g = this.sfxGain * 0.2;
    const notes = [523, 659, 784, 1046, 784, 1046];
    const times = [0, 0.09, 0.18, 0.27, 0.4, 0.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 'square', idx === notes.length - 1 ? 0.3 : 0.1, g, undefined, times[idx]);
    });
  }

  public playUiClick(): void {
    this.unlock();
    const g = this.sfxGain * 0.14;
    this.playTone(620, 'square', 0.045, g, 740);
  }
}

export const audioManager = new RetroAudioManager();
