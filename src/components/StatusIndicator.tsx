interface StatusIndicatorProps {
  status: 'online' | 'warning' | 'offline';
  label: string;
  value?: string;
}

export default function StatusIndicator({ status, label, value }: StatusIndicatorProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'online':
        return 'bg-green-400';
      case 'warning':
        return 'bg-yellow-400';
      case 'offline':
        return 'bg-red-400';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'online':
        return 'text-green-400';
      case 'warning':
        return 'text-yellow-400';
      case 'offline':
        return 'text-red-400';
    }
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className={`w-3 h-3 rounded-full ${getStatusColor()} ${status === 'online' ? 'animate-pulse' : ''}`}></div>
        <span className="text-sm text-gray-300">{label}</span>
      </div>
      {value && (
        <span className={`text-sm font-semibold ${getStatusText()}`}>{value}</span>
      )}
    </div>
  );
}
