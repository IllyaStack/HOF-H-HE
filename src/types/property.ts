import type { PhotoKey } from '../data/images';

export type Region = 'Wien' | 'Niederösterreich';

export interface FloorPlanRoom {
  id: string;
  name: string;
  areaSqm: number;
  x: number;
  y: number;
  width: number;
  height: number;
  photoKey: PhotoKey;
  description: string;
  floorMaterial?: string;
}

export interface PropertyFloorPlan {
  viewBox: string;
  orientation: string;
  scaleLabel: string;
  rooms: FloorPlanRoom[];
}

export interface PropertyCosts {
  /** Hauptmietzins netto (€) */
  netRent: number;
  /** Betriebskosten inkl. USt (€) */
  betriebskosten: number;
  /** Miete inkl. Betriebskosten (€) — ohne Heizung/Strom, außer inkludiert */
  rentWithBk: number;
  /** Ist Heizung bereits in rentWithBk inkludiert? */
  heatingIncluded: boolean;
  /** Realistischer Schätzwert für Heizung (€/Monat), 0 wenn inkludiert */
  estimatedHeating: number;
  /** Ist Strom bereits in rentWithBk inkludiert? */
  electricityIncluded: boolean;
  /** Realistischer Schätzwert für Strom (€/Monat), 0 wenn inkludiert */
  estimatedElectricity: number;
  /** Kaution (€) */
  deposit: number;
  /** Hinweis zur Provision (AT: Bestellerprinzip) */
  commissionNote: string;
}

export interface ViewingSlot {
  date: string; // YYYY-MM-DD
  times: string[];
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  region: Region;
  districtCode: string; // e.g. '1070', '2340'
  districtName: string; // e.g. 'Neubau', 'Mödling'
  address: string;
  coordinates: [number, number];
  rooms: number;
  areaSqm: number;
  floor: string;
  buildingType: 'Altbau' | 'Neubau' | 'Dachgeschoss' | 'Gartenwohnung';
  yearBuilt: number;
  availableFrom: string; // YYYY-MM-DD
  contractType: 'Unbefristet' | 'Befristet (5 Jahre)' | 'Befristet (3 Jahre)';
  isUnbefristet: boolean;
  keineAbloese: boolean;
  einbaukueche: boolean;
  balkon: boolean;
  balkonSqm?: number;
  lift: boolean;
  haustiereErlaubt: boolean;
  wgGeeignet: boolean;
  naheUBahn: boolean;
  transitInfo: string;
  energyClass: string;
  hwbValue: number; // kWh/m²a
  heatingSystem: string;
  costs: PropertyCosts;
  coverPhoto: PhotoKey;
  galleryPhotos: PhotoKey[];
  description: string;
  highlights: string[];
  floorPlan: PropertyFloorPlan;
  viewingSlots: ViewingSlot[];
  featured?: boolean;
}

export interface CostPreferences {
  useCustomEstimates: boolean;
  customHeating: number;
  customElectricity: number;
}

export interface CalculatedMonthlyCosts {
  rentWithBk: number;
  heatingAmount: number;
  heatingIsEstimated: boolean;
  heatingIncluded: boolean;
  electricityAmount: number;
  electricityIsEstimated: boolean;
  electricityIncluded: boolean;
  totalMonthly: number;
}

export function calculatePropertyCosts(
  property: Property,
  prefs: CostPreferences
): CalculatedMonthlyCosts {
  const { costs } = property;

  const heatingAmount = costs.heatingIncluded
    ? 0
    : prefs.useCustomEstimates
      ? prefs.customHeating
      : costs.estimatedHeating;

  const electricityAmount = costs.electricityIncluded
    ? 0
    : prefs.useCustomEstimates
      ? prefs.customElectricity
      : costs.estimatedElectricity;

  return {
    rentWithBk: costs.rentWithBk,
    heatingAmount,
    heatingIsEstimated: !costs.heatingIncluded,
    heatingIncluded: costs.heatingIncluded,
    electricityAmount,
    electricityIsEstimated: !costs.electricityIncluded,
    electricityIncluded: costs.electricityIncluded,
    totalMonthly: costs.rentWithBk + heatingAmount + electricityAmount,
  };
}

export interface PropertyFilters {
  district: string; // 'alle' or districtCode/name
  maxTotalCost: number; // e.g. 3000
  minRooms: number; // 0 = alle
  minArea: number; // 0 = alle
  moveInDate: string; // '' = egal, else YYYY-MM-DD
  einbaukueche: boolean;
  unbefristet: boolean;
  keineAbloese: boolean;
  balkon: boolean;
  lift: boolean;
  haustiereErlaubt: boolean;
  wgGeeignet: boolean;
  naheUBahn: boolean;
}

export type SortOption =
  | 'total_asc'
  | 'total_desc'
  | 'area_desc'
  | 'rooms_desc'
  | 'available_asc';

export interface BookingRecord {
  id: string;
  propertyId: string;
  propertyTitle: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  createdAt: string;
}

export const DEFAULT_FILTERS: PropertyFilters = {
  district: 'alle',
  maxTotalCost: 3000,
  minRooms: 0,
  minArea: 0,
  moveInDate: '',
  einbaukueche: false,
  unbefristet: false,
  keineAbloese: false,
  balkon: false,
  lift: false,
  haustiereErlaubt: false,
  wgGeeignet: false,
  naheUBahn: false,
};

export const DEFAULT_COST_PREFS: CostPreferences = {
  useCustomEstimates: false,
  customHeating: 65,
  customElectricity: 35,
};
