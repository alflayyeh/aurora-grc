'use client';

import { motion } from 'framer-motion';
import { Button } from '@aurora-grc/ui';
import { Plus, Bell, Settings, User } from 'lucide-react';

export function DashboardHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col space-y-6"
    >
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <motion.h1 
            className="text-4xl font-bold text-gradient"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Welcome back, Sarah
          </motion.h1>
          <motion.p 
            className="text-xl text-muted-foreground"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Here's what's happening with your GRC program today
          </motion.p>
        </div>
        
        <motion.div 
          className="flex items-center space-x-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Button variant="outline" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon">
            <User className="h-5 w-5" />
          </Button>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div 
        className="flex items-center space-x-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <Button variant="gradient" size="lg" className="aurora-glow">
          <Plus className="h-5 w-5 mr-2" />
          New Risk Assessment
        </Button>
        <Button variant="outline" size="lg">
          <Plus className="h-5 w-5 mr-2" />
          Report Incident
        </Button>
        <Button variant="outline" size="lg">
          <Plus className="h-5 w-5 mr-2" />
          Schedule Audit
        </Button>
      </motion.div>

      {/* Status Bar */}
      <motion.div 
        className="flex items-center space-x-6 text-sm text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span>All systems operational</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          <span>Last updated: 2 minutes ago</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          <span>FinServCo Tenant</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
