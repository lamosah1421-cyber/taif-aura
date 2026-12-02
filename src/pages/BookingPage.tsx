import React, { useState } from 'react';
import { BOOKING_PAGE_CONTENT } from '../data/taifAuraContent';
import { Footer } from '../components/Footer';
import logoUrl from '../assets/logo-on-dark.png';

interface BookingPageProps {
  onNavigateHome: (chapterId?: string) => void;
  onNavigateRoute: (hashRoute: string) => void;
}

export const BookingPage: React.FC<BookingPageProps> = ({
  onNavigateHome,
  onNavigateRoute,
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) return;
    // API INTEGRATION POINT: Connect your booking waitlist endpoint here
    setSubmitted(true);
  };

  return (
    <div
      className="min-h-screen flex flex-col justify-between relative overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 25%, #4B2A8F 0%, #1A1033 65%, #1A1033 100%)',
      }}
    >
      {/* Ambient Lavender Glow Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full opacity-35 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #D17BFF 0%, #7C4DFF 50%, transparent 75%)',
        }}
      />

      {/* Top Bar with "→ الرئيسية" */}
      <header className="relative z-20 mx-auto w-full max-w-[1200px] px-6 sm:px-12 pt-8 pb-4 flex items-center justify-between">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="editorial-link text-sm font-bold"
        >
          {BOOKING_PAGE_CONTENT.backLink}
        </a>

        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="transition-opacity hover:opacity-80"
        >
          <img
            src={logoUrl}
            alt="Taif Aura"
            className="h-10 sm:h-11 w-auto select-none"
            style={{ filter: 'drop-shadow(0 0 12px rgba(209, 123, 255, 0.5))' }}
            draggable={false}
          />
        </a>
      </header>

      {/* Main Content */}
      <main className="relative z-20 mx-auto w-full max-w-2xl px-6 py-16 my-auto">
        <div className="editorial-text">
          <div
            dir="ltr"
            className="font-en text-xs font-semibold tracking-[0.25em] text-[#D17BFF] mb-3 inline-block"
          >
            {BOOKING_PAGE_CONTENT.labelEn}
          </div>

          <h1 className="text-4xl sm:text-6xl font-display-ar neon-heading mb-4">
            {BOOKING_PAGE_CONTENT.heading}
          </h1>

          <p className="text-base sm:text-lg text-[#DCCEFF] leading-relaxed mb-8">
            {BOOKING_PAGE_CONTENT.paragraph}
          </p>

          {submitted ? (
            <div className="space-y-3 aura-reveal-in">
              <div className="neon-hairline mb-6" />
              <h2 className="text-3xl font-display-ar neon-heading">
                {BOOKING_PAGE_CONTENT.successHeading}
              </h2>
              <p className="text-base text-[#DCCEFF] leading-relaxed">
                {BOOKING_PAGE_CONTENT.successText}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs text-[#DCCEFF] mb-1.5">
                  {BOOKING_PAGE_CONTENT.fields.fullName} *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  placeholder={BOOKING_PAGE_CONTENT.fields.fullName}
                  className="aura-underline-input text-base"
                />
              </div>

              <div>
                <label className="block text-xs text-[#DCCEFF] mb-1.5">
                  {BOOKING_PAGE_CONTENT.fields.phone} *
                </label>
                <input
                  type="tel"
                  required
                  dir="ltr"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+966 5X XXX XXXX"
                  className="aura-underline-input text-base text-left"
                />
              </div>

              <div>
                <label className="block text-xs text-[#DCCEFF] mb-1.5">
                  {BOOKING_PAGE_CONTENT.fields.email} *
                </label>
                <input
                  type="email"
                  required
                  dir="ltr"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="name@domain.com"
                  className="aura-underline-input text-base text-left"
                />
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="cta-glow text-lg"
                >
                  {BOOKING_PAGE_CONTENT.submitButton}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      <Footer
        onNavigateChapter={(chapterId) => onNavigateHome(chapterId)}
        onNavigateRoute={onNavigateRoute}
        onRideAgain={() => onNavigateHome('top')}
      />
    </div>
  );
};
