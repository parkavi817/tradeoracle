import { useState, useEffect } from 'react';
import { Activity, Wifi, Clock, Database, Zap, Server, TrendingUp } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import StatusIndicator from '../components/StatusIndicator';
import LineChart from '../components/LineChart';

interface SystemMetric {
  name: string;
  value: number;
  unit: string;
  status: 'online' | 'warning' | 'offline';
  icon: React.ReactNode;
}

export default function MonitorPage() {
  const [uptime, setUptime] = useState(99.98);
  const [apiLatency, setApiLatency] = useState(45);
  const [wsConnections, setWsConnections] = useState(127);
  const [dataFreshness, setDataFreshness] = useState(1.2);
  const [latencyHistory, setLatencyHistory] = useState<number[]>(
    Array.from({ length: 30 }, () => Math.random() * 30 + 30)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setApiLatency(prev => Math.max(20, Math.min(100, prev + (Math.random() - 0.5) * 10)));
      setWsConnections(prev => Math.max(50, Math.min(200, prev + Math.floor((Math.random() - 0.5) * 10))));
      setDataFreshness(prev => Math.max(0.5, Math.min(5, prev + (Math.random() - 0.5) * 0.5)));
      setLatencyHistory(prev => [...prev.slice(1), Math.random() * 30 + 30]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const metrics: SystemMetric[] = [
    {
      name: 'API Latency',
      value: apiLatency,
      unit: 'ms',
      status: apiLatency < 60 ? 'online' : apiLatency < 90 ? 'warning' : 'offline',
      icon: <Zap className="w-6 h-6" />,
    },
    {
      name: 'WebSocket Connections',
      value: wsConnections,
      unit: 'active',
      status: 'online',
      icon: <Wifi className="w-6 h-6" />,
    },
    {
      name: 'Data Freshness',
      value: dataFreshness,
      unit: 'sec',
      status: dataFreshness < 2 ? 'online' : dataFreshness < 4 ? 'warning' : 'offline',
      icon: <Clock className="w-6 h-6" />,
    },
    {
      name: 'System Uptime',
      value: uptime,
      unit: '%',
      status: 'online',
      icon: <Activity className="w-6 h-6" />,
    },
  ];

  const services = [
    { name: 'Market Data API', status: 'online' as const, latency: '42ms' },
    { name: 'WebSocket Stream', status: 'online' as const, latency: '18ms' },
    { name: 'Risk Engine', status: 'online' as const, latency: '156ms' },
    { name: 'News Aggregator', status: 'online' as const, latency: '89ms' },
    { name: 'Analytics Database', status: 'warning' as const, latency: '234ms' },
    { name: 'Cache Layer', status: 'online' as const, latency: '5ms' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">System Monitor</h1>
          <p className="text-gray-400">Real-time system health and performance metrics</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-sm text-gray-400">All Systems Operational</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <GlassCard key={metric.name}>
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2 rounded-lg ${
                metric.status === 'online'
                  ? 'bg-green-500/20 text-green-400'
                  : metric.status === 'warning'
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {metric.icon}
              </div>
              <div className={`w-2 h-2 rounded-full ${
                metric.status === 'online'
                  ? 'bg-green-400 animate-pulse'
                  : metric.status === 'warning'
                  ? 'bg-yellow-400'
                  : 'bg-red-400'
              }`}></div>
            </div>
            <p className="text-sm text-gray-400 mb-1">{metric.name}</p>
            <p className="text-2xl font-bold text-white">
              {metric.value.toFixed(metric.unit === '%' ? 2 : 0)}
              <span className="text-sm text-gray-400 ml-1">{metric.unit}</span>
            </p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">API Latency Trend</h2>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-sm text-gray-400">Last 60 seconds</span>
            </div>
          </div>
          <div className="h-64">
            <LineChart data={latencyHistory} color="#10b981" height={256} />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-gray-400">Average</p>
              <p className="text-lg font-bold text-white">
                {(latencyHistory.reduce((a, b) => a + b, 0) / latencyHistory.length).toFixed(0)}ms
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Min</p>
              <p className="text-lg font-bold text-green-400">{Math.min(...latencyHistory).toFixed(0)}ms</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Max</p>
              <p className="text-lg font-bold text-red-400">{Math.max(...latencyHistory).toFixed(0)}ms</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center space-x-2 mb-6">
            <Server className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Service Status</h2>
          </div>
          <div className="space-y-4">
            {services.map((service) => (
              <div key={service.name}>
                <StatusIndicator
                  status={service.status}
                  label={service.name}
                  value={service.latency}
                />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard>
          <div className="flex items-center space-x-2 mb-6">
            <Database className="w-5 h-5 text-purple-400" />
            <h2 className="text-xl font-bold text-white">Data Pipeline</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <span className="text-sm text-gray-300">Messages Processed</span>
              <span className="text-lg font-bold text-white">1.2M</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <span className="text-sm text-gray-300">Queue Depth</span>
              <span className="text-lg font-bold text-green-400">342</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <span className="text-sm text-gray-300">Error Rate</span>
              <span className="text-lg font-bold text-green-400">0.02%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <span className="text-sm text-gray-300">Throughput</span>
              <span className="text-lg font-bold text-cyan-400">450/sec</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center space-x-2 mb-6">
            <Activity className="w-5 h-5 text-green-400" />
            <h2 className="text-xl font-bold text-white">System Health</h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">CPU Usage</span>
                <span className="text-sm font-bold text-white">42%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-cyan-500 w-[42%] transition-all" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Memory Usage</span>
                <span className="text-sm font-bold text-white">67%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-yellow-500 w-[67%] transition-all" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Network I/O</span>
                <span className="text-sm font-bold text-white">28%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-cyan-500 w-[28%] transition-all" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Disk Usage</span>
                <span className="text-sm font-bold text-white">54%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-yellow-500 w-[54%] transition-all" />
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
