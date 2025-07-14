import { useState, useEffect } from 'react';

export interface InventorySummary {
  alive_products_count: number;
  alive_inventory_cost: number;
  alive_inventory_qty: number;
  at_risk_products_count: number;
  at_risk_inventory_cost: number;
  at_risk_inventory_qty: number;
  expired_products_count: number;
  expired_inventory_cost: number;
  expired_inventory_qty: number;
  total_products_count: number;
  total_inventory_cost: number;
  total_inventory_qty: number;
  expiring_within_week_count: number;
  expiring_within_week_cost: number;
  at_risk_cost_percentage: number;
  expired_cost_percentage: number;
  by_category: any;
}

export function useInventorySummary(includeCategoryBreakdown: boolean = false) {
  const [data, setData] = useState<InventorySummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        const url = `/api/inventory-summary?include_category_breakdown=${includeCategoryBreakdown}`;
        
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Failed to fetch inventory summary');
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

    fetchSummary();
  }, [includeCategoryBreakdown]);

  return { data, loading, error };
} 