'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@aurora-grc/ui';
import { Clock, AlertCircle, CheckCircle, Calendar } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  dueDate: string;
  assignee: string;
  category: string;
  daysOverdue: number;
}

export function OverdueTasks() {
  const tasks: Task[] = [
    {
      id: '1',
      title: 'Implement additional monitoring for failed logins',
      priority: 'HIGH',
      dueDate: '2024-01-15',
      assignee: 'Mike Risk Manager',
      category: 'Remediation',
      daysOverdue: 3
    },
    {
      id: '2',
      title: 'Review and update incident response procedures',
      priority: 'MEDIUM',
      dueDate: '2024-01-20',
      assignee: 'Lisa Compliance',
      category: 'Review',
      daysOverdue: 1
    },
    {
      id: '3',
      title: 'Complete quarterly risk assessment for IT',
      priority: 'URGENT',
      dueDate: '2024-01-10',
      assignee: 'Dave Auditor',
      category: 'Assessment',
      daysOverdue: 8
    },
    {
      id: '4',
      title: 'Update vendor risk assessments',
      priority: 'HIGH',
      dueDate: '2024-01-18',
      assignee: 'Sarah CRO',
      category: 'TPRM',
      daysOverdue: 5
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'URGENT':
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

  const getOverdueColor = (days: number) => {
    if (days >= 7) return 'text-red-600';
    if (days >= 3) return 'text-orange-600';
    return 'text-yellow-600';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Clock className="h-5 w-5 text-red-500" />
          <span>Overdue Tasks</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {tasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex-1 space-y-2">
                <div className="flex items-center space-x-3">
                  <h4 className="font-medium text-sm">{task.title}</h4>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>Due: {task.dueDate}</span>
                  </span>
                  <span>•</span>
                  <span>{task.category}</span>
                  <span>•</span>
                  <span>Assigned to {task.assignee}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-4 w-4 text-red-500" />
                <span className={`text-xs font-medium ${getOverdueColor(task.daysOverdue)}`}>
                  {task.daysOverdue} day{task.daysOverdue !== 1 ? 's' : ''} overdue
                </span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {tasks.length} overdue tasks requiring attention
            </span>
            <button className="text-primary hover:underline">
              View all tasks →
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
