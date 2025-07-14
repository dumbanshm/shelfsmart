
'use client';

import { DollarSign, TrendingUp, TrendingDown, Zap, Target, Recycle, Loader2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from 'recharts';
import MetricCard from '@/components/MetricCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useExpiredProducts } from '@/hooks/use-expired-products';

const Insights = () => {
  const { data: expiredData, loading: expiredLoading, error: expiredError } = useExpiredProducts();

  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Calculate waste trend (mock for now, could be calculated from historical data)
  const wasteTrend = expiredData ? "-23%" : "0%";

  const metrics = [
    {
      title: "Amount Wasted",
      value: "₹1,03,582",
      change: `${wasteTrend} from last quarter`,
      icon: TrendingDown,
      trend: "down" as const
    },
    {
      title: "Amount Saved",
      value: "₹128,900",
      change: "+34% optimization gains",
      icon: TrendingUp,
      trend: "up" as const
    },
    {
      title: "Inventory Left",
      value: "₹45,03,607",
      change: "87% of total capacity",
      icon: Target,
      trend: "neutral" as const
    },
    {
      title: "Efficiency Score",
      value: "89%",
      change: "+12% improvement",
      icon: Zap,
      trend: "up" as const
    }
  ];

  // Transform expired products data for the pie chart
  const wasteData = expiredData ? expiredData.category_details.map((category, index) => ({
    name: category.category,
    value: category.total_value,
    percentage: category.percentage,
    color: ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'][index % 5]
  })) : [];

  const monthlyData = [
    { month: 'Jan', saved: 95000, wasted: 52000, efficiency: 65 },
    { month: 'Feb', saved: 108000, wasted: 48000, efficiency: 69 },
    { month: 'Mar', saved: 112000, wasted: 46000, efficiency: 71 },
    { month: 'Apr', saved: 118000, wasted: 43000, efficiency: 73 },
    { month: 'May', saved: 125000, wasted: 41000, efficiency: 75 },
    { month: 'Jun', saved: 129000, wasted: 45000, efficiency: 74 },
  ];

  const categoryPerformance = [
    { category: 'Electronics', turnover: 4.2, waste: 12, optimization: 85 },
    { category: 'Apparel', turnover: 3.8, waste: 18, optimization: 72 },
    { category: 'Home & Garden', turnover: 2.9, waste: 15, optimization: 68 },
    { category: 'Sports', turnover: 3.5, waste: 22, optimization: 61 },
    { category: 'Books', turnover: 2.1, waste: 28, optimization: 55 },
  ];

  // Use dynamic categories from expiredData for category performance
  const dynamicCategoryPerformance = expiredData ? expiredData.category_details.map((cat, index) => ({
    category: cat.category,
    turnover: 3 + (index % 3), // placeholder turnover
    waste: cat.percentage,
    optimization: 60 + (index * 7) % 40 // placeholder optimization
  })) : [];

  // Custom tooltip for the pie chart
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
          <p className="font-semibold">{data.name}</p>
          <p className="text-sm text-muted-foreground">
            Value: {formatCurrency(data.value)}
          </p>
          <p className="text-sm text-muted-foreground">
            Percentage: {data.payload.percentage.toFixed(2)}%
          </p>
        </div>
      );
    }
    return null;
  };

  if (expiredError) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="text-center py-12">
          <p className="text-red-500">Error loading expired products data: {expiredError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <DollarSign className="h-8 w-8 text-green-500" />
          Financial Insights
        </h1>
        <p className="text-muted-foreground mt-1">
          Track waste reduction, savings, and inventory optimization
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <div key={metric.title} className="animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
            <MetricCard {...metric} />
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Waste Distribution */}
        <Card className="animate-slide-in-left">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-red-500" />
              Waste Distribution by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            {expiredLoading ? (
              <div className="h-[300px] flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : wasteData.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={wasteData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percentage }) => `${name}: ${percentage.toFixed(1)}%`}
                    >
                      {wasteData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                {expiredData && (
                  <div className="mt-4 text-center">
                    <p className="text-sm text-muted-foreground">
                      Total Expired Products: {expiredData.total_expired_count}
                    </p>
                    <p className="text-lg font-semibold">
                      Total Value: {formatCurrency(expiredData.total_expired_value)}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="h-[300px] flex items-center justify-center">
                <p className="text-muted-foreground">No waste data available</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Monthly Trend */}
        <Card className="animate-slide-in-right">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Savings vs Waste Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [`₹${value.toLocaleString()}`, name === 'saved' ? 'Saved' : 'Wasted']}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="saved" fill="#10b981" name="saved" />
                <Bar dataKey="wasted" fill="#ef4444" name="wasted" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Efficiency Trend */}
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Efficiency Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                formatter={(value) => [`${value}%`, 'Efficiency']}
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="efficiency" 
                stroke="hsl(var(--primary))" 
                strokeWidth={3}
                dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Category Performance */}
      <Card className="animate-slide-in-right">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Category Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {(dynamicCategoryPerformance.length > 0 ? dynamicCategoryPerformance : categoryPerformance).map((item, index) => (
              <div 
                key={item.category} 
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium">{item.category}</h3>
                  <div className="text-sm text-muted-foreground">
                    {item.turnover}x turnover | {item.waste}% waste
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Optimization Score</span>
                    <span>{item.optimization}%</span>
                  </div>
                  <Progress value={item.optimization} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Insights;
