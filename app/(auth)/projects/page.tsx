"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { MapPin, Circle, Grid3x3, Layers, Square, Zap } from "lucide-react";
import FilterBar from "@/components/FilterBar";

const LeafletMap = dynamic(() => import("@/components/LeafletMap"), {
  ssr: false,
});

export default function ProjectsPage() {
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedCircle, setSelectedCircle] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedSubDivision, setSelectedSubDivision] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [selectedVoltages, setSelectedVoltages] = useState<string[]>([]);

  const regions = ["Region North", "Region South", "Region East", "Region West"];
  const circles = ["Circle A", "Circle B", "Circle C", "Circle D"];
  const divisions = ["Division North", "Division South", "Division East", "Division West"];
  const subDivisions = ["Sub Division 1A", "Sub Division 1B", "Sub Division 2A", "Sub Division 2B"];
  const sections = ["Section A", "Section B", "Section C", "Section D"];

  const voltages = [
    { value: "400KV", color: "bg-red-500", lightColor: "bg-red-50", textColor: "text-red-700", borderColor: "border-red-300", hoverColor: "hover:bg-red-100" },
    { value: "220KV", color: "bg-orange-500", lightColor: "bg-orange-50", textColor: "text-orange-700", borderColor: "border-orange-300", hoverColor: "hover:bg-orange-100" },
    { value: "132KV", color: "bg-amber-500", lightColor: "bg-amber-50", textColor: "text-amber-700", borderColor: "border-amber-300", hoverColor: "hover:bg-amber-100" },
    { value: "33KV", color: "bg-green-500", lightColor: "bg-green-50", textColor: "text-green-700", borderColor: "border-green-300", hoverColor: "hover:bg-green-100" },
    { value: "11KV", color: "bg-blue-500", lightColor: "bg-blue-50", textColor: "text-blue-700", borderColor: "border-blue-300", hoverColor: "hover:bg-blue-100" },
  ];

  const toggleVoltage = (voltage: string) => {
    setSelectedVoltages((prev) =>
      prev.includes(voltage) ? prev.filter((v) => v !== voltage) : [...prev, voltage]
    );
  };

  const filterOptions = [
    { id: "region", label: "SELECT REGION", placeholder: "Choose Region", icon: MapPin, options: regions, value: selectedRegion, setValue: setSelectedRegion, color: "sky" as const },
    { id: "circle", label: "SELECT CIRCLE", placeholder: "Choose Circle", icon: Circle, options: circles, value: selectedCircle, setValue: setSelectedCircle, color: "blue" as const },
    { id: "division", label: "SELECT DIVISION", placeholder: "Choose Division", icon: Grid3x3, options: divisions, value: selectedDivision, setValue: setSelectedDivision, color: "indigo" as const },
    { id: "subdivision", label: "SELECT SUB DIVISION", placeholder: "Choose Sub Division", icon: Layers, options: subDivisions, value: selectedSubDivision, setValue: setSelectedSubDivision, color: "purple" as const },
    { id: "section", label: "SELECT SECTION", placeholder: "Choose Section", icon: Square, options: sections, value: selectedSection, setValue: setSelectedSection, color: "violet" as const },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto bg-gradient-to-br from-gray-50 via-white to-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-1 w-10 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full"></div>
          <h1 className="text-3xl font-extrabold text-gray-900">Projects</h1>
        </div>
        <p className="text-gray-600 text-sm">Manage and filter inspection projects – TGSPDCL Network</p>
      </div>

      {/* Filter Section */}
      <FilterBar 
        filterOptions={filterOptions}
        voltages={voltages}
        selectedVoltages={selectedVoltages}
        onVoltageToggle={toggleVoltage}
      />

      {/* Map Section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-6 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="h-1 w-8 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full"></div>
          <h2 className="text-xl font-bold text-gray-900">Project Map</h2>
        </div>
        <p className="text-gray-600 mb-4 text-xs">Click on a tower marker to view detailed information and inspection history</p>
        <LeafletMap height="600px" showRoutePanel={true} />
      </div>

      {/* Selected Filters Display */}
      {(selectedRegion || selectedCircle || selectedDivision || selectedSubDivision || selectedSection || selectedVoltages.length > 0) && (
        <div className="p-4 bg-gradient-to-r from-sky-50 via-blue-50 to-indigo-50 border-2 border-sky-300 rounded-lg shadow-lg">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-1 w-6 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full"></div>
            <h3 className="text-xs font-bold text-sky-900 uppercase tracking-wide">Active Filters</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedRegion && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-500 text-white rounded-full text-xs font-semibold shadow-lg hover:shadow-xl transition-shadow">
                <MapPin size={14} />
                {selectedRegion}
              </span>
            )}
            {selectedCircle && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-500 text-white rounded-full text-xs font-semibold shadow-lg hover:shadow-xl transition-shadow">
                <Circle size={14} />
                {selectedCircle}
              </span>
            )}
            {selectedDivision && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500 text-white rounded-full text-xs font-semibold shadow-lg hover:shadow-xl transition-shadow">
                <Grid3x3 size={14} />
                {selectedDivision}
              </span>
            )}
            {selectedSubDivision && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-500 text-white rounded-full text-xs font-semibold shadow-lg hover:shadow-xl transition-shadow">
                <Layers size={14} />
                {selectedSubDivision}
              </span>
            )}
            {selectedSection && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-violet-500 text-white rounded-full text-xs font-semibold shadow-lg hover:shadow-xl transition-shadow">
                <Square size={14} />
                {selectedSection}
              </span>
            )}
            {selectedVoltages.map((voltage) => {
              const voltageConfig = voltages.find((v) => v.value === voltage);
              return (
                <span
                  key={voltage}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 ${voltageConfig?.color} text-white rounded-full text-xs font-semibold shadow-lg hover:shadow-xl transition-shadow`}
                >
                  <Zap size={14} />
                  {voltage}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
