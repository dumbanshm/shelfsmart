'use client';

import { useState, useEffect } from 'react';

export interface Product {
  product_id: string;
  name: string;
  category: string;
  brand: string;
  diet_type: string;
  allergens: string[];
  shelf_life_days: number;
  packaging_date: string;
  expiry_date: string;
  days_until_expiry: number;
  weight_grams: number;
  price_mrp: number;
  cost_price: number;
  current_discount_percent: number;
  inventory_quantity: number;
  initial_inventory_quantity: number;
  total_cost: number;
  revenue_generated: number;
  store_location_lat: number;
  store_location_lon: number;
  is_dead_stock_risk: number;
}

export interface ProductFilters {
  category?: string;
  diet_type?: string;
  min_discount?: number;
  max_days_until_expiry?: number;
  has_dead_stock_risk?: boolean;
  page?: number;
  page_size?: number;
}

export interface PaginatedResponse {
  products: Product[];
  total_items: number;
  total_pages: number;
  current_page: number;
  page_size: number;
  has_next: boolean;
  has_previous: boolean;
}

export function useProducts(filters: ProductFilters = {}) {
  const [data, setData] = useState<PaginatedResponse>({
    products: [],
    total_items: 0,
    total_pages: 0,
    current_page: 1,
    page_size: 20,
    has_next: false,
    has_previous: false
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        
        // Build query string from filters
        const queryParams = new URLSearchParams();
        if (filters.page) queryParams.append('page', filters.page.toString());
        if (filters.page_size) queryParams.append('page_size', filters.page_size.toString());
        if (filters.category) queryParams.append('category', filters.category);
        if (filters.diet_type) queryParams.append('diet_type', filters.diet_type);
        if (filters.min_discount !== undefined) queryParams.append('min_discount', filters.min_discount.toString());
        if (filters.max_days_until_expiry !== undefined) queryParams.append('max_days_until_expiry', filters.max_days_until_expiry.toString());
        if (filters.has_dead_stock_risk !== undefined) queryParams.append('has_dead_stock_risk', filters.has_dead_stock_risk.toString());
        
        const queryString = queryParams.toString();
        const url = queryString ? `/api/products?${queryString}` : '/api/products';
        
        const response = await fetch(url);
        
        if (!response.ok) {
          // Try to extract error message from response
          let errorMessage = 'Failed to fetch products data';
          try {
            const errorData = await response.json();
            errorMessage = errorData.error || errorMessage;
          } catch {
            // If response is not JSON, use status text
            errorMessage = response.statusText || errorMessage;
          }
          throw new Error(errorMessage);
        }
        
        const data = await response.json();
        setData(data);
        setError(null);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An error occurred while fetching products';
        setError(errorMessage);
        setData({
          products: [],
          total_items: 0,
          total_pages: 0,
          current_page: 1,
          page_size: 20,
          has_next: false,
          has_previous: false
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters.category, filters.diet_type, filters.min_discount, filters.max_days_until_expiry, filters.has_dead_stock_risk, filters.page, filters.page_size]);

  return { data, loading, error };
} 