import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

const CheckIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 shrink-0 text-sage-600">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

export default function Pricing() {
  const t = useTranslations('pricing');

  const tiers = [
    { key: 'small', featured: false },
    { key: 'medium', featured: true },
    { key: 'enterprise', featured: false },
  ];

  const includes = [
    t('hardwareConsultation'),
    t('installationSupport'),
    t('softwareUpdates'),
  ];

  const breakdown = [t('breakdown1'), t('breakdown2'), t('breakdown3')];

  return (
    <section id="pricing" className="relative bg-white py-20 sm:py-28 scroll-mt-20">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white via-white/90 to-transparent pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sage-600">
            {t('eyebrow')}
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-primary leading-tight sm:text-5xl lg:text-6xl">
            {t('title')}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            {t('subtitle')}
          </p>
        </header>

        <div className="mb-20 rounded-2xl border border-sage-200 bg-sage-50/60 p-6 sm:p-8">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-700">
            {t('howItWorks')}
          </h3>
          <ul className="mt-5 space-y-4 sm:grid sm:grid-cols-3 sm:gap-6 sm:space-y-0">
            {breakdown.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white shadow-sm text-sage-600">
                  <CheckIcon />
                </span>
                <span className="text-sm font-medium text-slate-700 leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {tiers.map(({ key, featured }) => (
            <div
              key={key}
              className={`flex flex-col rounded-2xl border-2 p-6 transition-all sm:p-8 ${
                featured
                  ? 'border-sage-500 bg-gradient-to-b from-sage-50 to-white shadow-[0_24px_60px_-24px_rgba(36,49,38,0.25)]'
                  : 'border-slate-200 bg-white hover:border-sage-300 hover:shadow-lg'
              }`}
            >
              {featured && (
                <span className="mb-4 inline-flex w-fit rounded-full bg-sage-600 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {t('featuredLabel')}
                </span>
              )}
              <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {t(`${key}Title`)}
              </h3>
              <p className="mt-2 text-sm leading-snug text-slate-600">
                {t(`${key}Desc`)}
              </p>

              <div className="my-8 rounded-xl bg-white/80 py-5 px-4 text-center shadow-inner">
                <p className="text-base font-semibold text-slate-900">{t('priceLabel')}</p>
                <p className="mt-1 text-xs font-medium text-slate-500">{t('priceSublabel')}</p>
              </div>

              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-sage-600">
                {t('includes')}
              </p>
              <ul className="space-y-3 flex-1">
                {includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`mt-8 flex w-full items-center justify-center rounded-xl py-3.5 text-sm font-semibold transition-all ${
                  featured
                    ? 'gradient-sage-btn text-white shadow-lg hover:shadow-xl'
                    : 'border-2 border-sage-600 text-sage-700 hover:bg-sage-50'
                }`}
              >
                {t('cta')}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
