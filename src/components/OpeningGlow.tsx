import React, { useEffect, useRef, useState } from 'react';
import logoUrl from '../assets/logo-on-dark.png';

/**
 * "Feel the Glow" opening — plays once per page load, before the existing preloader.
 *
 * 1. A single point of light appears where the emblem's centre is.
 * 2. The emblem blooms outward from that point (inner petals first, then the outer ring).
 * 3. The wordmark "TAIF AURA / FEEL THE GLOW" is written in from left to right.
 * 4. A soft breath of glow, then the whole thing fades and hands over to the preloader.
 *
 * Nothing else on the site changes; this only adds a moment in front of it.
 */

interface OpeningGlowProps {
  /** Called when the opening starts fading out, so the preloader can mount underneath */
  onLeave: () => void;
}

// Emblem centre inside logo-on-dark.png (1080 × 440), as fractions of the image box
const EMBLEM_X = 0.1676;
const EMBLEM_Y = 0.495;
const EMBLEM_R = 0.175; // emblem radius as a fraction of image width

const T = {
  spark: [150, 450],
  bloom: [450, 1550],
  write: [1350, 2350],
  leave: 2900,
  fade: 700,
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const phase = (now: number, [a, b]: number[]) => clamp01((now - a) / (b - a));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export const OpeningGlow: React.FC<OpeningGlowProps> = ({ onLeave }) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const sparkRef = useRef<HTMLDivElement>(null);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const leftRef = useRef(false);

  const leave = () => {
    if (leftRef.current) return;
    leftRef.current = true;
    setLeaving(true);
    onLeave();
    window.setTimeout(() => setGone(true), T.fade);
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // The clock starts on the first painted frame and pauses through stalls
    // (heavy first load, background tab), so the opening is never skipped.
    let elapsed = 0;
    let last = -1;
    let raf = 0;

    const tick = (nowAbs: number) => {
      if (last >= 0) elapsed += Math.min(nowAbs - last, 50);
      last = nowAbs;
      const now = reduced ? 99999 : elapsed;
      const img = imgRef.current;
      const spark = sparkRef.current;
      if (img && spark) {
        const w = img.getBoundingClientRect().width;
        const s = easeOut(phase(now, T.spark));
        const b = easeOut(phase(now, T.bloom));
        const wr = phase(now, T.write);

        // Emblem blooms from its centre; wordmark is wiped in left → right
        const r = b * EMBLEM_R * w * 1.12;
        const wipe = 33 + wr * 72;
        const mask =
          `radial-gradient(circle ${r.toFixed(1)}px at ${EMBLEM_X * 100}% ${EMBLEM_Y * 100}%, #000 78%, transparent 100%), ` +
          `linear-gradient(to right, transparent 33%, #000 33%, #000 ${wipe.toFixed(1)}%, transparent ${(wipe + 5).toFixed(1)}%)`;
        img.style.webkitMaskImage = mask;
        img.style.maskImage = mask;

        // The spark: born, then swells into the emblem and settles to a soft glow
        spark.style.opacity = (s * (1 - b * 0.65)).toFixed(3);
        spark.style.transform = `translate(-50%, -50%) scale(${(0.4 + s * 0.6 + b * 2.2).toFixed(3)})`;
      }
      if (now >= T.leave) {
        leave();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <div
      aria-label="الطائف أورا"
      role="img"
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#1A1033]"
      style={{
        opacity: leaving ? 0 : 1,
        transition: `opacity ${T.fade}ms ease-in-out`,
        background:
          'radial-gradient(ellipse at 50% 50%, rgba(75,42,143,0.35) 0%, rgba(26,16,51,1) 65%)',
      }}
    >
      <div className="relative w-[min(78vw,560px)]">
        {/* Point of light at the emblem's centre */}
        <div
          ref={sparkRef}
          aria-hidden="true"
          className="absolute w-16 h-16 rounded-full pointer-events-none"
          style={{
            left: `${EMBLEM_X * 100}%`,
            top: `${EMBLEM_Y * 100}%`,
            opacity: 0,
            background:
              'radial-gradient(circle, rgba(243,238,255,1) 0%, rgba(209,123,255,0.75) 22%, rgba(124,77,255,0.25) 50%, rgba(26,16,51,0) 72%)',
          }}
        />
        <img
          ref={imgRef}
          src={logoUrl}
          alt="TAIF AURA — Feel the Glow"
          draggable={false}
          className="relative w-full h-auto select-none aura-opening-breath"
          style={{
            WebkitMaskImage: 'linear-gradient(transparent, transparent)',
            maskImage: 'linear-gradient(transparent, transparent)',
            filter: 'drop-shadow(0 0 18px rgba(209,123,255,0.45))',
          }}
        />
      </div>

      <button
        type="button"
        onClick={leave}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 editorial-link text-xs tracking-wide cursor-pointer"
      >
        تخطي
      </button>
    </div>
  );
};
