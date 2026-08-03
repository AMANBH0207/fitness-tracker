'use client'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts'
import { Flame, Plus } from 'lucide-react'

function calories() {
  const macros = [
    { name: 'Carbs', value: 45, color: '#f59e0b' },
    { name: 'Proteins', value: 25, color: '#3b82f6' },
    { name: 'Fats', value: 30, color: '#ec4899' },
  ]

  const dailyCalories = [
    { day: 'Mon', consumed: 2100, burned: 550, net: 1550 },
    { day: 'Tue', consumed: 1950, burned: 480, net: 1470 },
    { day: 'Wed', consumed: 2200, burned: 620, net: 1580 },
    { day: 'Thu', consumed: 1850, burned: 800, net: 1050 },
    { day: 'Fri', consumed: 2050, burned: 520, net: 1530 },
    { day: 'Sat', consumed: 2300, burned: 700, net: 1600 },
    { day: 'Sun', consumed: 1900, burned: 420, net: 1480 },
  ]

  const meals = [
    { name: 'Breakfast', time: '8:00 AM', calories: 450, macros: 'P: 15g, C: 65g, F: 12g' },
    { name: 'Lunch', time: '1:00 PM', calories: 680, macros: 'P: 32g, C: 78g, F: 18g' },
    { name: 'Snack', time: '4:00 PM', calories: 200, macros: 'P: 8g, C: 28g, F: 5g' },
    { name: 'Dinner', time: '7:30 PM', calories: 520, macros: 'P: 28g, C: 58g, F: 15g' },
  ]

  return (
        <main className="flex-1 overflow-auto">
          <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Calories & Nutrition</h1>
                <p className="text-muted-foreground">Track your daily calorie intake and macronutrients</p>
              </div>
              <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Log Meal
              </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-1">Consumed</p>
                <p className="text-2xl font-bold text-foreground">1,850 kcal</p>
                <p className="text-xs text-muted-foreground mt-2">Out of 2,200 goal</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-1">Burned</p>
                <p className="text-2xl font-bold text-foreground">350 kcal</p>
                <p className="text-xs text-orange-600 mt-2">From workouts</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-1">Net Calories</p>
                <p className="text-2xl font-bold text-foreground">1,500 kcal</p>
                <p className="text-xs text-muted-foreground mt-2">Remaining: 700</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-1">Progress</p>
                <p className="text-2xl font-bold text-emerald-600">84%</p>
                <p className="text-xs text-muted-foreground mt-2">Daily goal</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* Macronutrients Pie */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Macronutrients</h2>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={macros}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {macros.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Daily Overview */}
              <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Daily Overview</h2>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={dailyCalories}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="day" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      formatter={(value) => `${value} kcal`}
                    />
                    <Legend />
                    <Bar dataKey="consumed" fill="#3b82f6" name="Consumed" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="burned" fill="#f59e0b" name="Burned" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Weekly Trend */}
            <div className="bg-card border border-border rounded-lg p-6 mb-8">
              <h2 className="text-lg font-semibold text-foreground mb-4">Weekly Net Calories Trend</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyCalories}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    formatter={(value) => `${value} kcal`}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="net" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 5 }} name="Net Calories" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Meals Log */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">Today&apos;s Meals</h2>
              <div className="space-y-4">
                {meals.map((meal, index) => (
                  <div key={index} className="bg-card border border-border rounded-lg p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-foreground">{meal.name}</h3>
                        <p className="text-sm text-muted-foreground">{meal.time}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Flame className="w-4 h-4 text-orange-600" />
                        <span className="font-bold text-foreground">{meal.calories} kcal</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{meal.macros}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
  )
}

export default calories