"use client";

import { useState } from "react";
import WorldGlobe from "./(components)/Globe";
import ControlPanel from "./(components)/ControlPanel";
import LatencyChart from "./(components)/LatencyChart";
import { CloudProvider } from "@/types/latency";
import { useHistoricalLatency } from "@/hooks/useHistoricalLatency";
import { ErrorBoundary } from "./(components)/ErrorBoundary";

export default function Home() {
  const [exchanges, setExchanges] = useState<any[]>([]);
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<"1h" | "24h" | "7d" | "30d">("24h");
  const [showRealTime, setShowRealTime] = useState(true);
  const [showHistorical, setShowHistorical] = useState(true);
  const [showRegions, setShowRegions] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState<CloudProvider | "ALL">("ALL");
  const [searchTerm, setSearchTerm] = useState("");

  const { data: historicalData, loading: historicalLoading } = useHistoricalLatency(
    selectedSource,
    selectedTarget,
    timeRange
  );

  return (
    <ErrorBoundary>
      <div className="w-full h-full flex overflow-hidden">
        <div className="flex-1 min-w-0 h-full">
          <WorldGlobe
            onExchangesLoaded={setExchanges}
            showRealTime={showRealTime}
            showRegions={showRegions}
            selectedProvider={selectedProvider}
          />
        </div>

        <div className="w-96 h-full overflow-y-auto bg-gray-50 border-l border-gray-200">
          <div className="p-4 space-y-4">
            <ControlPanel
              exchanges={exchanges}
              selectedSource={selectedSource}
              selectedTarget={selectedTarget}
              timeRange={timeRange}
              showRealTime={showRealTime}
              showHistorical={showHistorical}
              showRegions={showRegions}
              selectedProvider={selectedProvider}
              searchTerm={searchTerm}
              onSourceChange={setSelectedSource}
              onTargetChange={setSelectedTarget}
              onTimeRangeChange={setTimeRange}
              onToggleRealTime={setShowRealTime}
              onToggleHistorical={setShowHistorical}
              onToggleRegions={setShowRegions}
              onProviderChange={setSelectedProvider}
              onSearchChange={setSearchTerm}
            />

            {showHistorical && <LatencyChart data={historicalData} loading={historicalLoading} />}
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}
