"use client"

import * as React from "react"
import { TrendingUp, MoreVertical } from "lucide-react"
import { Label, Pie, PieChart, Sector } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { portfolio, portfolioTotal } from "@/lib/mock-data"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

const chartConfig = {
  value: {
    label: "Value",
  },
  ...Object.fromEntries(
    portfolio.map((asset) => [
      asset.crypto.ticker.toLowerCase(),
      {
        label: asset.crypto.name,
        color: `hsl(var(--chart-${portfolio.indexOf(asset) + 1}))`,
      },
    ])
  ),
}

export function PortfolioSummary() {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const id = "pie-interactive"

  return (
    <Card data-chart={id} className="flex flex-col">
      <CardHeader className="items-start pb-0">
        <div className="flex w-full items-start justify-between">
            <div>
                 <CardTitle>Portfolio</CardTitle>
                 <CardDescription>Total value of your assets</CardDescription>
            </div>
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="size-4"/>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Deposit</DropdownMenuItem>
                    <DropdownMenuItem>Withdraw</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
        <div className="flex gap-2 font-headline">
          <div className="text-3xl font-bold">
            ${portfolioTotal.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
          </div>
          <div className="flex items-center gap-1 text-sm text-green-500">
            <TrendingUp className="h-4 w-4" />
            +5.2%
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-48"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={portfolio}
              dataKey="value"
              nameKey="name"
              innerRadius={50}
              strokeWidth={5}
              activeIndex={activeIndex}
              activeShape={({ outerRadius = 0, ...props }) => (
                <g>
                  <Sector {...props} outerRadius={outerRadius + 5} />
                  <Sector
                    {...props}
                    outerRadius={outerRadius + 15}
                    innerRadius={outerRadius + 7}
                  />
                </g>
              )}
              onMouseOver={(_, index) => setActiveIndex(index)}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-2xl font-bold"
                        >
                          {portfolio[activeIndex].amount.toFixed(2)}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 20}
                          className="fill-muted-foreground text-sm"
                        >
                          {portfolio[activeIndex].crypto.ticker}
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm pt-4">
        <div className="flex w-full items-center justify-between font-medium text-muted-foreground">
          <span>Asset</span>
          <span>Value</span>
        </div>
         <div className="w-full border-t border-dashed" />
        <div className="flex w-full flex-col gap-2 pt-2">
            {portfolio.map((asset) => (
                <div key={asset.crypto.ticker} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{
                            backgroundColor: `var(--color-${asset.crypto.ticker.toLowerCase()})`,
                        }}
                        />
                        <span className="font-medium">{asset.crypto.name}</span>
                    </div>
                    <span className="font-mono">${asset.value.toLocaleString()}</span>
                </div>
            ))}
        </div>
      </CardFooter>
    </Card>
  )
}
