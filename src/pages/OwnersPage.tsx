import { useState, type FormEvent } from 'react';
import { CheckCircle2, Compass, FileCheck2, Home, ShieldCheck } from 'lucide-react';
import { imageUrl, photos } from '../data/images';
import { DemoBadge } from '../components/DemoBadge';

export function OwnersPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('1070 Wien');
  const [areaSqm, setAreaSqm] = useState('75');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Bitte geben Sie Ihren Namen und eine gültige E-Mail-Adresse an.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      {/* Editorial Hero */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-navy/12 pb-12">
        <div className="lg:col-span-7 space-y-5">
          <span className="text-[11px] uppercase tracking-[0.2em] text-bronze font-semibold">
            Für Eigentümer:innen &amp; Hausverwaltungen
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-navy leading-[1.06]">
            Sorgfältige Vermietung mit Substanz.
          </h1>
          <p className="text-base sm:text-lg text-navy/80 leading-relaxed max-w-2xl">
            Seit dem Bestellerprinzip in Österreich erwarten qualitätsbewusste Mieter:innen
            präzise Unterlagen vor der ersten Besichtigung. HOF &amp; HÖHE präsentiert Ihre
            Immobilie in Wien und Niederösterreich wie ein Architekturmagazin — inklusive
            interaktivem Grundriss und sauberer Gesamtkosten-Rechnung.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/3] overflow-hidden border border-navy/15 bg-white">
            <img
              src={imageUrl(photos.wohnKlassisch, 960, 720)}
              alt={photos.wohnKlassisch.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      <DemoBadge />

      {/* 3 Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-navy/15 p-7 space-y-3">
          <Compass className="h-6 w-6 text-bronze" aria-hidden="true" />
          <h2 className="font-serif text-2xl text-navy">Architekturfotografie &amp; Grundriss</h2>
          <p className="text-sm text-navy/75 leading-relaxed">
            Tageslichtaufnahmen und ein digitaler, raumweise verknüpfter Grundriss vermitteln ein
            realistisches Raumgefühl und reduzieren Fehlbesichtigungen.
          </p>
        </div>

        <div className="bg-white border border-navy/15 p-7 space-y-3">
          <FileCheck2 className="h-6 w-6 text-bronze" aria-hidden="true" />
          <h2 className="font-serif text-2xl text-navy">Klare Kostenwahrheit</h2>
          <p className="text-sm text-navy/75 leading-relaxed">
            Wir strukturieren Hauptmietzins, Betriebskosten, Heizung und Energieausweis
            transparent — das schafft Vertrauen und beschleunigt den Vertragsabschluss.
          </p>
        </div>

        <div className="bg-white border border-navy/15 p-7 space-y-3">
          <ShieldCheck className="h-6 w-6 text-bronze" aria-hidden="true" />
          <h2 className="font-serif text-2xl text-navy">Geprüfte Terminkoordination</h2>
          <p className="text-sm text-navy/75 leading-relaxed">
            Einzelbesichtigungen in definierten Zeitfenstern statt Massenterminen im Stiegenhaus —
            respektvoll gegenüber Hausgemeinschaft und Bestand.
          </p>
        </div>
      </section>

      {/* Owner Inquiry Form */}
      <section className="bg-white border border-navy/15 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-4">
          <Home className="h-6 w-6 text-bronze" aria-hidden="true" />
          <h2 className="font-serif text-3xl sm:text-4xl text-navy">
            Objekt unverbindlich vorstellen
          </h2>
          <p className="text-sm text-navy/75 leading-relaxed">
            Sie planen die Neuvermietung einer Wohnung in Wien oder Niederösterreich? Nutzen Sie
            dieses Demo-Formular, um eine fiktive Erstberatung zu simulieren. Es werden keine
            Daten an externe Server übertragen.
          </p>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div
              role="status"
              className="border border-navy/20 bg-sage/40 p-6 space-y-2 text-navy"
            >
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <span>Demo-Anfrage entgegengenommen</span>
              </div>
              <p className="text-sm text-navy/85">
                Vielen Dank, {name}. Ihre Angaben zu Ihrem Objekt in {location} ({areaSqm} m²)
                wurden lokal simuliert.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 px-4 py-2 bg-navy text-cream text-xs uppercase tracking-wider"
              >
                Weitere Anfrage testen
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {error && <p className="text-xs text-red-700">{error}</p>}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="owner-name" className="block text-xs font-medium text-navy mb-1">
                    Name *
                  </label>
                  <input
                    id="owner-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Mag. Thomas Berger"
                    className="w-full border border-navy/20 px-3 py-2 text-sm bg-cream/30"
                  />
                </div>
                <div>
                  <label htmlFor="owner-email" className="block text-xs font-medium text-navy mb-1">
                    E-Mail *
                  </label>
                  <input
                    id="owner-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="berger@beispiel.at"
                    className="w-full border border-navy/20 px-3 py-2 text-sm bg-cream/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="owner-loc" className="block text-xs font-medium text-navy mb-1">
                    Bezirk / Ort
                  </label>
                  <input
                    id="owner-loc"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full border border-navy/20 px-3 py-2 text-sm bg-cream/30"
                  />
                </div>
                <div>
                  <label htmlFor="owner-area" className="block text-xs font-medium text-navy mb-1">
                    Wohnfläche (ca. m²)
                  </label>
                  <input
                    id="owner-area"
                    type="number"
                    min={20}
                    max={400}
                    value={areaSqm}
                    onChange={(e) => setAreaSqm(e.target.value)}
                    className="w-full border border-navy/20 px-3 py-2 text-sm bg-cream/30"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="owner-msg" className="block text-xs font-medium text-navy mb-1">
                  Eckdaten zur Wohnung (optional)
                </label>
                <textarea
                  id="owner-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Baujahr, Zustand, gewünschter Mietbeginn…"
                  className="w-full border border-navy/20 px-3 py-2 text-sm bg-cream/30"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-navy text-cream text-xs font-medium uppercase tracking-[0.14em] hover:bg-navy/90 transition-colors"
              >
                Erstgespräch anfragen (Demo)
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
