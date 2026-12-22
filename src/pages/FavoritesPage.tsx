import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Columns3 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PropertyCard } from '../components/PropertyCard';
import { DemoBadge } from '../components/DemoBadge';

export function FavoritesPage() {
  const { properties, favorites, compareIds } = useApp();
  const savedProperties = properties.filter((p) => favorites.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-navy/12 pb-6">
        <div className="space-y-2">
          <span className="text-[11px] uppercase tracking-[0.18em] text-bronze font-semibold">
            Lokal gespeichert (localStorage)
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-navy">
            Ihre Favoriten ({savedProperties.length})
          </h1>
        </div>
        <Link
          to="/vergleich"
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-navy/20 bg-white text-xs font-medium text-navy hover:border-navy transition-colors self-start sm:self-auto"
        >
          <Columns3 className="h-4 w-4 text-bronze" aria-hidden="true" />
          <span>Zum Vergleich ({compareIds.length}/3)</span>
        </Link>
      </div>

      <DemoBadge />

      {savedProperties.length === 0 ? (
        <div className="bg-white border border-navy/15 p-12 text-center space-y-4">
          <Bookmark className="h-10 w-10 text-bronze mx-auto" aria-hidden="true" />
          <h2 className="font-serif text-3xl text-navy">Noch keine Wohnungen gemerkt</h2>
          <p className="text-sm text-navy/70 max-w-md mx-auto">
            Speichern Sie interessante Mietwohnungen mit dem Lesezeichen-Symbol, um sie später
            wiederzufinden oder direkt zu vergleichen.
          </p>
          <Link
            to="/wohnungen"
            className="inline-flex items-center gap-2 px-5 py-3 bg-navy text-cream text-xs font-medium uppercase tracking-[0.14em]"
          >
            <span>Wohnungen entdecken</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedProperties.map((prop, idx) => (
            <PropertyCard key={prop.id} property={prop} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}
