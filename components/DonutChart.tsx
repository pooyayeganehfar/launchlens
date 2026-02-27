import React from 'react';

interface DonutChartProps {
  size?: number;
  strokeWidth?: number;
  percentage: number; // 0-100
  color?: string;
  label?: string;
}

export default function DonutChart({
  size = 96,
  strokeWidth = 10,
  percentage,
  color = '#2563eb',
  label,
}: DonutChartProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center">
      <svg width={size} height={size} className="block">
        <g transform={`translate(${size / 2}, ${size / 2})`}>
          <circle
            r={radius}
            fill="transparent"
            stroke="#111827"
            strokeWidth={strokeWidth}
            className="opacity-40"
          />
          <circle
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90)"
          />
        </g>
      </svg>

      <div className="-mt-16 text-center">
        <div className="text-white font-semibold text-lg">{Math.round(percentage)}</div>
        {label ? <div className="text-gray-400 text-xs mt-0.5">{label}</div> : null}
      </div>
    </div>
  );
}
