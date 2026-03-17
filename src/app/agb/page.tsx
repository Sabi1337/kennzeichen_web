import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AGB — Kennzeichen-Erkennung',
};

export default function AgbPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <Link href="/" className="mb-8 inline-flex text-sm text-sage-500 hover:underline">&larr; Zurück zur Startseite</Link>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Allgemeine Geschäftsbedingungen (AGB)</h1>
      <div className="mt-8 space-y-6 leading-relaxed text-slate-600">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">§ 1 Geltungsbereich</h2>
          <p className="mt-2">
            Diese Allgemeinen Geschäftsbedingungen gelten für alle Geschäftsbeziehungen
            zwischen [Firmenname] (nachfolgend &quot;Anbieter&quot;) und dem Kunden. Maßgeblich
            ist jeweils die zum Zeitpunkt des Vertragsschlusses gültige Fassung.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">§ 2 Vertragsgegenstand</h2>
          <p className="mt-2">
            Gegenstand des Vertrages ist die Bereitstellung der Software
            &quot;Kennzeichen-Erkennung&quot; als Lizenzprodukt zur Nutzung auf der Hardware
            des Kunden, einschließlich der vereinbarten Installations- und Supportleistungen.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">§ 3 Leistungsumfang</h2>
          <p className="mt-2">
            Der genaue Leistungsumfang ergibt sich aus dem jeweiligen Angebot bzw. der
            Leistungsbeschreibung. Der Anbieter erbringt seine Leistungen nach dem Stand
            der Technik.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">§ 4 Vergütung und Zahlungsbedingungen</h2>
          <p className="mt-2">
            Die Vergütung richtet sich nach dem vereinbarten Preismodell. Alle Preise verstehen
            sich zuzüglich der gesetzlichen Umsatzsteuer. Rechnungen sind innerhalb von 14 Tagen
            nach Rechnungsdatum ohne Abzug zu bezahlen.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">§ 5 Haftung</h2>
          <p className="mt-2">
            Der Anbieter haftet unbeschränkt für Vorsatz und grobe Fahrlässigkeit. Für leichte
            Fahrlässigkeit haftet der Anbieter nur bei Verletzung wesentlicher Vertragspflichten.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">§ 6 Gerichtsstand</h2>
          <p className="mt-2">
            Gerichtsstand für alle Streitigkeiten aus diesem Vertragsverhältnis ist [Ort],
            sofern der Kunde Kaufmann, juristische Person des öffentlichen Rechts oder
            öffentlich-rechtliches Sondervermögen ist.
          </p>
        </div>

        <p className="text-sm text-slate-400">
          Hinweis: Dies ist ein Platzhalter. Bitte lassen Sie die AGB von einem Rechtsanwalt
          an Ihre spezifischen Anforderungen anpassen.
        </p>
      </div>
    </div>
  );
}
