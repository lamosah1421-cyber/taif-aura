import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  INTRO_CAROUSEL_SLIDES,
  INTRO_SCROLL_CUE,
} from '../data/taifAuraContent';

interface IntroCarouselProps {
  /** 0 = at top in carousel, 0..1 = zooming/dissolving into the gate portal */
  portalTransitionProgress: number;
  onStartJourneyScroll: () => void;
  onNavigateRoute: (hashRoute: string) => void;
}

export const IntroCarousel: React.FC<IntroCarouselProps> = ({
  portalTransitionProgress,
  onStartJourneyScroll,
  onNavigateRoute,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const touchStartX = useRef<number | null>(null);
  const totalSlides = INTRO_CAROUSEL_SLIDES.length;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Auto-play every ~5s while carousel is active
  useEffect(() => {
    if (portalTransitionProgress > 0.25) return;
    const timer = window.setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, portalTransitionProgress]);

  // Arrow keys support (RTL mirrored: Left arrow goes next in Arabic reading order)
  useEffect(() => {
    if (portalTransitionProgress > 0.5) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        nextSlide();
      } else if (e.key === 'ArrowRight') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, portalTransitionProgress]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) {
        nextSlide(); // Swipe right in RTL
      } else {
        prevSlide();
      }
    }
    touchStartX.current = null;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setMouseOffset({ x: nx * 16, y: ny * 12 });
  };

  // Portal dissolve math: as user scrolls, carousel scales toward center, blurs, and dissolves into the glowing gate
  const clampedPortal = Math.min(1, Math.max(0, portalTransitionProgress));
  const scale = 1 + clampedPortal * 1.45;
  const blurPx = clampedPortal * 18;
  const opacity = 1 - Math.pow(clampedPortal, 1.15);

  if (clampedPortal >= 0.99) {
    return null;
  }

  return (
    <section
      aria-label="مقدمة الطائف أورا"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseMove={handleMouseMove}
      className="fixed inset-0 z-30 w-full h-screen overflow-hidden select-none"
      style={{
        transform: `scale(${scale.toFixed(3)})`,
        filter: blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
        opacity: Math.max(0, opacity),
        pointerEvents: clampedPortal > 0.35 ? 'none' : 'auto',
        transformOrigin: '50% 50%',
      }}
    >
      {/* Slides Layer */}
      {INTRO_CAROUSEL_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              isActive
                ? 'opacity-100 z-10'
                : 'opacity-0 z-0 pointer-events-none'
            }`}
            style={{
              clipPath: isActive
                ? 'circle(150% at 50% 50%)'
                : 'circle(0% at 50% 50%)',
            }}
          >
            {/* Parallax Background Artwork with Zero-Broken-Image resilience */}
            <div
              className="absolute inset-[-4%] transition-transform duration-500 ease-out"
              style={{
                transform: `translate3d(${-mouseOffset.x}px, ${-mouseOffset.y}px, 0) scale(${
                  isActive ? 1.04 : 1.12
                })`,
                background:
                  'radial-gradient(circle at 50% 40%, #4B2A8F 0%, #1A1033 75%)',
              }}
            >
              <img
                src={slide.imageUrl}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-85"
              />
              {/* Measured Contrast Scrim in Deep Night Violet */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, #1A1033 0%, rgba(26, 16, 51, 0.55) 45%, rgba(26, 16, 51, 0.72) 100%)',
                }}
              />
            </div>

            {/* Slide Content Overlay */}
            <div className="relative z-20 h-full mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 flex flex-col justify-center items-start">
              <div
                className={`max-w-3xl transition-all duration-700 delay-150 ${
                  isActive
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
              >
                {slide.isBrandHero ? (
                  <>
                    {/* Brand Hero Small Labels */}
                    <div className="flex flex-wrap items-center gap-3 mb-4 text-xs sm:text-sm text-[#DCCEFF]">
                      <span
                        dir="ltr"
                        className="font-en font-semibold tracking-[0.22em] text-[#D17BFF]"
                      >
                        {slide.smallLabelEn}
                      </span>
                      <span aria-hidden="true" className="text-[#B79CFF]">
                        ·
                      </span>
                      <span className="font-medium text-[#DCCEFF]">
                        {slide.smallLabelAr}
                      </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display-ar neon-heading mb-3">
                      {slide.title}
                    </h1>

                    {/* Subtitle */}
                    <p className="text-2xl sm:text-3xl lg:text-4xl font-display-ar text-[#B79CFF] mb-5">
                      {slide.subtitle}
                    </p>

                    {/* Lead */}
                    <p className="text-base sm:text-lg lg:text-xl text-[#DCCEFF] leading-relaxed max-w-2xl mb-8">
                      {slide.lead}
                    </p>

                    {/* CTA Link */}
                    {slide.ctaText && slide.ctaHref && (
                      <a
                        href={slide.ctaHref}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateRoute(slide.ctaHref!);
                        }}
                        className="inline-flex items-center gap-3 pill-btn px-8 py-3.5 text-base font-bold text-[#F3EEFF] bg-[#7C4DFF] border border-[#D17BFF]/70 shadow-lg"
                      >
                        <span>{slide.ctaText}</span>
                      </a>
                    )}
                  </>
                ) : (
                  <>
                    {/* Attraction Slide English Tag */}
                    <div className="flex items-center gap-3 mb-3 text-xs text-[#DCCEFF]">
                      <span
                        dir="ltr"
                        className="font-en font-semibold tracking-[0.22em] text-[#B79CFF]"
                      >
                        0{idx + 1} / 0{totalSlides}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        dir="ltr"
                        className="font-en tracking-[0.18em] text-[#D17BFF]"
                      >
                        {slide.attractionEnLabel}
                      </span>
                    </div>

                    {/* Attraction Title */}
                    <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display-ar neon-heading mb-5">
                      {slide.title}
                    </h2>

                    {/* First sentence description from ZONES */}
                    <p className="text-base sm:text-xl text-[#DCCEFF] leading-relaxed max-w-2xl mb-8">
                      {slide.lead}
                    </p>

                    <a
                      href="#/booking"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateRoute('#/booking');
                      }}
                      className="inline-flex items-center gap-3 pill-btn px-7 py-3 text-sm font-bold text-[#F3EEFF] bg-[#4B2A8F]/80 hover:bg-[#7C4DFF] border border-[#B79CFF]/50"
                    >
                      <span>سجّل اهتمامك ←</span>
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Glowing Gate Portal Ring Overlay (intensifies as user scrolls into the city) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center"
        style={{
          opacity: clampedPortal * 0.95,
        }}
      >
        <div
          className="w-[46vw] h-[46vw] min-w-[280px] min-h-[280px] rounded-full border-4 border-[#D17BFF]"
          style={{
            boxShadow:
              '0 0 80px #D17BFF, 0 0 160px #7C4DFF, inset 0 0 80px #D17BFF',
          }}
        />
      </div>

      {/* Carousel Controls (Dots + Prev/Next Buttons) */}
      <div className="absolute bottom-24 inset-x-0 z-30 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 flex items-center justify-between">
        {/* Dots Navigation */}
        <div className="flex items-center gap-2.5" role="tablist" aria-label="شرائح العرض">
          {INTRO_CAROUSEL_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`الشريحة ${idx + 1}: ${slide.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  active
                    ? 'w-9 bg-[#D17BFF] shadow-[0_0_12px_#D17BFF]'
                    : 'w-2.5 bg-[#B79CFF]/40 hover:bg-[#B79CFF]/80'
                }`}
              />
            );
          })}
        </div>

        {/* Arrow Controls (Mirrored for RTL) */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="الشريحة السابقة"
            className="w-10 h-10 rounded-full aura-glass flex items-center justify-center text-[#F3EEFF] hover:border-[#D17BFF] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="الشريحة التالية"
            className="w-10 h-10 rounded-full aura-glass flex items-center justify-center text-[#F3EEFF] hover:border-[#D17BFF] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Fixed Cue at bottom center: "انزل لتبدأ الرحلة" with animated glowing line */}
      <button
        type="button"
        onClick={onStartJourneyScroll}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-xs sm:text-sm text-[#DCCEFF] hover:text-[#F3EEFF] transition-colors cursor-pointer group"
      >
        <span className="font-medium tracking-wide group-hover:text-[#D17BFF] transition-colors">
          {INTRO_SCROLL_CUE}
        </span>
        <span
          className="w-0.5 h-9 rounded-full bg-gradient-to-b from-[#D17BFF] via-[#7C4DFF] to-transparent animate-glow-line"
          style={{ boxShadow: '0 0 12px #D17BFF' }}
        />
      </button>
    </section>
  );
};
