'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@aurora-grc/ui';
import { AlertTriangle, Clock, CheckCircle, XCircle } from 'lucide-react';

interface Incident {
  id: string;
  title: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: string;
  businessUnit: string;
  reportedAt: string;
  assignee: string;
}

export function RecentIncidents() {
  const incidents: Incident[] = [
    {
      id: '1',
      title: 'Suspicious Login Activity',
      severity: 'MEDIUM',
      status: 'INVESTIGATING',
      businessUnit: 'Retail Banking',
      reportedAt: '2 hours ago',
      assignee: 'Mike Risk Manager'
    },
    {
      id: '2',
      title: 'Trading System Outage',
      severity: 'HIGH',
      status: 'RESOLVED',
      businessUnit: 'Investment Banking',
      reportedAt: '1 day ago',
      assignee: 'Dave Auditor'
    },
    {
      id: '3',
      title: 'Data Access Violation',
      severity: 'HIGH',
      status: 'MITIGATING',
      businessUnit: 'IT & Operations',
      reportedAt: '3 days ago',
      assignee: 'Lisa Compliance'
    },
    {
      id: '4',
      title: 'Policy Violation Report',
      severity: 'LOW',
      status: 'OPEN',
      businessUnit: 'Compliance',
      reportedAt: '1 week ago',
      assignee: 'Sarah CRO'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'text-red-600 bg-red-100 border-red-200';
      case 'HIGH':
        return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'MEDIUM':
        return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'LOW':
        return 'text-green-600 bg-green-100 border-green-200';
      default:
        return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'RESOLVED':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'OPEN':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <AlertTriangle className="h-5 w-5 text-orange-500" />
          <span>Recent Incidents</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {incidents.map((incident, index) => (
            <motion.div
              key={incident.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex-1 space-y-2">
                <div className="flex items-center space-x-3">
                  <h4 className="font-medium text-sm">{incident.title}</h4>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getSeverityColor(incident.severity)}`}>
                    {incident.severity}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>{incident.businessUnit}</span>
                  <span>•</span>
                  <span>{incident.reportedAt}</span>
                  <span>•</span>
                  <span>Assigned to {incident.assignee}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusIcon(incident.status)}
                <span className="text-xs text-muted-foreground">{incident.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Showing {incidents.length} recent incidents
            </span>
            <button className="text-primary hover:underline">
              View all incidents →
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
