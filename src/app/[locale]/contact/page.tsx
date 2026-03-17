import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import ContactForm from '@/components/sections/ContactForm';

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ContactContent />;
}

function ContactContent() {
  const t = useTranslations('contact');

  return (
    <div className="pt-16">
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">Kontakt</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-primary leading-tight">
            {t('title')}
          </h1>
          <p className="mt-4 text-lg text-slate-600 font-light leading-relaxed">
            {t('subtitle')}
          </p>

          <div className="mt-12">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
