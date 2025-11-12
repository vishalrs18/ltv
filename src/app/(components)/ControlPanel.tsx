"use client";

import React from "react";
import { ExchangeServer, CloudProvider } from "@/types/latency";

interface ControlPanelProps {
  exchanges: ExchangeServer[];
  selectedSource: string | null;
  selectedTarget: string | null;
  timeRange: "1h" | "24h" | "7d" | "30d";
  showRealTime: boolean;
  showHistorical: boolean;
  showRegions: boolean;
  selectedProvider: CloudProvider | "ALL";
  searchTerm: string;
  onSourceChange: (id: string | null) => void;
  onTargetChange: (id: string | null) => void;
  onTimeRangeChange: (range: "1h" | "24h" | "7d" | "30d") => void;
  onToggleRealTime: (show: boolean) => void;
  onToggleHistorical: (show: boolean) => void;
  onToggleRegions: (show: boolean) => void;
  onProviderChange: (provider: CloudProvider | "ALL") => void;
  onSearchChange: (term: string) => void;
}

export default function ControlPanel({
  exchanges,
  selectedSource,
  selectedTarget,
  timeRange,
  showRealTime,
  showHistorical,
  showRegions,
  selectedProvider,
  searchTerm,
  onSourceChange,
  onTargetChange,
  onTimeRangeChange,
  onToggleRealTime,
  onToggleHistorical,
  onToggleRegions,
  onProviderChange,
  onSearchChange,
}: ControlPanelProps) {
  const filteredExchanges = exchanges.filter((ex) => {
    const matchesSearch =
      ex.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ex.exchange.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ex.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesProvider = selectedProvider === "ALL" || ex.cloudProvider === selectedProvider;

    return matchesSearch && matchesProvider;
  });

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      <h2 className="text-xl font-semibold mb-4">Control Panel</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Search Exchanges</label>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name, exchange, or location..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Cloud Provider</label>
        <div className="flex gap-2">
          {["ALL", "AWS", "GCP", "AZURE"].map((provider) => (
            <button
              key={provider}
              onClick={() => onProviderChange(provider as CloudProvider | "ALL")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedProvider === provider ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {provider}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Source Exchange</label>
          <select
            value={selectedSource || ""}
            onChange={(e) => onSourceChange(e.target.value || null)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select source...</option>
            {filteredExchanges.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.name} ({ex.cloudProvider})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Target Exchange</label>
          <select
            value={selectedTarget || ""}
            onChange={(e) => onTargetChange(e.target.value || null)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select target...</option>
            {filteredExchanges.map((ex) => (
              <option key={ex.id} value={ex.id} disabled={ex.id === selectedSource}>
                {ex.name} ({ex.cloudProvider})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Time Range</label>
        <div className="grid grid-cols-4 gap-2">
          {[
            { value: "1h", label: "1 Hour" },
            { value: "24h", label: "24 Hours" },
            { value: "7d", label: "7 Days" },
            { value: "30d", label: "30 Days" },
          ].map((range) => (
            <button
              key={range.value}
              onClick={() => onTimeRangeChange(range.value as "1h" | "24h" | "7d" | "30d")}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                timeRange === range.value ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Visualization Layers</label>
        <div className="space-y-3">
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showRealTime}
              onChange={(e) => onToggleRealTime(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Real-time Connections</span>
          </label>

          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showHistorical}
              onChange={(e) => onToggleHistorical(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Historical Trends</span>
          </label>

          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showRegions}
              onChange={(e) => onToggleRegions(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Cloud Regions</span>
          </label>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Performance Metrics</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Active Exchanges:</span>
            <span className="font-semibold">{exchanges.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Filtered Results:</span>
            <span className="font-semibold">{filteredExchanges.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">System Status:</span>
            <span className="font-semibold text-green-600">● Online</span>
          </div>
        </div>
      </div>
    </div>
  );
}
