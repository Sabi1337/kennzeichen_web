import React from 'react';
import { useTranslations } from 'next-intl';

const iconClass = 'h-6 w-6 shrink-0';
const trustIcons: Record<string, React.ReactNode> = {
  edge: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 9h6M9 13h6M9 17h4" />
      <path d="M4 12h16" strokeWidth={0.8} opacity={0.6} />
    </svg>
  ),
  retention: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
      <path d="M12 6a6 6 0 0 1 6 6" strokeDasharray="2 2" strokeWidth={1.2} opacity={0.7} />
    </svg>
  ),
  noCloud: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      <path d="M4 4l16 16" strokeWidth={2} />
    </svg>
  ),
  anonymization: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
      <path d="M12 12c2.2 0 4-1.8 4-4s-1.8-4-4-4-4 1.8-4 4 1.8 4 4 4z" />
      <path d="M12 14c-4 0-6 2-6 4v2h12v-2c0-2-2-4-6-4z" />
      <path d="M4 8l2 2M20 8l-2 2M8 4l2 2M14 4l-2 2" strokeWidth={1.2} opacity={0.8} />
    </svg>
  ),
  licenses: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M9 15h6M9 11h6" />
    </svg>
  ),
};

export default function GdprSection() {
  const t = useTranslations('gdprPage');

  const items = ['edge', 'retention', 'noCloud', 'anonymization', 'licenses'] as const;

  return (
    <section id="gdpr" className="relative overflow-hidden py-20 sm:py-28 scroll-mt-20">
      {/* Background: calm, secure feel — subtle structure */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/80 via-white to-sage-50/40" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(100,116,139,0.04),transparent_50%)]" aria-hidden="true" />
      {/* Very subtle shield motif — security without kitsch */}
      <div className="absolute right-0 top-1/4 h-[480px] w-[320px] -translate-y-1/2 opacity-[0.03]" aria-hidden="true">
        <svg viewBox="0 0 160 240" fill="none" className="h-full w-full text-primary">
          <path d="M80 8L8 48v80c0 52 32 96 72 104 40-8 72-52 72-104V48L80 8z" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header: authoritative + trust badge */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
            Datenschutz
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-primary sm:text-5xl">
            {t('title')}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            {t('subtitle')}
          </p>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-sage-300/80 bg-sage-50/90 px-5 py-2.5 shadow-sm">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-sage-600">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span className="text-sm font-semibold text-primary">Privacy by Design</span>
          </div>
        </header>

        {/* Cards: clear boundaries, seal accent, security icons */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((key) => (
            <div
              key={key}
              className="group relative flex flex-col rounded-2xl border border-slate-200/90 bg-white p-7 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)] transition-all hover:border-sage-200 hover:shadow-[0_16px_48px_-16px_rgba(36,49,38,0.12)] sm:p-8"
            >
              {/* Left accent: "seal" line — signals containment/control */}
              <div className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-gradient-to-b from-sage-200 to-sage-300/80 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              <div className="absolute left-0 top-8 bottom-8 w-0.5 rounded-r-full bg-sage-300/60" aria-hidden="true" />

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 text-sage-700 transition-colors group-hover:bg-sage-200/80">
                {trustIcons[key]}
              </div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-primary sm:text-lg">
                {t(`${key}Title`)}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                {t(`${key}Desc`)}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom trust line: optional short statement */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500" aria-hidden="true" />
            {t('trustLocal')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500" aria-hidden="true" />
            {t('trustNoCloud')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500" aria-hidden="true" />
            {t('trustGdpr')}
          </span>
        </div>
      </div>
    </section>
  );
}
