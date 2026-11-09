import React, { useState } from 'react';
import { BOOKING_PAGE_CONTENT } from '../data/taifAuraContent';
import { Footer } from '../components/Footer';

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
          className="pill-btn aura-glass px-6 py-2.5 text-sm font-bold text-[#F3EEFF] hover:border-[#D17BFF] transition-colors"
        >
          {BOOKING_PAGE_CONTENT.backLink}
        </a>

        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          dir="ltr"
          className="font-en text-lg font-bold tracking-wider text-[#F3EEFF]"
        >
          Taif Aura
        </a>
      </header>

      {/* Main Content */}
      <main className="relative z-20 mx-auto w-full max-w-2xl px-6 py-16 my-auto">
        <div className="aura-glass-strong rounded-3xl p-8 sm:p-12">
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
            <div className="p-8 rounded-2xl bg-[#4B2A8F]/45 border border-[#D17BFF]/60 text-center space-y-3">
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
                  className="w-full sm:w-auto pill-btn px-10 py-3.5 text-base font-bold text-[#F3EEFF] bg-[#7C4DFF] border border-[#D17BFF]/70 cursor-pointer"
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
