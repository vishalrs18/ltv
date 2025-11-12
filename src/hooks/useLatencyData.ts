'use client';

import { useState, useEffect, useCallback } from 'react';
import { LatencyData } from '@/types/latency';

export const useLatencyData = (serverIds: string[], refreshInterval = 10000) => {
  const [latencies, setLatencies] = useState<LatencyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchLatencies = useCallback(async () => {
    try {
      setLoading(true);
      
      const response = await fetch('/api/latency/batch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ serverIds }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch latencies');
      }

      const data = await response.json();
      setLatencies(data.latencies);
      setError(null);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching latencies:', err);
    } finally {
      setLoading(false);
    }
  }, [serverIds]);

  useEffect(() => {
    fetchLatencies();
    const interval = setInterval(fetchLatencies, refreshInterval);
    
    return () => clearInterval(interval);
  }, [fetchLatencies, refreshInterval]);

  return { latencies, loading, error, refetch: fetchLatencies };
};
