import { ExchangeServer, CloudProvider, CloudRegion } from '@/types/latency';

const MOCK_EXCHANGES: ExchangeServer[] = [
  {
    id: 'okx-tokyo',
    name: 'OKX Tokyo',
    exchange: 'OKX',
    location: 'Tokyo, Japan',
    coordinates: { latitude: 35.6762, longitude: 139.6503 },
    cloudProvider: CloudProvider.AWS,
    region: 'ap-northeast-1'
  },
  {
    id: 'binance-singapore',
    name: 'Binance Singapore',
    exchange: 'Binance',
    location: 'Singapore',
    coordinates: { latitude: 1.3521, longitude: 103.8198 },
    cloudProvider: CloudProvider.GCP,
    region: 'asia-southeast1'
  },
  {
    id: 'deribit-amsterdam',
    name: 'Deribit Amsterdam',
    exchange: 'Deribit',
    location: 'Amsterdam, Netherlands',
    coordinates: { latitude: 52.3676, longitude: 4.9041 },
    cloudProvider: CloudProvider.AZURE,
    region: 'westeurope'
  },
  {
    id: 'bybit-london',
    name: 'Bybit London',
    exchange: 'Bybit',
    location: 'London, UK',
    coordinates: { latitude: 51.5074, longitude: -0.1278 },
    cloudProvider: CloudProvider.AWS,
    region: 'eu-west-2'
  }
];

const MOCK_REGIONS: CloudRegion[] = [
  {
    id: 'aws-tokyo',
    provider: CloudProvider.AWS,
    regionCode: 'ap-northeast-1',
    name: 'Asia Pacific (Tokyo)',
    coordinates: { latitude: 35.6762, longitude: 139.6503 },
    serverCount: 5
  },
  {
    id: 'gcp-singapore',
    provider: CloudProvider.GCP,
    regionCode: 'asia-southeast1',
    name: 'Singapore',
    coordinates: { latitude: 1.3521, longitude: 103.8198 },
    serverCount: 3
  }
];

export const exchangeService = {
  async getExchangeServers(): Promise<ExchangeServer[]> {
    return MOCK_EXCHANGES;
  },

  async getCloudRegions(): Promise<CloudRegion[]> {
    return MOCK_REGIONS;
  },

  async getServerById(id: string): Promise<ExchangeServer | undefined> {
    return MOCK_EXCHANGES.find(server => server.id === id);
  }
};
