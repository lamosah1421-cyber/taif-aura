import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  CHAPTER_1_ABOUT,
  CHAPTER_2_VISION,
  ZONES_INTRO,
  ZONES_LIST,
  CHAPTER_6_WRISTBAND,
  FAQ_CONTENT,
  CONTACT_CONTENT,
  ZoneItem,
} from '../data/taifAuraContent';
import { WristbandSequence } from './WristbandSequence';

interface JourneyChaptersOverlayProps {
  /** 0..1 normalized progress within the 3D city journey */
  journeyProgress: number;
  /** 0..1 while the footer scrolls in; the finale fades out so they never stack */
  footerReveal?: number;
  onSelectZone: (zone: ZoneItem) => void;
  onSkipZones: () => void;
}

/**
 * Computes opacity, translateY, and blur for a chapter window [start, end]
 * so chapters smoothly materialize out of the purple depth as the camera glides through.
 */
function getChapterWindowStyle(
  progress: number,
  start: number,
  peakStart: number,
  peakEnd: number,
  end: number
) {
  if (progress < start || progress > end) {
    return {
      opacity: 0,
      transform: 'translate3d(0, 32px, 0) scale(0.96)',
      filter: 'blur(10px)',
      pointerEvents: 'none' as const,
      visibility: 'hidden' as const,
    };
  }

  let alpha = 1;
  let yOffset = 0;
  let scale = 1;
  let blur = 0;

  if (progress < peakStart) {
    const t = (progress - start) / (peakStart - start);
    alpha = t;
    yOffset = (1 - t) * 32;
    scale = 0.96 + t * 0.04;
    blur = (1 - t) * 8;
  } else if (progress > peakEnd) {
    const t = (progress - peakEnd) / (end - peakEnd);
    alpha = 1 - t;
    yOffset = -t * 32;
    scale = 1 + t * 0.05;
    blur = t * 8;
  }

  return {
    opacity: Number(alpha.toFixed(3)),
    transform: `translate3d(0, ${yOffset.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
    filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : 'none',
    pointerEvents: alpha > 0.45 ? ('auto' as const) : ('none' as const),
    visibility: 'visible' as const,
  };
}

/** Staggered reveal (0..1) for list items, driven by journey progress. */
function revealAt(progress: number, start: number, span = 0.03) {
  return Math.min(1, Math.max(0, (progress - start) / span));
}

/* --------------------------------------------------------------------------
   Small editorial building blocks
   -------------------------------------------------------------------------- */

const Eyebrow: React.FC<{ en: string; ar?: string }> = ({ en, ar }) => (
  <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm mb-4">
    <span
      dir="ltr"
      className="font-en font-semibold tracking-[0.24em] text-[#D17BFF] tabular-nums"
    >
      {en}
    </span>
    {ar && (
      <>
        <span aria-hidden="true" className="text-[#B79CFF]">
          ·
        </span>
        <span className="font-bold text-[#DCCEFF]">{ar}</span>
      </>
    )}
  </div>
);

const GhostNumber: React.FC<{ n: string }> = ({ n }) => (
  <span aria-hidden="true" dir="ltr" className="ghost-number">
    {n}
  </span>
);

/** Numbered editorial column: hairline on top, number, title, line of copy. */
const EditorialPoint: React.FC<{
  number: string;
  title: string;
  description: string;
  reveal: number;
}> = ({ number, title, description, reveal }) => (
  <div
    style={{
      opacity: reveal,
      transform: `translate3d(0, ${((1 - reveal) * 18).toFixed(1)}px, 0)`,
    }}
  >
    <div className="neon-hairline mb-2.5 sm:mb-4" />
    <div
      dir="ltr"
      className="font-en text-[10px] sm:text-xs font-bold tracking-[0.24em] text-[#D17BFF] tabular-nums mb-1 sm:mb-2 text-right"
    >
      {number}
    </div>
    <h3 className="text-lg sm:text-2xl neon-heading mb-1 sm:mb-2">{title}</h3>
    <p className="text-xs sm:text-sm text-[#DCCEFF] leading-relaxed">{description}</p>
  </div>
);

/**
 * Hover preview for the zone list: the zone's cover photo appears inside a
 * circle of light that trails the cursor (same motif as the intro).
 */
const ZoneLightPreview: React.FC<{ zone: ZoneItem | null }> = ({ zone }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = { x: window.innerWidth * 0.3, y: window.innerHeight * 0.5 };
    const pos = { ...target };
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const tick = () => {
      pos.x += (target.x - pos.x) * 0.14;
      pos.y += (target.y - pos.y) * 0.14;
      // Sits to the left of the cursor (toward the city) so it never covers the list.
      el.style.transform = `translate3d(${(pos.x - 150 - 260).toFixed(1)}px, ${(pos.y - 150).toFixed(1)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed left-0 top-0 z-10 w-[300px] h-[300px] pointer-events-none hidden [@media(hover:hover)]:block"
      style={{
        opacity: zone ? 1 : 0,
        transition: 'opacity 260ms ease',
      }}
    >
      {zone && (
        <img
          key={zone.id}
          src={zone.coverImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover rounded-full aura-reveal-in"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle at 50% 50%, #000 52%, rgba(0,0,0,0.5) 64%, transparent 71%)',
            maskImage:
              'radial-gradient(circle at 50% 50%, #000 52%, rgba(0,0,0,0.5) 64%, transparent 71%)',
          }}
        />
      )}
      <div
        className="absolute inset-[15%] rounded-full"
        style={{
          border: '1px solid rgba(220,206,255,0.4)',
          boxShadow: '0 0 40px rgba(209,123,255,0.4), inset 0 0 40px rgba(209,123,255,0.2)',
        }}
      />
    </div>
  );
};

export const JourneyChaptersOverlay: React.FC<JourneyChaptersOverlayProps> = ({
  journeyProgress,
  footerReveal = 0,
  onSelectZone,
  onSkipZones,
}) => {
  // Count-up stat for 11 zones when entering chapters 3-5
  const [zonesCount, setZonesCount] = useState(0);
  const inZonesRange = journeyProgress >= 0.31 && journeyProgress <= 0.73;

  useEffect(() => {
    if (!inZonesRange) {
      setZonesCount(0);
      return;
    }
    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      if (current >= ZONES_INTRO.statNumber) {
        setZonesCount(ZONES_INTRO.statNumber);
        clearInterval(interval);
      } else {
        setZonesCount(current);
      }
    }, 65);
    return () => clearInterval(interval);
  }, [inZonesRange]);

  // Zone whose name is hovered (drives the light preview)
  const [hoveredZone, setHoveredZone] = useState<ZoneItem | null>(null);
  useEffect(() => {
    if (!inZonesRange) setHoveredZone(null);
  }, [inZonesRange]);

  // FAQ Accordion state (one item open at a time)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Contact form state
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    interestType: CONTACT_CONTENT.fields.options[0],
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.fullName.trim() || !contactForm.email.trim()) return;
    // API INTEGRATION POINT: Connect your CRM or backend endpoint here (e.g. fetch('/api/contact', { method: 'POST', body: JSON.stringify(contactForm) }))
    setContactSubmitted(true);
  };

  // Chapter windows along [0..1] journeyProgress
  const ch1Style = getChapterWindowStyle(journeyProgress, 0.04, 0.08, 0.17, 0.21);
  const ch2Style = getChapterWindowStyle(journeyProgress, 0.19, 0.23, 0.31, 0.35);
  const ch3Style = getChapterWindowStyle(journeyProgress, 0.34, 0.37, 0.45, 0.48);
  const ch4Style = getChapterWindowStyle(journeyProgress, 0.47, 0.50, 0.58, 0.61);
  const ch5Style = getChapterWindowStyle(journeyProgress, 0.60, 0.63, 0.70, 0.73);
  // Wristband runs its own three-beat sequence inside this window (see WristbandSequence)
  const ch6Style = getChapterWindowStyle(journeyProgress, 0.715, 0.73, 0.84, 0.86);
  const ch7Style = getChapterWindowStyle(journeyProgress, 0.84, 0.86, 0.91, 0.935);
  const ch8Base = getChapterWindowStyle(journeyProgress, 0.925, 0.95, 1.0, 1.05);
  const ch8Fade = 1 - footerReveal;
  const ch8Style = {
    ...ch8Base,
    opacity: Number((ch8Base.opacity * ch8Fade).toFixed(3)),
    transform:
      footerReveal > 0
        ? `translate3d(0, ${(-footerReveal * 40).toFixed(1)}px, 0)`
        : ch8Base.transform,
    pointerEvents: ch8Fade < 0.5 ? ('none' as const) : ch8Base.pointerEvents,
  };

  // Scene scrims: the city dims softly behind whichever chapter is on screen.
  const sideScrim = Math.max(
    ch1Style.opacity,
    ch2Style.opacity,
    ch3Style.opacity,
    ch4Style.opacity,
    ch5Style.opacity
  );
  const centerScrim = Math.max(ch7Style.opacity, ch8Style.opacity);

  const zonesGroup3 = ZONES_LIST.filter((z) => z.chapterGroup === 3);
  const zonesGroup4 = ZONES_LIST.filter((z) => z.chapterGroup === 4);
  const zonesGroup5 = ZONES_LIST.filter((z) => z.chapterGroup === 5);

  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex items-center justify-center overflow-hidden">
      {/* Scene scrims (no boxes: the night itself deepens where the copy sits) */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          opacity: sideScrim,
          background:
            'linear-gradient(270deg, rgba(26,16,51,0.92) 0%, rgba(26,16,51,0.8) 38%, rgba(26,16,51,0.5) 60%, rgba(26,16,51,0) 86%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 sm:hidden"
        style={{ opacity: sideScrim, background: 'rgba(26,16,51,0.55)' }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          opacity: centerScrim,
          background:
            'radial-gradient(ellipse 70% 75% at 50% 50%, rgba(26,16,51,0.9) 0%, rgba(26,16,51,0.72) 55%, rgba(26,16,51,0.25) 100%)',
        }}
      />

      <ZoneLightPreview zone={hoveredZone} />

      {/* =====================================================================
          CHAPTER 1 — THE GATE (id: about)
         ===================================================================== */}
      <section
        id={CHAPTER_1_ABOUT.id}
        style={ch1Style}
        className="absolute inset-x-0 mx-auto max-w-[1200px] px-6 sm:px-12 clear-rail transition-none"
      >
        <div className="relative isolate max-w-2xl editorial-text">
          <GhostNumber n={CHAPTER_1_ABOUT.chapterNumber} />
          <Eyebrow en={CHAPTER_1_ABOUT.enTag} ar={CHAPTER_1_ABOUT.label} />

          <h2 className="text-4xl sm:text-6xl neon-heading mb-6">
            {CHAPTER_1_ABOUT.heading}
          </h2>

          <p className="text-base sm:text-lg text-[#F3EEFF] leading-loose mb-4">
            {CHAPTER_1_ABOUT.paragraph1}
          </p>
          <p className="text-sm sm:text-base text-[#DCCEFF] leading-loose mb-8">
            {CHAPTER_1_ABOUT.paragraph2}
          </p>

          <div className="neon-hairline mb-5" />
          <p className="text-xl sm:text-2xl font-display-ar neon-accent-text mb-1.5">
            {CHAPTER_1_ABOUT.highlightTitle}
          </p>
          <p className="text-sm text-[#DCCEFF] leading-relaxed max-w-xl">
            {CHAPTER_1_ABOUT.highlightText}
          </p>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 2 — NEON BOULEVARD (id: vision)
         ===================================================================== */}
      <section
        id={CHAPTER_2_VISION.id}
        style={ch2Style}
        className="absolute inset-x-0 mx-auto max-w-[1200px] px-6 sm:px-12 clear-rail transition-none"
      >
        <div className="relative isolate max-w-3xl editorial-text">
          <GhostNumber n={CHAPTER_2_VISION.chapterNumber} />
          <Eyebrow en={CHAPTER_2_VISION.enTag} ar={CHAPTER_2_VISION.label} />

          <h2 className="text-4xl sm:text-6xl neon-heading mb-4">
            {CHAPTER_2_VISION.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#DCCEFF] leading-loose max-w-2xl mb-10">
            {CHAPTER_2_VISION.paragraph}
          </p>

          {/* Three pillars as editorial columns, lighting up one after another */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {CHAPTER_2_VISION.pillars.map((pillar, idx) => (
              <EditorialPoint
                key={pillar.number}
                number={pillar.number}
                title={pillar.title}
                description={pillar.description}
                reveal={revealAt(journeyProgress, 0.21 + idx * 0.022)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTERS 3, 4 & 5 — THE ZONES (id: districts)
          Zone names as a typographic index; hovering one reveals its photo
          inside a trailing circle of light, clicking opens the zone modal.
         ===================================================================== */}
      {[
        { group: 3 as const, style: ch3Style, items: zonesGroup3 },
        { group: 4 as const, style: ch4Style, items: zonesGroup4 },
        { group: 5 as const, style: ch5Style, items: zonesGroup5 },
      ].map(({ group, style, items }) => {
        const meta = ZONES_INTRO.chaptersMeta[group];
        return (
          <section
            key={group}
            id={group === 3 ? ZONES_INTRO.id : undefined}
            style={style}
            className="absolute inset-x-0 mx-auto max-w-[1200px] px-6 sm:px-12 clear-rail transition-none"
          >
            <div className="relative isolate max-w-2xl editorial-text">
              <GhostNumber n={meta.chapterNumber} />
              <Eyebrow
                en={meta.enTag}
                ar={group === 3 ? `${meta.groupTitle} · ${meta.setPieceTitle}` : meta.setPieceTitle}
              />

              {group === 3 ? (
                <>
                  {/* First zones chapter carries the shared intro + 11 count */}
                  <h2 className="text-3xl sm:text-5xl neon-heading mb-3">
                    {ZONES_INTRO.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-[#DCCEFF] leading-relaxed mb-5">
                    {ZONES_INTRO.paragraph}
                  </p>
                </>
              ) : (
                /* Later zones chapters open straight on their group name */
                <h2 className="text-4xl sm:text-6xl neon-heading mb-5">
                  {meta.groupTitle}
                </h2>
              )}

              <div className="flex items-center gap-6 mb-6">
                {group === 3 && (
                  <div className="flex items-baseline gap-2">
                    <span
                      dir="ltr"
                      className="font-en text-4xl sm:text-5xl font-bold tabular-nums neon-accent-text"
                    >
                      {zonesCount}
                    </span>
                    <span className="text-sm font-bold text-[#DCCEFF]">
                      {ZONES_INTRO.statLabel}
                    </span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={onSkipZones}
                  className="editorial-link text-xs sm:text-sm font-bold cursor-pointer"
                >
                  {ZONES_INTRO.skipButtonLabel} ←
                </button>
              </div>

              {/* Typographic zone index */}
              <ul onPointerLeave={() => setHoveredZone(null)}>
                {items.map((zone, idx) => {
                  const reveal = revealAt(
                    journeyProgress,
                    [0.355, 0.485, 0.615][group - 3] + idx * 0.006,
                    0.02
                  );
                  return (
                    <li
                      key={zone.id}
                      style={{
                        opacity: reveal,
                        transform: `translate3d(0, ${((1 - reveal) * 14).toFixed(1)}px, 0)`,
                      }}
                    >
                      <div className="neon-hairline" />
                      <button
                        type="button"
                        onClick={() => onSelectZone(zone)}
                        onPointerEnter={() => setHoveredZone(zone)}
                        onFocus={() => setHoveredZone(zone)}
                        onBlur={() => setHoveredZone(null)}
                        className="group w-full text-right py-3 sm:py-3.5 flex items-baseline gap-4 cursor-pointer"
                      >
                        <span
                          dir="ltr"
                          className="font-en text-xs font-bold tracking-[0.22em] text-[#D17BFF] tabular-nums shrink-0 w-7"
                        >
                          {zone.indexNumber}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-2xl sm:text-3xl font-display-ar text-[#F3EEFF] transition-all duration-300 group-hover:text-[#D17BFF] group-hover:-translate-x-2 group-hover:[text-shadow:0_0_18px_rgba(209,123,255,0.7)]">
                            {zone.title}
                          </span>
                          <span className="text-xs sm:text-sm text-[#DCCEFF]/80 leading-relaxed mt-1 line-clamp-1">
                            {zone.description}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="neon-hairline" />
            </div>
          </section>
        );
      })}

      {/* =====================================================================
          CHAPTER 6 — THE WRISTBAND (id: wristband): reveal, then wrap
         ===================================================================== */}
      <WristbandSequence
        journeyProgress={journeyProgress}
        windowOpacity={ch6Style.opacity}
        windowVisible={ch6Style.visibility === 'visible'}
      />

      {/* =====================================================================
          CHAPTER 7 — FAQ ACCORDION (id: faq)
          One item open at a time
         ===================================================================== */}
      <section
        id={FAQ_CONTENT.id}
        style={ch7Style}
        className="absolute inset-x-0 mx-auto max-w-[860px] px-6 sm:px-12 clear-rail [--maxw:860px] transition-none"
      >
        <div className="relative isolate editorial-text">
          <GhostNumber n={FAQ_CONTENT.chapterNumber} />
          <Eyebrow en={FAQ_CONTENT.enTag} ar={FAQ_CONTENT.label} />

          <h2 className="text-4xl sm:text-6xl neon-heading mb-8">
            {FAQ_CONTENT.heading}
          </h2>

          <div>
            {FAQ_CONTENT.items.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx}>
                  <div className="neon-hairline" />
                  <div className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqIndex((prev) => (prev === idx ? null : idx))
                      }
                      className="w-full flex items-center justify-between gap-4 text-right py-1 text-base sm:text-xl font-bold text-[#F3EEFF] hover:text-[#D17BFF] transition-colors cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#D17BFF] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm sm:text-base text-[#DCCEFF] leading-loose pl-8 aura-reveal-in">
                        {item.answer}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
            <div className="neon-hairline" />
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 8 — CONTACT / GRAND FINALE (id: contact)
          Fireworks burst in lavender and violet while content fades in
         ===================================================================== */}
      <section
        id={CONTACT_CONTENT.id}
        style={ch8Style}
        className="absolute inset-x-0 mx-auto max-w-[820px] px-6 sm:px-12 clear-rail [--maxw:820px] transition-none"
      >
        <div className="relative isolate editorial-text">
          <GhostNumber n={CONTACT_CONTENT.chapterNumber} />
          <Eyebrow en={CONTACT_CONTENT.enTag} />

          <h2 className="text-4xl sm:text-6xl neon-heading mb-4">
            {CONTACT_CONTENT.heading}
          </h2>

          <p className="text-base sm:text-lg text-[#DCCEFF] leading-loose mb-9">
            {CONTACT_CONTENT.paragraph}
          </p>

          {contactSubmitted ? (
            <div className="py-6 aura-reveal-in">
              <div className="neon-hairline mb-6" />
              <p className="text-3xl sm:text-4xl neon-heading">
                {CONTACT_CONTENT.successMessage}
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs text-[#DCCEFF] mb-1">
                    {CONTACT_CONTENT.fields.fullName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.fullName}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, fullName: e.target.value })
                    }
                    placeholder={CONTACT_CONTENT.fields.fullName}
                    className="aura-underline-input text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#DCCEFF] mb-1">
                    {CONTACT_CONTENT.fields.email} *
                  </label>
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, email: e.target.value })
                    }
                    placeholder="name@domain.com"
                    className="aura-underline-input text-sm sm:text-base text-left"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs text-[#DCCEFF] mb-1">
                    {CONTACT_CONTENT.fields.phone}
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={contactForm.phone}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, phone: e.target.value })
                    }
                    placeholder="+966 5X XXX XXXX"
                    className="aura-underline-input text-sm sm:text-base text-left"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#DCCEFF] mb-1">
                    {CONTACT_CONTENT.fields.interestType}
                  </label>
                  <select
                    value={contactForm.interestType}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        interestType: e.target.value,
                      })
                    }
                    className="aura-underline-input text-sm sm:text-base bg-transparent cursor-pointer"
                  >
                    {CONTACT_CONTENT.fields.options.map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        className="bg-[#1A1033] text-[#F3EEFF]"
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-3 flex justify-start">
                <button
                  type="submit"
                  className="cta-glow text-base sm:text-lg"
                >
                  {CONTACT_CONTENT.submitText}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
