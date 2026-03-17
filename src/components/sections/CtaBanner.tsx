import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function CtaBanner() {
  const t = useTranslations('hero');
  const nav = useTranslations('nav');
  const features = useTranslations('features');

  return (
    <section className="relative gradient-sage-soft py-16 sm:py-24">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#f0f4ef] via-[#f0f4ef]/80 to-transparent pointer-events-none" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <Image
              src="/img/finn-ijspeert-2dHoPvX-OPM-unsplash.jpg"
              alt=""
              fill
              className="object-cover object-center rounded-[2.5rem]"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
            <div className="absolute inset-0 rounded-[2.5rem] bg-sage-900/90" />
            <div className="absolute -top-16 -right-16 h-[350px] w-[350px] rounded-full bg-sage-400/10 blur-3xl" />
            <div className="absolute -bottom-16 left-0 h-[240px] w-[240px] rounded-full bg-sage-300/10 blur-3xl" />
          </div>
          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center">
            <div className="max-w-2xl text-center lg:text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sage-200">
                {nav('requestDemo')}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white leading-[1.02] sm:text-5xl lg:text-6xl">
                {t('headline')}
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-sage-200 lg:max-w-none">
                {t('subheadline')}
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap justify-center lg:justify-start">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-base font-semibold text-sage-900 transition-colors hover:bg-sage-50"
                >
                  {nav('requestDemo')}
                </Link>
                <Link
                  href="/#pricing"
                  className="inline-flex items-center justify-center rounded-full border border-sage-400/50 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
                >
                  {nav('pricing')}
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4 backdrop-blur-md">
              <div className="gradient-sage-panel rounded-[1.5rem] p-6 shadow-xl shadow-sage-950/15">
                <div className="space-y-3">
                  {[features('barrierFree'), features('gdpr'), features('api')].map((item, index) => (
                    <div
                      key={item}
                      className={`flex items-center justify-between rounded-2xl px-4 py-4 ${
                        index === 0 ? 'bg-white shadow-sm' : 'bg-sage-50/85'
                      }`}
                    >
                      <span className="text-sm font-medium text-slate-700">{item}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sage-700 shadow-sm">
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
