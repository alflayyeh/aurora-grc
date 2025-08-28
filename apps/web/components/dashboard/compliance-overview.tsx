'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@aurora-grc/ui';
import { Shield, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

interface ComplianceFramework {
  name: string;
  score: number;
  totalObligations: number;
  compliantObligations: number;
  partiallyCompliant: number;
  nonCompliant: number;
  lastAssessment: string;
}

export function ComplianceOverview() {
  const frameworks: ComplianceFramework[] = [
    {
      name: 'ISO 27001',
      score: 92,
      totalObligations: 114,
      compliantObligations: 105,
      partiallyCompliant: 9,
      nonCompliant: 0,
      lastAssessment: '2024-01-10'
    },
    {
      name: 'SOX',
      score: 87,
      totalObligations: 45,
      compliantObligations: 39,
      partiallyCompliant: 6,
      nonCompliant: 0,
      lastAssessment: '2024-01-05'
    },
    {
      name: 'GDPR',
      score: 78,
      totalObligations: 32,
      compliantObligations: 25,
      partiallyCompliant: 5,
      nonCompliant: 2,
      lastAssessment: '2024-01-08'
    },
    {
      name: 'COSO',
      score: 95,
      totalObligations: 28,
      compliantObligations: 27,
      partiallyCompliant: 1,
      nonCompliant: 0,
      lastAssessment: '2024-01-12'
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 90) return <CheckCircle className="h-4 w-4 text-green-600" />;
    if (score >= 80) return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
    if (score >= 70) return <AlertTriangle className="h-4 w-4 text-orange-600" />;
    return <XCircle className="h-4 w-4 text-red-600" />;
  };

  const overallScore = Math.round(
    frameworks.reduce((acc, framework) => acc + framework.score, 0) / frameworks.length
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Shield className="h-5 w-5 text-blue-500" />
          <span>Compliance Overview</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Overall Score */}
          <div className="text-center p-6 bg-muted/30 rounded-xl">
            <div className="text-4xl font-bold text-gradient mb-2">
              {overallScore}%
            </div>
            <div className="text-sm text-muted-foreground">
              Overall Compliance Score
            </div>
            <div className="flex items-center justify-center space-x-4 mt-4 text-xs text-muted-foreground">
              <span>Based on {frameworks.length} frameworks</span>
              <span>•</span>
              <span>Last updated: Today</span>
            </div>
          </div>

          {/* Framework Details */}
          <div className="space-y-4">
            {frameworks.map((framework, index) => (
              <motion.div
                key={framework.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium">{framework.name}</h4>
                  <div className="flex items-center space-x-2">
                    {getScoreIcon(framework.score)}
                    <span className={`font-semibold ${getScoreColor(framework.score)}`}>
                      {framework.score}%
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {/* Progress Bar */}
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        framework.score >= 90 ? 'bg-green-500' :
                        framework.score >= 80 ? 'bg-yellow-500' :
                        framework.score >= 70 ? 'bg-orange-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${framework.score}%` }}
                    />
                  </div>
                  
                  {/* Obligation Breakdown */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {framework.compliantObligations} compliant
                    </span>
                    <span>
                      {framework.partiallyCompliant} partial
                    </span>
                    <span>
                      {framework.nonCompliant} non-compliant
                    </span>
                    <span>
                      {framework.totalObligations} total
                    </span>
                  </div>
                  
                  <div className="text-xs text-muted-foreground">
                    Last assessed: {framework.lastAssessment}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {frameworks.length} compliance frameworks monitored
            </span>
            <button className="text-primary hover:underline">
              View detailed compliance →
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
