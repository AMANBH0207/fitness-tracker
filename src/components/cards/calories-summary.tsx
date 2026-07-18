'use client'

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Carbs', value: 45, calories: 833 },
  { name: 'Proteins', value: 25, calories: 463 },
  { name: 'Fats', value: 30, calories: 554 },
]

const COLORS = ['#10b981', '#f97316', '#3b82f6']

export function CaloriesSummary() {
  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Calories Summary</h3>
        <select className="text-sm px-2 py-1 border border-border rounded bg-background text-foreground">
          <option>This Week</option>
        </select>
      </div>

      <div className="flex items-center gap-8">
        {/* Pie Chart */}
        <div className="w-32 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={65}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="text-center mt-2">
            <p className="text-xl font-bold text-foreground">1,850</p>
            <p className="text-xs text-muted-foreground">kcal</p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-3">
          {data.map((item, index) => (
            <div key={item.name} className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: COLORS[index] }}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.calories} kcal</p>
              </div>
              <span className="text-sm font-medium text-foreground">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>

      <button className="w-full mt-4 text-emerald-600 hover:text-emerald-700 font-medium text-sm">
        View Detailed Report →
      </button>
    </div>
  )
}
