import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { POPULAR_DISTRICTS } from '../data/districts';
import { imageSrcSet, imageUrl, photos } from '../data/images';
import { useApp } from '../context/AppContext';
import { DEFAULT_FILTERS } from '../types/property';
import { PropertyCard } from '../components/PropertyCard';
import { DemoBadge } from '../components/DemoBadge';

export function HomePage() {
  const { properties, setFilters } = useApp();
  const navigate = useNavigate();

  const [district, setDistrict] = useState('alle');
  const [maxTotalCost, setMaxTotalCost] = useState(3000);
  const [minRooms, setMinRooms] = useState(0);
  const [moveInDate, setMoveInDate] = useState('');
  const [minArea, setMinArea] = useState(0);

  const featured = properties.filter((p) => p.featured).slice(0, 3);
  const heroPhoto = photos.wohnAltbauBlau;

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    setFilters({
      ...DEFAULT_FILTERS,
      district,
      maxTotalCost,
      minRooms,
      moveInDate,
      minArea,
    });
    navigate('/wohnungen');
  };

  const handleDistrictClick = (districtCode: string) => {
    setFilters({
      ...DEFAULT_FILTERS,
      district: districtCode,
    });
    navigate('/wohnungen');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-navy text-cream overflow-hidden border-b border-navy/15">
        <div className="relative min-h-[600px] lg:min-h-[660px] flex items-end">
          {/* Background Architectural Photograph */}
          <img
            src={imageUrl(heroPhoto, 1920, 1080)}
            srcSet={imageSrcSet(heroPhoto, [800, 1200, 1600, 2000], 1.77)}
            sizes="100vw"
            alt={heroPhoto.alt}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/30"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-20 pb-12 sm:pb-16 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="max-w-3xl space-y-4"
            >
              <span className="inline-block text-[11px] uppercase tracking-[0.22em] text-sage font-medium border border-sage/35 px-3 py-1 bg-navy/45 backdrop-blur-xs">
                Wien &amp; Niederösterreich · Provisionsfrei
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] leading-[1.04] text-cream">
                Dein nächstes Zuhause wartet.
              </h1>
              <p className="text-base sm:text-xl text-cream/85 font-light max-w-2xl leading-relaxed">
                Entdecke ausgewählte Mietwohnungen in Wien und Niederösterreich.
              </p>
            </motion.div>

            {/* Functional Hero Search Bar */}
            <motion.form
              onSubmit={handleHeroSearch}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              aria-label="Wohnungssuche"
              className="bg-cream text-navy border border-bronze/40 p-4 sm:p-5 shadow-xl"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5 items-end">
                <div>
                  <label
                    htmlFor="hero-district"
                    className="block text-[11px] uppercase tracking-[0.14em] text-navy/65 font-medium mb-1.5"
                  >
                    Bezirk
                  </label>
                  <select
                    id="hero-district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full border border-navy/20 bg-white px-3 py-2.5 text-sm text-navy"
                  >
                    <option value="alle">Alle Bezirke</option>
                    <option value="Wien">Ganz Wien</option>
                    <option value="Niederösterreich">Niederösterreich</option>
                    <option value="1010">1010 Innere Stadt</option>
                    <option value="1020">1020 Leopoldstadt</option>
                    <option value="1040">1040 Wieden</option>
                    <option value="1060">1060 Mariahilf</option>
                    <option value="1070">1070 Neubau</option>
                    <option value="1080">1080 Josefstadt</option>
                    <option value="1090">1090 Alsergrund</option>
                    <option value="1130">1130 Hietzing</option>
                    <option value="1190">1190 Döbling</option>
                    <option value="2340">2340 Mödling</option>
                    <option value="2500">2500 Baden</option>
                    <option value="3400">3400 Klosterneuburg</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hero-budget"
                    className="block text-[11px] uppercase tracking-[0.14em] text-navy/65 font-medium mb-1.5"
                  >
                    Max. Gesamtbudget
                  </label>
                  <select
                    id="hero-budget"
                    value={maxTotalCost}
                    onChange={(e) => setMaxTotalCost(Number(e.target.value))}
                    className="w-full border border-navy/20 bg-white px-3 py-2.5 text-sm text-navy tabular-nums"
                  >
                    <option value={3000}>Egal (bis € 3.000)</option>
                    <option value={850}>bis € 850 / Mo.</option>
                    <option value={1200}>bis € 1.200 / Mo.</option>
                    <option value={1600}>bis € 1.600 / Mo.</option>
                    <option value={2200}>bis € 2.200 / Mo.</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hero-rooms"
                    className="block text-[11px] uppercase tracking-[0.14em] text-navy/65 font-medium mb-1.5"
                  >
                    Zimmer
                  </label>
                  <select
                    id="hero-rooms"
                    value={minRooms}
                    onChange={(e) => setMinRooms(Number(e.target.value))}
                    className="w-full border border-navy/20 bg-white px-3 py-2.5 text-sm text-navy"
                  >
                    <option value={0}>Alle</option>
                    <option value={1}>ab 1 Zimmer</option>
                    <option value={2}>ab 2 Zimmer</option>
                    <option value={3}>ab 3 Zimmer</option>
                    <option value={4}>ab 4 Zimmer</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hero-date"
                    className="block text-[11px] uppercase tracking-[0.14em] text-navy/65 font-medium mb-1.5"
                  >
                    Einzugsdatum
                  </label>
                  <input
                    id="hero-date"
                    type="date"
                    value={moveInDate}
                    onChange={(e) => setMoveInDate(e.target.value)}
                    className="w-full border border-navy/20 bg-white px-3 py-2 text-sm text-navy"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hero-area"
                    className="block text-[11px] uppercase tracking-[0.14em] text-navy/65 font-medium mb-1.5"
                  >
                    Wohnfläche
                  </label>
                  <select
                    id="hero-area"
                    value={minArea}
                    onChange={(e) => setMinArea(Number(e.target.value))}
                    className="w-full border border-navy/20 bg-white px-3 py-2.5 text-sm text-navy"
                  >
                    <option value={0}>Alle Größen</option>
                    <option value={35}>ab 35 m²</option>
                    <option value={55}>ab 55 m²</option>
                    <option value={75}>ab 75 m²</option>
                    <option value={95}>ab 95 m²</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-navy text-cream text-xs font-medium uppercase tracking-[0.14em] hover:bg-bronze transition-colors flex items-center justify-center gap-2 h-[42px]"
                >
                  <span>Wohnungen entdecken</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Demo Notice */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        <DemoBadge />
      </div>

      {/* Featured Properties */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-navy/12 pb-6">
          <div className="space-y-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-bronze font-semibold">
              Kuratierte Auswahl
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-navy">
              Ausgewählte Mietwohnungen
            </h2>
          </div>
          <Link
            to="/wohnungen"
            className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-bronze transition-colors"
          >
            <span>Alle 12 Objekte ansehen</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((prop, idx) => (
            <PropertyCard key={prop.id} property={prop} index={idx} />
          ))}
        </div>
      </section>

      {/* Transparent Pricing Benefits */}
      <section className="bg-white border-y border-navy/12 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.18em] text-bronze font-semibold">
              Kostenwahrheit statt Lockpreise
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-navy leading-tight">
              Was eine Wohnung wirklich im Monat kostet.
            </h2>
            <p className="text-sm sm:text-base text-navy/80 leading-relaxed">
              Auf herkömmlichen Portalen wirkt eine Wohnung mit € 620 oft günstiger als eine
              Wohnung mit € 665 — bis sich herausstellt, dass bei zweiterer die Heizung bereits
              inkludiert ist. HOF &amp; HÖHE trennt verbindliche Vorschreibungen sauber von
              Schätzwerten und verhindert Doppelzählungen.
            </p>

            <ul className="space-y-3 text-sm text-navy/85">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-bronze shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="font-medium text-navy">Keine Doppelzählung:</strong> Ist
                  Heizung oder Fernwärme in den Betriebskosten enthalten, bleibt Ihr Heiz-Regler
                  ohne Aufschlag.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-bronze shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="font-medium text-navy">Bestellerprinzip:</strong> Alle
                  Angebote sind für Mieter:innen provisionsfrei — Kaution und Ablösefreiheit sind
                  klar ausgewiesen.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Compass className="h-4 w-4 text-bronze shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="font-medium text-navy">Interaktive Grundrisse:</strong>{' '}
                  Jeder Raum mit Quadratmeterangabe und verknüpftem Foto vor der Besichtigung.
                </span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/vergleich"
                className="px-5 py-3 bg-navy text-cream text-xs font-medium uppercase tracking-[0.14em] hover:bg-navy/90 transition-colors"
              >
                Direkt im Vergleich testen
              </Link>
              <Link
                to="/karte"
                className="px-5 py-3 border border-navy/25 text-navy text-xs font-medium uppercase tracking-[0.14em] hover:border-navy transition-colors"
              >
                Auf der Karte ansehen
              </Link>
            </div>
          </div>

          {/* Live A vs B Example Card */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-navy/15 bg-cream/60 p-6 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.18em] text-navy/60 font-semibold">
                Beispiel · Wohnung A
              </span>
              <h3 className="font-serif text-2xl text-navy">Heizung separat</h3>
              <dl className="space-y-2 text-xs tabular-nums border-t border-navy/10 pt-3">
                <div className="flex justify-between">
                  <dt className="text-navy/70">Miete inkl. BK</dt>
                  <dd className="font-medium">€ 620</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-navy/70">Heizung (Schätzwert)</dt>
                  <dd className="font-medium">+ € 65</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-navy/70">Strom (Schätzwert)</dt>
                  <dd className="font-medium">+ € 35</dd>
                </div>
              </dl>
              <div className="border-t border-navy/20 pt-3 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-wider text-navy/70">Gesamt ca.</span>
                <span className="font-serif text-3xl text-navy tabular-nums">€ 720</span>
              </div>
            </div>

            <div className="border-2 border-bronze bg-white p-6 space-y-4 relative">
              <span className="inline-block bg-sage text-navy px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] font-semibold">
                Günstigere Gesamtkosten
              </span>
              <h3 className="font-serif text-2xl text-navy">Wohnung B · inkl. Heizung</h3>
              <dl className="space-y-2 text-xs tabular-nums border-t border-navy/10 pt-3">
                <div className="flex justify-between">
                  <dt className="text-navy/70">Miete inkl. BK &amp; Heizung</dt>
                  <dd className="font-medium">€ 665</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-navy/70">Heizung</dt>
                  <dd className="font-medium text-navy/80">bereits inkludiert</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-navy/70">Strom (Schätzwert)</dt>
                  <dd className="font-medium">+ € 35</dd>
                </div>
              </dl>
              <div className="border-t border-navy/20 pt-3 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-wider text-navy/70">Gesamt ca.</span>
                <span className="font-serif text-3xl text-navy tabular-nums">€ 700</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Districts */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="space-y-2 border-b border-navy/12 pb-6">
          <span className="text-[11px] uppercase tracking-[0.18em] text-bronze font-semibold">
            Lagen &amp; Grätzl
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-navy">
            Beliebte Bezirke in Wien &amp; Umgebung
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {POPULAR_DISTRICTS.map((dist) => {
            const img = photos[dist.photo];
            return (
              <button
                key={dist.code}
                type="button"
                onClick={() => handleDistrictClick(dist.code)}
                className="group text-left bg-white border border-navy/12 hover:border-bronze transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-cream">
                    <img
                      src={imageUrl(img, 700, 525)}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-bronze font-semibold">
                      <span>{dist.code} · {dist.region}</span>
                      <span className="tabular-nums text-navy/60">{dist.avgRentSqm}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-navy">{dist.name}</h3>
                    <p className="text-xs text-navy/75 leading-relaxed">{dist.description}</p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-2 border-t border-navy/8 text-[11px] text-navy/65 flex items-center justify-between">
                  <span>{dist.transit}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-bronze group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Owner Acquisition Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-navy text-cream border border-bronze/40 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-sage font-medium">
              <Sparkles className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
              Für Eigentümer:innen &amp; Hausverwaltungen
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-cream leading-tight">
              Vermieten mit architektonischem Anspruch und klaren Unterlagen.
            </h2>
            <p className="text-sm sm:text-base text-cream/80 max-w-2xl leading-relaxed">
              Wir bereiten jede Wohnung mit professioneller Fotografie, interaktivem Grundriss
              und geprüfter Gesamtkosten-Aufstellung auf. So erreichen Sie ausschließlich
              passende Interessent:innen ohne Besichtigungstourismus.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              to="/fuer-eigentuemer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-bronze text-white text-xs font-medium uppercase tracking-[0.14em] hover:bg-bronze/90 transition-colors"
            >
              <span>Mehr für Eigentümer</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
