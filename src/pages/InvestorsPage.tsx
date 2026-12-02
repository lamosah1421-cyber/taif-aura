import React, { useEffect, useState } from 'react';
import { Download, Lock, X } from 'lucide-react';
import { INVESTORS_PAGE_CONTENT } from '../data/taifAuraContent';
import { Footer } from '../components/Footer';
import logoUrl from '../assets/logo-on-dark.png';

interface InvestorsPageProps {
  onNavigateHome: (chapterId?: string) => void;
  onNavigateRoute: (hashRoute: string) => void;
}

export const InvestorsPage: React.FC<InvestorsPageProps> = ({
  onNavigateHome,
  onNavigateRoute,
}) => {
  const [accessModalOpen, setAccessModalOpen] = useState(false);
  const [accessSubmitted, setAccessSubmitted] = useState(false);
  const [accessForm, setAccessForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
  });

  const [partnerSubmitted, setPartnerSubmitted] = useState(false);
  const [partnerForm, setPartnerForm] = useState({
    entityName: '',
    businessEmail: '',
    phone: '',
    investmentSize:
      INVESTORS_PAGE_CONTENT.partnershipForm.fields.investmentOptions[0],
    message: '',
  });

  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && accessModalOpen) {
        setAccessModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [accessModalOpen]);

  const handleDownloadPdf = (docTitleAr: string, docTitleEn: string) => {
    const content = `TAIF AURA — ${docTitleEn}\n${docTitleAr}\n\nوجهة ترفيهية مستدامة في الطائف — المملكة العربية السعودية\n11 منطقة ترفيهية واستجمام متكاملة | رؤية المملكة 2030\nContact: info@taifaura.sa`;
    const blob = new Blob([content], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${docTitleEn.toLowerCase().replace(/\s+/g, '-')}-taif-aura.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setDownloadNotice(`جاري تحميل: ${docTitleAr}`);
    setTimeout(() => setDownloadNotice(null), 3500);
  };

  const handleAccessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessForm.fullName.trim() || !accessForm.email.trim()) return;
    setAccessSubmitted(true);
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerForm.entityName.trim() || !partnerForm.businessEmail.trim())
      return;
    setPartnerSubmitted(true);
  };

  return (
    <div
      className="min-h-screen flex flex-col justify-between relative overflow-x-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 12%, #4B2A8F 0%, #1A1033 55%, #1A1033 100%)',
      }}
    >
      {/* Fixed Navbar with Logo and "← العودة للموقع الرئيسي" */}
      <header className="fixed top-0 inset-x-0 z-50">
        {/* No bar: a soft fade from the top keeps the links legible */}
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
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="shrink-0 transition-opacity hover:opacity-80"
            >
              <img
                src={logoUrl}
                alt="Taif Aura"
                className="h-10 sm:h-11 w-auto select-none"
                style={{ filter: 'drop-shadow(0 0 12px rgba(209, 123, 255, 0.5))' }}
                draggable={false}
              />
            </a>

            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="editorial-link text-xs sm:text-sm font-bold whitespace-nowrap shrink-0"
            >
              {INVESTORS_PAGE_CONTENT.backLink}
            </a>
          </div>
        </div>
      </header>

      {/* Download Toast Feedback */}
      {downloadNotice && (
        <div className="fixed bottom-20 left-6 z-50 pb-1.5 text-xs sm:text-sm text-[#F3EEFF] border-b border-[#D17BFF] editorial-text aura-reveal-in">
          {downloadNotice}
        </div>
      )}

      <main className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-12 pt-32 pb-24 space-y-28">
        {/* ===================================================================
            1. HERO SECTION
           =================================================================== */}
        <section className="max-w-4xl">
          <div
            dir="ltr"
            className="font-en text-xs font-semibold tracking-[0.25em] text-[#D17BFF] mb-3 inline-block"
          >
            {INVESTORS_PAGE_CONTENT.hero.labelEn}
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display-ar text-[#F3EEFF] mb-6 leading-tight">
            <span>{INVESTORS_PAGE_CONTENT.hero.headingPrefix}</span>
            <span
              className="text-[#7C4DFF]"
              style={{
                textShadow:
                  '0 0 24px rgba(124, 77, 255, 0.7), 0 0 48px rgba(209, 123, 255, 0.45)',
              }}
            >
              {INVESTORS_PAGE_CONTENT.hero.headingHighlight}
            </span>
          </h1>

          <p className="text-base sm:text-xl text-[#DCCEFF] leading-relaxed max-w-3xl mb-9">
            {INVESTORS_PAGE_CONTENT.hero.paragraph}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() =>
                handleDownloadPdf(
                  'الحقيبة الاستثمارية الكاملة',
                  'INVESTOR PITCH DECK'
                )
              }
              className="cta-glow text-base sm:text-lg"
            >
              <Download className="w-4 h-4 text-[#F3EEFF]" />
              <span>{INVESTORS_PAGE_CONTENT.hero.primaryAction}</span>
            </button>

            <a
              href="#document-library"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('document-library')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-sm sm:text-base font-bold text-[#DCCEFF] hover:text-[#D17BFF] border-b border-[#B79CFF]/50 pb-1 transition-colors"
            >
              {INVESTORS_PAGE_CONTENT.hero.secondaryAction}
            </a>
          </div>
        </section>

        {/* ===================================================================
            2. GROWTH PILLARS (Staggered Vertical Timeline — No Cards)
           =================================================================== */}
        <section>
          <div className="mb-12">
            <div
              dir="ltr"
              className="font-en text-xs font-semibold tracking-[0.25em] text-[#D17BFF] mb-2 inline-block"
            >
              {INVESTORS_PAGE_CONTENT.growthPillars.labelEn}
            </div>
            <h2 className="text-3xl sm:text-5xl font-display-ar neon-heading">
              {INVESTORS_PAGE_CONTENT.growthPillars.heading}
            </h2>
          </div>

          {/* Staggered Vertical Timeline (No Cards) */}
          <div className="relative pr-6 sm:pr-12 border-r-2 border-[#7C4DFF]/50 space-y-14 max-w-4xl">
            {INVESTORS_PAGE_CONTENT.growthPillars.items.map((item, idx) => (
              <div
                key={item.number}
                className={`relative transition-all ${
                  idx === 1
                    ? 'sm:mr-12'
                    : idx === 2
                    ? 'sm:mr-24'
                    : ''
                }`}
              >
                {/* Glowing Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -right-[33px] sm:-right-[57px] top-1.5 w-4 h-4 rounded-full bg-[#D17BFF] border-2 border-[#F3EEFF]"
                  style={{ boxShadow: '0 0 16px #D17BFF' }}
                />

                <div
                  dir="ltr"
                  className="font-en text-xs font-bold tracking-[0.22em] text-[#B79CFF] tabular-nums mb-1 inline-block"
                >
                  {item.number}
                </div>

                <h3 className="text-2xl sm:text-3xl font-display-ar text-[#F3EEFF] mb-2">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-lg text-[#DCCEFF] leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            3. DOCUMENT LIBRARY TABLE
           =================================================================== */}
        <section id="document-library">
          <div className="mb-8">
            <div
              dir="ltr"
              className="font-en text-xs font-semibold tracking-[0.25em] text-[#D17BFF] mb-2 inline-block"
            >
              {INVESTORS_PAGE_CONTENT.documentLibrary.labelEn}
            </div>
            <h2 className="text-3xl sm:text-5xl font-display-ar neon-heading">
              {INVESTORS_PAGE_CONTENT.documentLibrary.heading}
            </h2>
          </div>

          <div className="editorial-text">
            <div className="neon-hairline" />
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="border-b border-[#B79CFF]/25 text-xs sm:text-sm text-[#B79CFF]">
                    <th className="py-5 px-6 font-bold">
                      {INVESTORS_PAGE_CONTENT.documentLibrary.columns.name}
                    </th>
                    <th className="py-5 px-6 font-bold">
                      {
                        INVESTORS_PAGE_CONTENT.documentLibrary.columns
                          .description
                      }
                    </th>
                    <th className="py-5 px-6 font-bold text-left">
                      {INVESTORS_PAGE_CONTENT.documentLibrary.columns.action}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#B79CFF]/15 text-sm sm:text-base">
                  {INVESTORS_PAGE_CONTENT.documentLibrary.documents.map(
                    (doc) => (
                      <tr
                        key={doc.id}
                        className="group transition-colors"
                      >
                        <td className="py-5 px-6 align-middle">
                          <div className="font-bold text-[#F3EEFF] text-base sm:text-lg transition-all duration-300 group-hover:text-[#D17BFF] group-hover:[text-shadow:0_0_16px_rgba(209,123,255,0.6)]">
                            {doc.titleAr}
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-[#B79CFF]">
                            <span
                              dir="ltr"
                              className="font-en tracking-wider uppercase"
                            >
                              {doc.titleEn}
                            </span>
                            {doc.locked && doc.tag && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#D17BFF] font-bold">
                                  {doc.tag}
                                </span>
                              </>
                            )}
                          </div>
                        </td>
                        <td className="py-5 px-6 align-middle text-[#DCCEFF] max-w-xl leading-relaxed">
                          {doc.description}
                        </td>
                        <td className="py-5 px-6 align-middle text-left whitespace-nowrap">
                          {doc.locked ? (
                            <button
                              type="button"
                              onClick={() => {
                                setAccessSubmitted(false);
                                setAccessModalOpen(true);
                              }}
                              className="cta-glow text-xs sm:text-sm"
                            >
                              <Lock className="w-3.5 h-3.5 text-[#D17BFF]" />
                              <span>{doc.actionLabel}</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                handleDownloadPdf(doc.titleAr, doc.titleEn)
                              }
                              className="cta-glow text-xs sm:text-sm"
                            >
                              <Download className="w-3.5 h-3.5 text-[#F3EEFF]" />
                              <span>{doc.actionLabel}</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
            <div className="neon-hairline" />
          </div>
        </section>

        {/* ===================================================================
            4. PARTNERSHIP REQUEST FORM
           =================================================================== */}
        <section className="max-w-3xl">
          <div className="editorial-text">
            <div
              dir="ltr"
              className="font-en text-xs font-semibold tracking-[0.25em] text-[#D17BFF] mb-2 inline-block"
            >
              {INVESTORS_PAGE_CONTENT.partnershipForm.labelEn}
            </div>

            <h2 className="text-3xl sm:text-5xl font-display-ar neon-heading mb-4">
              {INVESTORS_PAGE_CONTENT.partnershipForm.heading}
            </h2>

            <p className="text-sm sm:text-base text-[#DCCEFF] leading-relaxed mb-8">
              {INVESTORS_PAGE_CONTENT.partnershipForm.paragraph}
            </p>

            {partnerSubmitted ? (
              <div className="space-y-2 aura-reveal-in">
                <div className="neon-hairline mb-6" />
                <h3 className="text-3xl font-display-ar neon-heading">
                  {INVESTORS_PAGE_CONTENT.partnershipForm.successHeading}
                </h3>
                <p className="text-base text-[#DCCEFF]">
                  {INVESTORS_PAGE_CONTENT.partnershipForm.successText}
                </p>
              </div>
            ) : (
              <form onSubmit={handlePartnerSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs text-[#DCCEFF] mb-1">
                      {INVESTORS_PAGE_CONTENT.partnershipForm.fields.entityName} *
                    </label>
                    <input
                      type="text"
                      required
                      value={partnerForm.entityName}
                      onChange={(e) =>
                        setPartnerForm({
                          ...partnerForm,
                          entityName: e.target.value,
                        })
                      }
                      placeholder={
                        INVESTORS_PAGE_CONTENT.partnershipForm.fields.entityName
                      }
                      className="aura-underline-input text-base"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#DCCEFF] mb-1">
                      {
                        INVESTORS_PAGE_CONTENT.partnershipForm.fields
                          .businessEmail
                      }{' '}
                      *
                    </label>
                    <input
                      type="email"
                      required
                      dir="ltr"
                      value={partnerForm.businessEmail}
                      onChange={(e) =>
                        setPartnerForm({
                          ...partnerForm,
                          businessEmail: e.target.value,
                        })
                      }
                      placeholder="investor@company.com"
                      className="aura-underline-input text-base text-left"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs text-[#DCCEFF] mb-1">
                      {INVESTORS_PAGE_CONTENT.partnershipForm.fields.phone} *
                    </label>
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      value={partnerForm.phone}
                      onChange={(e) =>
                        setPartnerForm({ ...partnerForm, phone: e.target.value })
                      }
                      placeholder="+966 5X XXX XXXX"
                      className="aura-underline-input text-base text-left"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#DCCEFF] mb-1">
                      {
                        INVESTORS_PAGE_CONTENT.partnershipForm.fields
                          .investmentSize
                      }
                    </label>
                    <select
                      value={partnerForm.investmentSize}
                      onChange={(e) =>
                        setPartnerForm({
                          ...partnerForm,
                          investmentSize: e.target.value,
                        })
                      }
                      className="aura-underline-input text-base bg-[#1A1033] cursor-pointer"
                    >
                      {INVESTORS_PAGE_CONTENT.partnershipForm.fields.investmentOptions.map(
                        (opt) => (
                          <option
                            key={opt}
                            value={opt}
                            className="bg-[#1A1033] text-[#F3EEFF]"
                          >
                            {opt}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#DCCEFF] mb-1">
                    {INVESTORS_PAGE_CONTENT.partnershipForm.fields.message}
                  </label>
                  <textarea
                    rows={3}
                    value={partnerForm.message}
                    onChange={(e) =>
                      setPartnerForm({
                        ...partnerForm,
                        message: e.target.value,
                      })
                    }
                    placeholder={
                      INVESTORS_PAGE_CONTENT.partnershipForm.fields.message
                    }
                    className="aura-underline-input text-base resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="cta-glow text-lg"
                  >
                    {INVESTORS_PAGE_CONTENT.partnershipForm.submitButton}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* =====================================================================
          LOCKED FEASIBILITY STUDY ACCESS MODAL
         ===================================================================== */}
      {accessModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="feasibility-modal-title"
          onClick={() => setAccessModalOpen(false)}
          className="fixed inset-0 z-[85] flex items-center justify-center p-6 bg-[#1A1033]/95 backdrop-blur-xl animate-fadeIn overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full editorial-text"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <h3
                id="feasibility-modal-title"
                className="text-3xl sm:text-4xl neon-heading"
              >
                {INVESTORS_PAGE_CONTENT.documentLibrary.modal.heading}
              </h3>
              <button
                type="button"
                onClick={() => setAccessModalOpen(false)}
                aria-label={
                  INVESTORS_PAGE_CONTENT.documentLibrary.modal.closeButton
                }
                className="w-10 h-10 flex items-center justify-center text-[#DCCEFF] hover:text-[#D17BFF] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="neon-hairline mb-5" />
            <p className="text-sm sm:text-base text-[#DCCEFF] leading-loose mb-6">
              {INVESTORS_PAGE_CONTENT.documentLibrary.modal.text}
            </p>

            {accessSubmitted ? (
              <div className="space-y-2 mb-6 aura-reveal-in">
                <h4 className="text-2xl font-display-ar neon-heading">
                  {INVESTORS_PAGE_CONTENT.documentLibrary.modal.successHeading}
                </h4>
                <p className="text-sm text-[#DCCEFF]">
                  {INVESTORS_PAGE_CONTENT.documentLibrary.modal.successText}
                </p>
              </div>
            ) : (
              <form onSubmit={handleAccessSubmit} className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs text-[#DCCEFF] mb-1">
                    {
                      INVESTORS_PAGE_CONTENT.documentLibrary.modal.fields
                        .fullName
                    }{' '}
                    *
                  </label>
                  <input
                    type="text"
                    required
                    value={accessForm.fullName}
                    onChange={(e) =>
                      setAccessForm({ ...accessForm, fullName: e.target.value })
                    }
                    className="aura-underline-input text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#DCCEFF] mb-1">
                    {INVESTORS_PAGE_CONTENT.documentLibrary.modal.fields.email}{' '}
                    *
                  </label>
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={accessForm.email}
                    onChange={(e) =>
                      setAccessForm({ ...accessForm, email: e.target.value })
                    }
                    className="aura-underline-input text-sm text-left"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#DCCEFF] mb-1">
                    {INVESTORS_PAGE_CONTENT.documentLibrary.modal.fields.phone}{' '}
                    *
                  </label>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    value={accessForm.phone}
                    onChange={(e) =>
                      setAccessForm({ ...accessForm, phone: e.target.value })
                    }
                    className="aura-underline-input text-sm text-left"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#DCCEFF] mb-1">
                    {
                      INVESTORS_PAGE_CONTENT.documentLibrary.modal.fields
                        .company
                    }{' '}
                    *
                  </label>
                  <input
                    type="text"
                    required
                    value={accessForm.company}
                    onChange={(e) =>
                      setAccessForm({ ...accessForm, company: e.target.value })
                    }
                    className="aura-underline-input text-sm"
                  />
                </div>

                <div className="pt-3 flex items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="cta-glow text-base"
                  >
                    {INVESTORS_PAGE_CONTENT.documentLibrary.modal.submitButton}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccessModalOpen(false)}
                    className="editorial-link text-xs font-bold cursor-pointer"
                  >
                    {INVESTORS_PAGE_CONTENT.documentLibrary.modal.closeButton}
                  </button>
                </div>
              </form>
            )}

            {accessSubmitted && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setAccessModalOpen(false)}
                  className="editorial-link text-sm font-bold cursor-pointer"
                >
                  {INVESTORS_PAGE_CONTENT.documentLibrary.modal.closeButton}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer
        onNavigateChapter={(chapterId) => onNavigateHome(chapterId)}
        onNavigateRoute={onNavigateRoute}
        onRideAgain={() => onNavigateHome('top')}
      />
    </div>
  );
};
