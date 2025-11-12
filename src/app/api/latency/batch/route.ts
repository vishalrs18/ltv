import { NextRequest, NextResponse } from 'next/server';
import { latencyService } from '@/services/latencyService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { serverIds } = body;

    if (!serverIds || !Array.isArray(serverIds)) {
      return NextResponse.json(
        { error: 'serverIds array is required' },
        { status: 400 }
      );
    }

    const latencies = await latencyService.getAllLatencies(serverIds);
    
    return NextResponse.json({
      latencies,
      timestamp: new Date().toISOString(),
      count: latencies.length
    });
  } catch (error) {
    console.error('Batch latency fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch latency data' },
      { status: 500 }
    );
  }
}
