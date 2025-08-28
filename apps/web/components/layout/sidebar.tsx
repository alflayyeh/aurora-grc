'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Home, 
  AlertTriangle, 
  Shield, 
  FileText, 
  Search, 
  Settings, 
  Users, 
  BarChart3,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '@aurora-grc/ui';

const navigationItems = [
  { name: 'Dashboard', icon: Home, href: '/', active: true },
  { name: 'Risk Management', icon: AlertTriangle, href: '/risks', active: false },
  { name: 'Compliance', icon: Shield, href: '/compliance', active: false },
  { name: 'Audit', icon: Search, href: '/audit', active: false },
  { name: 'Incidents', icon: AlertTriangle, href: '/incidents', active: false },
  { name: 'Policies', icon: FileText, href: '/policies', active: false },
  { name: 'TPRM', icon: Users, href: '/tprm', active: false },
  { name: 'ESG', icon: BarChart3, href: '/esg', active: false },
  { name: 'Reports', icon: BarChart3, href: '/reports', active: false },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.div
      initial={{ width: 280 }}
      animate={{ width: collapsed ? 80 : 280 }}
      className="bg-card border-r border-border flex flex-col"
    >
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="font-bold text-xl text-gradient">AuroraGRC</span>
            </motion.div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => (
          <motion.a
            key={item.name}
            href={item.href}
            className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
              item.active
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-medium"
              >
                {item.name}
              </motion.span>
            )}
          </motion.a>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-2"
          >
            <div className="text-xs text-muted-foreground">
              FinServCo Tenant
            </div>
            <div className="text-xs text-muted-foreground">
              Sarah CRO
            </div>
          </motion.div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="mt-2 w-full"
          title="Settings"
        >
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}
