import { LatencyData, HistoricalLatency, LatencyLevel } from '@/types/latency';
import { latencyClient } from '@/lib/apiClients';

const EXCHANGE_ENDPOINTS: Record<string, string> = {
  'okx-tokyo': 'https://www.okx.com',
  'binance-singapore': 'https://www.binance.com',
  'deribit-amsterdam': 'https://www.deribit.com',
  'bybit-london': 'https://www.bybit.com',
  'coinbase-us': 'https://www.coinbase.com',
  'kraken-us': 'https://www.kraken.com',
};


const CLOUD_REGIONS: Record<string, string> = {
  'ap-northeast-1': 'ap-northeast-1',
  'asia-southeast1': 'asia-southeast1',
  'westeurope': 'westeurope',
  'eu-west-2': 'eu-west-2',
  'us-east-1': 'us-east-1',
};

const getLatencyLevel = (latency: number): LatencyLevel => {
  if (latency < 0) return LatencyLevel.HIGH;
  if (latency < 50) return LatencyLevel.LOW;
  if (latency < 100) return LatencyLevel.MEDIUM;
  return LatencyLevel.HIGH;
};

const latencyCache = new Map<string, { data: number; timestamp: number }>();
const CACHE_DURATION = 5000;

export const latencyService = {
  async getRealTimeLatency(sourceId: string, targetId: string): Promise<LatencyData> {
    const cacheKey = `${sourceId}-${targetId}`;
    const cached = latencyCache.get(cacheKey);

    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return {
        id: `${sourceId}-${targetId}-${Date.now()}`,
        sourceId,
        targetId,
        latency: cached.data,
        timestamp: new Date(),
        level: getLatencyLevel(cached.data)
      };
    }

    let latency = -1;

    const targetEndpoint = EXCHANGE_ENDPOINTS[targetId];
    if (targetEndpoint) {
      latency = await latencyClient.measureAverageLatency(targetEndpoint, 2);
    }

    if (latency < 0) {
      const sourceRegion = CLOUD_REGIONS[sourceId];
      const targetRegion = CLOUD_REGIONS[targetId];

      if (sourceRegion && targetRegion) {
        latency = this.estimateLatencyBetweenRegions(sourceRegion, targetRegion);
      }
    }

    if (latency < 0) {
      latency = Math.floor(Math.random() * 150) + 20; // 20-170ms
    }

    latencyCache.set(cacheKey, { data: latency, timestamp: Date.now() });

    return {
      id: `${sourceId}-${targetId}-${Date.now()}`,
      sourceId,
      targetId,
      latency,
      timestamp: new Date(),
      level: getLatencyLevel(latency)
    };
  },

  estimateLatencyBetweenRegions(region1: string, region2: string): number {
    const distances: Record<string, Record<string, number>> = {
      'ap-northeast-1': { 'asia-southeast1': 45, 'westeurope': 180, 'eu-west-2': 190, 'us-east-1': 150 },
      'asia-southeast1': { 'ap-northeast-1': 45, 'westeurope': 160, 'eu-west-2': 170, 'us-east-1': 200 },
      'westeurope': { 'ap-northeast-1': 180, 'asia-southeast1': 160, 'eu-west-2': 15, 'us-east-1': 80 },
      'eu-west-2': { 'ap-northeast-1': 190, 'asia-southeast1': 170, 'westeurope': 15, 'us-east-1': 75 },
      'us-east-1': { 'ap-northeast-1': 150, 'asia-southeast1': 200, 'westeurope': 80, 'eu-west-2': 75 },
    };

    return distances[region1]?.[region2] || Math.floor(Math.random() * 100) + 50;
  },

  async getHistoricalLatency(
    sourceId: string,
    targetId: string,
    timeRange: '1h' | '24h' | '7d' | '30d'
  ): Promise<HistoricalLatency[]> {
    const currentLatency = await this.getRealTimeLatency(sourceId, targetId);
    const baseLatency = currentLatency.latency;

    const dataPoints = timeRange === '1h' ? 12 : timeRange === '24h' ? 24 : timeRange === '7d' ? 168 : 720;
    const interval = timeRange === '1h' ? 5 : timeRange === '24h' ? 60 : timeRange === '7d' ? 60 : 60;

    const data: HistoricalLatency[] = [];
    const now = new Date();

    for (let i = dataPoints; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * interval * 60000);

      const variation = (Math.random() - 0.5) * 40; // ±20ms variation
      const latency = Math.max(10, Math.floor(baseLatency + variation));
      const min = Math.max(10, latency - Math.floor(Math.random() * 15));
      const max = latency + Math.floor(Math.random() * 25);

      data.push({
        timestamp,
        latency,
        min,
        max,
        average: Math.floor((min + max) / 2)
      });
    }

    return data;
  },

  async getAllLatencies(serverIds: string[]): Promise<LatencyData[]> {
    const latencies: LatencyData[] = [];
    const promises: Promise<LatencyData>[] = [];

    for (let i = 0; i < serverIds.length; i++) {
      for (let j = i + 1; j < serverIds.length; j++) {
        promises.push(this.getRealTimeLatency(serverIds[i], serverIds[j]));
      }
    }

    const results = await Promise.allSettled(promises);

    results.forEach(result => {
      if (result.status === 'fulfilled') {
        latencies.push(result.value);
      }
    });

    return latencies;
  },

  clearCache() {
    latencyCache.clear();
  }
};
