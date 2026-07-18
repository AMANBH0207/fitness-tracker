'use client'

import { ArrowUp, ArrowDown } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'

interface MetricCardProps {
  icon: React.ReactNode
  title: string
  value: string
  unit?: string
  change: number
  changeType: 'increase' | 'decrease'
  changeLabel: string
  chartData: Array<{ value: number }>
  color: string
}

export function MetricCard({
  icon,
  title,
  value,
  unit,
  change,
  changeType,
  changeLabel,
  chartData,
  color,
}: MetricCardProps) {
  const isPositive = changeType === 'increase'

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-foreground">{value}</span>
          {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
        </div>
      </div>

      <div className="mb-4 h-12">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={color.includes('emerald') ? '#10b981' : color.includes('blue') ? '#3b82f6' : color.includes('orange') ? '#f97316' : '#a78bfa'}
              dot={false}
              strokeWidth={2}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div
        className={`flex items-center gap-1 text-sm font-medium ${
          isPositive ? 'text-emerald-600' : 'text-red-600'
        }`}
      >
        {isPositive ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
        <span>
          {Math.abs(change)}% {changeLabel}
        </span>
      </div>
    </div>
  )
}
