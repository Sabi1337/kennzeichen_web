import React from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

const comparisonRows = [
  'maintenanceCost',
  'driverExperience',
  'revenueLoss',
  'gdprRisk',
  'deployment',
] as const;

const rowMap = {
  maintenanceCost: 'maintenance',
  driverExperience: 'driver',
  revenueLoss: 'revenue',
  gdprRisk: 'gdpr',
  deployment: 'deployment',
} as const;

const rowIcons: Record<string, React.ReactNode> = {
  maintenanceCost: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
  ),
  driverExperience: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
  ),
  revenueLoss: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0"><line x1="12" y1="20" x2="12" y2="10" /><line x1="18" y1="20" x2="18" y2="4" /><line x1="6" y1="20" x2="6" y2="16" /></svg>
  ),
  gdprRisk: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
  ),
  deployment: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><path d="m3.27 6.96 8.73 4.85 8.73-4.85" /><path d="M12 22.08V11" /></svg>
  ),
};

export default function OperatorsSection() {
  const t = useTranslations('operators');
  const nav = useTranslations('nav');

  return (
    <>
      <section id="operators" className="relative overflow-hidden py-14 sm:py-20 scroll-mt-20">
        <div className="absolute inset-0">
          <Image
            src="/img/claudio-schwarz-fAmj2spOqxc-unsplash.jpg"
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-white/92 backdrop-blur-[3px]" />
        </div>
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white/95 px-6 py-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] backdrop-blur-md sm:px-10 sm:py-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-600">Use Case</p>
            <h2 className="mt-2 text-4xl sm:text-5xl font-bold text-primary leading-tight">
              {t('title')}
            </h2>
            <p className="mt-4 text-lg font-light leading-relaxed text-slate-700">
              {t('subtitle')}
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-sage-50/20" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(120,140,120,0.06),transparent_50%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <header className="mb-12 text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-primary sm:text-4xl">
              {t('comparisonTitle')}
            </h2>
          </header>

          <div className="overflow-x-auto rounded-3xl border border-slate-200/80 bg-white shadow-[0_8px_30px_-12px_rgba(0,0,0,0.08)]">
            <div className="min-w-[580px]">
            {/* Header row: two columns as distinct cards */}
            <div className="grid grid-cols-[1fr_1fr_1fr] border-b border-slate-200/80 bg-slate-50/50">
              <div className="px-5 py-4 sm:px-6 sm:py-5" />
              <div className="border-l border-slate-200/80 px-5 py-4 sm:px-6 sm:py-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  {t('traditional')}
                </span>
              </div>
              <div className="border-l border-slate-200/80 bg-sage-50/70 px-5 py-4 sm:px-6 sm:py-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                  {t('modern')}
                </span>
              </div>
            </div>

            {comparisonRows.map((row, index) => (
              <div
                key={row}
                className={`grid grid-cols-[1fr_1fr_1fr] border-b border-slate-100 last:border-b-0 transition-colors hover:bg-slate-50/50 ${
                  index % 2 === 1 ? 'bg-slate-50/30' : 'bg-white'
                }`}
              >
                <div className="flex items-start gap-3 px-5 py-4 sm:px-6 sm:py-5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    {rowIcons[row]}
                  </span>
                  <span className="font-semibold text-slate-900 sm:text-sm">
                    {t(row)}
                  </span>
                </div>
                <div className="border-l border-slate-200/80 px-5 py-4 sm:px-6 sm:py-5">
                  <p className="text-sm leading-relaxed text-slate-600">
                    {t(`${rowMap[row]}Traditional`)}
                  </p>
                </div>
                <div className="border-l border-sage-200/60 bg-sage-50/30 px-5 py-4 sm:px-6 sm:py-5">
                  <p className="text-sm font-medium leading-relaxed text-primary">
                    {t(`${rowMap[row]}Modern`)}
                  </p>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/50 to-sage-50/30" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(120,140,120,0.08),transparent)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
            <div className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)] transition-all hover:border-sage-200 hover:shadow-[0_20px_50px_-20px_rgba(36,49,38,0.15)] sm:p-10">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-sage-100/60 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              <div className="relative">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-700">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                </div>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-primary sm:text-2xl">{t('roiTitle')}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{t('roiDesc')}</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)] transition-all hover:border-sage-200 hover:shadow-[0_20px_50px_-20px_rgba(36,49,38,0.15)] sm:p-10">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-sage-100/60 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              <div className="relative">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-700">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /><path d="M8 12h8M12 8v8" /></svg>
                </div>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-primary sm:text-2xl">{t('integrationTitle')}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{t('integrationDesc')}</p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-sage-200/80 bg-gradient-to-br from-sage-50/80 to-white px-6 py-12 shadow-[0_8px_32px_-12px_rgba(36,49,38,0.12)] sm:mt-16 sm:py-16">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full gradient-sage-btn px-8 py-4 text-base font-semibold text-white shadow-[0_16px_40px_-12px_rgba(36,49,38,0.4)] transition-all hover:scale-[1.02] hover:shadow-[0_20px_50px_-12px_rgba(36,49,38,0.35)] active:scale-[0.98]"
            >
              {nav('requestDemo')}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
