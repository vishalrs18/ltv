import { NextResponse } from 'next/server';
import { exchangeService } from '@/services/exchangeService';

export async function GET() {
  try {
    const exchanges = await exchangeService.getExchangeServers();
    return NextResponse.json(exchanges);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch exchange servers' },
      { status: 500 }
    );
  }
}
