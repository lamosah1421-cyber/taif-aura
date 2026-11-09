import React, { useState } from 'react';
import { ArrowUp, X } from 'lucide-react';
import { FOOTER_CONTENT } from '../data/taifAuraContent';

interface FooterProps {
  onNavigateChapter: (targetId: string) => void;
  onNavigateRoute: (hashRoute: string) => void;
  onRideAgain: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateChapter,
  onNavigateRoute,
  onRideAgain,
}) => {
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const handleFooterLinkClick = (
    link: (typeof FOOTER_CONTENT.links)[number],
    e: React.MouseEvent
  ) => {
    e.preventDefault();
    if (link.type === 'route') {
      onNavigateRoute(link.target);
    } else if (link.type === 'modal') {
      setPrivacyModalOpen(true);
    } else {
      onNavigateChapter(link.target);
    }
  };

  return (
    <footer className="relative z-40 bg-[#1A1033] border-t border-[#B79CFF]/25 pt-16 pb-12 px-6 sm:px-12 lg:px-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#B79CFF]/20">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onRideAgain();
              }}
              dir="ltr"
              className="inline-block font-en text-2xl font-bold tracking-wider text-[#F3EEFF] mb-4"
              style={{ textShadow: '0 0 18px rgba(209, 123, 255, 0.6)' }}
            >
              {FOOTER_CONTENT.brandName}
            </a>
            <p className="text-sm sm:text-base text-[#DCCEFF] leading-relaxed max-w-md">
              {FOOTER_CONTENT.brandDescription}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <h3 className="text-lg font-display-ar text-[#F3EEFF] mb-4">
              روابط سريعة
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DCCEFF]">
              {FOOTER_CONTENT.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={`#${link.target}`}
                    onClick={(e) => handleFooterLinkClick(link, e)}
                    className="hover:text-[#D17BFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="md:col-span-3">
            <h3 className="text-lg font-display-ar text-[#F3EEFF] mb-4">
              تواصل معنا
            </h3>
            <div className="space-y-2 text-sm text-[#DCCEFF] mb-5">
              <div>
                <a
                  href={`mailto:${FOOTER_CONTENT.contact.email}`}
                  dir="ltr"
                  className="font-en hover:text-[#D17BFF] transition-colors inline-block"
                >
                  {FOOTER_CONTENT.contact.email}
                </a>
              </div>
              <div>
                <a
                  href={`tel:${FOOTER_CONTENT.contact.phone.replace(/\s+/g, '')}`}
                  dir="ltr"
                  className="font-en hover:text-[#D17BFF] transition-colors inline-block"
                >
                  {FOOTER_CONTENT.contact.phone}
                </a>
              </div>
              <p className="text-[#DCCEFF]">{FOOTER_CONTENT.contact.location}</p>
            </div>

            {/* Social Links (LTR labels) */}
            <div className="flex flex-wrap items-center gap-3" dir="ltr">
              {FOOTER_CONTENT.socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.url}
                  onClick={(e) => {
                    e.preventDefault();
                    onRideAgain();
                  }}
                  className="font-en text-xs text-[#DCCEFF] hover:text-[#D17BFF] px-3 py-1.5 rounded-full border border-[#B79CFF]/30 hover:border-[#D17BFF] transition-colors"
                >
                  {soc.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & "Ride again / ابدأ الرحلة من جديد" */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#DCCEFF]">
            {FOOTER_CONTENT.copyright}
          </p>

          <button
            type="button"
            onClick={onRideAgain}
            className="pill-btn flex items-center gap-3 px-6 py-2.5 bg-[#4B2A8F]/80 hover:bg-[#7C4DFF] border border-[#D17BFF]/60 text-[#F3EEFF] text-sm font-bold cursor-pointer"
          >
            <span>{FOOTER_CONTENT.rideAgainAr}</span>
            <span aria-hidden="true" className="text-[#B79CFF]">
              ·
            </span>
            <span dir="ltr" className="font-en text-xs tracking-wider uppercase">
              {FOOTER_CONTENT.rideAgainEn}
            </span>
            <ArrowUp className="w-4 h-4 text-[#D17BFF]" />
          </button>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      {privacyModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="سياسة الخصوصية"
          onClick={() => setPrivacyModalOpen(false)}
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 bg-[#1A1033]/85 backdrop-blur-xl"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="aura-glass-strong rounded-3xl max-w-xl w-full p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-display-ar neon-heading">
                سياسة الخصوصية — الطائف أورا
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyModalOpen(false)}
                aria-label="إغلاق"
                className="w-9 h-9 rounded-full bg-[#4B2A8F]/60 border border-[#B79CFF]/40 flex items-center justify-center text-[#F3EEFF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm sm:text-base text-[#DCCEFF] leading-relaxed mb-6">
              نلتزم في الطائف أورا بحماية خصوصية بيانات الزوار والمستثمرين. تُستخدم البيانات المسجلة عبر نماذج الاهتمام وبوابة المستثمرين حصريًا للتواصل المباشر بشأن مستجدات المشروع ومواعيد الافتتاح الرسمي.
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyModalOpen(false)}
                className="pill-btn px-6 py-2 text-sm font-bold bg-[#7C4DFF] text-[#F3EEFF] border border-[#D17BFF]/50 cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
