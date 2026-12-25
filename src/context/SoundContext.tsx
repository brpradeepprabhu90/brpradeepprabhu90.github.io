import React, { createContext, useCallback, useContext, useRef, useState } from 'react';

interface SoundContextValue {
  enabled: boolean;
  toggleSound: () => void;
  playTick: () => void;
  playSwitch: (modeIndex?: number) => void;
  playPulseChord: () => void;
}

const SoundContext = createContext<SoundContextValue | undefined>(undefined);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const playTone = useCallback(
    (
      freq: number,
      duration: number,
      volume: number,
      type: OscillatorType = 'sine',
      delay = 0
    ) => {
      const ctx = ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.01, now + duration);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },
    [ensureContext]
  );

  const toggleSound = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      if (next) {
        // Gentle confirmation chime on enable
        playTone(523.25, 0.22, 0.04, 'sine', 0);
        playTone(659.25, 0.28, 0.03, 'sine', 0.06);
      }
      return next;
    });
  }, [playTone]);

  const playTick = useCallback(() => {
    if (!enabled) return;
    playTone(980, 0.045, 0.015, 'triangle', 0);
  }, [enabled, playTone]);

  const playSwitch = useCallback(
    (modeIndex = 0) => {
      if (!enabled) return;
      const notes = [440, 523.25, 587.33];
      const base = notes[modeIndex % notes.length];
      playTone(base, 0.2, 0.035, 'sine', 0);
      playTone(base * 1.5, 0.26, 0.022, 'triangle', 0.045);
    },
    [enabled, playTone]
  );

  const playPulseChord = useCallback(() => {
    if (!enabled) return;
    // Soft ambient fifth + major ninth glass pulse
    playTone(220, 0.65, 0.035, 'sine', 0);
    playTone(329.63, 0.55, 0.024, 'sine', 0.03);
    playTone(493.88, 0.5, 0.018, 'triangle', 0.07);
  }, [enabled, playTone]);

  return (
    <SoundContext.Provider
      value={{ enabled, toggleSound, playTick, playSwitch, playPulseChord }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    return {
      enabled: false,
      toggleSound: () => {},
      playTick: () => {},
      playSwitch: () => {},
      playPulseChord: () => {},
    };
  }
  return ctx;
}
