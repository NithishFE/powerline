"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Activity, AlertTriangle, Zap, Clock, MapPin, CheckCircle, Signal, Battery } from "lucide-react";

const LeafletMap = dynamic(() => import("@/components/LeafletMap"), {
  ssr: false,
});

export default function ServicesPage() {
  // Key Metrics
  const metrics = [
    {
      label: "Total Inspections",
      value: "1,284",
      change: "+12%",
      icon: Activity,
      color: "sky",
      bgColor: "bg-sky-50",
      borderColor: "border-sky-200",
      textColor: "text-sky-600",
    },
    {
      label: "Fault Alerts",
      value: "23",
      change: "3 new",
      icon: AlertTriangle,
      color: "red",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      textColor: "text-red-600",
    },
    {
      label: "Active Drones",
      value: "8",
      change: "Online",
      icon: Zap,
      color: "amber",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
      textColor: "text-amber-600",
    },
    {
      label: "System Uptime",
      value: "99.7%",
      change: "30 days",
      icon: Clock,
      color: "green",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      textColor: "text-green-600",
    },
  ];

  // Performance Metrics
  const performanceMetrics = [
    { label: "Inspection Completion", value: "94%", icon: CheckCircle },
    { label: "Fault Detection Rate", value: "87%", icon: AlertTriangle },
    { label: "Route Coverage", value: "72%", icon: MapPin },
    { label: "Response Time", value: "96%", icon: Clock },
  ];

  // Drone Fleet Data
  const drones = [
    { id: "DR-01", mission: "Line scan Sec-3", battery: 87, status: "active" },
    { id: "DR-02", mission: "Thermal inspection", battery: 64, status: "active" },
    { id: "DR-03", mission: "Standby", battery: 100, status: "idle" },
    { id: "DR-04", mission: "Vegetation survey", battery: 42, status: "active" },
  ];

  // Summary Stats
  const summaryStats = [
    { label: "Km Covered", value: "2,847", icon: MapPin },
    { label: "Hours Flown", value: "186", icon: Clock },
    { label: "Towers Scanned", value: "412", icon: Signal },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto bg-gradient-to-br from-gray-50 via-white to-gray-50 min-h-screen">
      {/* Header with System Status */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-1 w-10 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full"></div>
            <h1 className="text-4xl font-extrabold text-gray-900">Power Line Monitoring Dashboard</h1>
          </div>
          <p className="text-gray-600 text-base">AI-powered drone inspection system — Real-time overview</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 border-2 border-green-300 rounded-lg bg-green-50">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-semibold text-green-700">System Online</span>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className={`${metric.bgColor} border-2 ${metric.borderColor} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${metric.textColor} bg-white rounded-lg p-3`}>
                  <Icon size={24} />
                </div>
                <span className="text-sm font-bold text-gray-600 bg-white px-3 py-1 rounded-full">
                  {metric.change}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-2">{metric.label}</p>
              <p className="text-3xl font-extrabold text-gray-900">{metric.value}</p>
            </div>
          );
        })}
      </div>

      {/* Live Map Section */}
      <div className="bg-white rounded-2xl border-2 border-gray-200 shadow-lg p-6 mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-1 w-10 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full"></div>
          <h2 className="text-2xl font-bold text-gray-900">Live Map</h2>
        </div>
        <p className="text-gray-600 mb-4 text-sm">Power line routes & drone positions</p>

        {/* Leaflet Map Component */}
        <LeafletMap height="400px" showRoutePanel={true} />
      </div>

      {/* Drone Fleet Status */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-1 w-10 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full"></div>
          <h2 className="text-2xl font-bold text-gray-900">Drone Fleet Status</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {drones.map((drone) => (
            <div
              key={drone.id}
              className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">{drone.id}</h3>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    drone.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {drone.status.charAt(0).toUpperCase() + drone.status.slice(1)}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4">{drone.mission}</p>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Battery size={16} className="text-amber-600" />
                      <span className="text-sm font-semibold text-gray-700">Battery</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{drone.battery}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        drone.battery > 70
                          ? "bg-green-500"
                          : drone.battery > 40
                          ? "bg-amber-500"
                          : "bg-red-500"
                      }`}
                      style={{ width: `${drone.battery}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Overview */}
      <div className="bg-white rounded-2xl border-2 border-gray-200 shadow-lg p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-1 w-10 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full"></div>
          <h2 className="text-2xl font-bold text-gray-900">Performance Overview</h2>
        </div>

        {/* Performance Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {performanceMetrics.map((metric) => (
            <div key={metric.label} className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl p-6 border-2 border-sky-200">
              <p className="text-gray-600 text-sm mb-3">{metric.label}</p>
              <p className="text-4xl font-extrabold text-sky-600 mb-2">{metric.value}</p>
              <div className="w-full bg-sky-200 rounded-full h-1.5">
                <div className="h-1.5 bg-sky-500 rounded-full" style={{ width: metric.value }}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {summaryStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-gradient-to-br from-indigo-50 to-blue-50 border-2 border-indigo-200 rounded-xl p-6 text-center"
              >
                <div className="flex justify-center mb-3">
                  <div className="bg-white rounded-lg p-3">
                    <Icon size={24} className="text-indigo-600" />
                  </div>
                </div>
                <p className="text-4xl font-extrabold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-gray-600 font-semibold text-sm">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-center text-gray-600 text-sm">
        <p>ATRISOL Technologies | DRONISIGHT | TGSPDCL Network</p>
      </div>
    </div>
  );
}
