interface RiskGaugeProps {
  value: number;
  label: string;
  max?: number;
}

export default function RiskGauge({ value, label, max = 100 }: RiskGaugeProps) {
  const percentage = (value / max) * 100;
  const rotation = (percentage / 100) * 180 - 90;

  const getColor = () => {
    if (percentage < 30) return 'text-green-400';
    if (percentage < 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getGradient = () => {
    if (percentage < 30) return 'from-green-500 to-emerald-500';
    if (percentage < 70) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-rose-500';
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="10"
            strokeDasharray="157 157"
          />
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="10"
            strokeDasharray={`${(percentage / 100) * 157} 157`}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" className={getGradient().split(' ')[0].replace('from-', '')} stopOpacity="1" />
              <stop offset="100%" className={getGradient().split(' ')[1].replace('to-', '')} stopOpacity="1" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold ${getColor()}`}>{value}</span>
          <span className="text-xs text-gray-400">/{max}</span>
        </div>
      </div>
      <p className="mt-3 text-sm text-gray-300 font-medium">{label}</p>
    </div>
  );
}
