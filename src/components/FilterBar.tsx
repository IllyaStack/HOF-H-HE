import { RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { PropertyFilters, SortOption } from '../types/property';
import { formatEuro } from '../utils/format';

const DISTRICT_OPTIONS = [
  { value: 'alle', label: 'Alle Bezirke (Wien & NÖ)' },
  { value: 'Wien', label: 'Ganz Wien' },
  { value: 'Niederösterreich', label: 'Ganz Niederösterreich' },
  { value: '1010', label: '1010 Innere Stadt' },
  { value: '1020', label: '1020 Leopoldstadt' },
  { value: '1040', label: '1040 Wieden' },
  { value: '1060', label: '1060 Mariahilf' },
  { value: '1070', label: '1070 Neubau' },
  { value: '1080', label: '1080 Josefstadt' },
  { value: '1090', label: '1090 Alsergrund' },
  { value: '1130', label: '1130 Hietzing' },
  { value: '1190', label: '1190 Döbling' },
  { value: '2340', label: '2340 Mödling (NÖ)' },
  { value: '2500', label: '2500 Baden (NÖ)' },
  { value: '3400', label: '3400 Klosterneuburg (NÖ)' },
];

type BooleanFilterKey = {
  [K in keyof PropertyFilters]: PropertyFilters[K] extends boolean ? K : never;
}[keyof PropertyFilters];

const FEATURE_TOGGLES: { key: BooleanFilterKey; label: string }[] = [
  { key: 'einbaukueche', label: 'Einbauküche' },
  { key: 'unbefristet', label: 'Unbefristet' },
  { key: 'keineAbloese', label: 'Keine Ablöse' },
  { key: 'balkon', label: 'Balkon / Terrasse' },
  { key: 'lift', label: 'Lift' },
  { key: 'haustiereErlaubt', label: 'Haustiere erlaubt' },
  { key: 'wgGeeignet', label: 'WG-geeignet' },
  { key: 'naheUBahn', label: 'Nähe zur U-Bahn' },
];

interface FilterBarProps {
  compact?: boolean;
}

export function FilterBar({ compact = false }: FilterBarProps) {
  const {
    filters,
    updateFilter,
    resetFilters,
    activeFilterCount,
    sortBy,
    setSortBy,
    filteredProperties,
  } = useApp();

  return (
    <section
      aria-label="Suchfilter und Sortierung"
      className="bg-white border border-navy/15 p-4 sm:p-6 space-y-5"
    >
      {/* Top Row: Primary Numeric & Select Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Bezirk */}
        <div>
          <label
            htmlFor="filter-district"
            className="block text-[11px] uppercase tracking-[0.14em] text-navy/65 font-medium mb-1.5"
          >
            Bezirk / Region
          </label>
          <select
            id="filter-district"
            value={filters.district}
            onChange={(e) => updateFilter('district', e.target.value)}
            className="w-full border border-navy/20 bg-cream/40 px-3 py-2 text-sm text-navy"
          >
            {DISTRICT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Max. Gesamtbudget */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="filter-budget"
              className="text-[11px] uppercase tracking-[0.14em] text-navy/65 font-medium"
            >
              Max. Gesamtbudget
            </label>
            <span className="text-xs font-semibold tabular-nums text-navy">
              {filters.maxTotalCost >= 3000 ? 'Alle' : `bis ${formatEuro(filters.maxTotalCost)}`}
            </span>
          </div>
          <input
            id="filter-budget"
            type="range"
            min={700}
            max={3000}
            step={50}
            value={filters.maxTotalCost}
            onChange={(e) => updateFilter('maxTotalCost', Number(e.target.value))}
            className="w-full accent-navy mt-2 cursor-pointer"
          />
        </div>

        {/* Zimmer */}
        <div>
          <label
            htmlFor="filter-rooms"
            className="block text-[11px] uppercase tracking-[0.14em] text-navy/65 font-medium mb-1.5"
          >
            Zimmer
          </label>
          <select
            id="filter-rooms"
            value={filters.minRooms}
            onChange={(e) => updateFilter('minRooms', Number(e.target.value))}
            className="w-full border border-navy/20 bg-cream/40 px-3 py-2 text-sm text-navy"
          >
            <option value={0}>Alle</option>
            <option value={1}>ab 1 Zimmer</option>
            <option value={2}>ab 2 Zimmer</option>
            <option value={3}>ab 3 Zimmer</option>
            <option value={4}>ab 4 Zimmer</option>
          </select>
        </div>

        {/* Wohnfläche */}
        <div>
          <label
            htmlFor="filter-area"
            className="block text-[11px] uppercase tracking-[0.14em] text-navy/65 font-medium mb-1.5"
          >
            Wohnfläche
          </label>
          <select
            id="filter-area"
            value={filters.minArea}
            onChange={(e) => updateFilter('minArea', Number(e.target.value))}
            className="w-full border border-navy/20 bg-cream/40 px-3 py-2 text-sm text-navy"
          >
            <option value={0}>Alle Größen</option>
            <option value={35}>ab 35 m²</option>
            <option value={55}>ab 55 m²</option>
            <option value={75}>ab 75 m²</option>
            <option value={95}>ab 95 m²</option>
          </select>
        </div>

        {/* Einzugsdatum */}
        <div>
          <label
            htmlFor="filter-movein"
            className="block text-[11px] uppercase tracking-[0.14em] text-navy/65 font-medium mb-1.5"
          >
            Einzug bis spätestens
          </label>
          <input
            id="filter-movein"
            type="date"
            value={filters.moveInDate}
            onChange={(e) => updateFilter('moveInDate', e.target.value)}
            className="w-full border border-navy/20 bg-cream/40 px-3 py-1.5 text-sm text-navy"
          />
        </div>

        {/* Sortierung */}
        <div>
          <label
            htmlFor="filter-sort"
            className="block text-[11px] uppercase tracking-[0.14em] text-navy/65 font-medium mb-1.5"
          >
            Sortierung
          </label>
          <select
            id="filter-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="w-full border border-navy/20 bg-cream/40 px-3 py-2 text-sm text-navy"
          >
            <option value="total_asc">Gesamtkosten aufsteigend</option>
            <option value="total_desc">Gesamtkosten absteigend</option>
            <option value="area_desc">Größte Wohnfläche zuerst</option>
            <option value="rooms_desc">Meiste Zimmer zuerst</option>
            <option value="available_asc">Frühestes Einzugsdatum</option>
          </select>
        </div>
      </div>

      {/* Feature Toggles */}
      <div className="pt-3 border-t border-navy/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Ausstattungs- und Vertragsfilter">
          {FEATURE_TOGGLES.map((feat) => {
            const active = filters[feat.key];
            return (
              <button
                key={feat.key}
                type="button"
                aria-pressed={active}
                onClick={() => updateFilter(feat.key, !active)}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-navy text-cream border-navy'
                    : 'bg-cream/50 text-navy border-navy/15 hover:border-navy/40'
                }`}
              >
                {feat.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 ml-auto">
          {!compact && (
            <span className="text-xs text-navy/70 tabular-nums">
              <strong className="font-semibold text-navy">{filteredProperties.length}</strong>{' '}
              {filteredProperties.length === 1 ? 'Wohnung' : 'Wohnungen'} gefunden
            </span>
          )}
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-bronze text-navy hover:bg-bronze hover:text-white transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Filter zurücksetzen ({activeFilterCount})
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
