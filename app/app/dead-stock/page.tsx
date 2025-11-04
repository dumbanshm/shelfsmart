'use client';

import { AlertTriangle, Clock, Package, TrendingDown, Calendar, DollarSign, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { useDeadStock } from '@/hooks/use-dead-stock';
import { useInventorySummary } from '@/hooks/use-inventory-summary';

const DeadStock = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { data: summaryData, loading: summaryLoading, error: summaryError } = useInventorySummary();
  const { data: riskItems, loading, error } = useDeadStock(selectedCategory === 'all' ? undefined : selectedCategory);

  const categories = [
    'Biscuits',
    'Sauces',
    'Meat',
    'Cheese',
    'Beverages',
    'Dairy',
    'Snacks',
    'Spreads'
  ];

  const getRiskLevel = (daysUntilExpiry: number, discountPercent: number) => {
    if (daysUntilExpiry <= 3 || discountPercent >= 40) return 'Critical';
    if (daysUntilExpiry <= 7 || discountPercent >= 30) return 'High';
    if (daysUntilExpiry <= 14 || discountPercent >= 20) return 'Medium';
    return 'Low';
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Critical': return 'bg-red-500';
      case 'High': return 'bg-orange-500';
      case 'Medium': return 'bg-yellow-500';
      default: return 'bg-green-500';
    }
  };

  const getRiskBadgeVariant = (level: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (level) {
      case 'Critical': return 'destructive';
      case 'High': return 'destructive';
      case 'Medium': return 'secondary';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <p className="text-lg font-semibold text-destructive">Failed to load dead stock data</p>
          <p className="text-sm text-muted-foreground mt-2">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-orange-500" />
            Dead Stock Risk Analysis
          </h1>
          <p className="text-muted-foreground mt-1">
            Products at risk of expiry with waste reduction recommendations
          </p>
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="animate-scale-in">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Products at Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-500">
              {summaryLoading ? '...' : summaryData?.at_risk_products_count ?? 0}
            </div>
            <p className="text-sm text-muted-foreground">Unique products</p>
          </CardContent>
        </Card>

        <Card className="animate-scale-in" style={{ animationDelay: '100ms' }}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Units at Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-500">
              {summaryLoading ? '...' : (summaryData?.at_risk_inventory_qty ?? 0).toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">Total inventory quantity</p>
          </CardContent>
        </Card>

        <Card className="animate-scale-in" style={{ animationDelay: '200ms' }}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Value at Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-500">
              {summaryLoading ? '...' : `₹${(summaryData?.at_risk_inventory_cost ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            </div>
            <p className="text-sm text-muted-foreground">After current discounts</p>
          </CardContent>
        </Card>

        <Card className="animate-scale-in" style={{ animationDelay: '300ms' }}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg. Days Until Expiry
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-500">
              {summaryLoading ? '...' : summaryData?.expiring_within_week_count ?? 0}
            </div>
            <p className="text-sm text-muted-foreground">Across all risk items</p>
          </CardContent>
        </Card>
      </div>

      {/* Risk Items Table */}
      <Card className="animate-slide-in-right">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Products Requiring Immediate Attention
          </CardTitle>
        </CardHeader>
        <CardContent>
          {riskItems.length === 0 ? (
            <div className="text-center py-8">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-semibold text-muted-foreground">No items at risk</p>
              <p className="text-sm text-muted-foreground mt-2">
                {selectedCategory !== 'all' ? `No ${selectedCategory} products are at risk` : 'All products are within safe inventory levels'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {riskItems.map((item, index) => {
                const riskLevel = getRiskLevel(item.days_until_expiry, item.current_discount_percent);
                const priceMrp = Number(item.price_mrp) || 0;
                const currentPrice = priceMrp * (1 - (item.current_discount_percent || 0) / 100);
                
                return (
                  <div 
                    key={item.product_id} 
                    className="p-4 border rounded-lg hover:shadow-md transition-all duration-300 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold">{item.name}</h3>
                          <Badge variant={getRiskBadgeVariant(riskLevel)}>
                            {riskLevel} Risk
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span>ID: {item.product_id}</span>
                          <span>Category: {item.category}</span>
                          <span className="flex items-center gap-1">
                            <Package className="h-4 w-4" />
                            Stock: {item.inventory_quantity} units
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Expires: {new Date(item.expiry_date).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {item.days_until_expiry} days left
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col lg:items-end gap-3 lg:w-80">
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground line-through">
                              ₹{priceMrp.toFixed(2)}
                            </div>
                            <div className="font-semibold text-lg">
                              ₹{currentPrice.toFixed(2)}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              per unit × {item.inventory_quantity} units
                            </div>
                          </div>
                          {item.current_discount_percent > 0 && (
                            <Badge className="bg-green-500 text-white">
                              {item.current_discount_percent}% OFF
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between w-full">
                          <span className="text-sm text-muted-foreground">Total Value:</span>
                          <span className="font-semibold text-lg">
                            ₹{(currentPrice * item.inventory_quantity).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>
                        
                        <div className="w-full">
                          <div className="flex justify-between text-xs mb-1">
                            <span>Expiry Risk</span>
                            <span>{Math.round((1 - item.days_until_expiry / 30) * 100)}%</span>
                          </div>
                          <Progress 
                            value={Math.min((1 - item.days_until_expiry / 30) * 100, 100)} 
                            className="h-2"
                          />
                        </div>

                        {item.risk_score !== null && (
                          <div className="text-sm text-muted-foreground">
                            Risk Score: {item.risk_score?.toFixed(2) || 'N/A'} | Threshold: {item.threshold || 'N/A'}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DeadStock;
