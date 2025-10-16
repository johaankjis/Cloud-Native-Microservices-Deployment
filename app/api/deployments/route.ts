import { NextResponse } from "next/server"

export async function GET() {
  const deployments = [
    {
      id: "a8f2cWAW",
      branch: "main",
      commit: "15852de",
      message: "fix: optimize API response caching",
      status: "success",
      environment: "production",
      timestamp: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
      author: "Sarah Chen",
      duration: 245,
    },
    {
      id: "BC0tKPg4n",
      branch: "main",
      commit: "b76b5a7",
      message: "feat: add rate limiting middleware",
      status: "success",
      environment: "production",
      timestamp: new Date(Date.now() - 38 * 60 * 1000).toISOString(),
      author: "Mike Johnson",
      duration: 198,
    },
  ]

  return NextResponse.json(deployments)
}
