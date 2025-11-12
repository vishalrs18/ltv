# Latency Topology Visualizer (LTV)

A real-time latency monitoring and visualization platform for tracking network performance between cryptocurrency exchanges and cloud providers across the globe.

## Features

- **Real-time Latency Monitoring**: Track live network latency between exchange servers and cloud regions
- **Interactive 3D Globe Visualization**: Visualize global connections and latency metrics on an interactive globe
- **Historical Data Analysis**: View and analyze latency trends over multiple time ranges (1h, 24h, 7d, 30d)
- **Multi-Provider Support**: Monitor connections across AWS, GCP, and Azure cloud providers
- **Advanced Filtering**: Search and filter by exchange name, location, or cloud provider
- **Performance Metrics Dashboard**: Real-time metrics and statistics display
- **Responsive Design**: Fully responsive interface built with Tailwind CSS

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **3D Visualization**: [react-globe.gl](https://github.com/vasturiano/react-globe.gl) + [Three.js](https://threejs.org/)
- **Charts**: [Recharts](https://recharts.org/)
- **HTTP Client**: [Axios](https://axios-http.com/)

## Project Structure

```
ltv/
├── src/
│   ├── app/
│   │   ├── (components)/          # React components
│   │   │   ├── ControlPanel.tsx   # Main control interface
│   │   │   ├── GlobeVisualization.tsx
│   │   │   └── LatencyChart.tsx
│   │   ├── (data)/                # Data utilities
│   │   ├── api/                   # API routes
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── loading.tsx
│   │   └── page.tsx
│   ├── hooks/                     # Custom React hooks
│   │   ├── useHistoricalLatency.ts
│   │   └── useLatencyData.ts
│   ├── lib/                       # Utility libraries
│   │   └── apiClients.ts
│   ├── services/                  # Business logic
│   │   └── latencyService.ts
│   └── types/                     # TypeScript type definitions
│       └── latency.ts
├── public/                        # Static assets
├── .env.local                     # Environment variables
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ltv
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_REFRESH_INTERVAL=10000
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3001](http://localhost:3001) in your browser

## Usage

### Control Panel

- **Search**: Filter exchanges by name, exchange type, or location
- **Cloud Provider**: Filter by AWS, GCP, Azure, or view all providers
- **Source/Target Selection**: Choose source and target exchanges for latency measurement
- **Time Range**: Select time range for historical data (1h, 24h, 7d, 30d)
- **Visualization Layers**: Toggle real-time connections, historical trends, and cloud regions

### Monitored Exchanges

The platform tracks latency for major cryptocurrency exchanges:
- OKX (Tokyo)
- Binance (Singapore)
- Deribit (Amsterdam)
- Bybit (London)
- Coinbase (US)
- Kraken (US)

### Cloud Regions

Monitors connections to major cloud provider regions:
- AWS: ap-northeast-1, us-east-1
- GCP: asia-southeast1
- Azure: westeurope, eu-west-2

## API Endpoints

### Latency Service

The [`latencyService`](src/services/latencyService.ts) provides methods for:

- `getCurrentLatency()`: Fetch real-time latency data
- `getHistoricalLatency(exchange, timeRange)`: Retrieve historical latency trends
- `calculateAverageLatency(data)`: Calculate average latency metrics
- `getLatencyLevel(latency)`: Determine latency severity level

## Scripts

```json
{
  "dev": "next dev --webpack -p 3001",      // Start development server
  "build": "next build --webpack",           // Build for production
  "start": "next start",                     // Start production server
  "lint": "eslint"                           // Run ESLint
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | API base URL | `http://localhost:3001` |
| `NEXT_PUBLIC_REFRESH_INTERVAL` | Data refresh interval (ms) | `10000` |

## Key Components

### ControlPanel
Main control interface for filtering and configuring the visualization. Supports:
- Exchange search and filtering
- Cloud provider selection
- Time range configuration
- Layer toggles

### GlobeVisualization
Interactive 3D globe showing exchange locations and real-time connections.

### LatencyChart
Historical latency data visualization using Recharts.

## Custom Hooks

- [`useLatencyData`](src/hooks/useLatencyData.ts): Manages real-time latency data fetching
- [`useHistoricalLatency`](src/hooks/useHistoricalLatency.ts): Handles historical latency data

## Type Definitions

See [`src/types/latency.ts`](src/types/latency.ts) for complete type definitions including:
- `LatencyData`
- `ExchangeServer`
- `CloudProvider`
- `HistoricalLatency`
- `LatencyLevel`

## Performance

- Real-time data updates every 10 seconds (configurable)
- Optimized rendering with React 19 features
- Efficient data filtering and searching
- Lazy loading for 3D visualization components

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Three.js Documentation](https://threejs.org/docs/)

## Deploy on Vercel

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

## Support

For issues and questions, please open an issue in the repository.
