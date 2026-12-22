import { Link } from 'react-router-dom';
import { MapPin, RotateCcw, SearchX } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FilterBar } from '../components/FilterBar';
import { CostCalculatorBar } from '../components/CostCalculatorBar';
import { PropertyCard } from '../components/PropertyCard';
import { DemoBadge } from '../components/DemoBadge';

export function CatalogPage() {
  const { filteredProperties, resetFilters } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-navy/12 pb-6">
        <div className="space-y-2">
          <span className="text-[11px] uppercase tracking-[0.18em] text-bronze font-semibold">
            Wohnungskatalog
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-navy">
            Mietwohnungen in Wien &amp; NÖ
          </h1>
        </div>
        <Link
          to="/karte"
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-navy/20 bg-white text-xs font-medium text-navy hover:border-navy transition-colors self-start sm:self-auto"
        >
          <MapPin className="h-4 w-4 text-bronze" aria-hidden="true" />
          <span>Synchronisierte Kartenansicht</span>
        </Link>
      </div>

      <DemoBadge />
      <CostCalculatorBar />
      <FilterBar />

      {filteredProperties.length === 0 ? (
        <div className="bg-white border border-navy/15 p-12 text-center space-y-4">
          <SearchX className="h-10 w-10 text-bronze mx-auto" aria-hidden="true" />
          <h2 className="font-serif text-3xl text-navy">
            Keine Wohnung entspricht diesen Kriterien
          </h2>
          <p className="text-sm text-navy/70 max-w-md mx-auto">
            Passen Sie Ihr Gesamtbudget, den Bezirk oder einzelne Ausstattungsfilter an, um
            wieder passende Objekte zu sehen.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy text-cream text-xs font-medium uppercase tracking-[0.14em] hover:bg-navy/90 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Alle Filter zurücksetzen
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((prop, idx) => (
            <PropertyCard key={prop.id} property={prop} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}
