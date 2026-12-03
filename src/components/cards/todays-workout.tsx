'use client'

import { Clock, Flame, Map } from 'lucide-react'

export function TodaysWorkout({workout}: {workout: any}) {
  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Today&apos;s Workout</h3>
        <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
          View All
        </button>
      </div>

      <div className="flex gap-4">
        {/* Workout Image */}
        <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg flex-shrink-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl mb-1">🏃</div>
            <span className="text-xs font-medium text-orange-800">Walking</span>
          </div>
        </div>

        {/* Workout Details */}
        <div className="flex-1">
          <h4 className="font-semibold text-foreground mb-3">Morning Walk</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>45 min</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Flame className="w-4 h-4" />
              <span>350 kcal</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Map className="w-4 h-4" />
              <span>5.2 km</span>
            </div>
          </div>
        </div>
      </div>

      <button className="w-full mt-4 bg-emerald-600 text-white font-medium py-2 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">
        <span>▶</span>
        Start Workout
      </button>
    </div>
  )
}
