import { NextResponse } from 'next/server';
import { getApiUrl, API_CONFIG } from '@/lib/api-config';

export async function GET(
  request: Request,
  { params }: { params: { userId: string } }
) {
  try {
    const { searchParams } = new URL(request.url);
    const n = searchParams.get('n') || '10';

    const response = await fetch(
      getApiUrl(`/recommendations/${params.userId}?n=${n}`),
      {
        method: 'GET',
        headers: API_CONFIG.headers,
        signal: AbortSignal.timeout(API_CONFIG.timeout),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.detail || 'Failed to fetch recommendations' },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Recommendations fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch recommendations' },
      { status: 500 }
    );
  }
} 