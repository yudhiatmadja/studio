import { BitcoinIcon } from '@/components/icons/bitcoin-icon';
import { CardanoIcon } from '@/components/icons/cardano-icon';
import { EthereumIcon } from '@/components/icons/ethereum-icon';
import { SolanaIcon } from '@/components/icons/solana-icon';
import { TetherIcon } from '@/components/icons/tether-icon';
import type { Crypto, NewsArticle, PortfolioAsset, PriceAlert } from './types';

function generateChartData() {
  const data = [];
  let price = Math.random() * 200 + 50;
  for (let i = 30; i >= 0; i--) {
    price += Math.random() * 20 - 10;
    price = Math.max(price, 10);
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      price: parseFloat(price.toFixed(2)),
    });
  }
  return data;
}

export const cryptocurrencies: Crypto[] = [
  {
    name: 'Bitcoin',
    ticker: 'BTC',
    icon: BitcoinIcon,
    price: 68123.45,
    change: 2.3,
    marketCap: '1.34T',
    volume: '45.6B',
    chartData: generateChartData(),
  },
  {
    name: 'Ethereum',
    ticker: 'ETH',
    icon: EthereumIcon,
    price: 3567.89,
    change: -1.2,
    marketCap: '428.5B',
    volume: '22.1B',
    chartData: generateChartData(),
  },
  {
    name: 'Tether',
    ticker: 'USDT',
    icon: TetherIcon,
    price: 1.0,
    change: 0.01,
    marketCap: '112.9B',
    volume: '88.2B',
    chartData: generateChartData(),
  },
  {
    name: 'Solana',
    ticker: 'SOL',
    icon: SolanaIcon,
    price: 172.5,
    change: 5.8,
    marketCap: '77.4B',
    volume: '3.9B',
    chartData: generateChartData(),
  },
  {
    name: 'Cardano',
    ticker: 'ADA',
    icon: CardanoIcon,
    price: 0.45,
    change: 0.5,
    marketCap: '16.2B',
    volume: '560M',
    chartData: generateChartData(),
  },
];

export const portfolio: PortfolioAsset[] = [
  {
    crypto: cryptocurrencies[0],
    amount: 0.5,
    value: cryptocurrencies[0].price * 0.5,
  },
  {
    crypto: cryptocurrencies[1],
    amount: 10,
    value: cryptocurrencies[1].price * 10,
  },
  {
    crypto: cryptocurrencies[3],
    amount: 100,
    value: cryptocurrencies[3].price * 100,
  },
];

export const portfolioTotal = portfolio.reduce((acc, asset) => acc + asset.value, 0);

export const news: NewsArticle[] = [
  {
    id: '1',
    title: 'Bitcoin Hits New All-Time High Amidst Market Frenzy',
    source: 'CryptoNews Daily',
    publishedAt: '2 hours ago',
    url: '#',
  },
  {
    id: '2',
    title: 'Ethereum "Dencun" Upgrade: What You Need to Know',
    source: 'CoinDesk',
    publishedAt: '5 hours ago',
    url: '#',
  },
  {
    id: '3',
    title: 'Regulatory Landscape for Crypto in 2024: A Global Overview',
    source: 'The Block',
    publishedAt: '1 day ago',
    url: '#',
  },
   {
    id: '4',
    title: 'Solana Ecosystem Sees Explosive Growth in Q2',
    source: 'Decrypt',
    publishedAt: '2 days ago',
    url: '#',
  },
];

export const alerts: PriceAlert[] = [
  {
    id: '1',
    crypto: cryptocurrencies[0],
    targetPrice: 70000,
    direction: 'above',
    createdAt: new Date(Date.now() - 86400000),
  },
  {
    id: '2',
    crypto: cryptocurrencies[1],
    targetPrice: 3500,
    direction: 'below',
    createdAt: new Date(Date.now() - 172800000),
  },
];
