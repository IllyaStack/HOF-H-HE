import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { PROPERTIES } from '../data/properties';
import {
  calculatePropertyCosts,
  DEFAULT_COST_PREFS,
  DEFAULT_FILTERS,
  type BookingRecord,
  type CostPreferences,
  type Property,
  type PropertyFilters,
  type SortOption,
} from '../types/property';

const STORAGE_KEYS = {
  favorites: 'hh_favorites_v1',
  compare: 'hh_compare_v1',
  bookings: 'hh_bookings_v1',
  costs: 'hh_cost_prefs_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

interface AppContextValue {
  properties: Property[];
  filteredProperties: Property[];
  filters: PropertyFilters;
  setFilters: React.Dispatch<React.SetStateAction<PropertyFilters>>;
  updateFilter: <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => void;
  resetFilters: () => void;
  activeFilterCount: number;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  costPrefs: CostPreferences;
  setCostPrefs: React.Dispatch<React.SetStateAction<CostPreferences>>;
  resetCostPrefs: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  compareIds: string[];
  toggleCompare: (id: string) => { added: boolean; limitReached: boolean };
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  isCompared: (id: string) => boolean;
  bookings: BookingRecord[];
  addBooking: (booking: Omit<BookingRecord, 'id' | 'createdAt'>) => BookingRecord;
  cancelBooking: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favorites, ['hh-1070-lindengasse', 'hh-1020-karmeliter'])
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.compare, ['hh-1020-karmeliter', 'hh-1090-serviten'])
  );
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    readStorage<BookingRecord[]>(STORAGE_KEYS.bookings, [])
  );
  const [costPrefs, setCostPrefs] = useState<CostPreferences>(() =>
    readStorage<CostPreferences>(STORAGE_KEYS.costs, DEFAULT_COST_PREFS)
  );
  const [filters, setFilters] = useState<PropertyFilters>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>('total_asc');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      /* ignore */
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
    } catch {
      /* ignore */
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      /* ignore */
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.costs, JSON.stringify(costPrefs));
    } catch {
      /* ignore */
    }
  }, [costPrefs]);

  const updateFilter = <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const resetCostPrefs = () => setCostPrefs(DEFAULT_COST_PREFS);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.district !== 'alle') count++;
    if (filters.maxTotalCost < DEFAULT_FILTERS.maxTotalCost) count++;
    if (filters.minRooms > 0) count++;
    if (filters.minArea > 0) count++;
    if (filters.moveInDate !== '') count++;
    if (filters.einbaukueche) count++;
    if (filters.unbefristet) count++;
    if (filters.keineAbloese) count++;
    if (filters.balkon) count++;
    if (filters.lift) count++;
    if (filters.haustiereErlaubt) count++;
    if (filters.wgGeeignet) count++;
    if (filters.naheUBahn) count++;
    return count;
  }, [filters]);

  const filteredProperties = useMemo(() => {
    const list = PROPERTIES.filter((p) => {
      if (filters.district !== 'alle') {
        if (filters.district === 'Wien' || filters.district === 'Niederösterreich') {
          if (p.region !== filters.district) return false;
        } else if (p.districtCode !== filters.district) {
          return false;
        }
      }

      const calc = calculatePropertyCosts(p, costPrefs);
      if (calc.totalMonthly > filters.maxTotalCost) return false;

      if (filters.minRooms > 0 && p.rooms < filters.minRooms) return false;
      if (filters.minArea > 0 && p.areaSqm < filters.minArea) return false;

      if (filters.moveInDate && p.availableFrom > filters.moveInDate) return false;

      if (filters.einbaukueche && !p.einbaukueche) return false;
      if (filters.unbefristet && !p.isUnbefristet) return false;
      if (filters.keineAbloese && !p.keineAbloese) return false;
      if (filters.balkon && !p.balkon) return false;
      if (filters.lift && !p.lift) return false;
      if (filters.haustiereErlaubt && !p.haustiereErlaubt) return false;
      if (filters.wgGeeignet && !p.wgGeeignet) return false;
      if (filters.naheUBahn && !p.naheUBahn) return false;

      return true;
    });

    return [...list].sort((a, b) => {
      const ca = calculatePropertyCosts(a, costPrefs).totalMonthly;
      const cb = calculatePropertyCosts(b, costPrefs).totalMonthly;
      switch (sortBy) {
        case 'total_asc':
          return ca - cb;
        case 'total_desc':
          return cb - ca;
        case 'area_desc':
          return b.areaSqm - a.areaSqm;
        case 'rooms_desc':
          return b.rooms - a.rooms || b.areaSqm - a.areaSqm;
        case 'available_asc':
          return a.availableFrom.localeCompare(b.availableFrom);
      }
    });
  }, [filters, sortBy, costPrefs]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isFavorite = (id: string) => favorites.includes(id);

  const toggleCompare = (id: string): { added: boolean; limitReached: boolean } => {
    if (compareIds.includes(id)) {
      setCompareIds((prev) => prev.filter((item) => item !== id));
      return { added: false, limitReached: false };
    }
    if (compareIds.length >= 3) {
      return { added: false, limitReached: true };
    }
    setCompareIds((prev) => [...prev, id]);
    return { added: true, limitReached: false };
  };

  const removeFromCompare = (id: string) => {
    setCompareIds((prev) => prev.filter((item) => item !== id));
  };

  const clearCompare = () => setCompareIds([]);

  const isCompared = (id: string) => compareIds.includes(id);

  const addBooking = (booking: Omit<BookingRecord, 'id' | 'createdAt'>): BookingRecord => {
    const newRecord: BookingRecord = {
      ...booking,
      id: `bk-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const cancelBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        properties: PROPERTIES,
        filteredProperties,
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        activeFilterCount,
        sortBy,
        setSortBy,
        costPrefs,
        setCostPrefs,
        resetCostPrefs,
        favorites,
        toggleFavorite,
        isFavorite,
        compareIds,
        toggleCompare,
        removeFromCompare,
        clearCompare,
        isCompared,
        bookings,
        addBooking,
        cancelBooking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
