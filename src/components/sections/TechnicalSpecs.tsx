import React from 'react';
import { useTranslations } from 'next-intl';

const iconSize = 'h-7 w-7 shrink-0';
const specIcons: Record<string, React.ReactNode> = {
  violations: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconSize}>
      <path d="M12 2L4 6v6c0 5.55 3.58 10.74 8 12 4.42-1.26 8-6.45 8-12V6l-8-4z" />
      <path d="M12 8v5" />
      <circle cx="12" cy="16" r="1" fill="currentColor" />
    </svg>
  ),
  appPayment: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconSize}>
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M10 6h4M9 17h6" />
      <circle cx="12" cy="19" r="1" fill="currentColor" />
    </svg>
  ),
  terminalPayment: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconSize}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18" />
      <path d="M7 15h3M12 15h5" />
      <circle cx="17" cy="7" r="1" fill="currentColor" />
    </svg>
  ),
  analytics: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconSize}>
      <path d="M3 3v18h18" />
      <rect x="7" y="13" width="3" height="5" rx="0.5" />
      <rect x="12" y="9" width="3" height="9" rx="0.5" />
      <rect x="17" y="6" width="3" height="12" rx="0.5" />
      <path d="M7 10l5-3 4 2 4-4" />
    </svg>
  ),
};

export default function TechnicalSpecs() {
  const t = useTranslations('techSpecs');

  const specs = [
    { key: 'violations', icon: 'violations' },
    { key: 'appPayment', icon: 'appPayment' },
    { key: 'terminalPayment', icon: 'terminalPayment' },
    { key: 'analytics', icon: 'analytics' },
  ];

  return (
    <section id="technical-specs" className="relative overflow-hidden py-20 sm:py-28 scroll-mt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-[#f0f4ef] via-white to-sage-50/30" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(120,140,120,0.08),transparent_50%)]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-16 max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sage-600">
            {t('eyebrow')}
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-primary sm:text-5xl lg:text-6xl">
            {t('title')}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t('subtitle')}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {specs.map((spec) => (
            <div
              key={spec.key}
              className="group flex flex-col rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)] backdrop-blur-sm transition-all hover:border-sage-200 hover:shadow-[0_20px_50px_-20px_rgba(36,49,38,0.12)] sm:p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-100 text-sage-700 transition-colors group-hover:bg-sage-200/80">
                {specIcons[spec.icon]}
              </div>
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-primary">
                {t(`${spec.key}Title`)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {t(`${spec.key}Desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
