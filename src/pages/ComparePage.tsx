import { Link } from 'react-router-dom';
import { Award, Check, Columns3, Minus, Plus, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculatePropertyCosts } from '../types/property';
import { imageUrl, photos } from '../data/images';
import { formatDateShortAT, formatEuro } from '../utils/format';
import { CostCalculatorBar } from '../components/CostCalculatorBar';
import { DemoBadge } from '../components/DemoBadge';

export function ComparePage() {
  const {
    properties,
    compareIds,
    toggleCompare,
    removeFromCompare,
    clearCompare,
    costPrefs,
  } = useApp();

  const selected = properties.filter((p) => compareIds.includes(p.id));
  const availableToAdd = properties.filter((p) => !compareIds.includes(p.id));

  const totals = selected.map((p) => ({
    id: p.id,
    calc: calculatePropertyCosts(p, costPrefs),
  }));

  const minTotal =
    totals.length > 0 ? Math.min(...totals.map((t) => t.calc.totalMonthly)) : null;

  const BoolCell = ({ value }: { value: boolean }) =>
    value ? (
      <span className="inline-flex items-center gap-1 text-navy font-medium">
        <Check className="h-4 w-4 text-bronze" aria-hidden="true" /> Ja
      </span>
    ) : (
      <span className="inline-flex items-center gap-1 text-navy/45">
        <Minus className="h-4 w-4" aria-hidden="true" /> Nein
      </span>
    );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-navy/12 pb-6">
        <div className="space-y-2">
          <span className="text-[11px] uppercase tracking-[0.18em] text-bronze font-semibold">
            Bis zu 3 Wohnungen nebeneinander
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-navy">
            Transparenter Wohnungsvergleich
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {selected.length < 3 && availableToAdd.length > 0 && (
            <div className="flex items-center gap-2">
              <label htmlFor="add-compare" className="sr-only">
                Wohnung zum Vergleich hinzufügen
              </label>
              <select
                id="add-compare"
                value=""
                onChange={(e) => {
                  if (e.target.value) toggleCompare(e.target.value);
                }}
                className="border border-navy/20 bg-white px-3 py-2 text-xs text-navy"
              >
                <option value="">+ Wohnung hinzufügen…</option>
                {availableToAdd.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.districtCode} · {p.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {selected.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-navy/20 bg-white text-xs text-navy hover:border-navy"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Vergleich leeren
            </button>
          )}
        </div>
      </div>

      <DemoBadge />
      <CostCalculatorBar />

      {selected.length === 0 ? (
        <div className="bg-white border border-navy/15 p-12 text-center space-y-4">
          <Columns3 className="h-10 w-10 text-bronze mx-auto" aria-hidden="true" />
          <h2 className="font-serif text-3xl text-navy">Keine Wohnungen im Vergleich</h2>
          <p className="text-sm text-navy/70 max-w-md mx-auto">
            Wählen Sie bis zu drei Wohnungen im Katalog aus oder fügen Sie oben direkt ein
            Objekt hinzu, um Gesamtkosten, Lage und Vertragsbedingungen zu vergleichen.
          </p>
          <Link
            to="/wohnungen"
            className="inline-flex items-center gap-2 px-5 py-3 bg-navy text-cream text-xs font-medium uppercase tracking-[0.14em]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Wohnungen auswählen
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-navy/15 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-navy/15">
                <th className="w-56 p-5 align-bottom text-xs uppercase tracking-[0.14em] text-navy/60 font-semibold">
                  Kriterium
                </th>
                {selected.map((prop) => {
                  const calc = calculatePropertyCosts(prop, costPrefs);
                  const isCheapest = minTotal !== null && calc.totalMonthly === minTotal;
                  const cover = photos[prop.coverPhoto];
                  return (
                    <th
                      key={prop.id}
                      className={`p-5 align-top border-l border-navy/10 ${
                        isCheapest ? 'bg-sage/20' : ''
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          {isCheapest ? (
                            <span className="inline-flex items-center gap-1 bg-navy text-cream px-2 py-0.5 text-[10px] uppercase tracking-wider font-medium">
                              <Award className="h-3 w-3 text-bronze" aria-hidden="true" />
                              Günstigste Gesamtkosten
                            </span>
                          ) : (
                            <span className="text-[11px] uppercase tracking-wider text-bronze font-semibold">
                              {prop.districtCode} {prop.districtName}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => removeFromCompare(prop.id)}
                            aria-label={`${prop.title} entfernen`}
                            className="p-1 text-navy/50 hover:text-navy"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <Link to={`/wohnungen/${prop.slug}`} className="block">
                          <img
                            src={imageUrl(cover, 520, 320)}
                            alt={cover.alt}
                            className="w-full aspect-[16/10] object-cover mb-2.5"
                          />
                          <span className="font-serif text-xl text-navy hover:text-bronze transition-colors block leading-snug">
                            {prop.title}
                          </span>
                        </Link>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody className="divide-y divide-navy/10 text-xs sm:text-sm">
              {/* Total Monthly Cost */}
              <tr className="bg-cream/50">
                <th scope="row" className="p-4 font-semibold text-navy">
                  Gesamtkosten ca. / Monat
                </th>
                {selected.map((prop) => {
                  const calc = calculatePropertyCosts(prop, costPrefs);
                  const isCheapest = minTotal !== null && calc.totalMonthly === minTotal;
                  return (
                    <td
                      key={prop.id}
                      className={`p-4 border-l border-navy/10 tabular-nums ${
                        isCheapest ? 'bg-sage/35' : ''
                      }`}
                    >
                      <span className="font-serif text-3xl text-navy">
                        {formatEuro(calc.totalMonthly)}
                      </span>
                      <span className="block text-[11px] text-navy/65 mt-0.5">
                        {formatEuro(Math.round(calc.totalMonthly / prop.areaSqm))} / m² gesamt
                      </span>
                    </td>
                  );
                })}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Miete inkl. Betriebskosten (Fix)
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10 tabular-nums font-medium">
                    {formatEuro(prop.costs.rentWithBk)}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Heizung
                </th>
                {selected.map((prop) => {
                  const calc = calculatePropertyCosts(prop, costPrefs);
                  return (
                    <td key={prop.id} className="p-4 border-l border-navy/10 tabular-nums">
                      {calc.heatingIncluded ? (
                        <span className="inline-block bg-sage text-navy px-2 py-0.5 text-xs font-medium">
                          Bereits inkludiert (€ 0 extra)
                        </span>
                      ) : (
                        <span>ca. {formatEuro(calc.heatingAmount)} (Schätzwert)</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Strom (Schätzwert)
                </th>
                {selected.map((prop) => {
                  const calc = calculatePropertyCosts(prop, costPrefs);
                  return (
                    <td key={prop.id} className="p-4 border-l border-navy/10 tabular-nums">
                      ca. {formatEuro(calc.electricityAmount)}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Kaution (einmalig)
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10 tabular-nums">
                    {formatEuro(prop.costs.deposit)}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Adresse &amp; Bezirk
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10">
                    <span className="block font-medium text-navy">{prop.address}</span>
                    <span className="block text-xs text-navy/65 mt-0.5">{prop.transitInfo}</span>
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Größe &amp; Zimmer
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10 tabular-nums">
                    {prop.areaSqm} m² · {prop.rooms} Zimmer ({prop.floor})
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Mietvertrag &amp; Einzug
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10">
                    <span className="block font-medium">{prop.contractType}</span>
                    <span className="block text-xs text-navy/65">
                      Ab {formatDateShortAT(prop.availableFrom)}
                    </span>
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Energieausweis (HWB)
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10 tabular-nums">
                    Klasse {prop.energyClass} ({prop.hwbValue} kWh/m²a)
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Einbauküche
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10">
                    <BoolCell value={prop.einbaukueche} />
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Balkon / Terrasse
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10">
                    {prop.balkon ? `Ja (${prop.balkonSqm ?? ''} m²)` : 'Nein'}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Lift
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10">
                    <BoolCell value={prop.lift} />
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Haustiere erlaubt
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10">
                    <BoolCell value={prop.haustiereErlaubt} />
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  WG-geeignet
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10">
                    <BoolCell value={prop.wgGeeignet} />
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Keine Ablöse
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10">
                    <BoolCell value={prop.keineAbloese} />
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-4 font-medium text-navy/75">
                  Aktion
                </th>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-navy/10">
                    <Link
                      to={`/besichtigung/${prop.slug}`}
                      className="inline-block px-4 py-2 bg-navy text-cream text-xs font-medium hover:bg-bronze transition-colors"
                    >
                      Besichtigung buchen
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
