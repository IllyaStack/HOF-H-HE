import { Info } from 'lucide-react';

interface DemoBadgeProps {
  compact?: boolean;
  className?: string;
}

export function DemoBadge({ compact = false, className = '' }: DemoBadgeProps) {
  if (compact) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 border border-bronze/40 bg-cream/90 px-2 py-0.5 text-[11px] font-medium tracking-wider text-navy uppercase ${className}`}
      >
        <Info className="h-3 w-3 text-bronze" aria-hidden="true" />
        Demo-Inserat
      </span>
    );
  }

  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 border border-bronze/35 bg-white px-4 py-3 text-xs leading-relaxed text-navy/85 ${className}`}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
      <p>
        <strong className="font-medium text-navy">Demonstrationsprojekt:</strong> Alle
        angezeigten Mietobjekte, Adressen, Preise und Besichtigungstermine sind fiktive
        Beispieldaten für den Raum Wien und Niederösterreich.
      </p>
    </div>
  );
}
