import { useState, useEffect } from 'react';
import { AlertTriangle, TrendingUp, Activity } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import StockCard from '../components/StockCard';
import RiskGauge from '../components/RiskGauge';
import LineChart from '../components/LineChart';

interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

interface Alert {
  id: number;
  type: 'warning' | 'critical';
  message: string;
  time: string;
}

export default function Dashboard() {
  const [stocks, setStocks] = useState<Stock[]>([
    { symbol: 'AAPL', name: 'Apple Inc.', price: 178.25, change: 2.45, changePercent: 1.39 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.80, change: -1.20, changePercent: -0.83 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 412.35, change: 5.67, changePercent: 1.39 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 245.60, change: -3.45, changePercent: -1.38 },
  ]);

  const [alerts, setAlerts] = useState<Alert[]>([
    { id: 1, type: 'critical', message: 'Unusual trading volume detected in TSLA', time: '2 min ago' },
    { id: 2, type: 'warning', message: 'Market volatility increased by 15%', time: '5 min ago' },
    { id: 3, type: 'warning', message: 'Portfolio correlation threshold exceeded', time: '12 min ago' },
  ]);

  const [chartData, setChartData] = useState<number[]>([
    65, 68, 70, 72, 69, 73, 75, 77, 74, 78, 80, 82, 79, 83, 85, 87, 84, 88, 90, 92,
    89, 93, 95, 97, 94, 98, 100, 102, 99, 103
  ]);

  const [riskScore, setRiskScore] = useState(67);
  const [volatility, setVolatility] = useState(42);
  const [exposure, setExposure] = useState(78);

  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev => prev.map(stock => ({
        ...stock,
        price: stock.price + (Math.random() - 0.5) * 2,
        change: stock.change + (Math.random() - 0.5) * 0.5,
        changePercent: stock.changePercent + (Math.random() - 0.5) * 0.1,
      })));

      setChartData(prev => [...prev.slice(1), prev[prev.length - 1] + (Math.random() - 0.5) * 5]);

      setRiskScore(prev => Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 3)));
      setVolatility(prev => Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 2)));
      setExposure(prev => Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 2)));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <Activity className="w-4 h-4 animate-pulse text-green-400" />
          <span>Live updating every 2s</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="flex gap-4 pb-4">
          {stocks.map(stock => (
            <StockCard key={stock.symbol} {...stock} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Market Performance</h2>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-sm text-gray-400">Real-time</span>
            </div>
          </div>
          <div className="h-64">
            <LineChart data={chartData} color="#06b6d4" height={256} />
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-gray-400">Last updated: just now</span>
            <span className="text-green-400 font-semibold">+{chartData[chartData.length - 1].toFixed(2)}%</span>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center space-x-2 mb-6">
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            <h2 className="text-xl font-bold text-white">Anomaly Alerts</h2>
          </div>
          <div className="space-y-3">
            {alerts.map(alert => (
              <div
                key={alert.id}
                className={`p-3 rounded-lg border ${
                  alert.type === 'critical'
                    ? 'bg-red-500/10 border-red-500/30'
                    : 'bg-yellow-500/10 border-yellow-500/30'
                }`}
              >
                <p className={`text-sm font-medium ${
                  alert.type === 'critical' ? 'text-red-400' : 'text-yellow-400'
                }`}>
                  {alert.message}
                </p>
                <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <h2 className="text-xl font-bold text-white mb-6">Risk Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <RiskGauge value={riskScore} label="Portfolio Risk" />
          <RiskGauge value={volatility} label="Market Volatility" />
          <RiskGauge value={exposure} label="Total Exposure" />
        </div>
      </GlassCard>
    </div>
  );
}
