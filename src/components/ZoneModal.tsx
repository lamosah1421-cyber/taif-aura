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
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#1A1033]/85 backdrop-blur-xl animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="aura-glass-strong rounded-3xl max-w-3xl w-full p-6 sm:p-9 relative overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#DCCEFF] mb-2">
              <span
                dir="ltr"
                className="font-en font-semibold tracking-[0.2em] text-[#D17BFF] tabular-nums"
              >
                ZONE {zone.indexNumber}
              </span>
              <span aria-hidden="true">·</span>
              <span>مناطق الطائف أورا</span>
            </div>
            <h3
              id="zone-modal-title"
              className="text-3xl sm:text-4xl font-display-ar neon-heading"
            >
              {zone.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-10 h-10 rounded-full bg-[#4B2A8F]/60 border border-[#B79CFF]/40 flex items-center justify-center text-[#F3EEFF] hover:border-[#D17BFF] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Image Gallery (Swap URLs in src/data/taifAuraContent.ts) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {zone.galleryImages.map((imgSrc, idx) => (
            <div
              key={idx}
              className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#B79CFF]/30 bg-[#1A1033]"
            >
              <img
                src={imgSrc}
                alt={`${zone.title} — صورة ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1033]/60 via-transparent to-transparent pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Full Description */}
        <p className="text-base sm:text-lg text-[#DCCEFF] leading-relaxed mb-7">
          {zone.description}
        </p>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="pill-btn px-7 py-2.5 text-sm font-bold text-[#F3EEFF] bg-[#7C4DFF] border border-[#D17BFF]/60 cursor-pointer"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};
