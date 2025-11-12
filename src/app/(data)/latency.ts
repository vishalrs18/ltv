export const initialConnections: Array<{ from: string; to: string; latency: number }> = [
    { from: "Binance", to: "OKX", latency: 60 },
    { from: "Binance", to: "Bybit", latency: 120 },
    { from: "OKX", to: "Deribit", latency: 90 },
    { from: "Bybit", to: "Deribit", latency: 30 },
];
