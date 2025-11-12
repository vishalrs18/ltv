import { NextRequest, NextResponse } from 'next/server';
import { latencyService } from '@/services/latencyService';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const sourceId = searchParams.get('sourceId');
    const targetId = searchParams.get('targetId');
    const timeRange = searchParams.get('timeRange') as '1h' | '24h' | '7d' | '30d' || '24h';

    if (!sourceId || !targetId) {
      return NextResponse.json(
        { error: 'sourceId and targetId are required' },
        { status: 400 }
      );
    }

    const historicalData = await latencyService.getHistoricalLatency(
      sourceId,
      targetId,
      timeRange
    );
    
    return NextResponse.json({
      data: historicalData,
      sourceId,
      targetId,
      timeRange,
      count: historicalData.length
    });
  } catch (error) {
    console.error('Historical latency fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch historical latency data' },
      { status: 500 }
    );
  }
}
