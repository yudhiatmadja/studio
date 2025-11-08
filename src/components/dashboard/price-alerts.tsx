import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { alerts } from "@/lib/mock-data"
import { ArrowUpRight, ArrowDownRight, Plus, Bell } from "lucide-react"

export function PriceAlerts() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Price Alerts</CardTitle>
            <CardDescription>Your active notifications</CardDescription>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8">
            <Plus className="size-4" />
        </Button>
      </CardHeader>
      <CardContent>
        {alerts.length > 0 ? (
        <ul className="space-y-3">
          {alerts.map((alert) => (
            <li key={alert.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center size-8 rounded-full bg-secondary">
                    <alert.crypto.icon className="size-5 text-secondary-foreground" />
                </div>
                <div>
                  <p className="font-semibold">{alert.crypto.ticker}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    {alert.direction === 'above' ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
                    <span>${alert.targetPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{alert.createdAt.toLocaleDateString()}</p>
            </li>
          ))}
        </ul>
        ) : (
            <div className="text-center text-muted-foreground py-8">
                <Bell className="mx-auto size-8 mb-2" />
                <p className="font-medium">No active alerts</p>
                <p className="text-sm">Create one to get notified.</p>
            </div>
        )}
      </CardContent>
    </Card>
  )
}
