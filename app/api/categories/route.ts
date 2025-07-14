import { NextResponse } from 'next/server';
import { getApiUrl, API_CONFIG } from '@/lib/api-config';

export async function GET() {
  try {
    const response = await fetch(getApiUrl('/categories'), {
      method: 'GET',
      headers: API_CONFIG.headers,
      signal: AbortSignal.timeout(API_CONFIG.timeout),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.detail || 'Failed to fetch categories' },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Categories fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
} 