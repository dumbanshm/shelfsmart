import { NextResponse } from 'next/server';
import { getApiUrl, API_CONFIG } from '@/lib/api-config';

export async function GET() {
  try {
    const response = await fetch(getApiUrl('/health'), {
      method: 'GET',
      headers: API_CONFIG.headers,
      signal: AbortSignal.timeout(API_CONFIG.timeout),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.detail || 'Health check failed' },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Health check error:', error);
    return NextResponse.json(
      { error: 'Failed to connect to backend service' },
      { status: 503 }
    );
  }
} 