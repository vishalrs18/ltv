'use client';

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { HistoricalLatency } from '@/types/latency';

interface LatencyChartProps {
  data: HistoricalLatency[];
  loading?: boolean;
}

export default function LatencyChart({ data, loading }: LatencyChartProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        <p>Select exchange servers to view historical latency data</p>
      </div>
    );
  }

  const chartData = data.map((item) => ({
    time: new Date(item.timestamp).toLocaleTimeString(),
    latency: item.latency,
    min: item.min,
    max: item.max,
    average: item.average,
  }));

  const stats = {
    min: Math.min(...data.map((d) => d.latency)),
    max: Math.max(...data.map((d) => d.latency)),
    average: Math.round(
      data.reduce((sum, d) => sum + d.latency, 0) / data.length
    ),
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">Historical Latency Trends</h3>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Min:</span>
            <span className="font-semibold text-green-600">{stats.min}ms</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Max:</span>
            <span className="font-semibold text-red-600">{stats.max}ms</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Avg:</span>
            <span className="font-semibold text-blue-600">{stats.average}ms</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 12 }}
            interval="preserveStartEnd"
          />
          <YAxis
            label={{ value: 'Latency (ms)', angle: -90, position: 'insideLeft' }}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              border: 'none',
              borderRadius: '4px',
              color: 'white',
            }}
          />
          <Legend />
          <Area
            type="monotone"
            dataKey="max"
            stackId="1"
            stroke="#ef4444"
            fill="#ef4444"
            fillOpacity={0.1}
            name="Max"
          />
          <Area
            type="monotone"
            dataKey="latency"
            stackId="2"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.3}
            name="Current"
          />
          <Area
            type="monotone"
            dataKey="min"
            stackId="3"
            stroke="#10b981"
            fill="#10b981"
            fillOpacity={0.1}
            name="Min"
          />
          <Line
            type="monotone"
            dataKey="average"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={false}
            name="Average"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
