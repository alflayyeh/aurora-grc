import { Suspense } from 'react';
import { DashboardHeader } from '@/components/dashboard/header';
import { KPICards } from '@/components/dashboard/kpi-cards';
import { RiskHeatmap } from '@/components/dashboard/risk-heatmap';
import { RecentIncidents } from '@/components/dashboard/recent-incidents';
import { OverdueTasks } from '@/components/dashboard/overdue-tasks';
import { ComplianceOverview } from '@/components/dashboard/compliance-overview';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <DashboardHeader />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <Suspense fallback={<LoadingSpinner />}>
          <KPICards />
        </Suspense>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Suspense fallback={<LoadingSpinner />}>
            <RiskHeatmap />
          </Suspense>
          
          <Suspense fallback={<LoadingSpinner />}>
            <ComplianceOverview />
          </Suspense>
        </div>

        <div className="space-y-6">
          <Suspense fallback={<LoadingSpinner />}>
            <RecentIncidents />
          </Suspense>
          
          <Suspense fallback={<LoadingSpinner />}>
            <OverdueTasks />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
