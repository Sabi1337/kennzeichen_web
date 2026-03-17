import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Impressum — Kennzeichen-Erkennung',
};

export default function ImpressumPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <Link href="/" className="mb-8 inline-flex text-sm text-sage-500 hover:underline">&larr; Zurück zur Startseite</Link>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Impressum</h1>
      <div className="mt-8 space-y-6 leading-relaxed text-slate-600">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Angaben gemäß § 5 TMG</h2>
          <p className="mt-2">
            [Firmenname]<br />
            [Straße und Hausnummer]<br />
            [PLZ] [Ort]<br />
            Deutschland
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">Vertreten durch</h2>
          <p className="mt-2">[Geschäftsführer / Vorstand]</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">Kontakt</h2>
          <p className="mt-2">
            Telefon: [+49 XXX XXXXXXX]<br />
            E-Mail: [info@example.com]
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">Handelsregister</h2>
          <p className="mt-2">
            Registergericht: [Amtsgericht]<br />
            Registernummer: [HRB XXXXX]
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">Umsatzsteuer-Identifikationsnummer</h2>
          <p className="mt-2">
            gemäß §27a Umsatzsteuergesetz: [DE XXXXXXXXX]
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
          <p className="mt-2">
            [Name]<br />
            [Anschrift]
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">Streitschlichtung</h2>
          <p className="mt-2">
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
            <a href="https://ec.europa.eu/consumers/odr" className="ml-1 text-sage-500 hover:underline" target="_blank" rel="noopener noreferrer">
              https://ec.europa.eu/consumers/odr
            </a>
          </p>
          <p className="mt-2">
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </div>
      </div>
    </div>
  );
}
