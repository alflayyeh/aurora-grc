'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@aurora-grc/ui';
import { AlertTriangle, Info } from 'lucide-react';

interface RiskData {
  id: string;
  title: string;
  likelihood: number;
  impact: number;
  status: string;
  category: string;
  count: number;
}

export function RiskHeatmap() {
  // Sample risk data - in real app this would come from API
  const riskData: RiskData[] = [
    { id: '1', title: 'Cybersecurity Breach', likelihood: 4, impact: 5, status: 'MITIGATING', category: 'Technology', count: 3 },
    { id: '2', title: 'Market Liquidity Risk', likelihood: 3, impact: 5, status: 'OPEN', category: 'Financial', count: 2 },
    { id: '3', title: 'Regulatory Non-Compliance', likelihood: 2, impact: 4, status: 'OPEN', category: 'Compliance', count: 4 },
    { id: '4', title: 'Data Privacy Violation', likelihood: 3, impact: 4, status: 'ASSESSING', category: 'Legal', count: 1 },
    { id: '5', title: 'Supply Chain Disruption', likelihood: 4, impact: 3, status: 'OPEN', category: 'Operational', count: 2 },
  ];

  const getRiskLevel = (likelihood: number, impact: number) => {
    const score = likelihood * impact;
    if (score >= 20) return 'critical';
    if (score >= 15) return 'high';
    if (score >= 10) return 'medium';
    if (score >= 5) return 'low';
    return 'minimal';
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'critical':
        return 'bg-red-600 hover:bg-red-700';
      case 'high':
        return 'bg-orange-500 hover:bg-orange-600';
      case 'medium':
        return 'bg-yellow-500 hover:bg-yellow-600';
      case 'low':
        return 'bg-green-500 hover:bg-green-600';
      default:
        return 'bg-gray-400 hover:bg-gray-500';
    }
  };

  const getRiskCount = (likelihood: number, impact: number) => {
    return riskData.filter(risk => risk.likelihood === likelihood && risk.impact === impact).length;
  };

  const renderHeatmapCell = (likelihood: number, impact: number) => {
    const count = getRiskCount(likelihood, impact);
    const level = getRiskLevel(likelihood, impact);
    const color = getRiskColor(level);
    
    if (count === 0) {
      return (
        <div className="w-16 h-16 border border-border rounded-lg bg-muted/20 flex items-center justify-center text-xs text-muted-foreground">
          -
        </div>
      );
    }

    return (
      <motion.div
        whileHover={{ scale: 1.05, zIndex: 10 }}
        className={`w-16 h-16 ${color} rounded-lg flex items-center justify-center text-white font-semibold cursor-pointer relative group`}
      >
        {count}
        {/* Tooltip */}
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-black text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-20">
          {count} risk{count > 1 ? 's' : ''}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black"></div>
        </div>
      </motion.div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            <span>Risk Heatmap</span>
          </CardTitle>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Info className="h-4 w-4" />
            <span>Likelihood × Impact Matrix</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Heatmap Grid */}
          <div className="flex justify-center">
            <div className="space-y-2">
              {/* Impact Labels */}
              <div className="flex justify-end space-x-2 text-xs text-muted-foreground">
                <span className="w-16 text-center">Impact</span>
                {[5, 4, 3, 2, 1].map(impact => (
                  <span key={impact} className="w-16 text-center font-medium">
                    {impact}
                  </span>
                ))}
              </div>
              
              {/* Grid */}
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map(likelihood => (
                  <div key={likelihood} className="flex items-center space-x-2">
                    <span className="w-16 text-right text-xs text-muted-foreground font-medium">
                      {likelihood}
                    </span>
                    {[5, 4, 3, 2, 1].map(impact => (
                      <div key={`${likelihood}-${impact}`}>
                        {renderHeatmapCell(likelihood, impact)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              
              {/* Likelihood Label */}
              <div className="flex justify-end">
                <span className="w-16 text-center text-xs text-muted-foreground">Likelihood</span>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-600 rounded"></div>
              <span className="text-xs">Critical (20-25)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-orange-500 rounded"></div>
              <span className="text-xs">High (15-19)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="text-xs">Medium (10-14)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-xs">Low (5-9)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-400 rounded"></div>
              <span className="text-xs">Minimal (1-4)</span>
            </div>
          </div>

          {/* Risk Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">3</div>
              <div className="text-xs text-muted-foreground">Critical Risks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">2</div>
              <div className="text-xs text-muted-foreground">High Risks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-500">4</div>
              <div className="text-xs text-muted-foreground">Medium Risks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">2</div>
              <div className="text-xs text-muted-foreground">Low Risks</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
