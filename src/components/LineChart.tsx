import { useEffect, useRef } from 'react';

interface LineChartProps {
  data: number[];
  color?: string;
  height?: number;
}

export default function LineChart({ data, color = '#06b6d4', height = 100 }: LineChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const chartHeight = canvas.height;

    ctx.clearRect(0, 0, width, chartHeight);

    if (data.length < 2) return;

    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const xStep = width / (data.length - 1);

    const gradient = ctx.createLinearGradient(0, 0, 0, chartHeight);
    gradient.addColorStop(0, color + '40');
    gradient.addColorStop(1, color + '00');

    ctx.beginPath();
    ctx.moveTo(0, chartHeight - ((data[0] - min) / range) * chartHeight);

    for (let i = 1; i < data.length; i++) {
      const x = i * xStep;
      const y = chartHeight - ((data[i] - min) / range) * chartHeight;
      ctx.lineTo(x, y);
    }

    ctx.lineTo(width, chartHeight);
    ctx.lineTo(0, chartHeight);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, chartHeight - ((data[0] - min) / range) * chartHeight);

    for (let i = 1; i < data.length; i++) {
      const x = i * xStep;
      const y = chartHeight - ((data[i] - min) / range) * chartHeight;
      ctx.lineTo(x, y);
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [data, color, height]);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={height}
      className="w-full h-full"
    />
  );
}
