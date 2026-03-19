import React from 'react';
import { useTranslations } from 'next-intl';

const iconClass = 'h-6 w-6 shrink-0';
const featureIcons: Record<string, React.ReactNode> = {
  // 1 Schrankenloser Betrieb – offene Durchfahrt (Pfeil durch Öffnung)
  1: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M7 5v14M17 5v14" /><path d="M10 12h6M14 10l2 2-2 2" /></svg>,
  // 2 Kamera + Radar – Linse + Sensorwellen
  2: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}><circle cx="12" cy="10" r="3.5" /><path d="M12 14v3M9 17h6" /><path d="M2 12h2M20 12h2M12 2v2M12 20v2" /><path d="M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4" /></svg>,
  // 3 Echtzeit-Kennzeichenerkennung – Kennzeichen-Platte mit Zeichen
  3: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}><rect x="2" y="6" width="20" height="12" rx="1.5" /><path d="M5 10h2M8 10h2M11 10h1M14 10h2M17 10h1" /><path d="M5 14h3M10 14h2M14 14h3" /></svg>,
  // 4 Tailgating – zwei Fahrzeuge dicht hintereinander
  4: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}><rect x="2" y="8" width="8" height="8" rx="1" /><rect x="14" y="8" width="8" height="8" rx="1" /><path d="M10 12h4" /><path d="M6 12v-1M18 12v-1" /></svg>,
  // 5 DSGVO – Schild / Datenschutz
  5: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M12 2L4 6v6c0 5.55 3.58 10.74 8 12 4.42-1.26 8-6.45 8-12V6l-8-4z" /><path d="M9 12l2 2 4-4" /></svg>,
  // 6 Edge Computing – kompaktes Gerät / Node
  6: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}><rect x="5" y="4" width="14" height="16" rx="2" /><path d="M9 8h6M9 12h6M9 16h4" /><circle cx="12" cy="20" r="1" /></svg>,
  // 7 Live-Dashboard – Bildschirm mit Metriken
  7: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M2 10h20" /><path d="M6 14v3M10 13v4M14 12v5M18 14v3" /></svg>,
  // 8 REST-API – Verbindung / Plug
  8: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M8 9l3-3 3 3" /><path d="M11 21V9" /><path d="M4 15l2 2 2-2" /><path d="M20 15l-2 2-2-2" /><path d="M14 15h-4" /></svg>,
  // 9 Docker – Container-Layers
  9: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>,
  // 10 EU-Kennzeichen – Platte mit EU-Feld (Kreis) + Zeilen für Länderkürzel
  10: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}><rect x="2" y="6" width="20" height="12" rx="1" /><circle cx="7" cy="12" r="2.5" /><path d="M12 9h8M12 12h5M12 15h8" /></svg>,
  // 11 Tarife, Rabatte & Berechtigungen – Ticket mit Prozent-Zeichen
  11: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M2 9a3 3 0 0 1 0 6v4a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-4a3 3 0 0 1 0-6V5a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4z" /><circle cx="9.5" cy="9.5" r="1.5" /><circle cx="14.5" cy="14.5" r="1.5" /><path d="M9 15.5l6-7" /></svg>,
  // 12 Business Intelligence & Reporting – Balkendiagramm mit Trendlinie
  12: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconClass}><path d="M3 3v18h18" /><rect x="7" y="13" width="3" height="5" rx="0.5" /><rect x="12" y="9" width="3" height="9" rx="0.5" /><rect x="17" y="5" width="3" height="13" rx="0.5" /><path d="M7 10l5-4 4 2 4-4" /></svg>,
};

type FeatureLayout = 'hero' | 'wide' | 'default';

const features: { key: string; icon: string; layout: FeatureLayout }[] = [
  { key: 'barrierFree', icon: '1', layout: 'hero' },
  { key: 'fusion', icon: '2', layout: 'default' },
  { key: 'plateRecognition', icon: '3', layout: 'default' },
  { key: 'tailgating', icon: '4', layout: 'default' },
  { key: 'gdpr', icon: '5', layout: 'default' },
  { key: 'edge', icon: '6', layout: 'default' },
  { key: 'tarifManagement', icon: '11', layout: 'default' },
  { key: 'reporting', icon: '12', layout: 'default' },
  { key: 'dashboard', icon: '7', layout: 'default' },
  { key: 'api', icon: '8', layout: 'default' },
  { key: 'docker', icon: '9', layout: 'wide' },
  { key: 'euPlates', icon: '10', layout: 'default' },
];

export default function FeaturesGrid() {
  const t = useTranslations('features');

  return (
    <section id="features" className="relative overflow-hidden py-16 sm:py-24 scroll-mt-20">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/70 via-white to-sage-50/30" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,140,120,0.08),transparent)]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sage-600">
            {t('eyebrow')}
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-primary leading-[1.08] sm:text-5xl lg:text-6xl">
            {t('title')}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t('subtitle')}
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const isHero = feature.layout === 'hero';
            const isWide = feature.layout === 'wide';

            return (
              <div
                key={feature.key}
                className={`
                  group relative flex flex-col items-center text-center rounded-2xl border transition-all duration-300
                  sm:rounded-3xl
                  ${isHero
                    ? 'md:col-span-2 bg-primary border-primary/20 p-6 text-white shadow-[0_24px_60px_-24px_rgba(36,49,38,0.45)] sm:p-8 lg:p-10'
                    : isWide
                      ? 'md:col-span-2 border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm hover:border-sage-200 hover:shadow-[0_20px_50px_-25px_rgba(36,49,38,0.2)] sm:p-7'
                      : 'border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm hover:border-sage-200 hover:shadow-[0_20px_50px_-25px_rgba(36,49,38,0.2)] sm:p-6'
                  }
                `}
              >
                {/* Hero card accent line */}
                {isHero && (
                  <div className="absolute right-0 top-0 h-full w-1 rounded-r-full bg-gradient-to-b from-white/20 via-white/10 to-transparent sm:w-1.5" aria-hidden="true" />
                )}

                <div className={`mx-auto flex w-full flex-col items-center text-center ${isHero ? 'max-w-2xl' : 'max-w-sm'}`}>
                  <div
                    className={`
                      mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl
                      ${isHero ? 'bg-white/15 text-white' : 'bg-sage-100 text-sage-700'}
                    `}
                  >
                    {featureIcons[feature.icon]}
                  </div>

                  <h3
                    className={`
                      font-semibold tracking-[-0.02em]
                      ${isHero ? 'text-xl text-white sm:text-2xl lg:text-3xl' : 'text-base text-primary sm:text-lg'}
                    `}
                  >
                    {t(feature.key)}
                  </h3>

                  <p
                    className={`
                      mt-2 flex-1 leading-relaxed
                      ${isHero ? 'text-sm text-white/90 sm:text-base' : 'text-sm text-slate-600'}
                    `}
                  >
                    {t(`${feature.key}Desc`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
