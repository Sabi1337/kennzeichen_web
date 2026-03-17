import { setRequestLocale, getTranslations } from 'next-intl/server';
import Hero from '@/components/sections/Hero';
import StatsStrip from '@/components/sections/StatsStrip';
import HowItWorks from '@/components/sections/HowItWorks';
import ImageStrip from '@/components/sections/ImageStrip';
import FeaturesGrid from '@/components/sections/FeaturesGrid';
import Pricing from '@/components/sections/Pricing';
import OperatorsSection from '@/components/sections/OperatorsSection';
import TechnicalSpecs from '@/components/sections/TechnicalSpecs';
import GdprSection from '@/components/sections/GdprSection';
import CtaBanner from '@/components/sections/CtaBanner';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'meta' });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Kennzeichen-Erkennung',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Linux, Docker',
    description: t('description'),
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'EUR',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Kennzeichen-Erkennung',
      url: 'https://kennzeichen-erkennung.de',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <StatsStrip />
      <HowItWorks />
      <ImageStrip src="/img/jesse-solomon-sGpwDfohpLU-unsplash.jpg" alt="" />
      <FeaturesGrid />
      <Pricing />
      <ImageStrip src="/img/vitor-paladini-9evmIoRN7aA-unsplash.jpg" alt="" />
      <OperatorsSection />
      <TechnicalSpecs />
      <ImageStrip src="/img/andrey-kirov-i7qsJX0Ym44-unsplash.jpg" alt="" />
      <GdprSection />
      <CtaBanner />
    </>
  );
}
