import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { ZoneItem } from '../data/taifAuraContent';

interface ZoneModalProps {
  zone: ZoneItem | null;
  onClose: () => void;
}

export const ZoneModal: React.FC<ZoneModalProps> = ({ zone, onClose }) => {
  useEffect(() => {
    if (!zone) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zone, onClose]);

  if (!zone) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="zone-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[80] overflow-y-auto bg-[#1A1033]/95 backdrop-blur-xl animate-fadeIn"
    >
      {/* No panel: the content lives straight on the night backdrop */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto max-w-6xl min-h-full px-6 sm:px-12 py-16 sm:py-20 flex flex-col justify-center editorial-text"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute top-6 left-6 sm:top-8 sm:left-10 w-11 h-11 flex items-center justify-center text-[#DCCEFF] hover:text-[#D17BFF] transition-colors cursor-pointer"
        >
          <X className="w-7 h-7" />
        </button>

        {/* Header */}
        <div className="relative isolate mb-8 aura-reveal-in">
          <span aria-hidden="true" dir="ltr" className="ghost-number">
            {zone.indexNumber}
          </span>
          <div className="flex items-center gap-3 text-xs sm:text-sm mb-3">
            <span
              dir="ltr"
              className="font-en font-semibold tracking-[0.24em] text-[#D17BFF] tabular-nums"
            >
              ZONE {zone.indexNumber}
            </span>
            <span aria-hidden="true" className="text-[#B79CFF]">
              ·
            </span>
            <span className="text-[#DCCEFF]">مناطق الطائف أورا</span>
          </div>
          <h3 id="zone-modal-title" className="text-4xl sm:text-6xl neon-heading">
            {zone.title}
          </h3>
        </div>

        {/* Photos: unframed, melting into the night at their edges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 mb-8">
          {zone.galleryImages.map((imgSrc, idx) => (
            <div
              key={idx}
              className="relative aspect-[16/10] overflow-hidden aura-reveal-in"
              style={{
                animationDelay: `${0.12 + idx * 0.14}s`,
                WebkitMaskImage:
                  'radial-gradient(ellipse 75% 78% at 50% 50%, #000 62%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 75% 78% at 50% 50%, #000 62%, transparent 100%)',
              }}
            >
              <img
                src={imgSrc}
                alt={`${zone.title} — صورة ${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-105"
              />
            </div>
          ))}
        </div>

        <div className="neon-hairline mb-6" />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <p className="text-base sm:text-xl text-[#DCCEFF] leading-loose max-w-3xl">
            {zone.description}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="editorial-link text-sm font-bold cursor-pointer shrink-0 self-start sm:self-auto"
          >
            العودة للرحلة ←
          </button>
        </div>
      </div>
    </div>
  );
};
