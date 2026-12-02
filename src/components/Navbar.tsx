import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAVBAR_CONTENT } from '../data/taifAuraContent';
import logoUrl from '../assets/logo-on-dark.png';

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
        {/* No bar: the night simply deepens toward the top edge behind the links */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, rgba(26,16,51,0.92) 0%, rgba(26,16,51,0.6) 45%, rgba(26,16,51,0) 100%)',
          }}
        />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10 pt-4">
          <div className="py-2 flex items-center justify-between gap-6 editorial-text">
            {/* Zone 1 (Right in RTL): brand logo */}
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigateChapter('top');
              }}
              className="shrink-0 transition-opacity hover:opacity-80"
            >
              <img
                src={logoUrl}
                alt={NAVBAR_CONTENT.logo}
                className="h-10 sm:h-11 w-auto select-none"
                style={{ filter: 'drop-shadow(0 0 12px rgba(209, 123, 255, 0.5))' }}
                draggable={false}
              />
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
                className="hidden min-[880px]:inline-flex cta-glow text-sm whitespace-nowrap shrink-0"
              >
                {NAVBAR_CONTENT.cta.label}
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="فتح القائمة"
                aria-expanded={mobileMenuOpen}
                className="min-[880px]:hidden inline-flex items-center justify-center w-10 h-10 text-[#F3EEFF] hover:text-[#D17BFF] transition-colors cursor-pointer"
              >
                <Menu className="w-6 h-6" />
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
            <img
                src={logoUrl}
                alt={NAVBAR_CONTENT.logo}
                className="h-10 w-auto select-none"
                style={{ filter: 'drop-shadow(0 0 12px rgba(209, 123, 255, 0.5))' }}
                draggable={false}
              />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="إغلاق القائمة"
              className="w-11 h-11 flex items-center justify-center text-[#F3EEFF] hover:text-[#D17BFF] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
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

          <div>
            <div className="neon-hairline" />
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <a
                href={NAVBAR_CONTENT.cta.target}
                onClick={handleCtaClick}
                className="cta-glow self-start text-lg"
              >
                {NAVBAR_CONTENT.cta.label}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
