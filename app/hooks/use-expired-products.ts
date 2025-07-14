import { useState, useEffect } from 'react';

export interface ExpiredProductsData {
  total_expired_count: number;
  total_expired_value: number;
  category_split: Record<string, number>;
  category_details: {
    category: string;
    product_count: number;
    total_value: number;
    total_quantity: number;
    percentage: number;
  }[];
}

export function useExpiredProducts() {
  const [data, setData] = useState<ExpiredProductsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchExpiredProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/expired-products');
        
        if (!response.ok) {
          throw new Error('Failed to fetch expired products data');
        }
        
        const data = await response.json();
        setData(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchExpiredProducts();
  }, []);

  return { data, loading, error };
} 