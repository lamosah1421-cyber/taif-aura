import React, { useEffect, useState } from 'react';
import { Download, Lock, X } from 'lucide-react';
import { INVESTORS_PAGE_CONTENT } from '../data/taifAuraContent';
import { Footer } from '../components/Footer';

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
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 pt-3">
          <div className="aura-glass rounded-full px-6 py-3.5 flex items-center justify-between gap-6">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              dir="ltr"
              className="font-en text-lg sm:text-xl font-bold tracking-wider text-[#F3EEFF] whitespace-nowrap shrink-0"
              style={{ textShadow: '0 0 16px rgba(209, 123, 255, 0.55)' }}
            >
              Taif Aura
            </a>

            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="pill-btn px-5 py-2 text-xs sm:text-sm font-bold text-[#F3EEFF] bg-[#4B2A8F]/80 hover:bg-[#7C4DFF] border border-[#B79CFF]/45 whitespace-nowrap shrink-0"
            >
              {INVESTORS_PAGE_CONTENT.backLink}
            </a>
          </div>
        </div>
      </header>

      {/* Download Toast Feedback */}
      {downloadNotice && (
        <div className="fixed bottom-20 left-6 z-50 aura-glass-strong px-5 py-3 rounded-full text-xs sm:text-sm text-[#F3EEFF] border border-[#D17BFF]">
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
              className="pill-btn inline-flex items-center gap-3 px-8 py-3.5 text-sm sm:text-base font-bold text-[#F3EEFF] bg-[#7C4DFF] border border-[#D17BFF]/70 cursor-pointer"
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

          <div className="aura-glass rounded-3xl overflow-hidden">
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
                        className="hover:bg-[#4B2A8F]/25 transition-colors"
                      >
                        <td className="py-5 px-6 align-middle">
                          <div className="font-bold text-[#F3EEFF] text-base sm:text-lg">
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
                              className="pill-btn inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#F3EEFF] bg-[#4B2A8F] hover:bg-[#7C4DFF] border border-[#D17BFF]/70 cursor-pointer"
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
                              className="pill-btn inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#F3EEFF] bg-[#7C4DFF]/85 hover:bg-[#7C4DFF] border border-[#B79CFF]/50 cursor-pointer"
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
          </div>
        </section>

        {/* ===================================================================
            4. PARTNERSHIP REQUEST FORM
           =================================================================== */}
        <section className="max-w-3xl">
          <div className="aura-glass-strong rounded-3xl p-7 sm:p-12">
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
              <div className="p-8 rounded-2xl bg-[#4B2A8F]/45 border border-[#D17BFF]/60 text-center space-y-2">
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
                    className="pill-btn px-9 py-3.5 text-base font-bold text-[#F3EEFF] bg-[#7C4DFF] border border-[#D17BFF]/70 cursor-pointer"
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
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 bg-[#1A1033]/85 backdrop-blur-xl"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="aura-glass-strong rounded-3xl max-w-lg w-full p-6 sm:p-9"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <h3
                id="feasibility-modal-title"
                className="text-2xl sm:text-3xl font-display-ar neon-heading"
              >
                {INVESTORS_PAGE_CONTENT.documentLibrary.modal.heading}
              </h3>
              <button
                type="button"
                onClick={() => setAccessModalOpen(false)}
                aria-label={
                  INVESTORS_PAGE_CONTENT.documentLibrary.modal.closeButton
                }
                className="w-9 h-9 rounded-full bg-[#4B2A8F]/60 border border-[#B79CFF]/40 flex items-center justify-center text-[#F3EEFF] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#DCCEFF] leading-relaxed mb-6">
              {INVESTORS_PAGE_CONTENT.documentLibrary.modal.text}
            </p>

            {accessSubmitted ? (
              <div className="p-6 rounded-2xl bg-[#4B2A8F]/45 border border-[#D17BFF]/60 text-center space-y-2 mb-6">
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
                    className="pill-btn px-7 py-2.5 text-sm font-bold text-[#F3EEFF] bg-[#7C4DFF] border border-[#D17BFF]/70 cursor-pointer"
                  >
                    {INVESTORS_PAGE_CONTENT.documentLibrary.modal.submitButton}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccessModalOpen(false)}
                    className="pill-btn px-5 py-2.5 text-xs font-bold text-[#DCCEFF] bg-[#4B2A8F]/50 border border-[#B79CFF]/30 cursor-pointer"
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
                  className="pill-btn px-6 py-2 text-sm font-bold text-[#F3EEFF] bg-[#7C4DFF] border border-[#D17BFF]/60 cursor-pointer"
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
