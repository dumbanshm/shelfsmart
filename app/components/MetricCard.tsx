
import { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  trend: 'up' | 'down' | 'neutral';
}

const MetricCard = ({ title, value, change, icon: Icon, trend }: MetricCardProps) => {
  const trendColor = {
    up: 'text-green-500',
    down: 'text-red-500',
    neutral: 'text-yellow-500'
  };

  return (
    <Card className="transition-all duration-300 hover:shadow-lg hover:scale-105">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className={`text-xs ${trendColor[trend]}`}>
          {change}
        </p>
      </CardContent>
    </Card>
  );
};

export default MetricCard;
