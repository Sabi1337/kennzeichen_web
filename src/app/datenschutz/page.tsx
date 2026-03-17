import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung — Kennzeichen-Erkennung',
};

export default function DatenschutzPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <Link href="/" className="mb-8 inline-flex text-sm text-sage-500 hover:underline">&larr; Zurück zur Startseite</Link>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Datenschutzerklärung</h1>
      <div className="mt-8 space-y-6 leading-relaxed text-slate-600">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">1. Datenschutz auf einen Blick</h2>
          <h3 className="mt-3 font-semibold text-slate-800">Allgemeine Hinweise</h3>
          <p className="mt-2">
            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
            personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
            Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">2. Verantwortliche Stelle</h2>
          <p className="mt-2">
            [Firmenname]<br />
            [Straße und Hausnummer]<br />
            [PLZ] [Ort]<br />
            E-Mail: [datenschutz@example.com]
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">3. Datenerfassung auf dieser Website</h2>
          <h3 className="mt-3 font-semibold text-slate-800">Kontaktformular</h3>
          <p className="mt-2">
            Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben
            aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
            Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
            Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">4. Hosting</h2>
          <p className="mt-2">
            Diese Website wird bei einem externen Dienstleister gehostet (Hoster). Die
            personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den
            Servern des Hosters gespeichert. Hierbei kann es sich v. a. um IP-Adressen,
            Kontaktanfragen, Meta- und Kommunikationsdaten, Vertragsdaten, Kontaktdaten,
            Namen, Websitezugriffe und sonstige Daten, die über eine Website generiert werden, handeln.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">5. Ihre Rechte</h2>
          <p className="mt-2">
            Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten
            personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung
            sowie ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Hierzu sowie
            zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit an uns wenden.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">6. SSL-/TLS-Verschlüsselung</h2>
          <p className="mt-2">
            Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung
            vertraulicher Inhalte eine SSL-/TLS-Verschlüsselung.
          </p>
        </div>

        <p className="text-sm text-slate-400">
          Hinweis: Dies ist ein Platzhalter. Bitte lassen Sie die Datenschutzerklärung von
          einem Rechtsanwalt an Ihre spezifischen Anforderungen anpassen.
        </p>
      </div>
    </div>
  );
}
