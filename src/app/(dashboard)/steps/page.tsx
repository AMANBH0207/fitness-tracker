'use client'

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function StepsPage() {
  const weeklyData = [
    { day: 'Mon', steps: 6200 },
    { day: 'Tue', steps: 5100 },
    { day: 'Wed', steps: 7300 },
    { day: 'Thu', steps: 10230 },
    { day: 'Fri', steps: 6500 },
    { day: 'Sat', steps: 8100 },
    { day: 'Sun', steps: 7900 },
  ]

  const monthlyData = [
    { week: 'Week 1', steps: 45000 },
    { week: 'Week 2', steps: 52000 },
    { week: 'Week 3', steps: 48500 },
    { week: 'Week 4', steps: 61200 },
  ]

  const hourlyData = [
    { hour: '6 AM', steps: 120 },
    { hour: '9 AM', steps: 850 },
    { hour: '12 PM', steps: 2100 },
    { hour: '3 PM', steps: 1500 },
    { hour: '6 PM', steps: 2200 },
    { hour: '9 PM', steps: 840 },
  ]

  return (
        <main className="flex-1 overflow-auto">
          <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Steps Tracking</h1>
              <p className="text-muted-foreground">Your daily step progress and activity insights</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-1">Today</p>
                <p className="text-2xl font-bold text-foreground">8,500</p>
                <p className="text-xs text-emerald-600 mt-2">↑ 12% from yesterday</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-1">Weekly Avg</p>
                <p className="text-2xl font-bold text-foreground">7,476</p>
                <p className="text-xs text-emerald-600 mt-2">On track</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-1">Monthly Total</p>
                <p className="text-2xl font-bold text-foreground">206,700</p>
                <p className="text-xs text-emerald-600 mt-2">↑ 5% vs last month</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-1">Goal Progress</p>
                <p className="text-2xl font-bold text-foreground">85%</p>
                <p className="text-xs text-muted-foreground mt-2">10,000 steps goal</p>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Weekly Chart */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">This Week</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="day" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      formatter={(value) => value?.toLocaleString()}
                    />
                    <Bar dataKey="steps" fill="#10b981" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Monthly Chart */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">This Month</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="week" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      formatter={(value) => value?.toLocaleString()}
                    />
                    <Line type="monotone" dataKey="steps" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Hourly Activity */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Hourly Activity</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="hour" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      formatter={(value) => value?.toLocaleString()}
                    />
                    <Bar dataKey="steps" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Quick Stats */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Peak Hour</span>
                    <span className="font-semibold text-foreground">6 PM - 2,200 steps</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Avg Distance</span>
                    <span className="font-semibold text-foreground">5.8 km</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Avg Pace</span>
                    <span className="font-semibold text-foreground">4.2 km/h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Longest Streak</span>
                    <span className="font-semibold text-emerald-600">15 days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
  )
}
