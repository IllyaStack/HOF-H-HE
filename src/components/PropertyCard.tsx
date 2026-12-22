import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Check, Columns3, MapPin, Train } from 'lucide-react';
import { motion } from 'framer-motion';
import { imageSrcSet, imageUrl, photos } from '../data/images';
import { calculatePropertyCosts, type Property } from '../types/property';
import { useApp } from '../context/AppContext';
import { formatDateShortAT, formatEuro } from '../utils/format';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const { costPrefs, isFavorite, toggleFavorite, isCompared, toggleCompare } = useApp();
  const [limitNotice, setLimitNotice] = useState(false);

  const calc = calculatePropertyCosts(property, costPrefs);
  const cover = photos[property.coverPhoto];
  const fav = isFavorite(property.id);
  const compared = isCompared(property.id);

  const handleCompare = () => {
    const res = toggleCompare(property.id);
    if (res.limitReached) {
      setLimitNotice(true);
      setTimeout(() => setLimitNotice(false), 2500);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
      className="group bg-white border border-navy/12 flex flex-col justify-between transition-colors hover:border-navy/35"
    >
      <div>
        {/* Image Frame */}
        <div className="relative aspect-[16/10] overflow-hidden bg-cream">
          <Link to={`/wohnungen/${property.slug}`} className="block h-full w-full">
            <img
              src={imageUrl(cover, 900, 563)}
              srcSet={imageSrcSet(cover, [480, 800, 1200], 1.6)}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              alt={cover.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Top Left District Badge */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="bg-navy/92 text-cream px-2.5 py-1 text-[11px] font-medium tracking-wider uppercase">
              {property.districtCode} {property.districtName}
            </span>
            {property.costs.heatingIncluded && (
              <span className="bg-sage text-navy px-2.5 py-1 text-[11px] font-medium">
                Heizung inkl.
              </span>
            )}
          </div>

          {/* Top Right Action Buttons */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleFavorite(property.id)}
              aria-label={fav ? 'Aus Favoriten entfernen' : 'Zu Favoriten hinzufügen'}
              aria-pressed={fav}
              className={`p-2 border transition-colors ${
                fav
                  ? 'bg-navy text-cream border-navy'
                  : 'bg-white/92 text-navy border-navy/15 hover:bg-white'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleCompare}
              aria-label={compared ? 'Aus Vergleich entfernen' : 'Zum Vergleich hinzufügen'}
              aria-pressed={compared}
              className={`p-2 border transition-colors ${
                compared
                  ? 'bg-bronze text-white border-bronze'
                  : 'bg-white/92 text-navy border-navy/15 hover:bg-white'
              }`}
            >
              {compared ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Columns3 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {limitNotice && (
            <div
              role="status"
              className="absolute bottom-3 left-3 right-3 bg-navy text-cream text-xs px-3 py-2 border border-bronze"
            >
              Maximal 3 Wohnungen gleichzeitig vergleichbar.
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-navy/60">
              <span>{property.buildingType} · {property.contractType}</span>
              <span className="tabular-nums">Ab {formatDateShortAT(property.availableFrom)}</span>
            </div>
            <h3 className="font-serif text-2xl leading-tight text-navy">
              <Link
                to={`/wohnungen/${property.slug}`}
                className="hover:text-bronze transition-colors"
              >
                {property.title}
              </Link>
            </h3>
            <p className="text-xs text-navy/70 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-bronze shrink-0" aria-hidden="true" />
              <span>{property.address}</span>
            </p>
          </div>

          {/* Transparent Cost Box */}
          <div className="border-t border-b border-navy/10 py-3.5 space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-navy/75">
                Gesamtkosten ca.
              </span>
              <div className="text-right">
                <span className="font-serif text-3xl text-navy tabular-nums">
                  {formatEuro(calc.totalMonthly)}
                </span>
                <span className="text-xs text-navy/65"> / Monat</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-navy/75 tabular-nums">
              <div>
                <span className="block text-navy/50">Miete + BK</span>
                <span className="font-medium text-navy">{formatEuro(calc.rentWithBk)}</span>
              </div>
              <div>
                <span className="block text-navy/50">
                  Heizung {calc.heatingIncluded ? '' : '(ca.)'}
                </span>
                <span className="font-medium text-navy">
                  {calc.heatingIncluded ? 'inkludiert' : formatEuro(calc.heatingAmount)}
                </span>
              </div>
              <div>
                <span className="block text-navy/50">Strom (ca.)</span>
                <span className="font-medium text-navy">{formatEuro(calc.electricityAmount)}</span>
              </div>
            </div>
          </div>

          {/* Specs */}
          <div className="flex flex-wrap items-center justify-between gap-y-2 text-xs text-navy/80">
            <div className="flex items-center gap-3 tabular-nums">
              <span>
                <strong className="font-medium text-navy">{property.rooms}</strong> Zimmer
              </span>
              <span className="text-navy/30">·</span>
              <span>
                <strong className="font-medium text-navy">{property.areaSqm}</strong> m²
              </span>
              {property.balkon && property.balkonSqm && (
                <>
                  <span className="text-navy/30">·</span>
                  <span>{property.balkonSqm} m² Freifläche</span>
                </>
              )}
            </div>
          </div>

          <p className="text-[11px] text-navy/60 flex items-center gap-1.5">
            <Train className="h-3.5 w-3.5 text-bronze shrink-0" aria-hidden="true" />
            <span className="truncate">{property.transitInfo}</span>
          </p>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="px-5 pb-5 pt-1 flex items-center justify-between gap-3">
        <Link
          to={`/wohnungen/${property.slug}`}
          className="flex-1 text-center py-2.5 px-4 bg-navy text-cream text-xs font-medium tracking-wide hover:bg-navy/90 transition-colors"
        >
          Details &amp; Grundriss
        </Link>
        <Link
          to={`/besichtigung/${property.slug}`}
          className="py-2.5 px-3.5 border border-navy/20 text-xs font-medium text-navy hover:border-navy transition-colors"
        >
          Besichtigen
        </Link>
      </div>
    </motion.article>
  );
}
