import {
  Bell,
  Newspaper,
  LayoutDashboard,
  Wallet,
  Bot,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

import { Logo } from '@/components/icons/logo';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter
} from '@/components/ui/sidebar';
import { Header } from './header';
import { PortfolioSummary } from './portfolio-summary';
import { MarketOverview } from './market-overview';
import { PricePrediction } from './price-prediction';
import { MainChart } from './main-chart';
import { NewsFeed } from './news-feed';
import { PriceAlerts } from './price-alerts';
import { Button } from '@/components/ui/button';

export function Dashboard() {
  return (
    <>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="size-8 text-primary" />
            <span className="text-xl font-semibold font-headline text-primary-foreground group-data-[collapsible=icon]:hidden">
              CryptoClairvoyance
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                href="#"
                isActive
                tooltip="Dashboard"
              >
                <LayoutDashboard />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="#" tooltip="Portfolio">
                <Wallet />
                <span>Portfolio</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="#" tooltip="Market">
                <TrendingUp />
                <span>Market</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="#" tooltip="News">
                <Newspaper />
                <span>News</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton href="#" tooltip="Alerts">
                <Bell />
                <span>Alerts</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
           <div className="rounded-lg bg-accent/50 p-4 group-data-[collapsible=icon]:hidden">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                        <Bot className="text-accent-foreground" />
                    </div>
                    <div>
                        <p className="font-semibold text-accent-foreground">AI Predictions</p>
                        <p className="text-xs text-muted-foreground">Get AI-powered insights</p>
                    </div>
                </div>
                <Button size="sm" className="w-full mt-4">Get Started</Button>
            </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 md:p-6 grid gap-6 grid-cols-12">
            <div className="col-span-12 lg:col-span-8 xl:col-span-9 space-y-6">
                <MainChart />
                <MarketOverview />
            </div>
            <div className="col-span-12 lg:col-span-4 xl:col-span-3 space-y-6">
                <PortfolioSummary />
                <PricePrediction />
                <NewsFeed />
                <PriceAlerts />
            </div>
        </main>
      </SidebarInset>
    </>
  );
}
