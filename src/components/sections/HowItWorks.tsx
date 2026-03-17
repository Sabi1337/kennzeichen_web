import { useTranslations } from 'next-intl';

export default function HowItWorks() {
  const t = useTranslations('howItWorks');

  const steps = [
    { title: t('step1Title'), desc: t('step1Desc') },
    { title: t('step2Title'), desc: t('step2Desc') },
    { title: t('step3Title'), desc: t('step3Desc') },
    { title: t('step4Title'), desc: t('step4Desc') },
    { title: t('step5Title'), desc: t('step5Desc') },
    { title: t('step6Title'), desc: t('step6Desc') },
  ];

  return (
    <section id="how-it-works" className="relative gradient-sage-soft pt-10 pb-16 sm:pt-14 sm:pb-24 scroll-mt-20">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#f0f4ef] via-[#f0f4ef]/80 to-transparent pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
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
          <div className="absolute left-5 top-0 bottom-0 w-px bg-sage-200 sm:left-6" aria-hidden="true" />
          <ul className="space-y-0">
            {steps.map((step, i) => (
              <li key={i} className="relative flex gap-6 pb-12 last:pb-0 sm:gap-8">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-sage-300 bg-white font-mono text-sm font-semibold text-sage-700 shadow-sm sm:h-12 sm:w-12 sm:text-base"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <h3 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
