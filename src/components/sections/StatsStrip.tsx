import { useTranslations } from 'next-intl';

export default function StatsStrip() {
  const t = useTranslations('stats');

  const cards = [
    {
      badge: t('card1Badge'),
      value1: t('recognitionTime'),
      value2: t('captureRate'),
      tag1: t('card1Tag1'),
      tag2: t('card1Tag2'),
    },
    {
      badge: t('card2Badge'),
      value1: t('mechanicalParts'),
      value2: t('retentionDays'),
      tag1: t('card2Tag1'),
      tag2: t('card2Tag2'),
    },
    {
      badge: t('card3Badge'),
      value1: t('countries'),
      value2: t('deployment'),
      tag1: t('card3Tag1'),
      tag2: t('card3Tag2'),
    },
  ];

  return (
    <section className="relative z-10 -mt-14 bg-gradient-to-b from-white via-[#fafbf9] to-[#f0f4ef] pt-4 pb-10 sm:-mt-20 sm:pt-6 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {cards.map((card, index) => (
            <div
              key={card.badge}
              className={`rounded-2xl border p-8 text-center shadow-sm transition-shadow hover:shadow-md sm:p-10 ${
                index === 1
                  ? 'border-sage-700/30 bg-sage-800 text-white'
                  : 'border-slate-200/90 bg-white'
              }`}
            >
              <p className={`text-[11px] font-semibold uppercase tracking-[0.28em] ${index === 1 ? 'text-sage-300' : 'text-sage-600'}`}>
                {card.badge}
              </p>
              <div className="mt-8 mx-auto max-w-xs space-y-10">
                <div>
                  <p className={`font-semibold tabular-nums tracking-tight ${index === 1 ? 'text-4xl text-white sm:text-5xl' : 'text-4xl text-slate-900 sm:text-5xl'}`}>
                    {card.value1}
                  </p>
                  <p className={`mt-3 text-sm leading-relaxed ${index === 1 ? 'text-sage-200' : 'text-slate-600'}`}>
                    {card.tag1}
                  </p>
                </div>
                <div className={`pt-8 ${index === 1 ? 'border-t border-white/15' : 'border-t border-slate-200/50'}`}>
                  <p className={`font-semibold tabular-nums tracking-tight ${index === 1 ? 'text-4xl text-white sm:text-5xl' : 'text-4xl text-slate-900 sm:text-5xl'}`}>
                    {card.value2}
                  </p>
                  <p className={`mt-3 text-sm leading-relaxed ${index === 1 ? 'text-sage-200' : 'text-slate-600'}`}>
                    {card.tag2}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
