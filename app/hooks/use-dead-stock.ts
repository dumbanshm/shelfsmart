'use client';

import { useState, useEffect } from 'react';

export interface DeadStockItem {
  product_id: string;
  name: string;
  category: string;
  days_until_expiry: number;
  current_discount_percent: number;
  price_mrp: number;
  inventory_quantity: number;
  expiry_date: string;
  risk_score: number | null;
  threshold: number | null;
}

export function useDeadStock(category?: string) {
  const [data, setData] = useState<DeadStockItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDeadStock = async () => {
      try {
        setLoading(true);
        const url = category 
          ? `/api/dead-stock-risk?category=${encodeURIComponent(category)}`
          : '/api/dead-stock-risk';
        
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Failed to fetch dead stock data');
        }
        
        const data = await response.json();
        setData(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDeadStock();
  }, [category]);

  return { data, loading, error };
} 