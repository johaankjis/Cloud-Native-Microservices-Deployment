"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"

const apiResponseData = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}h`,
  value: Math.floor(Math.random() * 50) + 150,
}))

const requestsData = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}h`,
  value: Math.floor(Math.random() * 1000) + 2000,
}))

const errorRateData = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}h`,
  value: Math.random() * 0.5,
}))

const cpuUsageData = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}h`,
  value: Math.floor(Math.random() * 30) + 40,
}))

export function MetricsGrid() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card className="p-4 bg-card border-border">
        <div className="mb-4">
          <h3 className="text-sm font-medium text-card-foreground">API Response Time</h3>
          <p className="text-2xl font-semibold text-card-foreground mt-1">
            182ms <span className="text-sm text-accent font-normal">↓ 25%</span>
          </p>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <LineChart data={apiResponseData}>
            <XAxis dataKey="time" hide />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.16 0.01 264)",
                border: "1px solid oklch(0.25 0.01 264)",
                borderRadius: "6px",
                color: "oklch(0.98 0 0)",
              }}
            />
            <Line type="monotone" dataKey="value" stroke="oklch(0.55 0.22 264)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-4 bg-card border-border">
        <div className="mb-4">
          <h3 className="text-sm font-medium text-card-foreground">Total Requests</h3>
          <p className="text-2xl font-semibold text-card-foreground mt-1">
            2.8M <span className="text-sm text-accent font-normal">↑ 12%</span>
          </p>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <AreaChart data={requestsData}>
            <XAxis dataKey="time" hide />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.16 0.01 264)",
                border: "1px solid oklch(0.25 0.01 264)",
                borderRadius: "6px",
                color: "oklch(0.98 0 0)",
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="oklch(0.65 0.17 162)"
              fill="oklch(0.65 0.17 162)"
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-4 bg-card border-border">
        <div className="mb-4">
          <h3 className="text-sm font-medium text-card-foreground">Error Rate</h3>
          <p className="text-2xl font-semibold text-card-foreground mt-1">
            0.2% <span className="text-sm text-accent font-normal">↓ 30%</span>
          </p>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <LineChart data={errorRateData}>
            <XAxis dataKey="time" hide />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.16 0.01 264)",
                border: "1px solid oklch(0.25 0.01 264)",
                borderRadius: "6px",
                color: "oklch(0.98 0 0)",
              }}
            />
            <Line type="monotone" dataKey="value" stroke="oklch(0.55 0.22 25)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-4 bg-card border-border">
        <div className="mb-4">
          <h3 className="text-sm font-medium text-card-foreground">CPU Usage</h3>
          <p className="text-2xl font-semibold text-card-foreground mt-1">
            58% <span className="text-sm text-muted-foreground font-normal">↓ 20%</span>
          </p>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <AreaChart data={cpuUsageData}>
            <XAxis dataKey="time" hide />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.16 0.01 264)",
                border: "1px solid oklch(0.25 0.01 264)",
                borderRadius: "6px",
                color: "oklch(0.98 0 0)",
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="oklch(0.75 0.19 70)"
              fill="oklch(0.75 0.19 70)"
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
