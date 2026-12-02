import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ambientAudio } from '../utils/ambientSound';

export const CustomCursorAndSound: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const [isPointerDevice, setIsPointerDevice] = useState(false);
  const [soundPlaying, setSoundPlaying] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mediaQuery.matches || reducedMotion.matches) {
      setIsPointerDevice(false);
      return;
    }

    setIsPointerDevice(true);
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let haloX = mouseX;
    let haloY = mouseY;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 5}px, ${mouseY - 5}px, 0)`;
      }
    };

    const animateHalo = () => {
      haloX += (mouseX - haloX) * 0.16;
      haloY += (mouseY - haloY) * 0.16;
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${haloX - 22}px, ${haloY - 22}px, 0)`;
      }
      rafId = requestAnimationFrame(animateHalo);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(animateHalo);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleToggleSound = () => {
    const nextState = ambientAudio.toggle();
    setSoundPlaying(nextState);
  };

  return (
    <>
      {isPointerDevice && (
        <>
          <div
            ref={dotRef}
            className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-[#F3EEFF] pointer-events-none z-[90] mix-blend-screen"
            style={{
              boxShadow: '0 0 12px #D17BFF, 0 0 24px #7C4DFF',
            }}
          />
          <div
            ref={haloRef}
            className="fixed top-0 left-0 w-11 h-11 rounded-full border border-[#B79CFF]/55 pointer-events-none z-[89] transition-opacity duration-200"
            style={{
              background:
                'radial-gradient(circle, rgba(209,123,255,0.22) 0%, rgba(124,77,255,0.05) 70%, transparent 100%)',
              boxShadow: '0 0 22px rgba(209, 123, 255, 0.3)',
            }}
          />
        </>
      )}

      {/* Ambient Fairground Sound Toggle (Fixed bottom-left in RTL) */}
      <button
        type="button"
        onClick={handleToggleSound}
        aria-label={soundPlaying ? 'إيقاف الموسيقى المحيطية' : 'تشغيل الموسيقى المحيطية'}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 py-1 text-xs text-[#DCCEFF] hover:text-[#F3EEFF] transition-colors editorial-text focus-visible:outline-2 focus-visible:outline-[#D17BFF] whitespace-nowrap shrink-0 cursor-pointer"
      >
        {soundPlaying ? (
          <Volume2 className="w-4 h-4 text-[#D17BFF]" />
        ) : (
          <VolumeX className="w-4 h-4 text-[#B79CFF]" />
        )}
        <span className="font-en tracking-wider uppercase text-[11px]" dir="ltr">
          {soundPlaying ? 'AURA SOUND ON' : 'AURA SOUND OFF'}
        </span>
      </button>
    </>
  );
};
