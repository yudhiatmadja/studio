import { cryptocurrencies } from "@/lib/mock-data"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Sparkline } from "./sparkline"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"

export function MarketOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Asset</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Change (24h)</TableHead>
              <TableHead className="hidden md:table-cell text-right">Market Cap</TableHead>
              <TableHead className="hidden lg:table-cell text-center">Chart (24h)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cryptocurrencies.map((crypto) => (
              <TableRow key={crypto.ticker}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <crypto.icon className="size-8" />
                    <div>
                      <div className="font-medium">{crypto.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {crypto.ticker}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono">
                  ${crypto.price.toLocaleString()}
                </TableCell>
                <TableCell
                  className={cn(
                    "text-right font-medium",
                    crypto.change >= 0 ? "text-green-500" : "text-red-500"
                  )}
                >
                  <div className="flex items-center justify-end gap-1">
                  {crypto.change >= 0 ? <ArrowUpRight className="size-4" /> : <ArrowDownRight className="size-4" />}
                  {crypto.change.toFixed(2)}%
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell text-right font-mono">{crypto.marketCap}</TableCell>
                <TableCell className="hidden lg:table-cell">
                  <Sparkline data={crypto.chartData} color={crypto.change >= 0 ? "#22c55e" : "#ef4444"} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
