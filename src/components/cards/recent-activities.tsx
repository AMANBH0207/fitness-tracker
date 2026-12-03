'use client'

import { Map, Weight, Droplet, Clock } from 'lucide-react'

interface Activity {
  id: string
  type: 'workout' | 'weight' | 'water'
  title: string
  time: string
  details: string[]
  icon: React.ReactNode
}

const activities: Activity[] = [
  {
    id: '1',
    type: 'workout',
    title: 'Morning Walk',
    time: '7:30 AM',
    details: ['45 min', '350 kcal', '5.2 km'],
    icon: <Map className="w-5 h-5 text-emerald-600" />,
  },
  {
    id: '2',
    type: 'weight',
    title: 'Weight Logged',
    time: '7:15 AM',
    details: ['79.4 kg'],
    icon: <Weight className="w-5 h-5 text-blue-600" />,
  },
  {
    id: '3',
    type: 'water',
    title: 'Water Intake',
    time: '6:45 AM',
    details: ['500 ml'],
    icon: <Droplet className="w-5 h-5 text-blue-600" />,
  },
]

export function RecentActivities({activities}: {activities: Activity[]}) {
  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Activities</h3>
        <button className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start gap-3 pb-3 border-b border-border last:border-b-0"
          >
            <div className="flex-shrink-0">{activity.icon}</div>
            <div className="flex-1">
              <p className="font-medium text-sm text-foreground">{activity.title}</p>
              <div className="flex items-center gap-2 mt-1">
                {activity.details.map((detail, idx) => (
                  <span key={idx} className="text-xs text-muted-foreground">
                    {detail}
                    {idx < activity.details.length - 1 && <span className="mx-1">•</span>}
                  </span>
                ))}
              </div>
            </div>
            <span className="text-xs text-muted-foreground">{activity.time}</span>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 text-emerald-600 hover:text-emerald-700 font-medium text-sm">
        View All Activities →
      </button>
    </div>
  )
}
