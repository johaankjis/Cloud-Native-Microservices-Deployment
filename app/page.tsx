import { DashboardHeader } from "@/components/dashboard-header"
import { ServiceOverview } from "@/components/service-overview"
import { MetricsGrid } from "@/components/metrics-grid"
import { DeploymentsTable } from "@/components/deployments-table"
import { LogsPanel } from "@/components/logs-panel"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6 space-y-6">
        <ServiceOverview />
        <MetricsGrid />
        <DeploymentsTable />
        <LogsPanel />
      </main>
    </div>
  )
}
