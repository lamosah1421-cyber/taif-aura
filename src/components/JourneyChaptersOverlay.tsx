import React, { useEffect, useState } from 'react';
import { ChevronDown, Sparkles, ArrowUpLeft } from 'lucide-react';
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

interface JourneyChaptersOverlayProps {
  /** 0..1 normalized progress within the 3D city journey */
  journeyProgress: number;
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

export const JourneyChaptersOverlay: React.FC<JourneyChaptersOverlayProps> = ({
  journeyProgress,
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
  const ch6Style = getChapterWindowStyle(journeyProgress, 0.72, 0.75, 0.82, 0.85);
  const ch7Style = getChapterWindowStyle(journeyProgress, 0.84, 0.86, 0.91, 0.935);
  const ch8Style = getChapterWindowStyle(journeyProgress, 0.925, 0.95, 1.0, 1.05);

  const zonesGroup3 = ZONES_LIST.filter((z) => z.chapterGroup === 3);
  const zonesGroup4 = ZONES_LIST.filter((z) => z.chapterGroup === 4);
  const zonesGroup5 = ZONES_LIST.filter((z) => z.chapterGroup === 5);

  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex items-center justify-center overflow-hidden">
      {/* =====================================================================
          CHAPTER 1 — THE GATE (id: about)
         ===================================================================== */}
      <section
        id={CHAPTER_1_ABOUT.id}
        style={ch1Style}
        className="absolute inset-x-0 mx-auto max-w-[1200px] px-5 sm:px-12 transition-none"
      >
        <div className="max-w-2xl aura-glass rounded-3xl p-6 sm:p-10">
          <div className="flex items-center gap-3 text-xs text-[#DCCEFF] mb-3">
            <span
              dir="ltr"
              className="font-en font-semibold tracking-[0.2em] text-[#D17BFF] tabular-nums"
            >
              {CHAPTER_1_ABOUT.enTag}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-[#B79CFF]">
              {CHAPTER_1_ABOUT.label}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display-ar neon-heading mb-5">
            {CHAPTER_1_ABOUT.heading}
          </h2>

          <p className="text-sm sm:text-base text-[#F3EEFF] leading-relaxed mb-4">
            {CHAPTER_1_ABOUT.paragraph1}
          </p>

          <p className="text-sm sm:text-base text-[#DCCEFF] leading-relaxed mb-6">
            {CHAPTER_1_ABOUT.paragraph2}
          </p>

          {/* Optional highlight block */}
          <div className="pt-5 border-t border-[#B79CFF]/25">
            <p className="text-lg font-display-ar neon-accent-text mb-1">
              {CHAPTER_1_ABOUT.highlightTitle}
            </p>
            <p className="text-xs sm:text-sm text-[#DCCEFF] leading-relaxed">
              {CHAPTER_1_ABOUT.highlightText}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 2 — NEON BOULEVARD (id: vision)
         ===================================================================== */}
      <section
        id={CHAPTER_2_VISION.id}
        style={ch2Style}
        className="absolute inset-x-0 mx-auto max-w-[1200px] px-5 sm:px-12 transition-none"
      >
        <div className="max-w-4xl mx-auto">
          <div className="aura-glass rounded-3xl p-6 sm:p-9 mb-5">
            <div className="flex items-center gap-3 text-xs text-[#DCCEFF] mb-2">
              <span
                dir="ltr"
                className="font-en font-semibold tracking-[0.2em] text-[#D17BFF] tabular-nums"
              >
                {CHAPTER_2_VISION.enTag}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-bold text-[#B79CFF]">
                {CHAPTER_2_VISION.label}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-display-ar neon-heading mb-3">
              {CHAPTER_2_VISION.heading}
            </h2>

            <p className="text-sm sm:text-lg text-[#DCCEFF] leading-relaxed max-w-2xl">
              {CHAPTER_2_VISION.paragraph}
            </p>
          </div>

          {/* Three pillars appearing one after another as neon signs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CHAPTER_2_VISION.pillars.map((pillar, idx) => {
              const pillarReveal = Math.min(
                1,
                Math.max(0, (journeyProgress - (0.21 + idx * 0.022)) / 0.03)
              );
              return (
                <div
                  key={pillar.number}
                  style={{
                    opacity: pillarReveal,
                    transform: `translate3d(0, ${(1 - pillarReveal) * 20}px, 0)`,
                  }}
                  className="aura-glass-strong rounded-2xl p-5 border border-[#D17BFF]/45"
                >
                  <div
                    dir="ltr"
                    className="font-en text-xs font-bold tracking-[0.2em] text-[#D17BFF] tabular-nums mb-2"
                  >
                    {pillar.number}
                  </div>
                  <h3 className="text-2xl font-display-ar neon-heading mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#DCCEFF] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTERS 3, 4 & 5 — THE ZONES (id: districts)
          Includes shared header with animated 11 stat + "تخطي" skip button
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
            className="absolute inset-x-0 mx-auto max-w-[1280px] px-4 sm:px-10 transition-none"
          >
            {/* Zones Intro Header + Count-up Stat (11 منطقة) + Skip Button */}
            <div className="aura-glass rounded-3xl p-4 sm:p-6 mb-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#DCCEFF] mb-1">
                  <span
                    dir="ltr"
                    className="font-en font-semibold tracking-[0.18em] text-[#D17BFF] tabular-nums"
                  >
                    {meta.enTag}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#B79CFF] font-bold">
                    {meta.setPieceTitle}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-display-ar neon-heading">
                  {ZONES_INTRO.heading}
                </h2>
                <p className="text-xs sm:text-sm text-[#DCCEFF] mt-1">
                  {ZONES_INTRO.paragraph}
                </p>
              </div>

              {/* Right/Left Controls: Animated Stat 11 منطقة + Skip Button */}
              <div className="flex items-center justify-between lg:justify-end gap-5 shrink-0">
                <div className="flex items-baseline gap-2 px-4 py-2 rounded-2xl bg-[#4B2A8F]/40 border border-[#B79CFF]/30">
                  <span
                    dir="ltr"
                    className="font-en text-3xl sm:text-4xl font-bold text-[#F3EEFF] tabular-nums neon-accent-text"
                  >
                    {zonesCount}
                  </span>
                  <span className="text-sm font-bold text-[#DCCEFF]">
                    {ZONES_INTRO.statLabel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onSkipZones}
                  className="pill-btn px-5 py-2.5 text-xs sm:text-sm font-bold text-[#F3EEFF] bg-[#7C4DFF]/80 hover:bg-[#7C4DFF] border border-[#D17BFF]/60 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {ZONES_INTRO.skipButtonLabel} ←
                </button>
              </div>
            </div>

            {/* Zone Glowing Cards Grid (Simpler layout on < 640px) */}
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
              } gap-3 sm:gap-4`}
            >
              {items.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => onSelectZone(zone)}
                  className="text-right aura-glass-strong rounded-2xl p-4 sm:p-5 border border-[#B79CFF]/35 hover:border-[#D17BFF] transition-all duration-200 group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        dir="ltr"
                        className="font-en text-xs font-bold tracking-[0.2em] text-[#D17BFF] tabular-nums"
                      >
                        {zone.indexNumber}
                      </span>
                      <ArrowUpLeft className="w-4 h-4 text-[#B79CFF] group-hover:text-[#D17BFF] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display-ar text-[#F3EEFF] group-hover:text-[#D17BFF] transition-colors mb-2">
                      {zone.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#DCCEFF] leading-relaxed line-clamp-3">
                      {zone.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-[#B79CFF]/20 flex items-center justify-between text-[11px] text-[#B79CFF] group-hover:text-[#F3EEFF]">
                    <span>استعرض تفاصيل المنطقة</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#D17BFF]" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        );
      })}

      {/* =====================================================================
          CHAPTER 6 — THE WRISTBAND PORTAL (id: wristband)
         ===================================================================== */}
      <section
        id={CHAPTER_6_WRISTBAND.id}
        style={ch6Style}
        className="absolute inset-x-0 mx-auto max-w-[1200px] px-5 sm:px-12 transition-none"
      >
        <div className="max-w-4xl mx-auto">
          <div className="aura-glass rounded-3xl p-6 sm:p-8 mb-4">
            <div className="flex items-center gap-3 text-xs text-[#DCCEFF] mb-2">
              <span
                dir="ltr"
                className="font-en font-semibold tracking-[0.2em] text-[#D17BFF] tabular-nums"
              >
                {CHAPTER_6_WRISTBAND.enTag}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-display-ar neon-heading mb-1">
              {CHAPTER_6_WRISTBAND.heading}
            </h2>
            <p className="text-lg sm:text-2xl font-display-ar text-[#B79CFF]">
              {CHAPTER_6_WRISTBAND.subheading}
            </p>
          </div>

          {/* 3 Features appearing one after another */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-4">
            {CHAPTER_6_WRISTBAND.features.map((feat, idx) => {
              const featReveal = Math.min(
                1,
                Math.max(0, (journeyProgress - (0.73 + idx * 0.018)) / 0.025)
              );
              return (
                <div
                  key={feat.number}
                  style={{
                    opacity: featReveal,
                    transform: `translate3d(0, ${(1 - featReveal) * 18}px, 0)`,
                  }}
                  className="aura-glass-strong rounded-2xl p-5 border border-[#B79CFF]/35"
                >
                  <div
                    dir="ltr"
                    className="font-en text-xs font-bold tracking-[0.2em] text-[#D17BFF] tabular-nums mb-1.5"
                  >
                    {feat.number}
                  </div>
                  <h3 className="text-xl font-display-ar text-[#F3EEFF] mb-1.5">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#DCCEFF] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Final Wristband Text */}
          <div className="aura-glass rounded-2xl p-5 sm:p-6 border border-[#D17BFF]/40">
            <p className="text-base sm:text-xl font-display-ar neon-accent-text mb-1.5">
              {CHAPTER_6_WRISTBAND.finalTitle}
            </p>
            <p className="text-xs sm:text-sm text-[#DCCEFF] leading-relaxed">
              {CHAPTER_6_WRISTBAND.finalBody}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 7 — FAQ ACCORDION (id: faq)
          One item open at a time
         ===================================================================== */}
      <section
        id={FAQ_CONTENT.id}
        style={ch7Style}
        className="absolute inset-x-0 mx-auto max-w-[920px] px-5 sm:px-12 transition-none"
      >
        <div className="aura-glass-strong rounded-3xl p-6 sm:p-9">
          <div className="flex items-center gap-3 text-xs text-[#DCCEFF] mb-2">
            <span
              dir="ltr"
              className="font-en font-semibold tracking-[0.2em] text-[#D17BFF] tabular-nums"
            >
              {FAQ_CONTENT.enTag}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-[#B79CFF]">{FAQ_CONTENT.label}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display-ar neon-heading mb-6">
            {FAQ_CONTENT.heading}
          </h2>

          <div className="divide-y divide-[#B79CFF]/25">
            {FAQ_CONTENT.items.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="py-3.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqIndex((prev) => (prev === idx ? null : idx))
                    }
                    className="w-full flex items-center justify-between gap-4 text-right py-1 text-base sm:text-lg font-bold text-[#F3EEFF] hover:text-[#D17BFF] transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D17BFF] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm sm:text-base text-[#DCCEFF] leading-relaxed pr-1">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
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
        className="absolute inset-x-0 mx-auto max-w-[880px] px-5 sm:px-12 transition-none"
      >
        <div className="aura-glass-strong rounded-3xl p-6 sm:p-10">
          <div className="flex items-center gap-3 text-xs text-[#DCCEFF] mb-2">
            <span
              dir="ltr"
              className="font-en font-semibold tracking-[0.2em] text-[#D17BFF] tabular-nums"
            >
              {CONTACT_CONTENT.enTag}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display-ar neon-heading mb-3">
            {CONTACT_CONTENT.heading}
          </h2>

          <p className="text-sm sm:text-base text-[#DCCEFF] leading-relaxed mb-7">
            {CONTACT_CONTENT.paragraph}
          </p>

          {contactSubmitted ? (
            <div className="py-8 px-6 rounded-2xl bg-[#4B2A8F]/40 border border-[#D17BFF]/50 text-center">
              <p className="text-2xl font-display-ar neon-heading mb-2">
                {CONTACT_CONTENT.successMessage}
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                    className="aura-underline-input text-sm sm:text-base bg-[#1A1033] cursor-pointer"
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

              <div className="pt-2 flex justify-start">
                <button
                  type="submit"
                  className="pill-btn px-9 py-3.5 text-sm sm:text-base font-bold text-[#F3EEFF] bg-[#7C4DFF] border border-[#D17BFF]/70 cursor-pointer"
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
