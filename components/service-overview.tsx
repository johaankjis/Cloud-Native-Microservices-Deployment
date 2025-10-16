import { Card } from "@/components/ui/card"
import { CheckCircle2, AlertCircle } from "lucide-react"

const services = [
  { name: "Auth Service", status: "healthy", uptime: "99.9%", requests: "2.4M" },
  { name: "Payment API", status: "healthy", uptime: "99.8%", requests: "1.8M" },
  { name: "User Service", status: "healthy", uptime: "99.9%", requests: "3.2M" },
  { name: "Analytics Engine", status: "warning", uptime: "98.5%", requests: "890K" },
  { name: "Notification Service", status: "healthy", uptime: "99.7%", requests: "1.2M" },
  { name: "Storage Gateway", status: "healthy", uptime: "99.9%", requests: "4.1M" },
]

export function ServiceOverview() {
  const healthyCount = services.filter((s) => s.status === "healthy").length
  const warningCount = services.filter((s) => s.status === "warning").length

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Observability</h1>
          <p className="text-sm text-muted-foreground mt-1">Production environment • Last 12 hours</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-accent" />
            <span className="text-sm text-muted-foreground">{healthyCount} Healthy</span>
          </div>
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-chart-3" />
            <span className="text-sm text-muted-foreground">{warningCount} Warning</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <Card key={service.name} className="p-4 bg-card border-border">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-sm font-medium text-card-foreground">{service.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">Docker Container</p>
              </div>
              {service.status === "healthy" ? (
                <CheckCircle2 className="h-4 w-4 text-accent" />
              ) : (
                <AlertCircle className="h-4 w-4 text-chart-3" />
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-muted-foreground">Uptime</p>
                <p className="text-sm font-medium text-card-foreground mt-1">{service.uptime}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Requests</p>
                <p className="text-sm font-medium text-card-foreground mt-1">{service.requests}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
