"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { MapPin, Circle, Grid3x3, Layers, Square, Zap, Plus, Upload, X } from "lucide-react";
import FilterBar from "@/components/FilterBar";

const LeafletMap = dynamic(() => import("@/components/LeafletMap"), {
  ssr: false,
});

export default function PlanPage() {
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedCircle, setSelectedCircle] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedSubDivision, setSelectedSubDivision] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [selectedVoltages, setSelectedVoltages] = useState<string[]>([]);
  const [showAddAssetModal, setShowAddAssetModal] = useState(false);
  const [formData, setFormData] = useState({
    assetName: "",
    assetType: "",
    location: "",
    description: "",
  });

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

  const handleAddAsset = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Adding asset:", formData);
    setFormData({ assetName: "", assetType: "", location: "", description: "" });
    setShowAddAssetModal(false);
  };

  const handleBulkUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log("Bulk upload file:", file.name);
      // Later: call API to upload the file
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto bg-gradient-to-br from-gray-50 via-white to-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-1 w-10 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full"></div>
          <h1 className="text-3xl font-extrabold text-gray-900">Plan</h1>
        </div>
        <p className="text-gray-600 text-sm">Plan and schedule drone inspections</p>
      </div>

      {/* Filter Section with Action Buttons */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-6 mb-6">
        {/* Filters */}
        <FilterBar 
          filterOptions={filterOptions}
          voltages={voltages}
          selectedVoltages={selectedVoltages}
          onVoltageToggle={toggleVoltage}
        />

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          {/* Add Asset Button */}
          <button
            onClick={() => setShowAddAssetModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Plus size={18} />
            Add Asset
          </button>

          {/* Bulk Upload Asset Button */}
          <label className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl cursor-pointer">
            <Upload size={18} />
            Bulk Upload Asset
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleBulkUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Inspection Area Map */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-6 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="h-1 w-8 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full"></div>
          <h2 className="text-xl font-bold text-gray-900">Inspection Area Map</h2>
        </div>
        <p className="text-gray-600 mb-4 text-xs">Click on a tower to add an asset type</p>
        <LeafletMap height="600px" showRoutePanel={true} />
      </div>

      {/* Add Asset Modal */}
      {showAddAssetModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center">
                  <Plus size={20} className="text-sky-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Add Asset</h3>
              </div>
              <button
                onClick={() => setShowAddAssetModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleAddAsset} className="p-6 space-y-4">
              {/* Asset Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Asset Name</label>
                <input
                  type="text"
                  value={formData.assetName}
                  onChange={(e) => setFormData({ ...formData, assetName: e.target.value })}
                  placeholder="Enter asset name"
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition text-sm"
                  required
                />
              </div>

              {/* Asset Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Asset Type</label>
                <select
                  value={formData.assetType}
                  onChange={(e) => setFormData({ ...formData, assetType: e.target.value })}
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition text-sm"
                  required
                >
                  <option value="">Select asset type</option>
                  <option value="tower">Tower</option>
                  <option value="pole">Pole</option>
                  <option value="line">Power Line</option>
                  <option value="substation">Substation</option>
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Enter location"
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition text-sm"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter asset description"
                  rows={3}
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition text-sm"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowAddAssetModal(false)}
                  className="flex-1 px-4 py-2.5 border-2 border-gray-300 text-gray-900 font-semibold rounded-lg hover:bg-gray-50 transition text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-lg transition text-sm"
                >
                  Add Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
