'use client';

import { useCallback, useEffect, useRef } from 'react';

/** Partials of a small brass temple bell: [frequency ratio, loudness, seconds to die away]. */
const PARTIALS: ReadonlyArray<readonly [number, number, number]> = [
  [1, 0.5, 3.2], [1.003, 0.35, 3], [2, 0.3, 2.4], [2.4, 0.22, 1.8], [3.01, 0.18, 1.4], [4.17, 0.12, 0.9], [5.43, 0.08, 0.6], [6.8, 0.05, 0.35],
];
const BASE_HZ = 620;

const SWING: Keyframe[] = [0, 18, -14, 11, -8, 5, -3, 1.5, 0].map((deg) => ({ transform: `rotate(${deg}deg)` }));

function strike(ctx: AudioContext) {
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.value = 0.7;
  master.connect(ctx.destination);
  for (const [ratio, level, decay] of PARTIALS) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = BASE_HZ * ratio;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(level, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(gain).connect(master);
    osc.start(now);
    osc.stop(now + decay);
  }
}

const WAVE: Keyframe[] = [
  { opacity: 0, transform: 'scale(.6)' }, { opacity: 0.9, offset: 0.25 }, { opacity: 0, transform: 'scale(1.25)' },
];
/** Sent on `window` by anything else that should ring this bell, such as the contact form. */
export const RING_EVENT = 'temple-bell:ring';
/** How long the door stays open after the last ring. */
const OPEN_MS = 7000;

/**
 * Rings the bell drawn in the contact page's hero: the button, a click on the bell itself, or sending the contact
 * form swings it, plays a synthesised bell and opens the door, which shuts again a few seconds after the last ring.
 * Sound only ever follows a click or a key press.
 */
export function TempleBell() {
  const audio = useRef<AudioContext | null>(null);
  const shut = useRef<number | undefined>(undefined);

  const ring = useCallback(() => {
    audio.current ??= new AudioContext();
    void audio.current.resume();
    strike(audio.current);

    const scene = document.querySelector('.art-contact');
    scene?.classList.add('ks-open');
    window.clearTimeout(shut.current);
    shut.current = window.setTimeout(() => scene?.classList.remove('ks-open'), OPEN_MS);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.art-contact .ks-bell, .art-contact .ks-clap').forEach((part, i) => {
      part.animate(SWING, { duration: 2200, delay: i * 90, easing: 'ease-in-out' });
    });
    document.querySelectorAll('.art-contact .ks-wave path').forEach((part, i) => {
      part.animate(WAVE, { duration: 1100, delay: i * 150, iterations: 2, easing: 'ease-out' });
    });
  }, []);

  useEffect(() => {
    const bell = document.querySelector('.art-contact .ks-bell');
    bell?.addEventListener('click', ring);
    window.addEventListener(RING_EVENT, ring);
    return () => {
      bell?.removeEventListener('click', ring);
      window.removeEventListener(RING_EVENT, ring);
      window.clearTimeout(shut.current);
      document.querySelector('.art-contact')?.classList.remove('ks-open');
      void audio.current?.close();
      audio.current = null;
    };
  }, [ring]);

  return (
    <button type="button" className="cta-btn cta-outline" onClick={ring}>
      घंटी बजाएँ
    </button>
  );
}
