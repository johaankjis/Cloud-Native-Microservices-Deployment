import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Terminal, AlertCircle, Info, CheckCircle2 } from "lucide-react"

const logs = [
  {
    id: 1,
    type: "info",
    service: "Auth Service",
    message: "User authentication successful",
    timestamp: "2025-01-15 14:32:18",
  },
  {
    id: 2,
    type: "success",
    service: "Payment API",
    message: "Payment processed successfully - Transaction ID: TXN-8492",
    timestamp: "2025-01-15 14:32:15",
  },
  {
    id: 3,
    type: "warning",
    service: "Analytics Engine",
    message: "High memory usage detected - 85% threshold reached",
    timestamp: "2025-01-15 14:32:12",
  },
  {
    id: 4,
    type: "info",
    service: "Storage Gateway",
    message: "S3 bucket sync completed - 1,247 files transferred",
    timestamp: "2025-01-15 14:32:08",
  },
  {
    id: 5,
    type: "success",
    service: "User Service",
    message: "Database migration completed successfully",
    timestamp: "2025-01-15 14:32:05",
  },
  {
    id: 6,
    type: "info",
    service: "Notification Service",
    message: "Email batch sent - 3,421 recipients",
    timestamp: "2025-01-15 14:32:01",
  },
]

function getLogIcon(type: string) {
  switch (type) {
    case "success":
      return <CheckCircle2 className="h-4 w-4 text-accent" />
    case "warning":
      return <AlertCircle className="h-4 w-4 text-chart-3" />
    case "error":
      return <AlertCircle className="h-4 w-4 text-destructive" />
    default:
      return <Info className="h-4 w-4 text-primary" />
  }
}

export function LogsPanel() {
  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Terminal className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold text-card-foreground">CloudWatch Logs</h2>
        </div>
        <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
          Live
        </Badge>
      </div>

      <div className="space-y-2 font-mono text-xs">
        {logs.map((log) => (
          <div
            key={log.id}
            className="flex items-start gap-3 p-3 rounded bg-secondary/30 border border-border hover:bg-secondary/50 transition-colors"
          >
            <div className="mt-0.5">{getLogIcon(log.type)}</div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-muted-foreground">{log.timestamp}</span>
                <Badge variant="outline" className="text-xs">
                  {log.service}
                </Badge>
              </div>
              <p className="text-card-foreground">{log.message}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
