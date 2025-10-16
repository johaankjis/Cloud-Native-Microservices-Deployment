import { Cloud } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DashboardHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Cloud className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold text-card-foreground">CloudOps</span>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              <button className="text-sm text-muted-foreground hover:text-card-foreground transition-colors">
                Overview
              </button>
              <button className="text-sm text-card-foreground font-medium border-b-2 border-primary pb-4 -mb-4">
                Observability
              </button>
              <button className="text-sm text-muted-foreground hover:text-card-foreground transition-colors">
                Deployments
              </button>
              <button className="text-sm text-muted-foreground hover:text-card-foreground transition-colors">
                Security
              </button>
              <button className="text-sm text-muted-foreground hover:text-card-foreground transition-colors">
                Settings
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              Docs
            </Button>
            <Button variant="default" size="sm">
              Deploy
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
