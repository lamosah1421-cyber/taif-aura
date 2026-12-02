import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { OpeningGlow } from './components/OpeningGlow';
import { CustomCursorAndSound } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { IntroLightReveal } from './components/IntroLightReveal';
import { CityJourneyCanvas } from './components/CityJourneyCanvas';
import {
  RideProgressIndicator,
  JOURNEY_STOPS,
} from './components/RideProgressIndicator';
import { JourneyChaptersOverlay } from './components/JourneyChaptersOverlay';
import { ZoneModal } from './components/ZoneModal';
import { Footer } from './components/Footer';
import { BookingPage } from './pages/BookingPage';
import { InvestorsPage } from './pages/InvestorsPage';
import { ZoneItem } from './data/taifAuraContent';

gsap.registerPlugin(ScrollTrigger);

type RouteView = 'home' | 'investors' | 'booking';

function parseHashRoute(hash: string): RouteView {
  if (hash.startsWith('#/investors')) return 'investors';
  if (hash.startsWith('#/booking')) return 'booking';
  return 'home';
}

// Target scroll fractions for each chapter ID on the 850vh home journey
const CHAPTER_SCROLL_FRACTIONS: Record<string, number> = {
  top: 0,
  about: 0.14,
  vision: 0.27,
  districts: 0.41,
  'districts-2': 0.54,
  'districts-3': 0.67,
  wristband: 0.79,
  faq: 0.89,
  contact: 0.97,
};

export function App() {
  // "Feel the Glow" opening plays first; the existing preloader follows it
  const [openingLeft, setOpeningLeft] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [route, setRoute] = useState<RouteView>(() =>
    parseHashRoute(window.location.hash)
  );
  const [selectedZone, setSelectedZone] = useState<ZoneItem | null>(null);

  // Scroll & Portal state for the Home Scrollytelling Journey
  const [portalProgress, setPortalProgress] = useState(0);
  const [journeyProgress, setJourneyProgress] = useState(0);
  // 0..1 as the footer scrolls in over the end of the journey
  const [footerReveal, setFooterReveal] = useState(0);
  const journeyProgressRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const pendingChapterRef = useRef<string | null>(null);

  // Sync hash changes (#/, #/investors, #/booking)
  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseHashRoute(window.location.hash);
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Initialize Lenis smooth scroll + GSAP ScrollTrigger on Home Journey
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let lenis: Lenis | null = null;
    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.25,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
    }

    // Drive Lenis from GSAP's ticker so ScrollTrigger and Lenis stay in sync
    const tick = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [route]);

  // Bind scroll listener to compute portal transition [0..1] and 3D journey progress [0..1]
  useEffect(() => {
    if (route !== 'home') return;

    const updateProgressFromScroll = () => {
      const trackEl = scrollTrackRef.current;
      if (!trackEl) return;

      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const totalTrackScroll = Math.max(1, trackEl.offsetHeight - vh);

      // First 0.85vh of scroll zooms and dissolves the Intro Carousel into the Gate Portal
      const portalThreshold = vh * 0.85;
      const pProg = Math.min(1, Math.max(0, scrollY / portalThreshold));
      setPortalProgress(pProg);

      // Journey progress drives the 3D camera along the CatmullRomCurve3 spline
      const jProg = Math.min(1, Math.max(0, scrollY / totalTrackScroll));
      journeyProgressRef.current = jProg;
      setJourneyProgress(jProg);

      // Past the track the footer slides up; the final chapter steps aside for it
      setFooterReveal(Math.min(1, Math.max(0, (scrollY - totalTrackScroll) / (vh * 0.35))));
    };

    updateProgressFromScroll();
    window.addEventListener('scroll', updateProgressFromScroll, {
      passive: true,
    });
    window.addEventListener('resize', updateProgressFromScroll);

    // If user navigated back from #/investors or #/booking targeting a specific chapter
    if (pendingChapterRef.current) {
      const targetChapter = pendingChapterRef.current;
      pendingChapterRef.current = null;
      setTimeout(() => {
        scrollToFraction(CHAPTER_SCROLL_FRACTIONS[targetChapter] ?? 0);
      }, 120);
    }

    return () => {
      window.removeEventListener('scroll', updateProgressFromScroll);
      window.removeEventListener('resize', updateProgressFromScroll);
    };
  }, [route]);

  const scrollToFraction = useCallback((fraction: number) => {
    const trackEl = scrollTrackRef.current;
    if (!trackEl) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const vh = window.innerHeight;
    const totalTrackScroll = Math.max(1, trackEl.offsetHeight - vh);
    const targetY = fraction * totalTrackScroll;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.6 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  const handleNavigateChapter = useCallback(
    (chapterId: string) => {
      if (route !== 'home') {
        pendingChapterRef.current = chapterId;
        window.location.hash = '#/';
        return;
      }
      const fraction = CHAPTER_SCROLL_FRACTIONS[chapterId] ?? 0;
      scrollToFraction(fraction);
    },
    [route, scrollToFraction]
  );

  const handleNavigateRoute = useCallback((hashRoute: string) => {
    window.location.hash = hashRoute;
  }, []);

  // Determine active chapter ID for Navbar & RideProgressIndicator
  const activeStopId = React.useMemo(() => {
    if (portalProgress < 0.75) return 'carousel';
    let closest = JOURNEY_STOPS[0].id;
    let minDiff = Infinity;
    for (const stop of JOURNEY_STOPS) {
      const diff = Math.abs(journeyProgress - stop.scrollFraction);
      if (diff < minDiff) {
        minDiff = diff;
        closest = stop.id;
      }
    }
    return closest;
  }, [portalProgress, journeyProgress]);

  const navbarActiveChapter =
    activeStopId === 'districts-2' || activeStopId === 'districts-3'
      ? 'districts'
      : activeStopId;

  return (
    <div className="min-h-screen bg-[#1A1033] text-[#F3EEFF] relative">
      <OpeningGlow onLeave={() => setOpeningLeft(true)} />
      {openingLeft && !preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      {/* Custom Glowing Cursor + Ambient Fairground Music Toggle */}
      <CustomCursorAndSound />

      {route === 'booking' && (
        <BookingPage
          onNavigateHome={(chapterId) =>
            handleNavigateChapter(chapterId || 'top')
          }
          onNavigateRoute={handleNavigateRoute}
        />
      )}

      {route === 'investors' && (
        <InvestorsPage
          onNavigateHome={(chapterId) =>
            handleNavigateChapter(chapterId || 'top')
          }
          onNavigateRoute={handleNavigateRoute}
        />
      )}

      {route === 'home' && (
        <>
          {/* Fixed Glass Navbar: Hidden during Intro Carousel, appears once passed */}
          <Navbar
            visible={portalProgress >= 0.75}
            activeChapterId={navbarActiveChapter}
            onNavigateChapter={handleNavigateChapter}
            onNavigateRoute={handleNavigateRoute}
          />

          {/* Side Ride-Ticket Progress Indicator */}
          <RideProgressIndicator
            visible={portalProgress >= 0.75 && journeyProgress <= 0.99}
            journeyProgress={journeyProgress}
            activeStopId={activeStopId}
            onSelectStop={scrollToFraction}
          />

          {/* Part 1: 100vh Intro "Light Reveal" (fades straight into the city on scroll) */}
          <IntroLightReveal
            portalTransitionProgress={portalProgress}
            onStartJourneyScroll={() =>
              scrollToFraction(CHAPTER_SCROLL_FRACTIONS.about)
            }
            onNavigateRoute={handleNavigateRoute}
            ready={preloaderDone}
          />

          {/* Part 2: Continuous 3D Scrollytelling Track (850vh tall) */}
          <div ref={scrollTrackRef} className="relative w-full h-[850vh]">
            <CityJourneyCanvas journeyProgressRef={journeyProgressRef} />

            <JourneyChaptersOverlay
              journeyProgress={journeyProgress}
              footerReveal={footerReveal}
              onSelectZone={(zone) => setSelectedZone(zone)}
              onSkipZones={() =>
                scrollToFraction(CHAPTER_SCROLL_FRACTIONS.wristband)
              }
            />
          </div>

          {/* Normal scrolling Footer after the 3D journey */}
          <Footer
            onNavigateChapter={handleNavigateChapter}
            onNavigateRoute={handleNavigateRoute}
            onRideAgain={() => scrollToFraction(0)}
          />

          {/* Zone 2-Image Gallery Modal */}
          <ZoneModal
            zone={selectedZone}
            onClose={() => setSelectedZone(null)}
          />
        </>
      )}
    </div>
  );
}

export default App;
