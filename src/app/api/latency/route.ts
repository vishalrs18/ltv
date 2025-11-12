import { NextRequest, NextResponse } from 'next/server';
import { latencyService } from '@/services/latencyService';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const sourceId = searchParams.get('sourceId');
    const targetId = searchParams.get('targetId');

    if (!sourceId || !targetId) {
      return NextResponse.json(
        { error: 'sourceId and targetId are required' },
        { status: 400 }
      );
    }

    const latencyData = await latencyService.getRealTimeLatency(sourceId, targetId);
    
    return NextResponse.json(latencyData);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch latency data' },
      { status: 500 }
    );
  }
}
