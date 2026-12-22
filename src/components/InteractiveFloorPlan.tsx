import { useState } from 'react';
import { Camera, Compass, Maximize2, X } from 'lucide-react';
import { imageUrl, photos } from '../data/images';
import type { FloorPlanRoom, PropertyFloorPlan } from '../types/property';

interface InteractiveFloorPlanProps {
  floorPlan: PropertyFloorPlan;
  propertyTitle: string;
}

export function InteractiveFloorPlan({ floorPlan, propertyTitle }: InteractiveFloorPlanProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<FloorPlanRoom | null>(null);

  const activeRoom =
    floorPlan.rooms.find((r) => r.id === hoveredId) ?? selectedRoom ?? null;

  const selectedIndex = selectedRoom
    ? floorPlan.rooms.findIndex((r) => r.id === selectedRoom.id)
    : -1;

  const stepRoom = (dir: -1 | 1) => {
    if (selectedIndex < 0) return;
    const next =
      (selectedIndex + dir + floorPlan.rooms.length) % floorPlan.rooms.length;
    setSelectedRoom(floorPlan.rooms[next]);
  };

  return (
    <div className="border border-navy/15 bg-white">
      {/* Header Bar */}
      <div className="px-5 py-4 border-b border-navy/12 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl text-navy">Interaktiver Grundriss</h2>
          <p className="text-xs text-navy/70">
            Bewegen Sie den Cursor über einen Raum für Details oder klicken/tippen Sie für
            Raumfotos.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-navy/75">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
            Ausrichtung: <strong className="font-medium text-navy">{floorPlan.orientation}</strong>
          </span>
          <span className="hidden sm:inline text-navy/30">|</span>
          <span className="tabular-nums font-medium text-navy">{floorPlan.scaleLabel}</span>
        </div>
      </div>

      {/* Interactive Status Bar */}
      <div className="px-5 py-2.5 bg-cream/70 border-b border-navy/10 flex items-center justify-between gap-3 min-h-[42px] text-xs">
        {activeRoom ? (
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <span className="font-semibold text-navy">{activeRoom.name}</span>
            <span className="tabular-nums bg-navy text-cream px-2 py-0.5 text-[11px]">
              {activeRoom.areaSqm} m²
            </span>
            {activeRoom.floorMaterial && (
              <span className="text-navy/70">Boden: {activeRoom.floorMaterial}</span>
            )}
            <span className="hidden md:inline text-navy/65">— {activeRoom.description}</span>
          </div>
        ) : (
          <span className="text-navy/60">
            Wählen Sie einen Raum im Grundriss oder in der Raumliste unten aus.
          </span>
        )}
        <span className="inline-flex items-center gap-1 text-[11px] text-bronze font-medium shrink-0">
          <Camera className="h-3.5 w-3.5" aria-hidden="true" />
          Klick = Foto
        </span>
      </div>

      {/* SVG Floor Plan */}
      <div className="p-4 sm:p-6 bg-[#FAF9F5]">
        <svg
          viewBox={floorPlan.viewBox}
          role="img"
          aria-label={`Interaktiver Grundriss für ${propertyTitle}`}
          className="w-full h-auto max-h-[460px] select-none"
        >
          {/* Architectural outer frame */}
          <rect
            x="10"
            y="10"
            width="98%"
            height="95%"
            fill="none"
            stroke="#182F44"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {floorPlan.rooms.map((room) => {
            const isHovered = hoveredId === room.id;
            const isSelected = selectedRoom?.id === room.id;
            const isOutdoor =
              room.id.includes('balkon') ||
              room.id.includes('terrasse') ||
              room.id.includes('veranda');

            return (
              <g
                key={room.id}
                role="button"
                tabIndex={0}
                aria-label={`${room.name}, ${room.areaSqm} Quadratmeter. Foto öffnen.`}
                className="cursor-pointer focus:outline-none"
                onMouseEnter={() => setHoveredId(room.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(room.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => setSelectedRoom(room)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedRoom(room);
                  }
                }}
              >
                <rect
                  x={room.x}
                  y={room.y}
                  width={room.width}
                  height={room.height}
                  fill={
                    isSelected
                      ? '#182F44'
                      : isHovered
                        ? '#C8DAC8'
                        : isOutdoor
                          ? '#EFECE4'
                          : '#FFFFFF'
                  }
                  stroke={isHovered || isSelected ? '#A98962' : '#182F44'}
                  strokeWidth={isHovered || isSelected ? 2.5 : 1.5}
                  className="transition-colors duration-150"
                />

                {/* Room Name */}
                <text
                  x={room.x + room.width / 2}
                  y={room.y + room.height / 2 - 6}
                  textAnchor="middle"
                  fill={isSelected ? '#F6F4EF' : '#182F44'}
                  fontSize={room.width < 95 ? 10 : 12}
                  fontWeight={600}
                  fontFamily="Inter Tight, sans-serif"
                  className="pointer-events-none"
                >
                  {room.name}
                </text>

                {/* Room Area */}
                <text
                  x={room.x + room.width / 2}
                  y={room.y + room.height / 2 + 12}
                  textAnchor="middle"
                  fill={isSelected ? '#C8DAC8' : '#A98962'}
                  fontSize={11}
                  fontWeight={500}
                  fontFamily="Inter Tight, sans-serif"
                  className="pointer-events-none"
                >
                  {room.areaSqm} m²
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Room Quick Buttons (Mobile & Accessibility friendly) */}
      <div className="px-5 py-4 border-t border-navy/12 bg-white flex flex-wrap gap-2">
        {floorPlan.rooms.map((room) => {
          const active = selectedRoom?.id === room.id;
          return (
            <button
              key={room.id}
              type="button"
              onMouseEnter={() => setHoveredId(room.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedRoom(room)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs border transition-colors ${
                active
                  ? 'bg-navy text-cream border-navy'
                  : 'bg-cream/60 text-navy border-navy/15 hover:border-bronze'
              }`}
            >
              <span>{room.name}</span>
              <span className="tabular-nums opacity-75">{room.areaSqm} m²</span>
              <Maximize2 className="h-3 w-3 opacity-60" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      {/* Selected Room Photo Modal / Panel */}
      {selectedRoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Raumfoto: ${selectedRoom.name}`}
          className="fixed inset-0 z-50 bg-navy/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedRoom(null)}
        >
          <div
            className="bg-white border border-navy/20 max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-navy/12 bg-cream">
              <div>
                <span className="text-[11px] uppercase tracking-[0.16em] text-bronze font-semibold">
                  Raumansicht · {selectedRoom.areaSqm} m²
                </span>
                <h3 className="font-serif text-2xl text-navy">{selectedRoom.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRoom(null)}
                aria-label="Raumansicht schließen"
                className="p-2 border border-navy/15 bg-white text-navy hover:border-navy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[16/10] bg-cream overflow-hidden">
              <img
                src={imageUrl(photos[selectedRoom.photoKey], 1200, 750)}
                alt={`${selectedRoom.name} – ${photos[selectedRoom.photoKey].alt}`}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm text-navy/85">{selectedRoom.description}</p>
                {selectedRoom.floorMaterial && (
                  <p className="text-xs text-navy/60">
                    Bodenbelag: {selectedRoom.floorMaterial} · Fläche: {selectedRoom.areaSqm} m²
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => stepRoom(-1)}
                  className="px-3 py-1.5 text-xs border border-navy/20 hover:border-navy text-navy"
                >
                  Vorheriger Raum
                </button>
                <button
                  type="button"
                  onClick={() => stepRoom(1)}
                  className="px-3 py-1.5 text-xs bg-navy text-cream hover:bg-navy/90"
                >
                  Nächster Raum
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
