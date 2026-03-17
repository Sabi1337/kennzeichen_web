'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import LanguageToggle from '@/components/common/LanguageToggle';
import { useState } from 'react';

export default function Header() {
  const t = useTranslations('nav');
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: '/#how-it-works', label: t('howItWorks') },
    { href: '/#features', label: t('features') },
    { href: '/#operators', label: t('operators') },
    { href: '/#technical-specs', label: t('techSpecs') },
    { href: '/#gdpr', label: t('gdpr') },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-primary">
          <div className="h-7 w-7 rounded-lg bg-accent-green" />
          <span className="hidden sm:inline text-sm">Kennzeichen-Erkennung</span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-accent-slate transition-colors hover:text-primary hover:bg-sage-50"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <Link
            href="/contact"
            className="hidden rounded-lg gradient-sage-btn px-4 py-2 text-xs font-semibold text-white transition-all sm:inline-block"
          >
            {t('requestDemo')}
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md p-2 text-accent-slate hover:bg-slate-100 lg:hidden"
            aria-label="Toggle menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
              {mobileOpen ? (
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-slate-200 bg-white px-4 pb-3 pt-2 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium text-accent-slate hover:bg-sage-50 hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 block rounded-lg gradient-sage-btn px-3 py-2 text-center text-sm font-semibold text-white"
          >
            {t('requestDemo')}
          </Link>
        </nav>
      )}
    </header>
  );
}
