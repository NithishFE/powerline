"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  CircleMarker,
  useMap,
} from "react-leaflet";
import L, { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import { X, AlertCircle, CheckCircle2, Wifi, Battery, MapPin, Clock } from "lucide-react";

// ============ Types ============
interface Tower {
  id: string;
  name: string;
  lat: number;
  lng: number;
  voltage: string;
  status: "good" | "defective" | "maintenance";
  lastInspection: string;
  nextInspection: string;
  coordinates: string;
  lastUpdate: string;
}

interface Drone {
  id: string;
  lat: number;
  lng: number;
  mission: string;
  battery: number;
  status: "active" | "idle" | "returning";
}

// ============ Mock Data Generator ============
const generateMockTowers = (): Tower[] => [
  {
    id: "TWR-001",
    name: "Tower South-1",
    lat: 12.9716,
    lng: 77.5946,
    voltage: "400KV",
    status: "good",
    lastInspection: "2024-03-15",
    nextInspection: "2024-06-15",
    coordinates: "Lat: 12.9716, Lng: 77.5946",
    lastUpdate: "2 hours ago",
  },
  {
    id: "TWR-002",
    name: "Tower South-2",
    lat: 12.9726,
    lng: 77.5956,
    voltage: "220KV",
    status: "defective",
    lastInspection: "2024-03-10",
    nextInspection: "2024-04-10",
    coordinates: "Lat: 12.9726, Lng: 77.5956",
    lastUpdate: "30 mins ago",
  },
  {
    id: "TWR-003",
    name: "Tower South-3",
    lat: 12.9736,
    lng: 77.5966,
    voltage: "132KV",
    status: "good",
    lastInspection: "2024-03-20",
    nextInspection: "2024-06-20",
    coordinates: "Lat: 12.9736, Lng: 77.5966",
    lastUpdate: "1 hour ago",
  },
  {
    id: "TWR-004",
    name: "Tower South-4",
    lat: 12.9746,
    lng: 77.5976,
    voltage: "33KV",
    status: "maintenance",
    lastInspection: "2024-03-05",
    nextInspection: "2024-05-05",
    coordinates: "Lat: 12.9746, Lng: 77.5976",
    lastUpdate: "15 mins ago",
  },
  {
    id: "TWR-005",
    name: "Tower South-5",
    lat: 12.9756,
    lng: 77.5986,
    voltage: "11KV",
    status: "good",
    lastInspection: "2024-03-18",
    nextInspection: "2024-06-18",
    coordinates: "Lat: 12.9756, Lng: 77.5986",
    lastUpdate: "45 mins ago",
  },
];

const generateMockDrones = (): Drone[] => [
  {
    id: "DR-01",
    lat: 12.972,
    lng: 77.595,
    mission: "Line scan Sec-3",
    battery: 87,
    status: "active",
  },
  {
    id: "DR-02",
    lat: 12.974,
    lng: 77.597,
    mission: "Thermal inspection",
    battery: 64,
    status: "active",
  },
  {
    id: "DR-03",
    lat: 12.970,
    lng: 77.593,
    mission: "Standby",
    battery: 100,
    status: "idle",
  },
];

// ============ Icon Creator ============
const createTowerIcon = (status: "good" | "defective" | "maintenance") => {
  const color =
    status === "defective"
      ? "#dc2626"
      : status === "maintenance"
      ? "#f59e0b"
      : "#16a34a";

  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>
      <circle cx='16' cy='16' r='14' fill='${color}' stroke='white' stroke-width='2'/>
      <circle cx='16' cy='16' r='10' fill='${color}' opacity='0.3'/>
      <text x='16' y='20' text-anchor='middle' font-size='12' font-weight='bold' fill='white'>T</text>
    </svg>
  `;

  return new L.Icon({
    iconUrl: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
    className: "tower-marker",
  });
};

const createDroneIcon = (battery: number) => {
  const color = battery > 70 ? "#3b82f6" : battery > 40 ? "#f59e0b" : "#dc2626";

  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'>
      <circle cx='14' cy='14' r='12' fill='${color}' stroke='white' stroke-width='2'/>
      <circle cx='14' cy='14' r='8' fill='${color}' opacity='0.2'/>
      <text x='14' y='18' text-anchor='middle' font-size='11' font-weight='bold' fill='white'>D</text>
    </svg>
  `;

  return new L.Icon({
    iconUrl: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
    className: "drone-marker",
  });
};

// ============ Fit bounds component ============
function FitBounds({ towers, drones }: { towers: Tower[]; drones: Drone[] }) {
  const map = useMap();
  useEffect(() => {
    const allPoints = [
      ...towers.map((t) => [t.lat, t.lng] as LatLngExpression),
      ...drones.map((d) => [d.lat, d.lng] as LatLngExpression),
    ];

    if (allPoints.length === 0) return;
    const bounds = L.latLngBounds(allPoints);
    map.fitBounds(bounds, { padding: [80, 80] });
  }, [towers, drones, map]);

  return null;
}

// ============ Main Component ============
interface LeafletMapProps {
  height?: string;
  towers?: Tower[];
  drones?: Drone[];
}

export default function LeafletMap({
  height = "600px",
  towers: externalTowers,
  drones: externalDrones,
}: LeafletMapProps) {
  const towers = externalTowers || useMemo(() => generateMockTowers(), []);
  const drones = externalDrones || useMemo(() => generateMockDrones(), []);

  const [selectedTower, setSelectedTower] = useState<Tower | null>(null);
  const [selectedDrone, setSelectedDrone] = useState<Drone | null>(null);
  const [hoverTower, setHoverTower] = useState<Tower | null>(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <style>{`
        .map-wrapper {
          width: 100%;
          height: ${height};
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid #e6e6e6;
          position: relative;
          z-index: 1;
        }
        .leaflet-popup-content-wrapper {
          border-radius: 8px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }
        .leaflet-popup-tip {
          background: white;
        }
        .tower-marker,
        .drone-marker {
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
          transition: filter 0.2s ease;
        }
        .tower-marker:hover,
        .drone-marker:hover {
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3)) brightness(1.1);
        }
        /* Ensure modals are always on top */
        .modal-container {
          position: fixed;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(4px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .modal-content {
          background: white;
          width: 100vw;
          height: 100vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          z-index: 10000;
        }
      `}</style>

      <div className="map-wrapper" style={{ position: "relative" }}>
        {/* Hover Tooltip */}
        {hoverTower && (
          <div
            className="absolute bg-white rounded-lg shadow-lg p-3 z-50 pointer-events-none"
            style={{
              left: "20px",
              top: "20px",
              minWidth: "200px",
              border: `2px solid ${hoverTower.status === "defective" ? "#dc2626" : hoverTower.status === "maintenance" ? "#f59e0b" : "#16a34a"}`,
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-bold text-gray-900 text-sm">{hoverTower.name}</h4>
                <p className="text-xs text-gray-600 mt-1">{hoverTower.voltage}</p>
                <p className="text-xs text-gray-600">ID: {hoverTower.id}</p>
                <div className="mt-2 flex items-center gap-1">
                  {hoverTower.status === "defective" ? (
                    <AlertCircle size={14} className="text-red-600" />
                  ) : (
                    <CheckCircle2 size={14} className="text-green-600" />
                  )}
                  <span className="text-xs font-semibold capitalize text-gray-700">{hoverTower.status}</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Click for full details</p>
          </div>
        )}

        {/* Map */}
        <MapContainer
          center={[12.9716, 77.5946]}
          zoom={14}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <FitBounds towers={towers} drones={drones} />

          {/* Render Towers */}
          {towers.map((tower) => (
            <Marker
              key={tower.id}
              position={[tower.lat, tower.lng]}
              icon={createTowerIcon(tower.status)}
              eventHandlers={{
                click: () => setSelectedTower(tower),
                mouseover: () => setHoverTower(tower),
                mouseout: () => setHoverTower(null),
              }}
            />
          ))}

          {/* Render Drones */}
          {drones.map((drone) => (
            <CircleMarker
              key={drone.id}
              center={[drone.lat, drone.lng]}
              radius={8}
              fillColor={drone.battery > 70 ? "#3b82f6" : drone.battery > 40 ? "#f59e0b" : "#dc2626"}
              color="white"
              weight={2}
              opacity={1}
              fillOpacity={0.9}
              eventHandlers={{
                click: () => setSelectedDrone(drone),
              }}
            />
          ))}
        </MapContainer>
      </div>

      {/* Full Screen Modal - Tower Details */}
      {selectedTower && (
        <div className="modal-container">
          <div className="modal-content">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-sky-50 via-white to-blue-50 border-b border-gray-300 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-lg flex items-center justify-center text-white font-bold text-2xl ${
                    selectedTower.status === "defective"
                      ? "bg-red-500"
                      : selectedTower.status === "maintenance"
                      ? "bg-amber-500"
                      : "bg-green-500"
                  }`}
                >
                  T
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedTower.name}</h2>
                  <p className="text-gray-600 text-sm">{selectedTower.id}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTower(null)}
                className="p-2 hover:bg-gray-200 rounded-lg transition"
              >
                <X size={28} className="text-gray-600" />
              </button>
            </div>

            {/* Main Content Area */}
            <div className="flex flex-1 overflow-hidden">
              {/* Left Panel - Inspection Details */}
              <div className="w-80 bg-gradient-to-b from-gray-50 to-white border-r border-gray-300 overflow-y-auto p-6 space-y-6">
                {/* Status Badge */}
                <div
                  className={`p-4 rounded-lg border-2 flex items-start gap-3 ${
                    selectedTower.status === "defective"
                      ? "bg-red-50 border-red-300"
                      : selectedTower.status === "maintenance"
                      ? "bg-amber-50 border-amber-300"
                      : "bg-green-50 border-green-300"
                  }`}
                >
                  <div>
                    {selectedTower.status === "defective" ? (
                      <>
                        <h3 className="font-bold text-red-900 text-sm">Defective - Requires Immediate Attention</h3>
                        <p className="text-xs text-red-700 mt-1">This tower has identified issues</p>
                      </>
                    ) : selectedTower.status === "maintenance" ? (
                      <>
                        <h3 className="font-bold text-amber-900 text-sm">Under Maintenance</h3>
                        <p className="text-xs text-amber-700 mt-1">Maintenance work in progress</p>
                      </>
                    ) : (
                      <>
                        <h3 className="font-bold text-green-900 text-sm">Operational - Good Condition</h3>
                        <p className="text-xs text-green-700 mt-1">Functioning normally</p>
                      </>
                    )}
                  </div>
                </div>

                {/* Location & Specs */}
                <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
                  <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Location Details</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="text-gray-600 font-semibold">Coordinates</p>
                      <p className="text-gray-900 font-mono text-xs">{selectedTower.coordinates}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 font-semibold">Voltage Level</p>
                      <p className="inline-block px-3 py-1 bg-blue-200 text-blue-800 rounded-full font-bold text-xs mt-1">
                        {selectedTower.voltage}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Inspection Schedule */}
                <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
                  <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Inspection Schedule</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="text-gray-600 font-semibold">Last Inspection</p>
                      <p className="text-gray-900">{selectedTower.lastInspection}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 font-semibold">Next Scheduled</p>
                      <p className="text-gray-900">{selectedTower.nextInspection}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 font-semibold">Last Update</p>
                      <p className="text-gray-900">{selectedTower.lastUpdate}</p>
                    </div>
                  </div>
                </div>

                {/* Area Info */}
                <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
                  <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Area Information</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="text-gray-600 font-semibold">Drone Inspection</p>
                      <p className="text-gray-900">Thermal Scan</p>
                    </div>
                    <div>
                      <p className="text-gray-600 font-semibold">LIDAR Survey</p>
                      <p className="text-gray-900">Available</p>
                    </div>
                    <div>
                      <p className="text-gray-600 font-semibold">Section</p>
                      <p className="text-gray-900">Sec-3</p>
                    </div>
                  </div>
                </div>

                {/* GPS Coordinates */}
                <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-2">
                  <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-3">GPS Coordinates</h3>
                  <div className="text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Lat:</span>
                      <span className="font-mono text-gray-900 font-semibold">{selectedTower.lat.toFixed(4)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Lng:</span>
                      <span className="font-mono text-gray-900 font-semibold">{selectedTower.lng.toFixed(4)}</span>
                    </div>
                  </div>
                </div>

                {/* Updates Log */}
                <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
                  <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Updates</h3>
                  <div className="space-y-2 text-xs">
                    <div className="pb-2 border-b border-gray-200">
                      <p className="text-gray-600">2024-03-15</p>
                      <p className="text-gray-900 text-xs">Thermal scan completed - No anomalies</p>
                    </div>
                    <div className="pb-2 border-b border-gray-200">
                      <p className="text-gray-600">2024-03-20</p>
                      <p className="text-gray-900 text-xs">Vegetation clearance done</p>
                    </div>
                    <div>
                      <p className="text-gray-600">2024-03-25</p>
                      <p className="text-gray-900 text-xs">Routine maintenance completed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Panel - Map */}
              <div className="flex-1 bg-gray-100 relative">
                {/* Map placeholder showing carousel */}
                <div className="w-full h-full bg-gray-200 flex items-center justify-center relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=600&fit=crop"
                    alt="Tower inspection"
                    className="w-full h-full object-cover"
                  />
                  {/* Carousel controls */}
                  <div className="absolute top-4 left-4 right-4 flex items-center gap-2">
                    <div className="flex-1 bg-gray-800/60 text-white px-3 py-2 rounded text-xs font-semibold">
                      Drone Inspection Thermal Scan LIDAR Survey
                    </div>
                  </div>
                  {/* Thumbnails at bottom */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                    {["https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=100&fit=crop", "https://images.unsplash.com/photo-1581092335281-b34c5f1b37f5?w=100&fit=crop", "https://images.unsplash.com/photo-1581092162562-40038f60a543?w=100&fit=crop", "https://images.unsplash.com/photo-1581092127291-91b1f37cdc41?w=100&fit=crop"].map((src, idx) => (
                      <div
                        key={idx}
                        className="w-20 h-16 bg-gray-300 rounded cursor-pointer hover:opacity-80 transition border-2 border-white overflow-hidden"
                      >
                        <img src={src} alt={`Thumbnail ${idx + 2}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Panel - Performance & Stats */}
              <div className="w-80 bg-gradient-to-b from-gray-50 to-white border-l border-gray-300 overflow-y-auto p-6 space-y-6">
                {/* Performance Overview */}
                <div className="space-y-3">
                  <h3 className="font-bold text-gray-900 uppercase text-sm tracking-wide">Performance Metrics</h3>
                  <div className="bg-white rounded-lg border border-gray-200 p-3 space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-700 font-semibold text-sm">Inspection Completion</span>
                        <span className="text-green-600 font-bold text-sm">94%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: "94%" }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-700 font-semibold text-sm">Fault Detection Rate</span>
                        <span className="text-blue-600 font-bold text-sm">87%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: "87%" }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-700 font-semibold text-sm">Route Coverage</span>
                        <span className="text-purple-600 font-bold text-sm">72%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: "72%" }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-700 font-semibold text-sm">Response Time</span>
                        <span className="text-teal-600 font-bold text-sm">96%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-teal-500 h-2 rounded-full" style={{ width: "96%" }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Statistics */}
                <div className="space-y-3">
                  <h3 className="font-bold text-gray-900 uppercase text-sm tracking-wide">Statistics</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
                      <p className="text-2xl font-bold text-sky-600">2,847</p>
                      <p className="text-gray-600 text-xs mt-1">Km Covered</p>
                    </div>
                    <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
                      <p className="text-2xl font-bold text-blue-600">186</p>
                      <p className="text-gray-600 text-xs mt-1">Hours Flown</p>
                    </div>
                    <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
                      <p className="text-2xl font-bold text-indigo-600">412</p>
                      <p className="text-gray-600 text-xs mt-1">Towers Scanned</p>
                    </div>
                    <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
                      <p className="text-2xl font-bold text-purple-600">99.7%</p>
                      <p className="text-gray-600 text-xs mt-1">System Uptime</p>
                    </div>
                  </div>
                </div>

                {/* Maintenance History */}
                <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
                  <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Maintenance History</h3>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-start gap-2">
                      <span className="text-gray-400 font-bold">•</span>
                      <div>
                        <p className="text-gray-900 font-semibold">Routine Inspection</p>
                        <p className="text-gray-600">2024-03-15</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-gray-400 font-bold">•</span>
                      <div>
                        <p className="text-gray-900 font-semibold">Vegetation Clearance</p>
                        <p className="text-gray-600">2024-03-10</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-gray-400 font-bold">•</span>
                      <div>
                        <p className="text-gray-900 font-semibold">Paint Repair</p>
                        <p className="text-gray-600">2024-02-28</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="bg-white border-t border-gray-300 px-8 py-4 flex gap-3 justify-center">
              <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition min-w-48">
                Schedule Inspection
              </button>
              <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition min-w-48">
                View Full Report
              </button>
              <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition min-w-48">
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Drone Details Modal (smaller, informational) */}
      {selectedDrone && (
        <div className="modal-container" style={{ zIndex: 9999 }}>
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full" style={{ zIndex: 10000 }}>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 flex items-center justify-between border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  D
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{selectedDrone.id}</h3>
                  <p className="text-xs text-gray-600">{selectedDrone.mission}</p>
                </div>
              </div>
              <button onClick={() => setSelectedDrone(null)} className="p-1 hover:bg-gray-200 rounded">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 font-semibold">Status</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    selectedDrone.status === "active"
                      ? "bg-green-100 text-green-800"
                      : selectedDrone.status === "idle"
                      ? "bg-gray-100 text-gray-800"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {selectedDrone.status.charAt(0).toUpperCase() + selectedDrone.status.slice(1)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-600 font-semibold flex items-center gap-2">
                  <Battery size={16} /> Battery
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        selectedDrone.battery > 70
                          ? "bg-green-500"
                          : selectedDrone.battery > 40
                          ? "bg-amber-500"
                          : "bg-red-500"
                      }`}
                      style={{ width: `${selectedDrone.battery}%` }}
                    />
                  </div>
                  <span className="font-bold text-gray-900 w-12 text-right">{selectedDrone.battery}%</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-600 font-semibold flex items-center gap-2">
                  <Wifi size={16} /> Coordinates
                </span>
                <span className="text-sm text-gray-900 font-mono">
                  {selectedDrone.lat.toFixed(4)}, {selectedDrone.lng.toFixed(4)}
                </span>
              </div>

              <button className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition mt-4">
                Track Live
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
