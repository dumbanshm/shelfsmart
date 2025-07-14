import { NextResponse } from 'next/server';
import { getApiUrl, API_CONFIG } from '@/lib/api-config';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    
    const url = category 
      ? getApiUrl(`/dead_stock_risk?category=${encodeURIComponent(category)}`)
      : getApiUrl('/dead_stock_risk');

    const response = await fetch(url, {
      method: 'GET',
      headers: API_CONFIG.headers,
      signal: AbortSignal.timeout(API_CONFIG.timeout),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.detail || 'Failed to fetch dead stock risk items' },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Dead stock risk fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dead stock risk items' },
      { status: 500 }
    );
  }
} 