export enum CloudProvider {
  AWS = 'AWS',
  GCP = 'GCP',
  AZURE = 'AZURE'
}

export enum LatencyLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface ExchangeServer {
  id: string;
  name: string;
  exchange: string;
  location: string;
  coordinates: Coordinates;
  cloudProvider: CloudProvider;
  region: string;
}

export interface LatencyData {
  id: string;
  sourceId: string;
  targetId: string;
  latency: number;
  timestamp: Date;
  level: LatencyLevel;
}

export interface HistoricalLatency {
  timestamp: Date;
  latency: number;
  min: number;
  max: number;
  average: number;
}

export interface CloudRegion {
  id: string;
  provider: CloudProvider;
  regionCode: string;
  name: string;
  coordinates: Coordinates;
  serverCount: number;
}
