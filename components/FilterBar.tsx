"use client";

import React, { useState } from "react";
import { ChevronDown, Zap, MapPin, Circle, Grid3x3, Layers, Square } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface FilterOption {
  id: string;
  label: string;
  placeholder: string;
  icon: LucideIcon;
  options: string[];
  value: string;
  setValue: (value: string) => void;
  color: "sky" | "blue" | "indigo" | "purple" | "violet";
}

interface VoltageOption {
  value: string;
  color: string;
  lightColor: string;
  textColor: string;
  borderColor: string;
  hoverColor: string;
}

interface FilterBarProps {
  filterOptions: FilterOption[];
  voltages?: VoltageOption[];
  selectedVoltages?: string[];
  onVoltageToggle?: (voltage: string) => void;
}

export default function FilterBar({
  filterOptions,
  voltages = [],
  selectedVoltages = [],
  onVoltageToggle = () => {},
}: FilterBarProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-6 mb-6">
      {/* Dropdowns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        {filterOptions.map(({ id, label, placeholder, icon: Icon, options, value, setValue, color }) => (
          <div key={id} className="relative">
            <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">{label}</label>
            <div className="relative">
              <button
                onClick={() => setOpenDropdown(openDropdown === id ? null : id)}
                className={`w-full px-3 py-2.5 border-2 rounded-lg bg-white text-gray-900 text-xs font-semibold hover:border-${color}-400 focus:outline-none focus:ring-2 focus:ring-${color}-500 focus:border-transparent transition-all duration-200 flex items-center justify-between gap-2 ${
                  value ? `border-${color}-400 bg-${color}-50` : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Icon size={16} className={`text-${color}-500 flex-shrink-0`} />
                  <span className="truncate">{value || placeholder}</span>
                </span>
                <ChevronDown
                  size={16}
                  className={`text-gray-600 transition-transform duration-200 flex-shrink-0 ${openDropdown === id ? "rotate-180" : ""}`}
                />
              </button>

              {/* Dropdown Menu */}
              {openDropdown === id && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border-2 border-gray-300 rounded-lg shadow-2xl z-50 overflow-hidden">
                  <div className="max-h-48 overflow-y-auto">
                    {options.map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setValue(option);
                          setOpenDropdown(null);
                        }}
                        className={`w-full px-3 py-2 text-left text-xs font-medium transition-all duration-150 flex items-center gap-2 border-l-4 ${
                          value === option
                            ? `bg-${color}-50 text-${color}-700 border-l-${color}-500`
                            : `text-gray-700 hover:bg-gray-50 border-l-transparent hover:border-l-gray-400`
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${value === option ? `bg-${color}-500` : "bg-gray-300"}`}></span>
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Voltage Filter Buttons */}
      {voltages.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {voltages.map(({ value, color, lightColor, textColor, borderColor, hoverColor }) => (
            <button
              key={value}
              onClick={() => onVoltageToggle(value)}
              className={`px-4 py-2 rounded-lg font-bold text-xs transition-all duration-200 flex items-center gap-1.5 border-2 ${
                selectedVoltages.includes(value)
                  ? `${color} text-white shadow-lg shadow-${color.split('-')[0]}-500/50 scale-105 hover:scale-110`
                  : `border-${color.split('-')[0]}-300 ${lightColor} ${textColor} ${hoverColor} hover:shadow-md hover:scale-105`
              }`}
            >
              <Zap size={16} className="stroke-current" />
              {value}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
