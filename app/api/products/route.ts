import { NextResponse } from 'next/server';
import { getApiUrl, API_CONFIG } from '@/lib/api-config';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Build query string from all search params
    const queryParams = new URLSearchParams();
    
    // Add pagination parameters
    const page = searchParams.get('page') || '1';
    const pageSize = searchParams.get('page_size') || '20';
    queryParams.append('page', page);
    queryParams.append('page_size', pageSize);
    
    // Add all supported filters
    const category = searchParams.get('category');
    const dietType = searchParams.get('diet_type');
    const minDiscount = searchParams.get('min_discount');
    const maxDaysUntilExpiry = searchParams.get('max_days_until_expiry');
    const hasDeadStockRisk = searchParams.get('has_dead_stock_risk');
    
    if (category) queryParams.append('category', category);
    if (dietType) queryParams.append('diet_type', dietType);
    if (minDiscount) queryParams.append('min_discount', minDiscount);
    if (maxDaysUntilExpiry) queryParams.append('max_days_until_expiry', maxDaysUntilExpiry);
    
    const queryString = queryParams.toString();
    const url = getApiUrl(`/products?${queryString}`);

    const response = await fetch(url, {
      method: 'GET',
      headers: API_CONFIG.headers,
      signal: AbortSignal.timeout(API_CONFIG.timeout),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.detail || 'Failed to fetch products' },
        { status: response.status }
      );
    }

    // Apply client-side filters if needed
    let filteredProducts = data.products || [];
    
    if (category && category !== 'all') {
      filteredProducts = filteredProducts.filter((p: any) => 
        p.category.toLowerCase() === category.toLowerCase()
      );
    }
    
    if (minDiscount) {
      const minDiscountNum = parseInt(minDiscount);
      filteredProducts = filteredProducts.filter((p: any) => 
        p.current_discount_percent >= minDiscountNum
      );
    }
    
    if (maxDaysUntilExpiry) {
      const maxDaysNum = parseInt(maxDaysUntilExpiry);
      filteredProducts = filteredProducts.filter((p: any) => 
        p.days_until_expiry <= maxDaysNum
      );
    }
    
    if (hasDeadStockRisk !== null && hasDeadStockRisk !== undefined) {
      const hasRisk = hasDeadStockRisk === 'true' || hasDeadStockRisk === '1';
      filteredProducts = filteredProducts.filter((p: any) => 
        hasRisk ? p.is_dead_stock_risk === 1 : p.is_dead_stock_risk === 0
      );
    }

    // Return the paginated response structure
    return NextResponse.json({
      products: filteredProducts,
      total_items: data.total_items,
      total_pages: data.total_pages,
      current_page: data.current_page,
      page_size: data.page_size,
      has_next: data.has_next,
      has_previous: data.has_previous
    });
  } catch (error) {
    console.error('Products fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
} 