import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAVBAR_CONTENT } from '../data/taifAuraContent';

interface NavbarProps {
  visible: boolean;
  activeChapterId: string;
  onNavigateChapter: (targetId: string) => void;
  onNavigateRoute: (hashRoute: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  visible,
  activeChapterId,
  onNavigateChapter,
  onNavigateRoute,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleItemClick = (
    item: (typeof NAVBAR_CONTENT.links)[number],
    e: React.MouseEvent
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (item.type === 'route') {
      onNavigateRoute(item.target);
    } else {
      onNavigateChapter(item.target);
    }
  };

  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateRoute(NAVBAR_CONTENT.cta.target);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          visible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-6 pointer-events-none'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 pt-3">
          <div className="aura-glass rounded-full px-5 sm:px-7 py-3 flex items-center justify-between gap-6">
            {/* Zone 1 (Right in RTL): Logo text "Taif Aura" */}
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigateChapter('top');
              }}
              dir="ltr"
              className="font-en text-lg sm:text-xl font-bold tracking-wider text-[#F3EEFF] whitespace-nowrap shrink-0 hover:text-[#D17BFF] transition-colors"
              style={{
                textShadow: '0 0 16px rgba(209, 123, 255, 0.55)',
              }}
            >
              {NAVBAR_CONTENT.logo}
            </a>

            {/* Zone 2 (Center): Links in exact specified order (visible >= 880px) */}
            <nav
              aria-label="التنقل الرئيسي"
              className="hidden min-[880px]:flex items-center gap-5 lg:gap-7 text-sm"
            >
              {NAVBAR_CONTENT.links.map((item) => {
                const isActive =
                  (item.target === 'top' && activeChapterId === 'carousel') ||
                  activeChapterId === item.target;

                if (item.highlight) {
                  return (
                    <a
                      key={item.id}
                      href={item.target}
                      onClick={(e) => handleItemClick(item, e)}
                      className="font-bold text-[#B79CFF] hover:text-[#F3EEFF] transition-colors whitespace-nowrap shrink-0 relative py-1"
                      style={{
                        color: '#7C4DFF',
                        textShadow: '0 0 14px rgba(124, 77, 255, 0.75)',
                      }}
                    >
                      <span className="text-[#DCCEFF] hover:text-[#F3EEFF] border-b border-[#7C4DFF] pb-0.5">
                        {item.label}
                      </span>
                    </a>
                  );
                }

                return (
                  <a
                    key={item.id}
                    href={`#${item.target}`}
                    onClick={(e) => handleItemClick(item, e)}
                    className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                      isActive
                        ? 'text-[#F3EEFF] border-[#D17BFF] font-bold'
                        : 'text-[#DCCEFF] border-transparent hover:text-[#F3EEFF] hover:border-[#B79CFF]/50'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3 (Left in RTL): CTA link "سجّل اهتمامك" + Burger below 880px */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={NAVBAR_CONTENT.cta.target}
                onClick={handleCtaClick}
                className="hidden min-[880px]:inline-flex items-center justify-center pill-btn px-5 py-2 text-sm font-bold text-[#F3EEFF] bg-[#7C4DFF] hover:bg-[#4B2A8F] border border-[#B79CFF]/50 whitespace-nowrap shrink-0"
              >
                {NAVBAR_CONTENT.cta.label}
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="فتح القائمة"
                aria-expanded={mobileMenuOpen}
                className="min-[880px]:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#4B2A8F]/60 border border-[#B79CFF]/40 text-[#F3EEFF] hover:border-[#D17BFF] cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen menu for viewports < 880px */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="القائمة الرئيسية"
          className="fixed inset-0 z-[70] flex flex-col justify-between p-6 sm:p-10 min-[880px]:hidden"
          style={{
            background:
              'radial-gradient(circle at 50% 20%, rgba(75, 42, 143, 0.96) 0%, rgba(26, 16, 51, 0.98) 75%)',
            backdropFilter: 'blur(24px)',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              dir="ltr"
              className="font-en text-xl font-bold tracking-wider text-[#F3EEFF]"
            >
              {NAVBAR_CONTENT.logo}
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="إغلاق القائمة"
              className="w-11 h-11 rounded-full flex items-center justify-center bg-[#4B2A8F]/60 border border-[#B79CFF]/40 text-[#F3EEFF] hover:border-[#D17BFF] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col items-start gap-5 my-auto py-8">
            {NAVBAR_CONTENT.links.map((item) => (
              <a
                key={item.id}
                href={item.target}
                onClick={(e) => handleItemClick(item, e)}
                className={`text-2xl font-display-ar transition-colors ${
                  item.highlight
                    ? 'text-[#7C4DFF] neon-accent-text'
                    : 'text-[#F3EEFF] hover:text-[#D17BFF]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-[#B79CFF]/25 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <a
              href={NAVBAR_CONTENT.cta.target}
              onClick={handleCtaClick}
              className="pill-btn py-3.5 px-7 text-center text-base font-bold text-[#F3EEFF] bg-[#7C4DFF] border border-[#D17BFF]/60"
            >
              {NAVBAR_CONTENT.cta.label}
            </a>
          </div>
        </div>
      )}
    </>
  );
};
