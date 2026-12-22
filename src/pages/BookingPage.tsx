import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, MapPin, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculatePropertyCosts } from '../types/property';
import { imageUrl, photos } from '../data/images';
import { formatDateAT, formatEuro } from '../utils/format';
import { ViewingCalendar } from '../components/ViewingCalendar';
import { DemoBadge } from '../components/DemoBadge';

export function BookingPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { properties, costPrefs, bookings, cancelBooking } = useApp();

  const initial = properties.find((p) => p.slug === slug) ?? properties[0];
  const [selectedId, setSelectedId] = useState(initial.id);

  const selectedProperty =
    properties.find((p) => p.id === selectedId) ?? properties[0];
  const calc = calculatePropertyCosts(selectedProperty, costPrefs);
  const cover = photos[selectedProperty.coverPhoto];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="space-y-2 border-b border-navy/12 pb-6">
        <span className="text-[11px] uppercase tracking-[0.18em] text-bronze font-semibold">
          Terminvereinbarung
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-navy">
          Besichtigung online buchen
        </h1>
      </div>

      <DemoBadge />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-navy/15 p-5 space-y-4">
            <label
              htmlFor="booking-property-select"
              className="block text-xs uppercase tracking-[0.14em] text-navy/70 font-semibold"
            >
              Wohnung auswählen
            </label>
            <select
              id="booking-property-select"
              value={selectedProperty.id}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full border border-navy/20 bg-cream/40 px-3 py-2.5 text-sm text-navy"
            >
              {properties.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.districtCode} · {p.title}
                </option>
              ))}
            </select>

            <div className="border-t border-navy/10 pt-4 space-y-3">
              <img
                src={imageUrl(cover, 640, 400)}
                alt={cover.alt}
                className="w-full aspect-[16/10] object-cover"
              />
              <h2 className="font-serif text-2xl text-navy leading-snug">
                {selectedProperty.title}
              </h2>
              <p className="text-xs text-navy/70 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-bronze shrink-0" aria-hidden="true" />
                {selectedProperty.address}
              </p>
              <div className="flex items-baseline justify-between text-xs pt-1 border-t border-navy/10">
                <span className="tabular-nums text-navy/75">
                  {selectedProperty.rooms} Zi. · {selectedProperty.areaSqm} m²
                </span>
                <span className="font-semibold text-navy tabular-nums">
                  ca. {formatEuro(calc.totalMonthly)} / Mo.
                </span>
              </div>
              <Link
                to={`/wohnungen/${selectedProperty.slug}`}
                className="block text-center py-2 border border-navy/20 text-xs font-medium text-navy hover:border-navy transition-colors"
              >
                Exposé &amp; Grundriss öffnen
              </Link>
            </div>
          </div>

          {/* All local bookings */}
          {bookings.length > 0 && (
            <div className="bg-white border border-navy/15 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-navy font-semibold">
                <Calendar className="h-4 w-4 text-bronze" aria-hidden="true" />
                <span>Alle gebuchten Termine ({bookings.length})</span>
              </div>
              <div className="space-y-2.5">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="border border-navy/12 bg-cream/50 p-3 text-xs flex items-start justify-between gap-2"
                  >
                    <div className="space-y-0.5">
                      <p className="font-semibold text-navy">{b.propertyTitle}</p>
                      <p className="text-navy/80">
                        {formatDateAT(b.date)} · {b.time} Uhr
                      </p>
                      <p className="text-navy/60">{b.name}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => cancelBooking(b.id)}
                      aria-label="Termin stornieren"
                      className="p-1 text-navy/50 hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-8">
          <ViewingCalendar key={selectedProperty.id} property={selectedProperty} />
        </div>
      </div>
    </div>
  );
}
