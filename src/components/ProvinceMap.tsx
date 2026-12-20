"use client";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";

interface ProvinceMapProps {
  provinceName: string;
  center: [number, number];
  zoom: number;
}

interface NominatimResult {
  class?: string;
  type?: string;
  geojson?: {
    type?: string;
    coordinates?: unknown;
  };
}

const REGION_V_CENTER: [number, number] = [13.15, 123.75];
const REGION_V_MAX_BOUNDS: L.LatLngBoundsExpression = [
  [11.4, 121.8],
  [14.6, 124.8],
];

export function ProvinceMap({ provinceName }: ProvinceMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "fallback">("loading");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const map = L.map(el, {
      center: REGION_V_CENTER,
      zoom: 8,
      minZoom: 7,
      maxBounds: REGION_V_MAX_BOUNDS,
      maxBoundsViscosity: 0.85,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(map);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const fetchBoundary = async () => {
      try {
        const params = new URLSearchParams({
          q: `${provinceName}, Bicol Region, Philippines`,
          format: "json",
          countrycodes: "ph",
          viewbox: "122.0,14.5,124.7,11.5",
          bounded: "1",
          polygon_geojson: "1",
          limit: "5",
        });

        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?${params.toString()}`,
          {
            signal: controller.signal,
            headers: {
              Accept: "application/json",
            },
          }
        );

        if (!res.ok) throw new Error("Boundary request failed");
        const results = (await res.json()) as NominatimResult[];

        // Strictly accept only administrative boundary polygons (reject streets/LineStrings)
        const match = results.find(
          (item) =>
            item.class === "boundary" &&
            item.type === "administrative" &&
            (item.geojson?.type === "Polygon" || item.geojson?.type === "MultiPolygon")
        );

        if (!match?.geojson) {
          setStatus("fallback");
          return;
        }

        const layer = L.geoJSON(match.geojson as GeoJSON.GeoJsonObject, {
          style: {
            color: "#7c3aed",
            weight: 2.5,
            fillColor: "#7c3aed",
            fillOpacity: 0.18,
          },
        }).addTo(map);

        const bounds = layer.getBounds();
        if (bounds.isValid()) {
          map.fitBounds(bounds, { padding: [24, 24] });
        }
        setStatus("loaded");
      } catch {
        setStatus("fallback");
      } finally {
        clearTimeout(timeoutId);
      }
    };

    void fetchBoundary();

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
      map.remove();
    };
  }, [provinceName]);

  return (
    <div>
      <div className="relative">
        <div
          ref={containerRef}
          className="h-72 sm:h-80 w-full rounded-md border border-border bg-slate-100 z-0"
          aria-label={`Interactive map of ${provinceName}`}
        />
        {status === "loading" && (
          <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-white/95 border border-border px-2.5 py-1 text-xs font-medium text-slate-600">
            Loading boundary...
          </div>
        )}
      </div>
      {status === "fallback" && (
        <p className="mt-1.5 text-xs text-slate-500">
          Boundary outline unavailable; showing Bicol Region.
        </p>
      )}
    </div>
  );
}
