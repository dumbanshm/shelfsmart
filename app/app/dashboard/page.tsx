
'use client';

import { TrendingUp, TrendingDown, Package, AlertTriangle, DollarSign, BarChart3 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import MetricCard from '@/components/MetricCard';
import RecalibrateButton from '@/components/RecalibrateButton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Dashboard = () => {
  const metrics = [
    {
      title: "Total Inventory Value",
      value: "₹51,71,508",
      change: "+12% from last month",
      icon: DollarSign,
      trend: "up" as const
    },
    {
      title: "Items at Risk",
      value: "4,988",
      change: "7.0% of total",
      icon: AlertTriangle,
      trend: "down" as const
    },
    {
      title: "Stock Turnover",
      value: "4.2x",
      change: "+0.3x from last quarter",
      icon: TrendingUp,
      trend: "up" as const
    },
    {
      title: "Total SKUs",
      value: "1,847",
      change: "+23 new items",
      icon: Package,
      trend: "up" as const
    }
  ];

  const chartData = [
    { month: 'Jan', inventory: 2100, sales: 1800, waste: 150 },
    { month: 'Feb', inventory: 2200, sales: 1900, waste: 120 },
    { month: 'Mar', inventory: 2400, sales: 2100, waste: 100 },
    { month: 'Apr', inventory: 2300, sales: 2000, waste: 110 },
    { month: 'May', inventory: 2500, sales: 2200, waste: 90 },
    { month: 'Jun', inventory: 2400, sales: 2100, waste: 80 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Stock Management Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Monitor your inventory performance and optimize stock levels
          </p>
        </div>
        <RecalibrateButton />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <div key={metric.title} className="animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
            <MetricCard {...metric} />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="animate-slide-in-right">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Inventory Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="inventory" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={{ fill: '#10b981', strokeWidth: 2, r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="animate-slide-in-left">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="h-5 w-5" />
              Waste Reduction Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="waste" 
                  stroke="#ef4444" 
                  fill="#ef4444"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
