import { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, XCircle, AlertCircle, Filter } from 'lucide-react';
import GlassCard from '../components/GlassCard';

interface Alert {
  id: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  message: string;
  timestamp: string;
  status: 'active' | 'resolved' | 'investigating';
  source: string;
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: 1,
      severity: 'critical',
      type: 'Market Anomaly',
      message: 'Unusual trading volume detected in TSLA - 300% above average',
      timestamp: '2024-01-15 14:32:15',
      status: 'active',
      source: 'Trading Monitor',
    },
    {
      id: 2,
      severity: 'high',
      type: 'Risk Alert',
      message: 'Portfolio risk score exceeded threshold (85/100)',
      timestamp: '2024-01-15 14:28:42',
      status: 'investigating',
      source: 'Risk Engine',
    },
    {
      id: 3,
      severity: 'medium',
      type: 'Volatility Spike',
      message: 'Market volatility increased by 23% in last hour',
      timestamp: '2024-01-15 14:15:07',
      status: 'active',
      source: 'Market Monitor',
    },
    {
      id: 4,
      severity: 'low',
      type: 'Price Movement',
      message: 'AAPL price crossed 200-day moving average',
      timestamp: '2024-01-15 14:05:33',
      status: 'resolved',
      source: 'Technical Analysis',
    },
    {
      id: 5,
      severity: 'critical',
      type: 'System Alert',
      message: 'Data feed latency detected - delayed by 5 seconds',
      timestamp: '2024-01-15 13:58:21',
      status: 'resolved',
      source: 'System Monitor',
    },
    {
      id: 6,
      severity: 'high',
      type: 'Correlation Alert',
      message: 'Portfolio correlation exceeded 0.85 - diversification needed',
      timestamp: '2024-01-15 13:45:19',
      status: 'active',
      source: 'Risk Engine',
    },
    {
      id: 7,
      severity: 'medium',
      type: 'News Impact',
      message: 'High-impact news detected affecting tech sector',
      timestamp: '2024-01-15 13:30:45',
      status: 'investigating',
      source: 'News Aggregator',
    },
    {
      id: 8,
      severity: 'low',
      type: 'Performance',
      message: 'API response time increased to 250ms',
      timestamp: '2024-01-15 13:22:11',
      status: 'resolved',
      source: 'System Monitor',
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'high':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <AlertTriangle className="w-4 h-4 text-red-400" />;
      case 'resolved':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'investigating':
        return <AlertCircle className="w-4 h-4 text-yellow-400" />;
      default:
        return null;
    }
  };

  const filteredAlerts = filter === 'all' ? alerts : alerts.filter(a => a.severity === filter);

  const severityCounts = {
    critical: alerts.filter(a => a.severity === 'critical').length,
    high: alerts.filter(a => a.severity === 'high').length,
    medium: alerts.filter(a => a.severity === 'medium').length,
    low: alerts.filter(a => a.severity === 'low').length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Alerts Center</h1>
        <p className="text-gray-400">Monitor and manage system alerts and notifications</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <GlassCard className="text-center">
          <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-2">
            <XCircle className="w-6 h-6 text-red-400" />
          </div>
          <p className="text-2xl font-bold text-white">{severityCounts.critical}</p>
          <p className="text-sm text-gray-400">Critical</p>
        </GlassCard>

        <GlassCard className="text-center">
          <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-2">
            <AlertTriangle className="w-6 h-6 text-orange-400" />
          </div>
          <p className="text-2xl font-bold text-white">{severityCounts.high}</p>
          <p className="text-sm text-gray-400">High</p>
        </GlassCard>

        <GlassCard className="text-center">
          <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center mx-auto mb-2">
            <AlertCircle className="w-6 h-6 text-yellow-400" />
          </div>
          <p className="text-2xl font-bold text-white">{severityCounts.medium}</p>
          <p className="text-sm text-gray-400">Medium</p>
        </GlassCard>

        <GlassCard className="text-center">
          <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-2">
            <CheckCircle className="w-6 h-6 text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-white">{severityCounts.low}</p>
          <p className="text-sm text-gray-400">Low</p>
        </GlassCard>
      </div>

      <GlassCard>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-400">Filter by severity:</span>
          </div>
          <div className="flex gap-2">
            {(['all', 'critical', 'high', 'medium', 'low'] as const).map((sev) => (
              <button
                key={sev}
                onClick={() => setFilter(sev)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === sev
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {sev.charAt(0).toUpperCase() + sev.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Severity</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Type</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Message</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Source</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Timestamp</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredAlerts.map((alert) => (
                <tr key={alert.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getSeverityColor(alert.severity)}`}>
                      {alert.severity.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-white font-medium">{alert.type}</td>
                  <td className="py-4 px-4 text-sm text-gray-300 max-w-md">{alert.message}</td>
                  <td className="py-4 px-4 text-sm text-gray-400">{alert.source}</td>
                  <td className="py-4 px-4 text-sm text-gray-400 whitespace-nowrap">{alert.timestamp}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(alert.status)}
                      <span className="text-sm text-gray-300 capitalize">{alert.status}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
