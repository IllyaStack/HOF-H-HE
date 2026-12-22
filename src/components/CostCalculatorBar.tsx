import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatEuro } from '../utils/format';

interface CostCalculatorBarProps {
  compact?: boolean;
}

export function CostCalculatorBar({ compact = false }: CostCalculatorBarProps) {
  const { costPrefs, setCostPrefs, resetCostPrefs } = useApp();

  return (
    <section
      aria-label="Monatlicher Kostenrechner"
      className="border border-navy/15 bg-white p-4 sm:p-5"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 max-w-xl">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-bronze" aria-hidden="true" />
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-navy">
              Verbrauch &amp; Gesamtkosten anpassen
            </h2>
            <span
              className={`px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                costPrefs.useCustomEstimates
                  ? 'bg-bronze text-white'
                  : 'bg-sage/60 text-navy'
              }`}
            >
              {costPrefs.useCustomEstimates ? 'Eigene Annahme aktiv' : 'Objekt-Schätzwerte'}
            </span>
          </div>
          {!compact && (
            <p className="text-xs text-navy/70 leading-relaxed">
              Passen Sie geschätzte Heiz- und Stromkosten an Ihren Haushalt an. Bei Wohnungen mit{' '}
              <strong className="font-medium text-navy">inkludierter Heizung</strong> wird der
              Heizbetrag nicht doppelt aufgeschlagen.
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          {/* Heizung Slider */}
          <div className="min-w-[180px]">
            <div className="flex items-center justify-between text-xs mb-1">
              <label htmlFor="calc-heating" className="text-navy/75">
                Heizung (falls nicht inkl.)
              </label>
              <span className="font-medium tabular-nums text-navy">
                {costPrefs.useCustomEstimates
                  ? `${formatEuro(costPrefs.customHeating)} / Mo.`
                  : 'nach Objekt'}
              </span>
            </div>
            <input
              id="calc-heating"
              type="range"
              min={30}
              max={180}
              step={5}
              value={costPrefs.customHeating}
              onChange={(e) =>
                setCostPrefs((prev) => ({
                  ...prev,
                  useCustomEstimates: true,
                  customHeating: Number(e.target.value),
                }))
              }
              className="w-full accent-navy cursor-pointer"
            />
          </div>

          {/* Strom Slider */}
          <div className="min-w-[180px]">
            <div className="flex items-center justify-between text-xs mb-1">
              <label htmlFor="calc-electricity" className="text-navy/75">
                Strom (Schätzwert)
              </label>
              <span className="font-medium tabular-nums text-navy">
                {costPrefs.useCustomEstimates
                  ? `${formatEuro(costPrefs.customElectricity)} / Mo.`
                  : 'nach Objekt'}
              </span>
            </div>
            <input
              id="calc-electricity"
              type="range"
              min={20}
              max={130}
              step={5}
              value={costPrefs.customElectricity}
              onChange={(e) =>
                setCostPrefs((prev) => ({
                  ...prev,
                  useCustomEstimates: true,
                  customElectricity: Number(e.target.value),
                }))
              }
              className="w-full accent-navy cursor-pointer"
            />
          </div>

          {costPrefs.useCustomEstimates && (
            <button
              type="button"
              onClick={resetCostPrefs}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-navy/20 hover:border-navy text-navy transition-colors shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Objektwerte
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
