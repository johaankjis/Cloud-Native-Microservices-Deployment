import { NextResponse } from "next/server"

export async function GET() {
  const metrics = {
    totalRequests: 2800000,
    avgResponseTime: 182,
    errorRate: 0.2,
    cpuUsage: 58,
    memoryUsage: 72,
    activeConnections: 1247,
    costSavings: 20,
    mttrImprovement: 30,
  }

  return NextResponse.json(metrics)
}
