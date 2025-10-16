import { NextResponse } from "next/server"

export async function GET() {
  const services = [
    {
      id: "auth-service",
      name: "Auth Service",
      status: "healthy",
      uptime: 99.9,
      requests: 2400000,
      avgResponseTime: 145,
      errorRate: 0.1,
    },
    {
      id: "payment-api",
      name: "Payment API",
      status: "healthy",
      uptime: 99.8,
      requests: 1800000,
      avgResponseTime: 210,
      errorRate: 0.2,
    },
    {
      id: "user-service",
      name: "User Service",
      status: "healthy",
      uptime: 99.9,
      requests: 3200000,
      avgResponseTime: 132,
      errorRate: 0.1,
    },
    {
      id: "analytics-engine",
      name: "Analytics Engine",
      status: "warning",
      uptime: 98.5,
      requests: 890000,
      avgResponseTime: 450,
      errorRate: 1.2,
    },
  ]

  return NextResponse.json(services)
}
