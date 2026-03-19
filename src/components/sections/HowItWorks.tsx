'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

export default function HowItWorks() {
  const t = useTranslations('howItWorks');
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { title: t('step1Title'), desc: t('step1Desc') },
    { title: t('step2Title'), desc: t('step2Desc') },
    { title: t('step3Title'), desc: t('step3Desc') },
    { title: t('step4Title'), desc: t('step4Desc') },
  ];

  return (
    <section id="how-it-works" className="relative gradient-sage-soft pt-10 pb-16 sm:pt-14 sm:pb-24 scroll-mt-20">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#f0f4ef] via-[#f0f4ef]/80 to-transparent pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="mb-16 sm:mb-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sage-600">
            {t('eyebrow')}
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-primary leading-tight sm:text-5xl">
            {t('title')}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
            {t('subtitle')}
          </p>
        </header>

        <div className="relative">
          <div className="absolute inset-x-10 top-8 h-px bg-gradient-to-r from-transparent via-sage-200/70 to-transparent" aria-hidden="true" />
          <ul className="space-y-4">
            {steps.map((step, i) => {
              const isActive = activeStep === i;

              return (
                <li key={step.title}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(i)}
                    aria-expanded={isActive}
                    className="w-full text-left"
                  >
                    <div
                      className={`group relative overflow-hidden rounded-[1.75rem] border transition-all duration-300 ${
                        isActive
                          ? 'border-primary/20 bg-primary text-white shadow-[0_30px_70px_-30px_rgba(36,49,38,0.45)]'
                          : 'border-slate-200/80 bg-white/90 text-slate-900 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.08)] hover:border-sage-200 hover:bg-white'
                      }`}
                    >
                      <div
                        className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                        aria-hidden="true"
                      >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_38%)]" />
                        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/8 blur-2xl" />
                      </div>

                      <div className="relative flex items-start gap-4 p-5 sm:gap-5 sm:p-6">
                        <span
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border font-mono text-sm font-semibold shadow-sm transition-colors sm:h-14 sm:w-14 sm:text-base ${
                            isActive
                              ? 'border-white/15 bg-white/10 text-white'
                              : 'border-sage-200 bg-sage-50 text-sage-700'
                          }`}
                          aria-hidden="true"
                        >
                          {String(i + 1).padStart(2, '0')}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-4">
                            <h3
                              className={`text-lg font-semibold tracking-tight sm:text-xl ${
                                isActive ? 'text-white' : 'text-slate-900'
                              }`}
                            >
                              {step.title}
                            </h3>
                            <span
                              className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                                isActive
                                  ? 'border-white/15 bg-white/10 text-white rotate-180'
                                  : 'border-slate-200 bg-white text-slate-500'
                              }`}
                              aria-hidden="true"
                            >
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
                              </svg>
                            </span>
                          </div>

                          <div
                            className={`grid overflow-hidden transition-all duration-300 ease-out ${
                              isActive ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-70'
                            }`}
                          >
                            <div className="overflow-hidden">
                              <p
                                className={`pr-10 text-sm leading-relaxed sm:text-base ${
                                  isActive ? 'text-white/88' : 'text-slate-600'
                                }`}
                              >
                                {step.desc}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
