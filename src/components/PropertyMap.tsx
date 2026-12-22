import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { imageUrl, photos } from '../data/images';
import { calculatePropertyCosts, type Property } from '../types/property';
import { useApp } from '../context/AppContext';
import { formatEuro } from '../utils/format';

interface PropertyMapProps {
  properties: Property[];
  selectedId?: string | null;
  onSelectProperty?: (id: string) => void;
  heightClass?: string;
  singleProperty?: boolean;
}

export function PropertyMap({
  properties,
  selectedId = null,
  onSelectProperty,
  heightClass = 'h-[560px]',
  singleProperty = false,
}: PropertyMapProps) {
  const { costPrefs } = useApp();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);

  // Initialize map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [48.2082, 16.3738],
      zoom: singleProperty ? 15 : 12,
      scrollWheelZoom: !singleProperty,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap-Mitwirkende',
      maxZoom: 19,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerRef.current = group;

    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, [singleProperty]);

  // Update markers whenever properties, costs, or selection change
  useEffect(() => {
    const map = mapRef.current;
    const group = layerRef.current;
    if (!map || !group) return;

    group.clearLayers();

    if (properties.length === 0) {
      map.setView([48.18, 16.34], 11);
      return;
    }

    const bounds = L.latLngBounds([]);

    properties.forEach((prop) => {
      const calc = calculatePropertyCosts(prop, costPrefs);
      const isActive = selectedId === prop.id;
      const cover = photos[prop.coverPhoto];

      const icon = L.divIcon({
        className: 'hh-map-marker',
        html: `<div class="hh-price-pin ${isActive ? 'is-active' : ''}">${formatEuro(
          calc.totalMonthly
        )}</div>`,
        iconSize: [84, 28],
        iconAnchor: [42, 14],
      });

      const marker = L.marker(prop.coordinates, { icon });

      if (!singleProperty) {
        const popupEl = document.createElement('div');
        popupEl.innerHTML = `
          <div style="font-family: 'Inter Tight', sans-serif; color: #182F44;">
            <img src="${imageUrl(cover, 520, 300)}" alt="${prop.title}" style="width:100%;height:132px;object-fit:cover;display:block;" />
            <div style="padding:12px;">
              <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#A98962;font-weight:600;margin-bottom:4px;">
                ${prop.districtCode} ${prop.districtName} · ${prop.rooms} Zi. · ${prop.areaSqm} m²
              </div>
              <div style="font-family:'Instrument Serif',serif;font-size:18px;line-height:1.2;margin-bottom:6px;">
                ${prop.title}
              </div>
              <div style="font-size:13px;font-weight:600;margin-bottom:10px;">
                ca. ${formatEuro(calc.totalMonthly)} / Monat
                <span style="font-weight:400;color:#182F4499;font-size:11px;">(inkl. BK &amp; Energie)</span>
              </div>
              <a href="/wohnungen/${prop.slug}" data-nav-slug="${prop.slug}" style="display:block;text-align:center;background:#182F44;color:#F6F4EF;padding:7px 10px;font-size:12px;text-decoration:none;font-weight:500;">
                Objekt ansehen
              </a>
            </div>
          </div>
        `;
        marker.bindPopup(popupEl, { maxWidth: 270 });
      } else {
        marker.bindTooltip(`${prop.address}`, { direction: 'top', offset: [0, -14] });
      }

      marker.on('click', () => {
        onSelectProperty?.(prop.id);
      });

      marker.addTo(group);
      bounds.extend(prop.coordinates);
    });

    if (singleProperty) {
      map.setView(properties[0].coordinates, 15);
    } else if (properties.length === 1) {
      map.setView(properties[0].coordinates, 14);
    } else {
      map.fitBounds(bounds, { padding: [45, 45], maxZoom: 13 });
    }
  }, [properties, costPrefs, selectedId, onSelectProperty, singleProperty]);

  return (
    <div className={`relative w-full ${heightClass} border border-navy/15 bg-[#E9E5DC]`}>
      <div ref={containerRef} className="w-full h-full z-10" aria-label="Interaktive Karte" />
    </div>
  );
}
