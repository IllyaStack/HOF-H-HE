import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  Check,
  Columns3,
  MapPin,
  ShieldCheck,
  Train,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculatePropertyCosts } from '../types/property';
import { imageSrcSet, imageUrl, photos } from '../data/images';
import { formatDateAT, formatEuro } from '../utils/format';
import { DemoBadge } from '../components/DemoBadge';
import { CostCalculatorBar } from '../components/CostCalculatorBar';
import { InteractiveFloorPlan } from '../components/InteractiveFloorPlan';
import { PropertyMap } from '../components/PropertyMap';
import { ViewingCalendar } from '../components/ViewingCalendar';

export function PropertyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { properties, costPrefs, isFavorite, toggleFavorite, isCompared, toggleCompare } =
    useApp();

  const property = properties.find((p) => p.slug === slug);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [compareLimitMsg, setCompareLimitMsg] = useState(false);

  if (!property) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center space-y-5">
        <h1 className="font-serif text-4xl text-navy">Objekt nicht gefunden</h1>
        <p className="text-sm text-navy/70">
          Die gesuchte Demo-Wohnung existiert nicht oder wurde verschoben.
        </p>
        <Link
          to="/wohnungen"
          className="inline-flex items-center gap-2 px-5 py-3 bg-navy text-cream text-xs uppercase tracking-wider"
        >
          <ArrowLeft className="h-4 w-4" /> Zurück zum Katalog
        </Link>
      </div>
    );
  }

  const calc = calculatePropertyCosts(property, costPrefs);
  const fav = isFavorite(property.id);
  const compared = isCompared(property.id);
  const currentPhotoKey = property.galleryPhotos[activePhotoIndex] ?? property.coverPhoto;
  const currentPhoto = photos[currentPhotoKey];

  const handleCompare = () => {
    const res = toggleCompare(property.id);
    if (res.limitReached) {
      setCompareLimitMsg(true);
      setTimeout(() => setCompareLimitMsg(false), 3000);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/wohnungen"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-navy/75 hover:text-navy"
        >
          <ArrowLeft className="h-4 w-4 text-bronze" aria-hidden="true" />
          Zurück zur Übersicht
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            aria-pressed={fav}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors ${
              fav
                ? 'bg-navy text-cream border-navy'
                : 'bg-white text-navy border-navy/20 hover:border-navy'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${fav ? 'fill-current' : ''}`} />
            {fav ? 'Gespeichert' : 'Merken'}
          </button>

          <button
            type="button"
            onClick={handleCompare}
            aria-pressed={compared}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors ${
              compared
                ? 'bg-bronze text-white border-bronze'
                : 'bg-white text-navy border-navy/20 hover:border-navy'
            }`}
          >
            {compared ? <Check className="h-3.5 w-3.5" /> : <Columns3 className="h-3.5 w-3.5" />}
            {compared ? 'Im Vergleich' : 'Vergleichen'}
          </button>

          <a
            href="#besichtigung-buchen"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-navy text-cream hover:bg-navy/90 transition-colors"
          >
            <Calendar className="h-3.5 w-3.5 text-bronze" />
            Besichtigung buchen
          </a>
        </div>
      </div>

      {compareLimitMsg && (
        <div role="status" className="bg-navy text-cream px-4 py-2.5 text-xs border border-bronze">
          Es sind bereits 3 Wohnungen im Vergleich. Entfernen Sie zuerst ein Objekt auf der{' '}
          <Link to="/vergleich" className="underline text-sage">
            Vergleichsseite
          </Link>
          .
        </div>
      )}

      <DemoBadge />

      {/* Title & Key Facts */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-navy/12 pb-8">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-bronze font-semibold">
            <span>{property.districtCode} {property.districtName}</span>
            <span>·</span>
            <span>{property.region}</span>
            <span>·</span>
            <span>{property.buildingType}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-navy leading-[1.06]">
            {property.title}
          </h1>
          <p className="text-base sm:text-lg text-navy/75">{property.subtitle}</p>
          <p className="text-xs text-navy/70 flex flex-wrap items-center gap-4 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
              {property.address}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Train className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
              {property.transitInfo}
            </span>
          </p>
        </div>

        <div className="lg:col-span-4 bg-white border border-navy/15 p-5 space-y-1.5">
          <span className="text-[11px] uppercase tracking-[0.16em] text-navy/65 font-medium">
            Geschätzte Gesamtkosten / Monat
          </span>
          <div className="flex items-baseline justify-between">
            <span className="font-serif text-4xl text-navy tabular-nums">
              {formatEuro(calc.totalMonthly)}
            </span>
            <span className="text-xs text-navy/70 tabular-nums">
              {property.rooms} Zi. · {property.areaSqm} m²
            </span>
          </div>
          <p className="text-[11px] text-navy/65">
            Inkl. Miete, BK{property.costs.heatingIncluded ? ' & Heizung' : ''}, geschätzter
            Energie
          </p>
        </div>
      </header>

      {/* Gallery */}
      <section aria-label="Fotogalerie" className="space-y-3">
        <div className="aspect-[16/9] max-h-[580px] w-full overflow-hidden bg-white border border-navy/12">
          <img
            src={imageUrl(currentPhoto, 1600, 900)}
            srcSet={imageSrcSet(currentPhoto, [640, 1024, 1600], 1.77)}
            sizes="(max-width: 1280px) 100vw, 1200px"
            alt={currentPhoto.alt}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
          {property.galleryPhotos.map((key, idx) => {
            const img = photos[key];
            const active = idx === activePhotoIndex;
            return (
              <button
                key={`${key}-${idx}`}
                type="button"
                onClick={() => setActivePhotoIndex(idx)}
                aria-label={`Foto ${idx + 1}: ${img.alt}`}
                className={`aspect-[16/10] overflow-hidden border transition-all ${
                  active ? 'border-bronze ring-2 ring-bronze/40' : 'border-navy/15 opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={imageUrl(img, 360, 225)}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Transparent Monthly Cost Breakdown + Calculator */}
      <section className="space-y-5">
        <CostCalculatorBar />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Cost Table */}
          <div className="lg:col-span-7 bg-white border border-navy/15 p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-navy/10 pb-3">
              <h2 className="font-serif text-3xl text-navy">Monatliche Kostenaufstellung</h2>
              <span className="text-[11px] uppercase tracking-wider bg-sage/60 text-navy px-2.5 py-1 font-medium">
                Keine Doppelzählung
              </span>
            </div>

            <div className="divide-y divide-navy/10 text-sm tabular-nums">
              <div className="py-3 flex items-center justify-between">
                <div>
                  <span className="font-medium text-navy">Hauptmietzins (netto/inkl. USt)</span>
                  <span className="ml-2 text-[11px] bg-navy text-cream px-1.5 py-0.5 uppercase tracking-wider">
                    Fix
                  </span>
                </div>
                <span className="font-medium text-navy">{formatEuro(property.costs.netRent)}</span>
              </div>

              <div className="py-3 flex items-center justify-between">
                <div>
                  <span className="font-medium text-navy">Betriebskosten (BK)</span>
                  <span className="ml-2 text-[11px] bg-navy text-cream px-1.5 py-0.5 uppercase tracking-wider">
                    Fix
                  </span>
                </div>
                <span className="font-medium text-navy">
                  {formatEuro(property.costs.betriebskosten)}
                </span>
              </div>

              <div className="py-3 flex items-center justify-between bg-cream/40 px-2">
                <span className="font-semibold text-navy">
                  Vorschreibung Vermieter:in (Miete + BK)
                </span>
                <span className="font-semibold text-navy">{formatEuro(calc.rentWithBk)}</span>
              </div>

              <div className="py-3 flex items-center justify-between">
                <div>
                  <span className="font-medium text-navy">Heizung ({property.heatingSystem})</span>
                  {calc.heatingIncluded ? (
                    <span className="ml-2 text-[11px] bg-sage text-navy px-1.5 py-0.5 font-medium">
                      Bereits inkludiert
                    </span>
                  ) : (
                    <span className="ml-2 text-[11px] border border-bronze text-bronze px-1.5 py-0.5 uppercase tracking-wider">
                      Schätzwert
                    </span>
                  )}
                </div>
                <span className="font-medium text-navy">
                  {calc.heatingIncluded ? '€ 0 (inkl.)' : `+ ${formatEuro(calc.heatingAmount)}`}
                </span>
              </div>

              <div className="py-3 flex items-center justify-between">
                <div>
                  <span className="font-medium text-navy">Haushaltsstrom</span>
                  <span className="ml-2 text-[11px] border border-bronze text-bronze px-1.5 py-0.5 uppercase tracking-wider">
                    Schätzwert
                  </span>
                </div>
                <span className="font-medium text-navy">
                  + {formatEuro(calc.electricityAmount)}
                </span>
              </div>

              <div className="pt-4 flex items-baseline justify-between">
                <span className="text-sm font-semibold uppercase tracking-wider text-navy">
                  Geschätzte Gesamtkosten / Monat
                </span>
                <span className="font-serif text-4xl text-navy">
                  {formatEuro(calc.totalMonthly)}
                </span>
              </div>
            </div>

            <div className="border-t border-navy/10 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-navy/80">
              <div className="bg-cream/60 p-3">
                <span className="block text-navy/60">Kaution (einmalig)</span>
                <strong className="text-sm font-semibold text-navy tabular-nums">
                  {formatEuro(property.costs.deposit)}
                </strong>
              </div>
              <div className="bg-cream/60 p-3 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-bronze shrink-0" aria-hidden="true" />
                <span>{property.costs.commissionNote}</span>
              </div>
            </div>
          </div>

          {/* Description & Specs */}
          <div className="lg:col-span-5 bg-white border border-navy/15 p-6 space-y-5">
            <h2 className="font-serif text-3xl text-navy border-b border-navy/10 pb-3">
              Objektbeschreibung
            </h2>
            <p className="text-sm text-navy/85 leading-relaxed">{property.description}</p>

            <ul className="space-y-2 text-xs text-navy/85 border-t border-navy/10 pt-4">
              {property.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-bronze shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <dl className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs border-t border-navy/10 pt-4">
              <div>
                <dt className="text-navy/55">Verfügbar ab</dt>
                <dd className="font-medium text-navy">{formatDateAT(property.availableFrom)}</dd>
              </div>
              <div>
                <dt className="text-navy/55">Mietvertrag</dt>
                <dd className="font-medium text-navy">{property.contractType}</dd>
              </div>
              <div>
                <dt className="text-navy/55">Stockwerk</dt>
                <dd className="font-medium text-navy">{property.floor}</dd>
              </div>
              <div>
                <dt className="text-navy/55">Baujahr</dt>
                <dd className="font-medium text-navy tabular-nums">{property.yearBuilt}</dd>
              </div>
              <div>
                <dt className="text-navy/55">Energieausweis (HWB)</dt>
                <dd className="font-medium text-navy tabular-nums flex items-center gap-1">
                  <Zap className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                  Klasse {property.energyClass} ({property.hwbValue} kWh/m²a)
                </dd>
              </div>
              <div>
                <dt className="text-navy/55">Ablöse</dt>
                <dd className="font-medium text-navy">
                  {property.keineAbloese ? 'Keine Ablöse' : 'Nach Vereinbarung'}
                </dd>
              </div>
            </dl>

            {/* Feature Badges */}
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-navy/10">
              {property.einbaukueche && (
                <span className="px-2.5 py-1 bg-cream text-navy text-[11px]">Einbauküche</span>
              )}
              {property.balkon && (
                <span className="px-2.5 py-1 bg-cream text-navy text-[11px]">
                  Balkon / Terrasse ({property.balkonSqm} m²)
                </span>
              )}
              {property.lift && (
                <span className="px-2.5 py-1 bg-cream text-navy text-[11px]">Personenlift</span>
              )}
              {property.haustiereErlaubt && (
                <span className="px-2.5 py-1 bg-cream text-navy text-[11px]">
                  Haustiere erlaubt
                </span>
              )}
              {property.wgGeeignet && (
                <span className="px-2.5 py-1 bg-cream text-navy text-[11px]">WG-geeignet</span>
              )}
              {property.naheUBahn && (
                <span className="px-2.5 py-1 bg-cream text-navy text-[11px]">Nähe U-Bahn</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive SVG Floor Plan */}
      <section aria-label="Grundriss">
        <InteractiveFloorPlan floorPlan={property.floorPlan} propertyTitle={property.title} />
      </section>

      {/* Location Map */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-3xl text-navy">Lage &amp; Umgebung</h2>
          <span className="text-xs text-navy/70">{property.address}</span>
        </div>
        <PropertyMap properties={[property]} heightClass="h-[340px]" singleProperty />
      </section>

      {/* Viewing Calendar */}
      <section id="besichtigung-buchen">
        <ViewingCalendar property={property} />
      </section>
    </div>
  );
}
