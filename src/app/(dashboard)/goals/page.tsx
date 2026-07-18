'use client'

import { Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, ComposedChart } from 'recharts'
import { Calendar } from 'lucide-react'

export default function AnalyticsPage() {
  const monthlyStats = [
    { month: 'Jan', steps: 210000, calories: 78000, workouts: 18 },
    { month: 'Feb', steps: 195000, calories: 71000, workouts: 16 },
    { month: 'Mar', steps: 250000, calories: 92000, workouts: 22 },
    { month: 'Apr', steps: 225000, calories: 85000, workouts: 20 },
    { month: 'May', steps: 185000, calories: 68000, workouts: 15 },
  ]

  const activityTypes = [
    { name: 'Cardio', value: 45, color: '#10b981' },
    { name: 'Strength', value: 30, color: '#3b82f6' },
    { name: 'Flexibility', value: 15, color: '#f59e0b' },
    { name: 'Sports', value: 10, color: '#ec4899' },
  ]

  const weeklyComparison = [
    { week: 'Week 1', steps: 45000, goal: 70000 },
    { week: 'Week 2', steps: 52000, goal: 70000 },
    { week: 'Week 3', steps: 48500, goal: 70000 },
    { week: 'Week 4', steps: 61200, goal: 70000 },
  ]

  const trends = [
    { metric: 'Average Steps', value: 8500, change: '+12%', status: 'positive' },
    { metric: 'Workouts/Week', value: '4.2', change: '+8%', status: 'positive' },
    { metric: 'Avg Calories Burned', value: '520', change: '-5%', status: 'negative' },
    { metric: 'Consistency', value: '94%', change: '+3%', status: 'positive' },
  ]

  return (
        <main className="flex-1 overflow-auto">
          <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Analytics</h1>
                <p className="text-muted-foreground">Comprehensive insights into your fitness journey</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <select className="bg-card text-foreground border-0 text-sm font-medium focus:outline-none">
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                  <option>Last 6 months</option>
                  <option>Last year</option>
                </select>
              </div>
            </div>

            {/* Trend Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              {trends.map((trend, index) => (
                <div key={index} className="bg-card border border-border rounded-lg p-6">
                  <p className="text-muted-foreground text-sm mb-1">{trend.metric}</p>
                  <p className="text-2xl font-bold text-foreground">{trend.value}</p>
                  <p className={`text-xs mt-2 ${trend.status === 'positive' ? 'text-emerald-600' : 'text-orange-600'}`}>
                    {trend.status === 'positive' ? '↑' : '↓'} {trend.change}
                  </p>
                </div>
              ))}
            </div>

            {/* Main Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Monthly Comparison */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Monthly Activity Trend</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={monthlyStats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      formatter={(value) => value?.toLocaleString()}
                    />
                    <Legend />
                    <Bar dataKey="steps" fill="#10b981" name="Steps" radius={[8, 8, 0, 0]} />
                    <Line type="monotone" dataKey="workouts" stroke="#3b82f6" name="Workouts" />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              {/* Activity Distribution */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Activity Distribution</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={activityTypes}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {activityTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Weekly Goal Progress */}
            <div className="bg-card border border-border rounded-lg p-6 mb-8">
              <h2 className="text-lg font-semibold text-foreground mb-4">Weekly Goal Progress</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="week" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    formatter={(value) => value?.toLocaleString()}
                  />
                  <Legend />
                  <Bar dataKey="steps" fill="#10b981" name="Actual" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="goal" fill="#d1d5db" name="Goal" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Health Metrics Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">30-Day Summary</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-muted-foreground">Total Steps</span>
                    <span className="font-bold text-foreground">206,700</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-muted-foreground">Total Calories Burned</span>
                    <span className="font-bold text-foreground">68,000</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-muted-foreground">Active Days</span>
                    <span className="font-bold text-foreground">28/30</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Avg Daily Steps</span>
                    <span className="font-bold text-foreground">6,890</span>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Personal Records</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-muted-foreground">Most Steps</span>
                    <span className="font-bold text-foreground">12,450</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-muted-foreground">Longest Workout</span>
                    <span className="font-bold text-foreground">120 min</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-muted-foreground">Max Calories Burned</span>
                    <span className="font-bold text-foreground">850 kcal</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Longest Streak</span>
                    <span className="font-bold text-emerald-600">15 days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
  )
}
