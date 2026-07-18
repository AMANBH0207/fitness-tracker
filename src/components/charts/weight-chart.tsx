'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { date: 'Apr 24', weight: 81.5 },
  { date: 'May 1', weight: 80.8 },
  { date: 'May 8', weight: 80.2 },
  { date: 'May 16', weight: 79.5 },
  { date: 'May 24', weight: 79.4 },
]

export function WeightChart() {
  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Weight Progress</h3>
        <select className="text-sm px-2 py-1 border border-border rounded bg-background text-foreground">
          <option>This Month</option>
        </select>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="date" stroke="var(--muted-foreground)" />
          <YAxis stroke="var(--muted-foreground)" domain={[78, 82]} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '0.5rem',
            }}
          />
          <Line
            type="monotone"
            dataKey="weight"
            stroke="#10b981"
            dot={{ fill: '#10b981', r: 4 }}
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="mt-4 text-sm text-muted-foreground">
        <span className="text-red-600 font-medium">↓ 1.5 kg from last month</span>
      </div>
    </div>
  )
}
