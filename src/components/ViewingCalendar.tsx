import { useState, type FormEvent } from 'react';
import { CalendarCheck, Clock, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Property } from '../types/property';
import { formatDateAT } from '../utils/format';

interface ViewingCalendarProps {
  property: Property;
}

export function ViewingCalendar({ property }: ViewingCalendarProps) {
  const { addBooking, bookings, cancelBooking } = useApp();

  const [selectedDate, setSelectedDate] = useState<string>(
    property.viewingSlots[0]?.date ?? ''
  );
  const [selectedTime, setSelectedTime] = useState<string>(
    property.viewingSlots[0]?.times[0] ?? ''
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const activeSlot = property.viewingSlots.find((s) => s.date === selectedDate);
  const propertyBookings = bookings.filter((b) => b.propertyId === property.id);

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
    const slot = property.viewingSlots.find((s) => s.date === date);
    setSelectedTime(slot?.times[0] ?? '');
    setConfirmedId(null);
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!selectedDate) next.date = 'Bitte wählen Sie ein Besichtigungsdatum.';
    if (!selectedTime) next.time = 'Bitte wählen Sie eine Uhrzeit.';
    if (name.trim().length < 2) next.name = 'Bitte geben Sie Ihren vollständigen Namen an.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'Bitte geben Sie eine gültige E-Mail-Adresse an.';
    if (phone.trim().length < 6)
      next.phone = 'Bitte geben Sie eine Telefonnummer für Rückfragen an.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const record = addBooking({
      propertyId: property.id,
      propertyTitle: property.title,
      date: selectedDate,
      time: selectedTime,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
    });

    setConfirmedId(record.id);
    setNotes('');
  };

  return (
    <div className="bg-white border border-navy/15 p-5 sm:p-7 space-y-6">
      <div className="border-b border-navy/10 pb-4">
        <span className="text-[11px] uppercase tracking-[0.16em] text-bronze font-semibold">
          Direktbuchung (Demo)
        </span>
        <h2 className="font-serif text-3xl text-navy mt-1">Besichtigungstermin vereinbaren</h2>
        <p className="text-xs text-navy/70 mt-1">
          Wählen Sie ein verfügbares Zeitfenster für{' '}
          <strong className="font-medium text-navy">{property.title}</strong>. Ihre Buchung wird
          lokal im Browser gespeichert.
        </p>
      </div>

      {confirmedId && (
        <div
          role="status"
          className="border border-navy/20 bg-sage/45 p-4 flex items-start gap-3 text-sm text-navy"
        >
          <CalendarCheck className="h-5 w-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">Besichtigungstermin vorgemerkt</p>
            <p className="text-xs text-navy/80 mt-0.5">
              Am {formatDateAT(selectedDate)} um {selectedTime} Uhr für {property.address}.
              (Lokale Demo-Bestätigung #{confirmedId.slice(-6)})
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Step 1: Date Selection */}
        <div className="space-y-2.5">
          <span className="block text-xs uppercase tracking-[0.14em] text-navy/70 font-medium">
            1. Verfügbares Datum wählen
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {property.viewingSlots.map((slot) => {
              const active = slot.date === selectedDate;
              return (
                <button
                  key={slot.date}
                  type="button"
                  onClick={() => handleDateChange(slot.date)}
                  aria-pressed={active}
                  className={`p-3 text-left border transition-colors ${
                    active
                      ? 'bg-navy text-cream border-navy'
                      : 'bg-cream/50 text-navy border-navy/15 hover:border-bronze'
                  }`}
                >
                  <span className="block text-xs font-medium">{formatDateAT(slot.date)}</span>
                  <span
                    className={`block text-[11px] mt-0.5 ${
                      active ? 'text-sage' : 'text-navy/60'
                    }`}
                  >
                    {slot.times.length} Zeitfenster frei
                  </span>
                </button>
              );
            })}
          </div>
          {errors.date && <p className="text-xs text-red-700">{errors.date}</p>}
        </div>

        {/* Step 2: Time Selection */}
        {activeSlot && (
          <div className="space-y-2.5">
            <span className="block text-xs uppercase tracking-[0.14em] text-navy/70 font-medium">
              2. Uhrzeit wählen
            </span>
            <div className="flex flex-wrap gap-2">
              {activeSlot.times.map((time) => {
                const active = time === selectedTime;
                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border tabular-nums transition-colors ${
                      active
                        ? 'bg-bronze text-white border-bronze'
                        : 'bg-white text-navy border-navy/20 hover:border-navy'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {time} Uhr
                  </button>
                );
              })}
            </div>
            {errors.time && <p className="text-xs text-red-700">{errors.time}</p>}
          </div>
        )}

        {/* Step 3: Contact Details */}
        <div className="space-y-4 pt-2 border-t border-navy/10">
          <span className="block text-xs uppercase tracking-[0.14em] text-navy/70 font-medium">
            3. Ihre Kontaktdaten
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="bk-name" className="block text-xs font-medium text-navy mb-1">
                Vor- und Nachname *
              </label>
              <input
                id="bk-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="z. B. Anna Gruber"
                className="w-full border border-navy/20 px-3 py-2 text-sm text-navy bg-cream/30"
              />
              {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="bk-phone" className="block text-xs font-medium text-navy mb-1">
                Telefonnummer *
              </label>
              <input
                id="bk-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+43 660 123 45 67"
                className="w-full border border-navy/20 px-3 py-2 text-sm text-navy bg-cream/30"
              />
              {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="bk-email" className="block text-xs font-medium text-navy mb-1">
              E-Mail-Adresse *
            </label>
            <input
              id="bk-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="anna.gruber@beispiel.at"
              className="w-full border border-navy/20 px-3 py-2 text-sm text-navy bg-cream/30"
            />
            {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="bk-notes" className="block text-xs font-medium text-navy mb-1">
              Kurze Nachricht (optional)
            </label>
            <textarea
              id="bk-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Gewünschtes Einzugsdatum, Anzahl der Personen, Haustiere …"
              className="w-full border border-navy/20 px-3 py-2 text-sm text-navy bg-cream/30"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-3 bg-navy text-cream text-xs font-medium uppercase tracking-[0.14em] hover:bg-navy/90 transition-colors"
        >
          Besichtigung verbindlich vormerken (Demo)
        </button>
      </form>

      {/* Saved local bookings for this property */}
      {propertyBookings.length > 0 && (
        <div className="pt-5 border-t border-navy/10 space-y-2.5">
          <h3 className="text-xs uppercase tracking-[0.14em] text-navy/70 font-semibold">
            Ihre vorgemerkten Termine für dieses Objekt
          </h3>
          <div className="space-y-2">
            {propertyBookings.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between gap-3 bg-cream/60 border border-navy/12 px-3.5 py-2.5 text-xs"
              >
                <div>
                  <span className="font-medium text-navy">
                    {formatDateAT(b.date)} · {b.time} Uhr
                  </span>
                  <span className="text-navy/65 ml-2">({b.name})</span>
                </div>
                <button
                  type="button"
                  onClick={() => cancelBooking(b.id)}
                  aria-label="Termin stornieren"
                  className="text-navy/60 hover:text-red-700 p-1"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
