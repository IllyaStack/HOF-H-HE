import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutGrid, MapPin, RotateCcw, SearchX } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculatePropertyCosts } from '../types/property';
import { imageUrl, photos } from '../data/images';
import { formatEuro } from '../utils/format';
import { FilterBar } from '../components/FilterBar';
import { CostCalculatorBar } from '../components/CostCalculatorBar';
import { PropertyMap } from '../components/PropertyMap';
import { DemoBadge } from '../components/DemoBadge';

export function MapPage() {
  const { filteredProperties, costPrefs, resetFilters } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(
    filteredProperties[0]?.id ?? null
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-navy/12 pb-5">
        <div className="space-y-1.5">
          <span className="text-[11px] uppercase tracking-[0.18em] text-bronze font-semibold">
            OpenStreetMap · Synchronisiert mit Katalog
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-navy">
            Interaktive Wohnungskarte
          </h1>
        </div>
        <Link
          to="/wohnungen"
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-navy/20 bg-white text-xs font-medium text-navy hover:border-navy transition-colors self-start sm:self-auto"
        >
          <LayoutGrid className="h-4 w-4 text-bronze" aria-hidden="true" />
          <span>Zur Katalogansicht</span>
        </Link>
      </div>

      <DemoBadge />
      <CostCalculatorBar compact />
      <FilterBar compact />

      {filteredProperties.length === 0 ? (
        <div className="bg-white border border-navy/15 p-12 text-center space-y-4">
          <SearchX className="h-10 w-10 text-bronze mx-auto" aria-hidden="true" />
          <h2 className="font-serif text-3xl text-navy">Keine Treffer auf der Karte</h2>
          <p className="text-sm text-navy/70 max-w-md mx-auto">
            Alle Filter sind mit dem Katalog synchronisiert. Setzen Sie Ihre Auswahl zurück, um
            wieder alle 12 Wohnungen anzuzeigen.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy text-cream text-xs font-medium uppercase tracking-[0.14em]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Filter zurücksetzen
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar List */}
          <div className="lg:col-span-5 space-y-3 lg:max-h-[620px] lg:overflow-y-auto lg:pr-1">
            {filteredProperties.map((prop) => {
              const calc = calculatePropertyCosts(prop, costPrefs);
              const isSelected = selectedId === prop.id;
              const cover = photos[prop.coverPhoto];
              return (
                <div
                  key={prop.id}
                  onClick={() => setSelectedId(prop.id)}
                  className={`border p-3.5 bg-white cursor-pointer transition-colors flex gap-3.5 ${
                    isSelected
                      ? 'border-bronze ring-1 ring-bronze'
                      : 'border-navy/15 hover:border-navy/40'
                  }`}
                >
                  <img
                    src={imageUrl(cover, 280, 210)}
                    alt={cover.alt}
                    className="w-24 h-20 object-cover shrink-0 bg-cream"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-bronze font-semibold uppercase tracking-wider">
                      <span>{prop.districtCode} {prop.districtName}</span>
                      <span className="tabular-nums text-navy font-semibold">
                        ca. {formatEuro(calc.totalMonthly)}
                      </span>
                    </div>
                    <h2 className="font-serif text-lg leading-snug text-navy truncate">
                      {prop.title}
                    </h2>
                    <p className="text-[11px] text-navy/65 flex items-center gap-1 truncate">
                      <MapPin className="h-3 w-3 shrink-0 text-bronze" aria-hidden="true" />
                      {prop.address}
                    </p>
                    <div className="flex items-center justify-between pt-1 text-[11px] text-navy/75">
                      <span className="tabular-nums">
                        {prop.rooms} Zi. · {prop.areaSqm} m²
                      </span>
                      <Link
                        to={`/wohnungen/${prop.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="font-medium text-navy underline decoration-bronze underline-offset-4 hover:text-bronze"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Map */}
          <div className="lg:col-span-7">
            <PropertyMap
              properties={filteredProperties}
              selectedId={selectedId}
              onSelectProperty={setSelectedId}
              heightClass="h-[460px] lg:h-[620px]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
