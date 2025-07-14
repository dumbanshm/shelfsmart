import { NextResponse } from 'next/server';
import { getApiUrl, API_CONFIG } from '@/lib/api-config';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeCategoryBreakdown = searchParams.get('include_category_breakdown') || 'false';
    
    const url = getApiUrl(`/inventory_summary?include_category_breakdown=${includeCategoryBreakdown}`);

    const response = await fetch(url, {
      method: 'GET',
      headers: API_CONFIG.headers,
      signal: AbortSignal.timeout(API_CONFIG.timeout),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.detail || 'Failed to fetch inventory summary' },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Inventory summary fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch inventory summary' },
      { status: 500 }
    );
  }
} 