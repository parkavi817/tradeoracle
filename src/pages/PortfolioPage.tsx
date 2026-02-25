import { useState } from 'react';
import { Search, TrendingUp, AlertCircle, BarChart2, PieChart } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import RiskGauge from '../components/RiskGauge';
import LineChart from '../components/LineChart';

interface StockAnalysis {
  symbol: string;
  riskScore: number;
  volatility: number;
  beta: number;
  sharpeRatio: number;
  priceHistory: number[];
  recommendation: string;
}

export default function PortfolioPage() {
  const [symbol, setSymbol] = useState('');
  const [analysis, setAnalysis] = useState<StockAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!symbol.trim()) return;

    setIsAnalyzing(true);

    setTimeout(() => {
      const mockAnalysis: StockAnalysis = {
        symbol: symbol.toUpperCase(),
        riskScore: Math.floor(Math.random() * 40) + 30,
        volatility: Math.floor(Math.random() * 30) + 20,
        beta: +(Math.random() * 1.5 + 0.5).toFixed(2),
        sharpeRatio: +(Math.random() * 2 + 0.5).toFixed(2),
        priceHistory: Array.from({ length: 30 }, () => Math.random() * 50 + 100),
        recommendation: ['Buy', 'Hold', 'Sell'][Math.floor(Math.random() * 3)],
      };

      setAnalysis(mockAnalysis);
      setIsAnalyzing(false);
    }, 1500);
  };

  const getRecommendationColor = (rec: string) => {
    switch (rec) {
      case 'Buy':
        return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'Hold':
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'Sell':
        return 'text-red-400 bg-red-500/20 border-red-500/30';
      default:
        return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Portfolio Analyzer</h1>
        <p className="text-gray-400">Enter stock symbols to analyze risk and volatility metrics</p>
      </div>

      <GlassCard>
        <form onSubmit={analyzeStock} className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              placeholder="Enter stock symbol (e.g., AAPL, GOOGL, MSFT)"
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={isAnalyzing}
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl text-white font-medium hover:shadow-lg hover:shadow-cyan-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze'}
          </button>
        </form>
      </GlassCard>

      {analysis && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <GlassCard className="text-center">
              <BarChart2 className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
              <p className="text-3xl font-bold text-white">{analysis.beta}</p>
              <p className="text-sm text-gray-400 mt-1">Beta Coefficient</p>
            </GlassCard>

            <GlassCard className="text-center">
              <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <p className="text-3xl font-bold text-white">{analysis.sharpeRatio}</p>
              <p className="text-sm text-gray-400 mt-1">Sharpe Ratio</p>
            </GlassCard>

            <GlassCard className="text-center">
              <AlertCircle className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <p className="text-3xl font-bold text-white">{analysis.volatility}%</p>
              <p className="text-sm text-gray-400 mt-1">Volatility</p>
            </GlassCard>

            <GlassCard className="text-center">
              <PieChart className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className={`inline-block px-4 py-1 rounded-full border text-sm font-semibold ${getRecommendationColor(analysis.recommendation)}`}>
                {analysis.recommendation}
              </div>
              <p className="text-sm text-gray-400 mt-1">Recommendation</p>
            </GlassCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <GlassCard className="lg:col-span-2">
              <h2 className="text-xl font-bold text-white mb-6">Price History (30 Days)</h2>
              <div className="h-64">
                <LineChart data={analysis.priceHistory} color="#06b6d4" height={256} />
              </div>
            </GlassCard>

            <GlassCard>
              <h2 className="text-xl font-bold text-white mb-6">Risk Analysis</h2>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Risk Score</span>
                    <span className="text-sm font-bold text-white">{analysis.riskScore}/100</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-1000"
                      style={{ width: `${analysis.riskScore}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Market Volatility</span>
                    <span className="text-sm font-bold text-white">{analysis.volatility}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-1000"
                      style={{ width: `${analysis.volatility}%` }}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <h3 className="text-sm font-semibold text-white mb-3">Key Insights</h3>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5" />
                      <span>Beta of {analysis.beta} indicates {analysis.beta > 1 ? 'higher' : 'lower'} volatility than market</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5" />
                      <span>Sharpe ratio of {analysis.sharpeRatio} suggests {analysis.sharpeRatio > 1 ? 'good' : 'moderate'} risk-adjusted returns</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5" />
                      <span>Current volatility at {analysis.volatility}% is {analysis.volatility > 50 ? 'high' : 'moderate'}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </GlassCard>
          </div>
        </>
      )}
    </div>
  );
}
