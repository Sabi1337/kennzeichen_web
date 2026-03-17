'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import NextLink from 'next/link';

type FooterProps = {
  year: number;
};

export default function Footer({ year }: FooterProps) {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="bg-sage-900">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-2 text-sm font-bold text-white">Kennzeichen-Erkennung</h3>
            <p className="text-xs leading-relaxed text-sage-400">{t('tagline')}</p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-sage-300">
              {t('product')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/#how-it-works" className="text-sage-400 hover:text-white transition">{nav('howItWorks')}</Link></li>
              <li><Link href="/#features" className="text-sage-400 hover:text-white transition">{nav('features')}</Link></li>
              <li><Link href="/#technical-specs" className="text-sage-400 hover:text-white transition">{nav('techSpecs')}</Link></li>
              <li><Link href="/#pricing" className="text-sage-400 hover:text-white transition">{nav('pricing')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-sage-300">
              {t('company')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/#operators" className="text-sage-400 hover:text-white transition">{nav('operators')}</Link></li>
              <li><Link href="/#gdpr" className="text-sage-400 hover:text-white transition">{nav('gdpr')}</Link></li>
              <li><Link href="/contact" className="text-sage-400 hover:text-white transition">{nav('contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-sage-300">
              {t('legal')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><NextLink href="/impressum" className="text-sage-400 hover:text-white transition">{t('impressum')}</NextLink></li>
              <li><NextLink href="/datenschutz" className="text-sage-400 hover:text-white transition">{t('datenschutz')}</NextLink></li>
              <li><NextLink href="/agb" className="text-sage-400 hover:text-white transition">{t('agb')}</NextLink></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-sage-800 pt-8 sm:flex-row">
          <p className="text-xs text-sage-500">{t('copyright', { year: String(year) })}</p>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sage-400 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
