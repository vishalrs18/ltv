'use client';

import { useState, useEffect, useCallback } from 'react';
import { HistoricalLatency } from '@/types/latency';

export const useHistoricalLatency = (
    sourceId: string | null,
    targetId: string | null,
    timeRange: '1h' | '24h' | '7d' | '30d'
) => {
    const [data, setData] = useState<HistoricalLatency[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const fetchHistoricalData = useCallback(async () => {
        if (!sourceId || !targetId) {
            setData([]);
            return;
        }

        try {
            setLoading(true);
            let cacheData: boolean = false;
            if (timeRange !== "24h" && timeRange !== '1h') {
                cacheData = true;
            }
            const response = await fetch(
                `/api/latency/historical?sourceId=${sourceId}&targetId=${targetId}&timeRange=${timeRange}`, {
                cache: cacheData ? 'force-cache' : 'no-store'
            }
            );

            if (!response.ok) throw new Error('Failed to fetch historical data');

            const result = await response.json();
            setData(result.data);
            setError(null);
        } catch (err) {
            setError(err as Error);
            console.error('Error fetching historical data:', err);
        } finally {
            setLoading(false);
        }
    }, [sourceId, targetId, timeRange]);

    useEffect(() => {
        fetchHistoricalData();
    }, [fetchHistoricalData]);

    return { data, loading, error, refetch: fetchHistoricalData };
};
