import { Card } from "@/components/ui/card"
import { CheckCircle2, GitBranch, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const deployments = [
  {
    id: "a8f2cWAW",
    branch: "main",
    commit: "15852de",
    message: "fix: optimize API response caching",
    status: "Ready",
    environment: "Production",
    time: "12m ago",
    author: "Sarah Chen",
  },
  {
    id: "BC0tKPg4n",
    branch: "main",
    commit: "b76b5a7",
    message: "feat: add rate limiting middleware",
    status: "Ready",
    environment: "Production",
    time: "38m ago",
    author: "Mike Johnson",
  },
  {
    id: "1i3VpKTef",
    branch: "staging",
    commit: "67d0c9f",
    message: "test: update integration tests",
    status: "Ready",
    environment: "Staging",
    time: "1h ago",
    author: "Alex Kim",
  },
  {
    id: "3meKh6Dve",
    branch: "main",
    commit: "3b8b99c",
    message: "refactor: improve error handling",
    status: "Ready",
    environment: "Production",
    time: "2h ago",
    author: "Emma Davis",
  },
]

export function DeploymentsTable() {
  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-card-foreground">Deployments</h2>
          <p className="text-sm text-muted-foreground mt-1">Continuously deployed via GitHub Actions</p>
        </div>
        <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
          <GitBranch className="h-3 w-3 mr-1" />
          CI/CD Active
        </Badge>
      </div>

      <div className="space-y-3">
        {deployments.map((deployment) => (
          <div
            key={deployment.id}
            className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 border border-border hover:bg-secondary/70 transition-colors"
          >
            <div className="flex items-center gap-4 flex-1">
              <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-card-foreground">{deployment.id}</span>
                  <Badge variant="outline" className="text-xs">
                    {deployment.environment}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  <span className="font-mono text-xs">{deployment.commit}</span> • {deployment.message}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="hidden md:block">{deployment.author}</span>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{deployment.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
