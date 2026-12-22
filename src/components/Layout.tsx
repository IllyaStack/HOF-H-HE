import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Bookmark, Calendar, Columns3, MapPin, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Layout({ children }: { children: ReactNode }) {
  const { favorites, compareIds, bookings } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors duration-150 ${
      isActive
        ? 'text-navy font-medium underline underline-offset-8 decoration-bronze decoration-2'
        : 'text-navy/75 hover:text-navy'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-cream text-navy">
      {/* Top Demo Strip */}
      <div className="bg-navy text-cream/90 text-[11px] tracking-wide py-1.5 px-4 text-center border-b border-bronze/30">
        <span>
          HOF &amp; HÖHE — Architektur- &amp; Mietplattform-Demo für Wien und Niederösterreich · Alle
          Inserate sind fiktive Demonstrationsdaten
        </span>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-navy/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-baseline gap-2.5 group focus-visible:outline-none"
            aria-label="HOF & HÖHE Startseite"
          >
            <span className="font-serif text-2xl sm:text-[26px] tracking-tight text-navy">
              HOF &amp; HÖHE
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.2em] text-bronze font-medium">
              Wien · NÖ
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Hauptnavigation">
            <NavLink to="/wohnungen" className={navLinkClass}>
              Wohnungen
            </NavLink>
            <NavLink to="/karte" className={navLinkClass}>
              Karte
            </NavLink>
            <NavLink to="/besichtigung" className={navLinkClass}>
              Besichtigung
            </NavLink>
            <NavLink to="/fuer-eigentuemer" className={navLinkClass}>
              Für Eigentümer
            </NavLink>
          </nav>

          {/* Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/vergleich"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-navy/15 bg-white hover:border-navy/40 transition-colors"
              aria-label={`Wohnungsvergleich (${compareIds.length} ausgewählt)`}
            >
              <Columns3 className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
              <span className="hidden sm:inline">Vergleich</span>
              <span className="tabular-nums bg-navy text-cream px-1.5 py-0.5 text-[10px] leading-none">
                {compareIds.length}/3
              </span>
            </Link>

            <Link
              to="/favoriten"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-navy/15 bg-white hover:border-navy/40 transition-colors"
              aria-label={`Favoriten (${favorites.length} gespeichert)`}
            >
              <Bookmark className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
              <span className="hidden sm:inline">Favoriten</span>
              <span className="tabular-nums bg-sage text-navy px-1.5 py-0.5 text-[10px] leading-none font-semibold">
                {favorites.length}
              </span>
            </Link>

            <Link
              to="/besichtigung"
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-navy text-cream hover:bg-navy/90 transition-colors"
            >
              <Calendar className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
              <span>Termine{bookings.length > 0 ? ` (${bookings.length})` : ''}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden p-2 border border-navy/15 bg-white text-navy"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-navy/12 bg-cream px-4 py-5 space-y-3"
          >
            <NavLink
              to="/"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium border-b border-navy/10"
            >
              Startseite
            </NavLink>
            <NavLink
              to="/wohnungen"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium border-b border-navy/10"
            >
              Wohnungen entdecken
            </NavLink>
            <NavLink
              to="/karte"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 py-2 text-base font-medium border-b border-navy/10"
            >
              <MapPin className="h-4 w-4 text-bronze" /> Interaktive Karte
            </NavLink>
            <NavLink
              to="/besichtigung"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium border-b border-navy/10"
            >
              Besichtigung buchen
            </NavLink>
            <NavLink
              to="/fuer-eigentuemer"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium"
            >
              Für Eigentümer
            </NavLink>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Editorial Footer */}
      <footer className="bg-navy text-cream border-t border-bronze/30 mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-cream/15">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl text-cream">HOF &amp; HÖHE</span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-bronze">
                  Wien · Niederösterreich
                </span>
              </div>
              <p className="text-sm text-cream/75 leading-relaxed max-w-md">
                Ausgewählte Mietwohnungen mit klaren Gesamtkosten, maßstabsgetreuen Grundrissen
                und direkter Besichtigungsbuchung — ohne versteckte Nebenkosten.
              </p>
              <p className="text-xs text-sage/90 border-l-2 border-bronze pl-3 py-0.5">
                Hinweis: Diese Website ist ein nicht-kommerzielles Demonstrationsprojekt mit
                fiktiven Objekten und lokalen Browser-Daten.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="font-sans text-xs uppercase tracking-[0.18em] text-bronze font-semibold">
                Suche &amp; Werkzeuge
              </h2>
              <ul className="space-y-2 text-sm text-cream/80">
                <li>
                  <Link to="/wohnungen" className="hover:text-cream transition-colors">
                    Wohnungskatalog (12 Objekte)
                  </Link>
                </li>
                <li>
                  <Link to="/karte" className="hover:text-cream transition-colors">
                    Interaktive Karte (Wien &amp; NÖ)
                  </Link>
                </li>
                <li>
                  <Link to="/vergleich" className="hover:text-cream transition-colors">
                    Wohnungsvergleich
                  </Link>
                </li>
                <li>
                  <Link to="/favoriten" className="hover:text-cream transition-colors">
                    Gespeicherte Favoriten
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h2 className="font-sans text-xs uppercase tracking-[0.18em] text-bronze font-semibold">
                Service &amp; Vermietung
              </h2>
              <ul className="space-y-2 text-sm text-cream/80">
                <li>
                  <Link to="/besichtigung" className="hover:text-cream transition-colors">
                    Besichtigung online buchen
                  </Link>
                </li>
                <li>
                  <Link to="/fuer-eigentuemer" className="hover:text-cream transition-colors">
                    Für Eigentümer:innen
                  </Link>
                </li>
                <li className="text-xs text-cream/55 pt-2">
                  Bestellerprinzip seit 07/2023: Alle gezeigten Wohnungen sind für Mieter:innen
                  provisionsfrei.
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-cream/55">
            <span>© 2026 HOF &amp; HÖHE Demo · Wien &amp; Niederösterreich</span>
            <span>Kartenmaterial: © OpenStreetMap-Mitwirkende · Fotos: Unsplash</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
