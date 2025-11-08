export type Crypto = {
  name: string;
  ticker: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => JSX.Element;
  price: number;
  change: number;
  marketCap: string;
  volume: string;
  chartData: { date: string; price: number }[];
};

export type PortfolioAsset = {
  crypto: Crypto;
  amount: number;
  value: number;
};

export type NewsArticle = {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  url: string;
};

export type PriceAlert = {
  id: string;
  crypto: Crypto;
  targetPrice: number;
  direction: 'above' | 'below';
  createdAt: Date;
};
