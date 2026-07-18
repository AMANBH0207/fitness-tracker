'use client'

import { TrendingUp, Flame, Droplet, Dumbbell } from 'lucide-react'

interface Goal {
  id: string
  label: string
  icon: React.ReactNode
  current: number
  target: number
  unit: string
  color: string
}

const goals: Goal[] = [
  {
    id: 'steps',
    label: 'Steps',
    icon: <TrendingUp className="w-4 h-4" />,
    current: 8500,
    target: 10000,
    unit: '',
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    id: 'calories',
    label: 'Calories',
    icon: <Flame className="w-4 h-4" />,
    current: 1850,
    target: 2200,
    unit: '',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    id: 'water',
    label: 'Water',
    icon: <Droplet className="w-4 h-4" />,
    current: 2.4,
    target: 3.0,
    unit: 'L',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 'workout',
    label: 'Workout',
    icon: <Dumbbell className="w-4 h-4" />,
    current: 45,
    target: 60,
    unit: 'min',
    color: 'bg-purple-100 text-purple-600',
  },
]

export function TodaysGoals() {
  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Today&apos;s Goals</h3>
        <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
          Edit
        </button>
      </div>

      <div className="space-y-4">
        {goals.map((goal) => {
          const percentage = (goal.current / goal.target) * 100

          return (
            <div key={goal.id}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded ${goal.color}`}>{goal.icon}</div>
                  <span className="text-sm font-medium text-foreground">{goal.label}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {goal.current} / {goal.target} {goal.unit}
                </span>
              </div>
              <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all rounded-full ${
                    goal.id === 'steps'
                      ? 'bg-emerald-500'
                      : goal.id === 'calories'
                        ? 'bg-orange-500'
                        : goal.id === 'water'
                          ? 'bg-blue-500'
                          : 'bg-purple-500'
                  }`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
