// app/missions/MapComponent.tsx
"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L, { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import pinImage from "../../../public/herobanner/pin.png"; // your existing import

// ----------------- utils -----------------
function generateMockCoords(center: { lat: number; lng: number }, n = 100) {
  const coords: { lat: number; lng: number }[] = [];
  for (let i = 0; i < n; i++) {
    const lat = center.lat + (Math.random() - 0.5) * 0.06;
    const lng = center.lng + (Math.random() - 0.5) * 0.06;
    coords.push({ lat, lng });
  }
  return coords;
}

/** Haversine distance (meters) between two lat/lng points */
function haversineDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 6371000; // meters
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Convert lat/lng difference to approximate meters using local scaling.
 * Good for small distances (a few km).
 */
function latLngToMetersOffsets(latRef: number, p: { lat: number; lng: number }) {
  // 1 deg latitude ~= 111320 m
  const latMetersPerDeg = 111320;
  // 1 deg longitude ~= 111320 * cos(lat)
  const lonMetersPerDeg = 111320 * Math.cos((latRef * Math.PI) / 180);
  return {
    x: (p.lng) * lonMetersPerDeg,
    y: (p.lat) * latMetersPerDeg,
  };
}

/**
 * Distance from point P to segment AB in meters.
 * Uses a local Euclidean approximation after scaling lat/lng to meters.
 *
 * Returns { dist: number, t: number } where:
 * - dist = perpendicular distance (meters)
 * - t = projection factor along AB (0=start, 1=end)
 */
function distancePointToSegmentMeters(
  P: { lat: number; lng: number },
  A: { lat: number; lng: number },
  B: { lat: number; lng: number }
) {
  // use average latitude as reference for scaling
  const latRef = (A.lat + B.lat + P.lat) / 3;
  const Apos = latLngToMetersOffsets(latRef, { lat: A.lat - A.lat, lng: A.lng - A.lng }); // 0,0
  // compute relative positions in meters with origin at A
  const Pm = latLngToMetersOffsets(latRef, { lat: P.lat - A.lat, lng: P.lng - A.lng });
  const Bm = latLngToMetersOffsets(latRef, { lat: B.lat - A.lat, lng: B.lng - A.lng });

  const vx = Bm.x - Apos.x;
  const vy = Bm.y - Apos.y;
  const wx = Pm.x - Apos.x;
  const wy = Pm.y - Apos.y;

  const vlen2 = vx * vx + vy * vy;
  if (vlen2 === 0) {
    // A and B are the same point
    const dist = Math.sqrt(wx * wx + wy * wy);
    return { dist, t: 0 };
  }

  // projection t of w onto v (fraction along AB)
  const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / vlen2));
  const projx = Apos.x + t * vx;
  const projy = Apos.y + t * vy;

  const dx = Pm.x - projx;
  const dy = Pm.y - projy;
  const dist = Math.sqrt(dx * dx + dy * dy);
  return { dist, t };
}

// ----------------- Fit bounds component -----------------
function FitBounds({ coords }: { coords: { lat: number; lng: number }[] }) {
  const map = useMap();
  useEffect(() => {
    if (!coords || coords.length === 0) return;
    const bounds = L.latLngBounds(
      coords.map((c) => [c.lat, c.lng] as LatLngExpression)
    );
    map.fitBounds(bounds, { padding: [40, 40] });
  }, [coords, map]);
  return null;
}

// ----------------- Component -----------------
export default function MapComponent() {
  const center = { lat: 12.9716, lng: 77.5946 };
  const mockedCoords = useMemo(() => generateMockCoords(center, 100), []);

  // Selection state
  const [startIndex, setStartIndex] = useState<number | null>(null);
  const [endIndex, setEndIndex] = useState<number | null>(null);

  /**
   * NEW: selectedRoute now filters poles to those physically lying along (or near)
   * the straight corridor between the Start and End poles, instead of blindly
   * slicing by index.
   *
   * - corridorWidthMeters: how wide the 'corridor' around the AB segment is (meters)
   *   increase if your poles are farther from the ideal straight line.
   */
  const selectedRoute = useMemo(() => {
    if (startIndex === null || endIndex === null) return null;

    const A = mockedCoords[startIndex];
    const B = mockedCoords[endIndex];

    // corridor tolerance — adjust to taste (e.g., 100m, 200m)
    const corridorWidthMeters = 150;

    // compute distance & projection (t) for every pole relative to AB
    const withProjection = mockedCoords.map((pt, idx) => {
      const { dist, t } = distancePointToSegmentMeters(pt, A, B);
      return { idx, pt, dist, t };
    });

    // Keep points whose projection t is between 0..1 (on or between segment ends)
    // and whose perpendicular distance is <= corridorWidthMeters.
    let filtered = withProjection.filter((w) => w.t >= 0 && w.t <= 1 && w.dist <= corridorWidthMeters);

    // Also ensure we always include the exact start and end poles (even if slightly outside corridor)
    const includeIdxs = new Set(filtered.map((f) => f.idx));
    includeIdxs.add(startIndex);
    includeIdxs.add(endIndex);

    // Build final filtered list from original mockedCoords but constrained to include only includeIdxs
    filtered = mockedCoords
      .map((pt, idx) => {
        // compute projection again for ordering
        const { dist, t } = distancePointToSegmentMeters(pt, A, B);
        return { idx, pt, dist, t };
      })
      .filter((w) => includeIdxs.has(w.idx));

    // Sort by t (order along the AB segment). If tie, fallback to index.
    filtered.sort((a, b) => {
      if (a.t === b.t) return a.idx - b.idx;
      return a.t - b.t;
    });

    // Map to points
    const points = filtered.map((f) => f.pt);

    // If we only have one point, no route
    if (points.length < 2) return null;

    // distances per segment (meters) using haversine
    const distances: number[] = [];
    let total = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i];
      const b = points[i + 1];
      const d = haversineDistanceMeters(a.lat, a.lng, b.lat, b.lng);
      distances.push(d);
      total += d;
    }

    return { startIdx: startIndex, endIdx: endIndex, points, distances, totalDistance: total };
  }, [startIndex, endIndex, mockedCoords]);

  // Create icons:
  // - defaultIcon uses your pin image (small)
  // - startIcon & endIcon are generated as small colored SVG data URLs for crisp circles
  const defaultIcon = useMemo(() => {
    return new L.Icon({
      iconUrl: pinImage.src,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
      popupAnchor: [0, -10],
      className: "map-pin-default",
    });
  }, []);

  const svgDotDataUrl = (color = "#1976d2", size = 14) => {
    const svg = `
      <svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>
        <circle cx='${size / 2}' cy='${size / 2}' r='${size / 2 - 0.5}' fill='${color}' />
      </svg>
    `;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  };

  const startIcon = useMemo(() => {
    return new L.Icon({
      iconUrl: svgDotDataUrl("#2e7d32", 18), // green
      iconSize: [18, 18],
      iconAnchor: [9, 9],
      popupAnchor: [0, -9],
      className: "map-dot-start",
    });
  }, []);

  const endIcon = useMemo(() => {
    return new L.Icon({
      iconUrl: svgDotDataUrl("#c62828", 18), // red
      iconSize: [18, 18],
      iconAnchor: [9, 9],
      popupAnchor: [0, -9],
      className: "map-dot-end",
    });
  }, []);

  const defaultDotIcon = useMemo(() => {
    return new L.Icon({
      iconUrl: svgDotDataUrl("#1976d2", 12), // blue
      iconSize: [12, 12],
      iconAnchor: [6, 6],
      popupAnchor: [0, -6],
      className: "map-dot-blue",
    });
  }, []);

  // marker click behavior: choose start, then end; clicking again resets appropriately
  const onMarkerClick = (index: number) => {
    if (startIndex === null) {
      setStartIndex(index);
      return;
    }
    if (startIndex !== null && endIndex === null) {
      // if clicked same as start, ignore / treat as toggle
      if (index === startIndex) {
        setStartIndex(index);
        return;
      }
      setEndIndex(index);
      return;
    }
    // both set -> start new route from this clicked marker
    setStartIndex(index);
    setEndIndex(null);
  };

  const resetSelection = () => {
    setStartIndex(null);
    setEndIndex(null);
  };

  // Convenience: create polyline positions if route exists
  const polylinePositions = selectedRoute
    ? selectedRoute.points.map((p) => [p.lat, p.lng] as LatLngExpression)
    : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", padding: 16 }}>
      {/* Embedded styles so you can paste this file and it works */}
      <style>{`
        .map-wrapper { width: 100%; height: 680px; border-radius: 8px; overflow: hidden; border: 1px solid #e6e6e6; position: relative;}
        .route-panel {
          position: absolute;
          right: 14px;
          top: 14px;
          background: rgba(255,255,255,0.95);
          padding: 12px;
          border-radius: 8px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
          min-width: 240px;
          z-index: 999;
          font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
        }
        .route-panel h4 { margin: 0 0 8px 0; font-size: 14px; }
        .route-panel p { margin: 6px 0; font-size: 13px; color: #333; }
        .route-panel button { margin-top: 8px; padding: 6px 10px; background:#1976d2; color: white; border: none; border-radius: 6px; cursor: pointer; }
        .route-panel .small { font-size: 12px; color: #555; }
      `}</style>

      <h1 style={{ marginBottom: 12, fontSize: 20, fontWeight: 600 }}>Maps</h1>

      <div className="map-wrapper" style={{ position: "relative" }}>
        {/* Route info panel */}
        <div className="route-panel">
          <h4>Route Selection</h4>

          <div>
            <div className="small">
              Start:{" "}
              {startIndex === null ? (
                <strong>—</strong>
              ) : (
                <strong>Pole #{startIndex + 1}</strong>
              )}
            </div>
            <div className="small">
              End:{" "}
              {endIndex === null ? <strong>—</strong> : <strong>Pole #{endIndex + 1}</strong>}
            </div>
          </div>

          {selectedRoute ? (
            <>
              <p>
                <strong>Total:</strong>{" "}
                {(selectedRoute.totalDistance / 1000).toFixed(3)} km (
                {Math.round(selectedRoute.totalDistance)} m)
              </p>

              <div style={{ maxHeight: 180, overflow: "auto", paddingRight: 6 }}>
                {selectedRoute.distances.map((d, i) => (
                  <p key={i} className="small">
                    Segment {i + 1}: {d.toFixed(1)} m
                  </p>
                ))}
              </div>

              <button onClick={resetSelection}>Reset Selection</button>
            </>
          ) : (
            <>
              <p className="small">Click a pole to choose Start, then click another for End.</p>
              <button onClick={resetSelection}>Clear</button>
            </>
          )}
        </div>

        {/* Map */}
        <MapContainer
          center={[center.lat, center.lng]}
          zoom={12}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <FitBounds coords={mockedCoords} />

          {/* Polyline for selected route */}
          {polylinePositions && (
            <Polyline
              positions={polylinePositions}
              pathOptions={{ color: "#1976d2", weight: 5, opacity: 0.85 }}
            />
          )}

          {/* Render markers */}
          {mockedCoords.map((coord, idx) => {
            // choose icon based on selection
            let icon = defaultDotIcon;
            if (startIndex === idx) icon = startIcon;
            else if (endIndex === idx) icon = endIcon;
            else icon = defaultDotIcon;

            return (
              <Marker
                key={idx}
                position={[coord.lat, coord.lng]}
                icon={icon}
                eventHandlers={{
                  click: () => onMarkerClick(idx),
                }}
              >
                <Popup>
                  <div>
                    <strong>Pole #{idx + 1}</strong>
                    <br />
                    {coord.lat.toFixed(5)}, {coord.lng.toFixed(5)}
                    <br />
                    {startIndex === idx && <span style={{ color: "#2e7d32" }}>Selected as START</span>}
                    {endIndex === idx && <span style={{ color: "#c62828" }}>Selected as END</span>}
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}
