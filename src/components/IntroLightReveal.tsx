import React, { useEffect, useMemo, useRef, useState } from 'react';
import { INTRO_REVEAL, INTRO_SCROLL_CUE, ZONES_LIST } from '../data/taifAuraContent';
import { ZONE_IMAGE_KEYS, zoneImage } from '../data/zoneImages';
import logoUrl from '../assets/logo-on-dark.png';

interface IntroLightRevealProps {
  /** 0 = at top; as it rises the light closes and the intro fades into the city */
  portalTransitionProgress: number;
  onStartJourneyScroll: () => void;
  onNavigateRoute: (hashRoute: string) => void;
  /** False while the preloader is still on screen; the intro waits so the two never overlap */
  ready?: boolean;
}

const CYCLE_MS = 4800;
const IDLE_BEFORE_AUTOPILOT_MS = 2600;

const ZONES = ZONE_IMAGE_KEYS.map((key, i) => ({
  key,
  title: ZONES_LIST[i]?.title ?? '',
  src: zoneImage(key, 1),
}));

/** Deterministic star field so it doesn't reshuffle between renders. */
function makeStars(count: number) {
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: count }, () => ({
    left: rand() * 100,
    top: rand() * 100,
    size: rand() < 0.85 ? 1 + rand() : 2 + rand() * 1.2,
    delay: rand() * 6,
    duration: 3 + rand() * 4,
    opacity: 0.25 + rand() * 0.6,
  }));
}

export const IntroLightReveal: React.FC<IntroLightRevealProps> = ({
  portalTransitionProgress,
  onStartJourneyScroll,
  onNavigateRoute,
  ready = true,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const stars = useMemo(() => makeStars(110), []);

  const p = Math.min(1, Math.max(0, portalTransitionProgress));
  progressRef.current = p;

  // Cycle the hidden zone every few seconds while the intro is in view.
  useEffect(() => {
    if (p > 0.05) return;
    const id = window.setInterval(() => {
      setActiveIndex((cur) => {
        setPrevIndex(cur);
        return (cur + 1) % ZONES.length;
      });
    }, CYCLE_MS);
    return () => clearInterval(id);
  }, [p > 0.05]); // eslint-disable-line react-hooks/exhaustive-deps

  // Warm the next photo so the swap never shows an empty spotlight.
  useEffect(() => {
    const img = new Image();
    img.src = ZONES[(activeIndex + 1) % ZONES.length].src;
  }, [activeIndex]);

  // Spotlight motion: eased follow of the pointer, autopilot drift when idle / on touch.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const target = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.55 };
    const pos = { ...target };
    let lastPointer = -Infinity;
    let raf = 0;
    const t0 = performance.now();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      target.x = e.clientX;
      target.y = e.clientY;
      lastPointer = performance.now();
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const tick = (now: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const prog = progressRef.current;

      if (now - lastPointer > IDLE_BEFORE_AUTOPILOT_MS && !reduced) {
        const t = (now - t0) / 1000;
        target.x = w * (0.5 + 0.3 * Math.sin(t * 0.35));
        target.y = h * (0.56 + 0.2 * Math.sin(t * 0.52 + 1.2));
      }

      const ease = reduced ? 1 : 0.09;
      pos.x += (target.x - pos.x) * ease;
      pos.y += (target.y - pos.y) * ease;

      // Once scrolling starts the light simply closes; the city takes over right away.
      const base = Math.max(120, Math.min(250, Math.min(w, h) * 0.22));
      const r = base * Math.max(0, 1 - prog * 5);

      el.style.setProperty('--lx', `${pos.x.toFixed(1)}px`);
      el.style.setProperty('--ly', `${pos.y.toFixed(1)}px`);
      el.style.setProperty('--lr', `${r.toFixed(1)}px`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  // The whole intro dissolves into the 3D city within the first ~40% of the portal scroll.
  if (p >= 0.4) return null;

  const sectionOpacity = Math.max(0, 1 - p * 2.6);
  const textOpacity = Math.max(0, 1 - p * 4);
  const ringOpacity = Math.max(0, 1 - p * 6);
  const zone = ZONES[activeIndex];

  const mask =
    'radial-gradient(circle var(--lr) at var(--lx) var(--ly), #000 0%, #000 42%, rgba(0,0,0,0.55) 68%, transparent 100%)';

  return (
    <section
      ref={sectionRef}
      aria-label="مقدمة الطائف أورا"
      className="fixed inset-0 z-30 w-full h-screen overflow-hidden select-none bg-[#1A1033]"
      style={{
        opacity: sectionOpacity,
        pointerEvents: p > 0.1 ? 'none' : 'auto',
        ['--lx' as string]: '50vw',
        ['--ly' as string]: '55vh',
        ['--lr' as string]: '200px',
      }}
    >
      {/* Night sky */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 115%, rgba(75,42,143,0.55) 0%, rgba(26,16,51,0) 60%), radial-gradient(ellipse at 50% -10%, rgba(124,77,255,0.18) 0%, rgba(26,16,51,0) 55%)',
        }}
      />
      <div aria-hidden="true" className="absolute inset-0">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-[#F3EEFF] aura-twinkle"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              opacity: s.opacity,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
              boxShadow: s.size > 2 ? '0 0 6px #DCCEFF' : undefined,
            }}
          />
        ))}
      </div>

      {/* Everything but the night sky waits for the preloader to leave, then fades in */}
      <div
        className="absolute inset-0"
        style={{ opacity: ready ? 1 : 0, transition: 'opacity 1100ms ease-out' }}
      >
      {/* Hidden zone photo, visible only inside the light */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ WebkitMaskImage: mask, maskImage: mask }}
      >
        {prevIndex !== null && prevIndex !== activeIndex && (
          <img
            key={`prev-${prevIndex}`}
            src={ZONES[prevIndex].src}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <img
          key={`cur-${activeIndex}`}
          src={zone.src}
          alt=""
          className="absolute inset-0 w-full h-full object-cover aura-reveal-in"
        />
        {/* Moonlight grade: keeps the photo's real colors, just a whisper of night */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle var(--lr) at var(--lx) var(--ly), rgba(26,16,51,0) 35%, rgba(26,16,51,0.45) 100%)',
          }}
        />
      </div>

      {/* Light ring + zone caption that travel with the spotlight */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          left: 'var(--lx)',
          top: 'var(--ly)',
          width: 'calc(var(--lr) * 2)',
          height: 'calc(var(--lr) * 2)',
          transform: 'translate(-50%, -50%)',
          opacity: ringOpacity,
        }}
      >
        <div
          className="absolute inset-[18%] rounded-full"
          style={{
            border: '1px solid rgba(220,206,255,0.35)',
            boxShadow:
              '0 0 40px rgba(209,123,255,0.35), inset 0 0 50px rgba(209,123,255,0.18)',
          }}
        />
        <div
          key={`label-${activeIndex}`}
          className="absolute left-1/2 top-[84%] -translate-x-1/2 whitespace-nowrap flex items-center gap-2 text-xs sm:text-sm aura-reveal-in"
        >
          <span dir="ltr" className="font-en tracking-[0.22em] text-[#B79CFF]">
            {String(activeIndex + 1).padStart(2, '0')} / {ZONES.length}
          </span>
          <span className="text-[#B79CFF]">·</span>
          <span className="text-[#F3EEFF] font-medium">{zone.title}</span>
        </div>
      </div>

      {/* Title */}
      <div
        className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6 pointer-events-none"
        style={{
          opacity: textOpacity,
          transform: `translateY(${(-p * 60).toFixed(1)}px)`,
          // Keeps the copy legible when the spotlight passes behind it.
          textShadow: '0 2px 18px rgba(26,16,51,0.9)',
        }}
      >
        <div className="mb-2 text-xs sm:text-sm text-[#DCCEFF]">
          {INTRO_REVEAL.smallLabelAr}
        </div>

        {/* Brand logo as the hero title (the wordmark already reads "TAIF AURA") */}
        <h1 className="mb-4">
          <img
            src={logoUrl}
            alt={INTRO_REVEAL.title}
            draggable={false}
            className="w-[min(82vw,620px)] h-auto select-none aura-reveal-in"
            style={{
              filter:
                'drop-shadow(0 0 22px rgba(209,123,255,0.45)) drop-shadow(0 0 60px rgba(124,77,255,0.35))',
            }}
          />
        </h1>
        <p className="text-2xl sm:text-3xl lg:text-4xl font-display-ar text-[#B79CFF] mb-6">
          {INTRO_REVEAL.subtitle}
        </p>
        <p className="text-sm sm:text-base text-[#DCCEFF]/80 leading-relaxed max-w-xl mb-8">
          {INTRO_REVEAL.lead}
        </p>

        <div className="flex flex-col items-center gap-4 pointer-events-auto">
          <a
            href={INTRO_REVEAL.ctaHref}
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute(INTRO_REVEAL.ctaHref);
            }}
            className="cta-glow text-base sm:text-lg"
          >
            {INTRO_REVEAL.ctaText}
          </a>
          <span className="hidden sm:inline text-xs text-[#B79CFF]/80 tracking-wide">
            {INTRO_REVEAL.hint}
          </span>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        type="button"
        onClick={onStartJourneyScroll}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-xs sm:text-sm text-[#DCCEFF] hover:text-[#F3EEFF] transition-colors cursor-pointer group"
        style={{ opacity: textOpacity }}
      >
        <span className="font-medium tracking-wide group-hover:text-[#D17BFF] transition-colors">
          {INTRO_SCROLL_CUE}
        </span>
        <span
          className="w-0.5 h-9 rounded-full bg-gradient-to-b from-[#D17BFF] via-[#7C4DFF] to-transparent animate-glow-line"
          style={{ boxShadow: '0 0 12px #D17BFF' }}
        />
      </button>
      </div>
    </section>
  );
};
