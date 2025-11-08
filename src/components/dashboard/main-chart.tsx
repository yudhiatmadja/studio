"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { cryptocurrencies } from "@/lib/mock-data"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { format } from "date-fns"

const chartConfig = {
  price: {
    label: "Price",
    color: "hsl(var(--accent))",
  },
}

export function MainChart() {
  const [timeRange, setTimeRange] = React.useState("30d")
  const chartData = cryptocurrencies[0].chartData

  const filteredData = chartData.slice(
    timeRange === "7d" ? -7 : timeRange === "1d" ? -1 : -30
  )

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Bitcoin Price</CardTitle>
          <CardDescription>Last 30 days price movement</CardDescription>
        </div>
        <ToggleGroup type="single" defaultValue="30d" variant="outline" onValueChange={(value) => value && setTimeRange(value)}>
          <ToggleGroupItem value="1d" aria-label="Toggle 1 day">1D</ToggleGroupItem>
          <ToggleGroupItem value="7d" aria-label="Toggle 7 days">7D</ToggleGroupItem>
          <ToggleGroupItem value="30d" aria-label="Toggle 30 days">30D</ToggleGroupItem>
        </ToggleGroup>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <AreaChart
            accessibilityLayer
            data={filteredData}
            margin={{
              left: -20,
              right: 16,
              top: 5,
            }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => format(new Date(value), "MMM d")}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `$${Math.round(value / 1000)}k`}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  labelFormatter={(label, payload) => format(new Date(payload[0].payload.date), "eeee, MMM d, yyyy")}
                  formatter={(value) => formatCurrency(value as number)}
                />
              }
            />
            <defs>
              <linearGradient id="fillPrice" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-price)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-price)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="price"
              type="natural"
              fill="url(#fillPrice)"
              stroke="var(--color-price)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
