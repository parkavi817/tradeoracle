import { TrendingUp, TrendingDown } from 'lucide-react';
import GlassCard from './GlassCard';

interface StockCardProps {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export default function StockCard({ symbol, name, price, change, changePercent }: StockCardProps) {
  const isPositive = change >= 0;

  return (
    <GlassCard hover className="min-w-[280px]">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-bold text-white">{symbol}</h3>
          <p className="text-xs text-gray-400">{name}</p>
        </div>
        {isPositive ? (
          <TrendingUp className="w-5 h-5 text-green-400" />
        ) : (
          <TrendingDown className="w-5 h-5 text-red-400" />
        )}
      </div>
      <div className="space-y-1">
        <p className="text-2xl font-bold text-white">${price.toFixed(2)}</p>
        <p className={`text-sm font-medium flex items-center gap-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? '+' : ''}{change.toFixed(2)} ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
        </p>
      </div>
    </GlassCard>
  );
}
