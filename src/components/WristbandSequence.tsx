import React from 'react';
import { CHAPTER_6_WRISTBAND } from '../data/taifAuraContent';
import braceletUrl from '../assets/bracelet-3d.png';

/**
 * Chapter 06 — "Reveal, then wrap".
 *
 * Beat 1 (reveal): the city dims, the wristband swings in alone at centre, its
 *   LED ring lights up around the dial, and only the title appears beneath it.
 * Beat 2 (wrap):   it settles smaller and the three features arrive one by one
 *   around it, each tied to the part it describes by a thin neon line.
 * Beat 3 (close):  the lines withdraw, the band floats, the closing line lands.
 *
 * Everything is driven by journey progress, inside the chapter's existing
 * scroll window, so the ride does not get longer.
 */

interface WristbandSequenceProps {
  journeyProgress: number;
  /** Chapter window style (opacity/visibility fade in and out of the chapter) */
  windowOpacity: number;
  windowVisible: boolean;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ramp = (p: number, start: number, span: number) => clamp01((p - start) / span);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Timeline, in journey progress (chapter window is 0.72 → 0.86)
const T = {
  reveal: [0.72, 0.034] as const,
  ring: [0.728, 0.026] as const,
  lit: [0.752, 0.008] as const,
  settle: [0.756, 0.012] as const,
  features: [0.758, 0.772, 0.786] as const,
  featureSpan: 0.014,
  finale: [0.81, 0.016] as const,
};

// Bracelet image box is 1000 × 424 in SVG units (same aspect as the PNG).
const BOX_W = 1000;
const BOX_H = 424;

/** Where each feature points on the product, and where its label sits (box fractions). */
const CALLOUTS = [
  // NFC/RFID → top of the LED dial; label above the band
  { anchor: { x: 0.5, y: 0.19 }, label: { x: 0.5, y: -0.6 }, end: { x: 0.5, y: -0.36 }, align: 'center' as const },
  // Secure wallet → the TAIF AURA panel; label to the left
  { anchor: { x: 0.2, y: 0.55 }, label: { x: -0.4, y: 0.55 }, end: { x: -0.15, y: 0.55 }, align: 'right' as const },
  // Comfort → the band itself; label to the right
  { anchor: { x: 0.88, y: 0.3 }, label: { x: 1.4, y: 0.42 }, end: { x: 1.15, y: 0.42 }, align: 'right' as const },
];

const ringMask = (deg: number) => {
  const sweep = `conic-gradient(from -90deg at 50% 49%, #000 0deg, #000 ${deg.toFixed(1)}deg, transparent ${(deg + 0.5).toFixed(1)}deg)`;
  const band =
    'radial-gradient(ellipse 15.5% 36.5% at 50% 49%, transparent 66%, #000 70%, #000 97%, transparent 100%)';
  return `${sweep}, ${band}`;
};

export const WristbandSequence: React.FC<WristbandSequenceProps> = ({
  journeyProgress: p,
  windowOpacity,
  windowVisible,
}) => {
  const reveal = easeOut(ramp(p, ...T.reveal));
  const ring = ramp(p, ...T.ring);
  const lit = ramp(p, ...T.lit);
  const settle = easeOut(ramp(p, ...T.settle));
  const feats = T.features.map((s) => easeOut(ramp(p, s, T.featureSpan)));
  const finale = easeOut(ramp(p, ...T.finale));
  const calloutFade = 1 - finale;

  const productTransform = [
    'perspective(1400px)',
    `rotateY(${lerp(34, 0, reveal).toFixed(2)}deg)`,
    `rotateX(${lerp(12, 0, reveal).toFixed(2)}deg)`,
    `scale(${(lerp(0.8, 1, reveal) * lerp(1.45, 1, settle)).toFixed(3)})`,
  ].join(' ');

  const mask = ringMask(ring * 360);

  return (
    <div
      id={CHAPTER_6_WRISTBAND.id}
      aria-label={CHAPTER_6_WRISTBAND.heading}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: windowOpacity, visibility: windowVisible ? 'visible' : 'hidden' }}
    >
      {/* The city sinks into night so the product owns the stage */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 50% 45%, rgba(26,16,51,0.93) 0%, rgba(26,16,51,0.82) 50%, rgba(26,16,51,0.55) 100%)',
        }}
      />

      {/* ---------------- Product + callouts ---------------- */}
      <div className="absolute left-1/2 top-[24%] md:top-[42%] -translate-x-1/2 -translate-y-1/2 w-[min(70vw,340px)] md:w-[min(36vw,520px)]">
        <div style={{ opacity: reveal, transform: productTransform }}>
          <div className="relative aura-float">
            {/* Halo breathes once the ring is fully lit */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 w-[72%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full aura-halo"
              style={{
                opacity: lit,
                background:
                  'radial-gradient(circle, rgba(209,123,255,0.55) 0%, rgba(124,77,255,0.28) 38%, rgba(26,16,51,0) 70%)',
                filter: 'blur(18px)',
              }}
            />
            {/* Base shot: dim until the ring has finished lighting */}
            <img
              src={braceletUrl}
              alt={CHAPTER_6_WRISTBAND.heading}
              draggable={false}
              className="relative w-full h-auto select-none"
              style={{
                filter: `brightness(${lerp(0.42, 1, lit).toFixed(3)}) drop-shadow(0 24px 40px rgba(10,5,25,0.85))`,
              }}
            />
            {/* LED ring lighting up around the dial */}
            <img
              src={braceletUrl}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="absolute inset-0 w-full h-auto select-none"
              style={{
                opacity: ring > 0 ? lerp(1, 0.35, lit) : 0,
                filter: 'brightness(1.5) saturate(1.3) drop-shadow(0 0 10px rgba(209,123,255,0.9))',
                WebkitMaskImage: mask,
                maskImage: mask,
                WebkitMaskComposite: 'source-in',
                maskComposite: 'intersect',
              }}
            />

            {/* Neon leader lines (desktop) */}
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${BOX_W} ${BOX_H}`}
              className="absolute inset-0 w-full h-full overflow-visible hidden md:block"
              style={{ opacity: calloutFade }}
            >
              {CALLOUTS.map((c, i) => {
                const t = feats[i];
                if (t <= 0) return null;
                return (
                  <g key={i} style={{ filter: 'drop-shadow(0 0 4px rgba(209,123,255,0.9))' }}>
                    <line
                      x1={c.end.x * BOX_W}
                      y1={c.end.y * BOX_H}
                      x2={c.anchor.x * BOX_W}
                      y2={c.anchor.y * BOX_H}
                      stroke="#D17BFF"
                      strokeWidth={2}
                      vectorEffect="non-scaling-stroke"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={1 - t}
                    />
                    <circle
                      cx={c.anchor.x * BOX_W}
                      cy={c.anchor.y * BOX_H}
                      r={7}
                      fill="#F3EEFF"
                      opacity={t}
                    />
                    <circle
                      cx={c.anchor.x * BOX_W}
                      cy={c.anchor.y * BOX_H}
                      r={16}
                      fill="none"
                      stroke="#D17BFF"
                      strokeWidth={1}
                      vectorEffect="non-scaling-stroke"
                      opacity={t * 0.7}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Callout labels (desktop) */}
            {CHAPTER_6_WRISTBAND.features.map((feat, i) => {
              const c = CALLOUTS[i];
              const t = feats[i];
              return (
                <div
                  key={feat.number}
                  className="absolute w-[46%] hidden md:block editorial-text"
                  style={{
                    left: `${c.label.x * 100}%`,
                    top: `${c.label.y * 100}%`,
                    transform: `translate(-50%, -50%) translateY(${((1 - t) * 14).toFixed(1)}px)`,
                    opacity: t * calloutFade,
                    textAlign: c.align,
                  }}
                >
                  <div
                    dir="ltr"
                    className="font-en text-[11px] font-bold tracking-[0.24em] text-[#D17BFF] tabular-nums mb-1"
                    style={{ textAlign: c.align === 'center' ? 'center' : 'right' }}
                  >
                    {feat.number}
                  </div>
                  <h3 className="text-xl lg:text-2xl neon-heading mb-1">{feat.title}</h3>
                  <p className="text-xs lg:text-sm text-[#DCCEFF] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}

            {/* Soft floor glow */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 -bottom-[14%] w-[62%] h-[16%] -translate-x-1/2 rounded-[50%] aura-float-shadow"
              style={{
                opacity: lit,
                background: 'radial-gradient(ellipse, rgba(124,77,255,0.45) 0%, rgba(26,16,51,0) 70%)',
                filter: 'blur(10px)',
              }}
            />
          </div>
        </div>
      </div>

      {/* ---------------- Title, then the closing line ---------------- */}
      <div className="absolute inset-x-0 top-[38%] md:top-[64%] px-6 text-center editorial-text">
        <div
          style={{
            opacity: reveal,
            transform: `translateY(${((1 - reveal) * 18).toFixed(1)}px)`,
          }}
        >
          <div
            dir="ltr"
            className="font-en text-xs sm:text-sm font-semibold tracking-[0.24em] text-[#D17BFF] mb-2"
          >
            {CHAPTER_6_WRISTBAND.enTag}
          </div>
          <h2 className="text-4xl sm:text-6xl neon-heading mb-2">{CHAPTER_6_WRISTBAND.heading}</h2>
          <p
            className="text-lg sm:text-2xl font-display-ar text-[#B79CFF]"
            style={{ opacity: lit }}
          >
            {CHAPTER_6_WRISTBAND.subheading}
          </p>
        </div>

        {/* Phones: features stacked under the title, then swapped for the closing line */}
        <div className="md:hidden mt-6 grid text-right max-w-md mx-auto">
          <div className="[grid-area:1/1]" style={{ opacity: calloutFade }}>
            {CHAPTER_6_WRISTBAND.features.map((feat, i) => (
              <div
                key={feat.number}
                className="mb-4"
                style={{
                  opacity: feats[i],
                  transform: `translateY(${((1 - feats[i]) * 12).toFixed(1)}px)`,
                }}
              >
                <div className="neon-hairline mb-2" />
                <h3 className="text-lg neon-heading mb-0.5">
                  <span dir="ltr" className="font-en text-[10px] text-[#D17BFF] tracking-[0.2em] ml-2">
                    {feat.number}
                  </span>
                  {feat.title}
                </h3>
                <p className="text-xs text-[#DCCEFF] leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
          <div className="[grid-area:1/1] self-center" style={{ opacity: finale }}>
            <p className="text-lg font-display-ar neon-accent-text mb-2">
              {CHAPTER_6_WRISTBAND.finalTitle}
            </p>
            <p className="text-xs text-[#DCCEFF] leading-relaxed">{CHAPTER_6_WRISTBAND.finalBody}</p>
          </div>
        </div>

        {/* Desktop closing line */}
        <div
          className="hidden md:block max-w-2xl mx-auto mt-5"
          style={{
            opacity: finale,
            transform: `translateY(${((1 - finale) * 14).toFixed(1)}px)`,
          }}
        >
          <div className="neon-hairline mx-auto w-40 mb-4 [background:linear-gradient(to_left,transparent,rgba(209,123,255,0.8),transparent)]" />
          <p className="text-xl lg:text-2xl font-display-ar neon-accent-text mb-2">
            {CHAPTER_6_WRISTBAND.finalTitle}
          </p>
          <p className="text-sm text-[#DCCEFF] leading-relaxed">{CHAPTER_6_WRISTBAND.finalBody}</p>
        </div>
      </div>
    </div>
  );
};
