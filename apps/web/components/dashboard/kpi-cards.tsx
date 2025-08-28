'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@aurora-grc/ui';
import { TrendingUp, TrendingDown, AlertTriangle, Shield, Target, Activity } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  change: number;
  icon: React.ReactNode;
  variant: 'positive' | 'negative' | 'neutral';
  description?: string;
}

function KPICard({ title, value, change, icon, variant, description }: KPICardProps) {
  const getChangeColor = () => {
    switch (variant) {
      case 'positive':
        return 'text-green-600';
      case 'negative':
        return 'text-red-600';
      default:
        return 'text-muted-foreground';
    }
  };

  const getChangeIcon = () => {
    if (change === 0) return null;
    return change > 0 ? (
      <TrendingUp className="h-4 w-4 text-green-600" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-600" />
    );
  };

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="h-full">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className="text-muted-foreground">
            {icon}
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{value}</div>
          {change !== 0 && (
            <div className="flex items-center space-x-1 text-xs">
              {getChangeIcon()}
              <span className={getChangeColor()}>
                {Math.abs(change)}%
              </span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          )}
          {description && (
            <p className="text-xs text-muted-foreground mt-1">
              {description}
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function KPICards() {
  const kpiData = [
    {
      title: 'Total Risks',
      value: '25',
      change: 8,
      icon: <AlertTriangle className="h-4 w-4" />,
      variant: 'negative' as const,
      description: 'Across all business units'
    },
    {
      title: 'Compliance Score',
      value: '87%',
      change: 3,
      icon: <Shield className="h-4 w-4" />,
      variant: 'positive' as const,
      description: 'Based on 30 obligations'
    },
    {
      title: 'Open Incidents',
      value: '8',
      change: -12,
      icon: <Activity className="h-4 w-4" />,
      variant: 'positive' as const,
      description: 'Down from last week'
    },
    {
      title: 'Audit Findings',
      value: '6',
      change: 0,
      icon: <Target className="h-4 w-4" />,
      variant: 'neutral' as const,
      description: '3 require immediate action'
    },
    {
      title: 'KRI Breaches',
      value: '2',
      change: -50,
      icon: <AlertTriangle className="h-4 w-4" />,
      variant: 'positive' as const,
      description: 'Both being addressed'
    },
    {
      title: 'Overdue Tasks',
      value: '15',
      change: 25,
      icon: <Activity className="h-4 w-4" />,
      variant: 'negative' as const,
      description: 'Need attention this week'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {kpiData.map((kpi, index) => (
        <motion.div
          key={kpi.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <KPICard {...kpi} />
        </motion.div>
      ))}
    </div>
  );
}
