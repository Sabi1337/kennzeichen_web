'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function Hero() {
  const t = useTranslations('hero');
  const features = useTranslations('features');
  const headlineParts = t('headline').split('. ');
  const headlineTail = headlineParts.slice(1).join('. ');
  const headlineLead = headlineTail ? `${headlineParts[0]}.` : headlineParts[0];

  return (
    <section className="relative overflow-hidden pt-24 pb-32 sm:pt-32 sm:pb-40">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Image
          src="/img/leejeongsoo-parking-lot-4061323.jpg"
          alt=""
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-sage-950/98" />
      </div>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-28 right-[-6%] h-[560px] w-[560px] rounded-full bg-sage-300/18 blur-3xl" />
        <div className="absolute top-[18%] left-[6%] h-44 w-44 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-40 left-[-8%] h-[460px] w-[460px] rounded-full bg-sage-200/12 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,460px)] lg:items-end">
          <div className="max-w-[44rem]">
            <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-sage-50 shadow-[0_10px_30px_-18px_rgba(9,28,15,0.75)] backdrop-blur-sm">
              AI · {features('edge')}
            </div>

            <div className="mt-8">
              <div className="rounded-2xl bg-sage-950/50 px-5 py-6 backdrop-blur-sm sm:px-6 sm:py-7">
                <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.05em] text-white leading-[0.92] sm:text-6xl lg:text-7xl xl:text-[5.6rem] [text-shadow:0_2px_4px_rgba(0,0,0,0.5),0_4px_12px_rgba(0,0,0,0.4)]">
                  <span className="block">{headlineLead}</span>
                  {headlineTail ? (
                    <span className="block text-white/95">{headlineTail}</span>
                  ) : null}
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-sage-100 sm:text-xl [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">
                  {t('subheadline')}
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold text-white gradient-sage-btn shadow-[0_22px_45px_-22px_rgba(10,35,18,0.9)] transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                {t('cta')}
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-white/18 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/16"
              >
                {t('ctaSecondary')}
              </a>
            </div>

            <div className="mt-10 rounded-2xl bg-sage-950/50 px-4 py-4 backdrop-blur-sm sm:px-5 sm:py-4">
              <div className="flex flex-wrap gap-3 text-sm">
                {[features('barrierFree'), features('gdpr'), features('api')].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 bg-sage-950/40 px-4 py-2.5 text-white/95 backdrop-blur-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative lg:justify-self-end">
            <div className="rounded-[2.2rem] border border-white/15 bg-white/10 p-5 shadow-[0_36px_80px_-24px_rgba(7,20,12,0.6)] backdrop-blur-xl sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sage-50/90">
                {t('cardEyebrow')}
              </p>
              <h2 className="mt-3 text-xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-2xl">
                {t('cardHeadline')}
              </h2>
              <ul className="mt-6 space-y-4">
                {[t('cardBenefit1'), t('cardBenefit2'), t('cardBenefit3')].map((benefit) => (
                  <li key={benefit} className="flex gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/25 text-emerald-300">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-sm leading-snug text-sage-100/95">{benefit}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl bg-sage-950/40 px-4 py-3 text-center text-xs font-medium text-sage-200">
                {t('cardProof')}
              </p>
              <Link
                href="/contact"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-semibold text-sage-900 shadow-lg transition-all hover:bg-sage-50 hover:shadow-xl"
              >
                {t('cardCta')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
