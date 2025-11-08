"use client"

import { Area, AreaChart, ResponsiveContainer } from "recharts"
import type { Crypto } from "@/lib/types"

interface SparklineProps {
  data: Crypto["chartData"]
  color: string
}

export function Sparkline({ data, color }: SparklineProps) {
  return (
    <ResponsiveContainer width="100%" height={40}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id={`color-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.4} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="price"
          stroke={color}
          strokeWidth={2}
          fill={`url(#color-${color})`}
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
