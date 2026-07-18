'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Clock, Flame, Zap, Play } from 'lucide-react'

export default function WorkoutsPage() {
  const workoutData = [
    { day: 'Mon', duration: 45 },
    { day: 'Tue', duration: 0 },
    { day: 'Wed', duration: 60 },
    { day: 'Thu', duration: 90 },
    { day: 'Fri', duration: 30 },
    { day: 'Sat', duration: 75 },
    { day: 'Sun', duration: 45 },
  ]

  const workouts = [
    {
      id: 1,
      name: 'Morning Walk',
      type: 'Cardio',
      date: 'Today',
      time: '7:30 AM',
      duration: '45 min',
      calories: 350,
      distance: '5.2 km',
      color: 'bg-emerald-100 text-emerald-700',
    },
    {
      id: 2,
      name: 'Strength Training',
      type: 'Strength',
      date: 'Yesterday',
      time: '6:00 PM',
      duration: '60 min',
      calories: 480,
      distance: '-',
      color: 'bg-purple-100 text-purple-700',
    },
    {
      id: 3,
      name: 'Evening Jog',
      type: 'Cardio',
      date: 'May 22',
      time: '7:00 PM',
      duration: '30 min',
      calories: 280,
      distance: '3.8 km',
      color: 'bg-blue-100 text-blue-700',
    },
    {
      id: 4,
      name: 'Yoga Session',
      type: 'Flexibility',
      date: 'May 21',
      time: '8:00 AM',
      duration: '45 min',
      calories: 150,
      distance: '-',
      color: 'bg-pink-100 text-pink-700',
    },
  ]

  return (
        <main className="flex-1 overflow-auto">
          <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Workouts</h1>
                <p className="text-muted-foreground">Track your exercise routines and progress</p>
              </div>
              <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition">
                + Add Workout
              </button>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-1">This Week</p>
                    <p className="text-2xl font-bold text-foreground">385 min</p>
                  </div>
                  <Clock className="w-8 h-8 text-emerald-600" />
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-1">Calories Burned</p>
                    <p className="text-2xl font-bold text-foreground">2,540 kcal</p>
                  </div>
                  <Flame className="w-8 h-8 text-orange-600" />
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-1">Workouts</p>
                    <p className="text-2xl font-bold text-foreground">4</p>
                  </div>
                  <Zap className="w-8 h-8 text-purple-600" />
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-1">Avg Duration</p>
                    <p className="text-2xl font-bold text-foreground">55 min</p>
                  </div>
                  <Play className="w-8 h-8 text-blue-600" />
                </div>
              </div>
            </div>

            {/* Weekly Chart */}
            <div className="bg-card border border-border rounded-lg p-6 mb-8">
              <h2 className="text-lg font-semibold text-foreground mb-4">Weekly Activity</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={workoutData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    formatter={(value) => `${value} min`}
                  />
                  <Bar dataKey="duration" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Workout List */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">Recent Workouts</h2>
              <div className="space-y-4">
                {workouts.map((workout) => (
                  <div key={workout.id} className="bg-card border border-border rounded-lg p-6 hover:border-emerald-300 transition">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className={`px-3 py-2 rounded-lg ${workout.color} font-semibold text-sm`}>
                          {workout.type.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground text-lg">{workout.name}</h3>
                          <p className="text-muted-foreground text-sm">{workout.date} at {workout.time}</p>
                        </div>
                      </div>
                      <button className="px-3 py-1 text-emerald-600 hover:bg-emerald-50 rounded transition text-sm font-medium">
                        View Details
                      </button>
                    </div>
                    <div className="flex gap-6 mt-4 pt-4 border-t border-border">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground text-sm">{workout.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Flame className="w-4 h-4 text-orange-600" />
                        <span className="text-muted-foreground text-sm">{workout.calories} kcal</span>
                      </div>
                      {workout.distance !== '-' && (
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground text-sm">📍 {workout.distance}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
  )
}
