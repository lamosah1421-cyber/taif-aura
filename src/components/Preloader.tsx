import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let rafId: number;
    const start = performance.now();
    const duration = 1350; // Smooth 1.35s load counter

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        setTimeout(() => {
          onComplete();
        }, 650);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <div
      aria-hidden={exiting}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center transition-all duration-700 ease-out ${
        exiting
          ? 'opacity-0 scale-110 pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #4B2A8F 0%, #1A1033 65%, #1A1033 100%)',
      }}
    >
      {/* Glowing concentric portal rings */}
      <div className="relative flex items-center justify-center w-56 h-56 mb-8">
        <div
          className="absolute inset-0 rounded-full border border-[#B79CFF]/30 animate-ping"
          style={{ animationDuration: '2.8s' }}
        />
        <div
          className="absolute inset-4 rounded-full border-2 border-[#D17BFF]/50"
          style={{
            boxShadow: '0 0 36px rgba(209, 123, 255, 0.45), inset 0 0 24px rgba(124, 77, 255, 0.35)',
          }}
        />
        <div className="relative text-center">
          <div
            dir="ltr"
            className="font-en text-5xl md:text-6xl font-bold tracking-wider tabular-nums text-[#F3EEFF]"
            style={{
              textShadow:
                '0 0 18px rgba(209, 123, 255, 0.8), 0 0 42px rgba(124, 77, 255, 0.6)',
            }}
          >
            {progress}%
          </div>
          <div className="mt-2 font-en text-xs tracking-[0.28em] text-[#DCCEFF]">
            TAIF AURA
          </div>
        </div>
      </div>

      <p className="text-xl md:text-2xl font-display-ar text-[#F3EEFF] neon-heading mb-4">
        الطائف أورا
      </p>

      {/* Progress Bar */}
      <div className="w-64 h-1.5 rounded-full bg-[#4B2A8F]/50 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-100"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #7C4DFF 0%, #D17BFF 50%, #F3EEFF 100%)',
            boxShadow: '0 0 16px #D17BFF',
          }}
        />
      </div>
    </div>
  );
};
