import type { PhotoKey } from './images';

export interface DistrictSpotlight {
  code: string;
  name: string;
  region: 'Wien' | 'Niederösterreich';
  tagline: string;
  description: string;
  avgRentSqm: string;
  transit: string;
  photo: PhotoKey;
}

export const POPULAR_DISTRICTS: DistrictSpotlight[] = [
  {
    code: '1070',
    name: 'Neubau',
    region: 'Wien',
    tagline: 'Gründerzeit, Ateliers & kleine Höfe',
    description:
      'Dichte Bausubstanz aus der Jahrhundertwende, unabhängige Läden und ruhige Seitenstraßen zwischen Spittelberg und Neubaugasse.',
    avgRentSqm: 'ca. € 16,80 / m²',
    transit: 'U3 Neubaugasse · U2 Volkstheater',
    photo: 'wohnAltbauAusblick',
  },
  {
    code: '1020',
    name: 'Leopoldstadt',
    region: 'Wien',
    tagline: 'Karmelitermarkt & Augarten',
    description:
      'Zwischen Donaukanal und Prater verbindet der 2. Bezirk klassische Zinshäuser mit modernen Stadtquartieren und viel Grünraum.',
    avgRentSqm: 'ca. € 15,20 / m²',
    transit: 'U2 Taborstraße · U1 Praterstern',
    photo: 'fassadeZiegel',
  },
  {
    code: '1040',
    name: 'Wieden',
    region: 'Wien',
    tagline: 'Botschaftsviertel & Belvedere',
    description:
      'Herrschaftliche Eckhäuser rund um die Argentinierstraße, kurze Wege zum Hauptbahnhof und direkter Zugang zum Schlossgarten.',
    avgRentSqm: 'ca. € 16,10 / m²',
    transit: 'U1 Taubstummengasse · Hauptbahnhof',
    photo: 'wienBelvedere',
  },
  {
    code: '2340',
    name: 'Mödling',
    region: 'Niederösterreich',
    tagline: 'Weinbau, Altstadt & 18 Min. nach Wien',
    description:
      'Historische Kleinstadt am Rand des Wienerwalds mit dichtem S-Bahn- und REX-Takt in die Wiener Innenstadt.',
    avgRentSqm: 'ca. € 12,90 / m²',
    transit: 'REX & S-Bahn Mödling (18 Min. Wien Hbf)',
    photo: 'hausWeiss',
  },
];
