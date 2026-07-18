'use client'

import { Flame } from 'lucide-react'

export function StreakCard() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const completed = [true, true, true, true, true, true, false]

  return (
    <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg p-6 text-white">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-medium text-emerald-100 mb-2">Current Streak</h3>
          <div className="text-4xl font-bold">15<span className="text-lg ml-1">days</span></div>
          <p className="text-emerald-100 text-sm mt-1">Great job! Keep going!</p>
        </div>
        <Flame className="w-8 h-8 text-emerald-200" />
      </div>

      <div className="flex gap-2 mt-6">
        {days.map((day, index) => (
          <div key={index} className="flex flex-col items-center gap-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-medium text-xs ${
                completed[index]
                  ? 'bg-emerald-400 text-emerald-900'
                  : 'border-2 border-emerald-300 text-emerald-200'
              }`}
            >
              ✓
            </div>
            <span className="text-xs text-emerald-100">{day}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
