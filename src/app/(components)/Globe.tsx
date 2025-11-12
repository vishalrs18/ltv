"use client";
import { useEffect, useState, useRef, useMemo } from "react";
import dynamic from "next/dynamic";
import { ExchangeServer, LatencyData, LatencyLevel, CloudProvider } from "@/types/latency";
import { useLatencyData } from "@/hooks/useLatencyData";

const Globe = dynamic(() => import("react-globe.gl"), { ssr: false });

interface WorldGlobeProps {
  onExchangesLoaded?: (exchanges: ExchangeServer[]) => void;
  showRealTime?: boolean;
  showRegions?: boolean;
  selectedProvider?: CloudProvider | "ALL";
}

export default function WorldGlobe({
  onExchangesLoaded,
  showRealTime = true,
  showRegions = true,
  selectedProvider = "ALL",
}: WorldGlobeProps) {
  const [exchanges, setExchanges] = useState<ExchangeServer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<any>(null);

  // Get exchange server IDs for latency hook
  const serverIds = exchanges.map((e) => e.id);

  // Fetch real-time latency data
  const { latencies, loading: latencyLoading } = useLatencyData(serverIds, 50000);

  // Handle responsive sizing
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    updateDimensions();

    window.addEventListener("resize", updateDimensions);

    const timer = setTimeout(updateDimensions, 300);

    return () => {
      window.removeEventListener("resize", updateDimensions);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const fetchExchanges = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/exchanges");
        if (!response.ok) throw new Error("Failed to fetch exchanges");

        const data = await response.json();
        setExchanges(data);
        setError(null);

        if (onExchangesLoaded) {
          onExchangesLoaded(data);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load data");
        console.error("Error fetching exchanges:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchExchanges();
  }, [onExchangesLoaded]);

  const getColor = (level: LatencyLevel) => {
    switch (level) {
      case LatencyLevel.LOW:
        return "green";
      case LatencyLevel.MEDIUM:
        return "yellow";
      case LatencyLevel.HIGH:
        return "red";
      default:
        return "gray";
    }
  };

  const getProviderColor = (provider: string) => {
    switch (provider) {
      case "AWS":
        return "orange";
      case "AZURE":
        return "blue";
      case "GCP":
        return "purple";
      default:
        return "white";
    }
  };

  const arcsData = useMemo(
    () =>
      latencies.map((conn: LatencyData) => {
        const from = exchanges.find((e) => e.id === conn.sourceId);
        const to = exchanges.find((e) => e.id === conn.targetId);

        return {
          ...conn,
          startLat: from?.coordinates.latitude,
          startLng: from?.coordinates.longitude,
          endLat: to?.coordinates.latitude,
          endLng: to?.coordinates.longitude,
          color: getColor(conn.level),
        };
      }),
    [latencies, exchanges]
  );

  const filteredExchanges = exchanges.filter(
    (ex) => selectedProvider === "ALL" || ex.cloudProvider === selectedProvider
  );

  const filteredPointsData = filteredExchanges.map((exchange) => ({
    ...exchange,
    lat: exchange.coordinates.latitude,
    lng: exchange.coordinates.longitude,
  }));

  const filteredArcsData = showRealTime
    ? arcsData.filter((arc) => {
        const sourceVisible = filteredExchanges.some((ex) => ex.id === arc.sourceId);
        const targetVisible = filteredExchanges.some((ex) => ex.id === arc.targetId);
        return sourceVisible && targetVisible;
      })
    : [];

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-full bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-200">Loading globe visualization...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center w-full h-full bg-gray-900">
        <div className="text-center text-red-400">
          <p className="text-xl mb-2">⚠️ Error loading data</p>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full h-full bg-gray-900">
      {latencyLoading && showRealTime && (
        <div className="absolute top-4 right-4 z-10 bg-blue-500 text-white px-3 py-1 rounded-full text-sm shadow-lg">
          Updating latency...
        </div>
      )}

      <Globe
        ref={globeRef}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
        backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
        width={dimensions.width}
        height={dimensions.height}
        pointsData={filteredPointsData}
        pointLat="lat"
        pointLng="lng"
        pointColor={(d) => {
          const data = d as ExchangeServer;
          return getProviderColor(data.cloudProvider);
        }}
        pointAltitude={0.02}
        pointRadius={0.5}
        pointLabel={(d) => {
          const data = d as ExchangeServer;
          return `
            <div style="background: rgba(0,0,0,0.8); padding: 8px; border-radius: 4px; color: white;">
              <strong>${data.name}</strong><br/>
              Exchange: ${data.exchange}<br/>
              Location: ${data.location}<br/>
              Provider: ${data.cloudProvider}<br/>
              Region: ${data.region}
            </div>
          `;
        }}
        arcsData={filteredArcsData}
        arcColor={(d) => {
          const data = d as LatencyData & { color: string };
          return data.color;
        }}
        arcDashLength={0.4}
        arcDashGap={0.15}
        arcDashAnimateTime={2000}
        arcAltitudeAutoScale={0.5}
        arcStroke={0.5}
        arcLabel={(d) => {
          const data = d as LatencyData;
          const from = exchanges.find((e) => e.id === data.sourceId);
          const to = exchanges.find((e) => e.id === data.targetId);
          return `
            <div style="background: rgba(0,0,0,0.8); padding: 8px; border-radius: 4px; color: white;">
              <strong>Latency: ${data.latency}ms</strong><br/>
              From: ${from?.name || data.sourceId}<br/>
              To: ${to?.name || data.targetId}<br/>
              Status: ${data.level}
            </div>
          `;
        }}
      />

      <div className="absolute bottom-4 left-4 bg-gray-900 bg-opacity-90 text-white p-4 rounded-lg shadow-lg max-w-xs">
        <h3 className="font-semibold mb-3">Legend</h3>

        <div className="mb-3">
          <p className="text-xs text-gray-400 mb-2">Cloud Providers:</p>
          <div className="flex flex-col gap-1 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span>AWS</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span>GCP</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span>Azure</span>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs text-gray-400 mb-2">Latency Status:</p>
          <div className="flex flex-col gap-1 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Low (&lt;50ms)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span>Medium (50-100ms)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span>High (&gt;100ms)</span>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-700">
          <p className="text-xs text-gray-400">Active Connections: {latencies.length}</p>
          <p className="text-xs text-gray-400">Exchange Servers: {exchanges.length}</p>
        </div>
      </div>
    </div>
  );
}
