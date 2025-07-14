
'use client';

import { useState } from 'react';
import { Package, Search, Filter, AlertCircle, Clock, Box, ChevronLeft, ChevronRight, DollarSign, TrendingDown, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { useProducts, ProductFilters } from '@/hooks/use-products';
import { useInventorySummary } from '@/hooks/use-inventory-summary';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const Inventory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [minDiscount, setMinDiscount] = useState<number | undefined>(undefined);
  const [hasDeadStockRisk, setHasDeadStockRisk] = useState<boolean | undefined>(undefined);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(20);
  
  const filters: ProductFilters = {
    category: selectedCategory === 'all' ? undefined : selectedCategory,
    min_discount: minDiscount,
    has_dead_stock_risk: hasDeadStockRisk,
    page: currentPage,
    page_size: pageSize
  };
  
  const { data, loading, error } = useProducts(filters);
  const { data: summaryData, loading: summaryLoading } = useInventorySummary();
  const products = data.products;

  const categories = [
    'Biscuits',
    'Sauces',
    'Meat',
    'Cheese',
    'Beverages',
    'Dairy',
    'Snacks',
    'Spreads',
    'Fruits',
    'Vegetables'
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatQuantity = (value: number) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  const getStatusColor = (daysUntilExpiry: number, isDeadStockRisk: number) => {
    if (isDeadStockRisk === 1) return 'destructive';
    if (daysUntilExpiry <= 7) return 'secondary';
    if (daysUntilExpiry <= 14) return 'secondary';
    return 'default';
  };

  const getStatusLabel = (daysUntilExpiry: number, isDeadStockRisk: number, inventoryQuantity: number) => {
    if (inventoryQuantity === 0) return 'Out of Stock';
    if (isDeadStockRisk === 1) return 'Dead Stock Risk';
    if (daysUntilExpiry <= 7) return 'Expiring Soon';
    if (daysUntilExpiry <= 14) return 'Low Shelf Life';
    if (inventoryQuantity < 50) return 'Low Stock';
    return 'In Stock';
  };

  const getStockLevel = (current: number) => {
    const max = 500; // Assume max stock level of 500
    return Math.min((current / max) * 100, 100);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= data.total_pages) {
      setCurrentPage(newPage);
    }
  };

  if (error) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <p className="text-lg font-semibold mb-2">Error Loading Inventory</p>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Package className="h-8 w-8 text-blue-500" />
            Current Inventory
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor stock levels and expiry dates across all products
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="animate-scale-in" style={{ animationDelay: '0ms' }}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Alive Inventory Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              {summaryLoading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <span className="text-xl font-bold text-green-600">
                  {formatCurrency(summaryData?.alive_inventory_cost || 0)}
                </span>
              )}
              <Heart className="h-5 w-5 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="animate-scale-in" style={{ animationDelay: '100ms' }}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Alive Quantity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              {summaryLoading ? (
                <Skeleton className="h-8 w-20" />
              ) : (
                <span className="text-xl font-bold">{formatQuantity(summaryData?.alive_inventory_qty || 0)}</span>
              )}
              <Box className="h-5 w-5 text-green-500" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">units</p>
          </CardContent>
        </Card>

        <Card className="animate-scale-in" style={{ animationDelay: '200ms' }}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">At Risk Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              {summaryLoading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <span className="text-xl font-bold text-orange-600">
                  {formatCurrency(summaryData?.at_risk_inventory_cost || 0)}
                </span>
              )}
              <AlertCircle className="h-5 w-5 text-orange-500" />
            </div>
            {summaryData && (
              <p className="text-xs text-muted-foreground mt-1">
                {summaryData.at_risk_cost_percentage.toFixed(1)}% of total
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="animate-scale-in" style={{ animationDelay: '300ms' }}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">At Risk Quantity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              {summaryLoading ? (
                <Skeleton className="h-8 w-20" />
              ) : (
                <span className="text-xl font-bold">{formatQuantity(summaryData?.at_risk_inventory_qty || 0)}</span>
              )}
              <Package className="h-5 w-5 text-orange-500" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">units at risk</p>
          </CardContent>
        </Card>

        <Card className="animate-scale-in" style={{ animationDelay: '400ms' }}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Expired Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-red-600">₹1,03,582</span>
              <TrendingDown className="h-5 w-5 text-red-500" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">2.24 % of total</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by product name, category, or brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>

            {showFilters && (
              <div className="flex flex-wrap gap-4 p-4 bg-muted/10 rounded-lg animate-fade-in">
                <div className="flex items-center gap-2">
                  <label className="text-sm">Category:</label>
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
                
                <div className="flex items-center gap-2">
                  <label className="text-sm">Dead Stock Risk:</label>
                  <Select 
                    value={hasDeadStockRisk === undefined ? 'all' : hasDeadStockRisk ? 'yes' : 'no'} 
                    onValueChange={(value) => {
                      if (value === 'all') setHasDeadStockRisk(undefined);
                      else if (value === 'yes') setHasDeadStockRisk(true);
                      else setHasDeadStockRisk(false);
                    }}
                  >
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="yes">At Risk</SelectItem>
                      <SelectItem value="no">Not at Risk</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center gap-2">
                  <label className="text-sm">Min Discount:</label>
                  <Input
                    type="number"
                    placeholder="e.g. 20"
                    value={minDiscount || ''}
                    onChange={(e) => setMinDiscount(e.target.value ? parseInt(e.target.value) : undefined)}
                    className="w-[100px]"
                  />
                  <span className="text-sm">%</span>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-8 space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex gap-4">
                  <Skeleton className="h-12 w-12 rounded" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-[200px]" />
                    <Skeleton className="h-3 w-[150px]" />
                  </div>
                  <Skeleton className="h-8 w-[100px]" />
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Stock Level</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Discount</TableHead>
                      <TableHead>Expiry</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProducts.map((product) => (
                      <TableRow key={product.product_id} className="hover:bg-muted/50 transition-colors">
                        <TableCell>
                          <div>
                            <p className="font-medium">{product.name}</p>
                            <p className="text-sm text-muted-foreground">{product.brand}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{product.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Progress value={getStockLevel(product.inventory_quantity)} className="w-20 h-2" />
                              <span className="text-sm font-medium">{product.inventory_quantity}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">units</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">₹{product.price_mrp.toFixed(2)}</p>
                            <p className="text-xs text-muted-foreground">Cost: ₹{product.cost_price.toFixed(2)}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          {product.current_discount_percent > 0 && (
                            <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                              {product.current_discount_percent}% OFF
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger>
                                <div className="text-sm">
                                  {product.days_until_expiry > 0 
                                    ? `${product.days_until_expiry}d left`
                                    : `Expired ${Math.abs(product.days_until_expiry)}d ago`
                                  }
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Expires: {new Date(product.expiry_date).toLocaleDateString()}</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusColor(product.days_until_expiry, product.is_dead_stock_risk)}>
                            {getStatusLabel(product.days_until_expiry, product.is_dead_stock_risk, product.inventory_quantity)}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-4 border-t">
                <div className="text-sm text-muted-foreground">
                  Showing {filteredProducts.length} of {data.total_items} products
                  {data.total_pages > 1 && ` • Page ${data.current_page} of ${data.total_pages}`}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={!data.has_previous}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={!data.has_next}
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Inventory;
