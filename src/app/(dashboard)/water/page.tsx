"use client";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Droplet, Plus } from "lucide-react";

export default function WaterPage() {
  const dailyWater = [
    { time: "6 AM", amount: 0 },
    { time: "9 AM", amount: 0.5 },
    { time: "12 PM", amount: 1.2 },
    { time: "3 PM", amount: 1.8 },
    { time: "6 PM", amount: 2.2 },
    { time: "9 PM", amount: 2.4 },
  ];

  const weeklyWater = [
    { day: "Mon", amount: 2.1, goal: 3.0 },
    { day: "Tue", amount: 2.8, goal: 3.0 },
    { day: "Wed", amount: 2.5, goal: 3.0 },
    { day: "Thu", amount: 3.0, goal: 3.0 },
    { day: "Fri", amount: 2.6, goal: 3.0 },
    { day: "Sat", amount: 2.9, goal: 3.0 },
    { day: "Sun", amount: 2.4, goal: 3.0 },
  ];

  const intakeTimes = [
    { time: "8:30 AM", amount: "0.5 L", type: "Water" },
    { time: "11:00 AM", amount: "0.5 L", type: "Water" },
    { time: "1:30 PM", amount: "0.5 L", type: "Green Tea" },
    { time: "4:00 PM", amount: "0.4 L", type: "Water" },
  ];

  return (
    <main className="flex-1 overflow-auto">
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Water Intake
            </h1>
            <p className="text-muted-foreground">
              Track your daily hydration and stay healthy
            </p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Log Water
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-1">Today</p>
            <p className="text-2xl font-bold text-foreground">2.4 L</p>
            <p className="text-xs text-blue-600 mt-2">↑ 20% from yesterday</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-1">Daily Goal</p>
            <p className="text-2xl font-bold text-foreground">3.0 L</p>
            <p className="text-xs text-muted-foreground mt-2">60% complete</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-1">Weekly Avg</p>
            <p className="text-2xl font-bold text-foreground">2.6 L</p>
            <p className="text-xs text-blue-600 mt-2">On track</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-1">Cups Today</p>
            <p className="text-2xl font-bold text-foreground">10/12</p>
            <p className="text-xs text-muted-foreground mt-2">Per 250ml cup</p>
          </div>
        </div>

        {/* Daily Progress */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Today&apos;s Progress
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={dailyWater}>
              <defs>
                <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
                formatter={(value) => `${Number(value).toFixed(1)} L`}
              />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#colorWater)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Weekly Comparison */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Weekly Comparison
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyWater}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                  formatter={(value) => `${Number(value).toFixed(1)} L`}
                />
                <Bar
                  dataKey="amount"
                  fill="#3b82f6"
                  name="Actual"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Hydration Tips */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Hydration Tips
            </h2>
            <div className="space-y-4">
              <div className="flex gap-3">
                <Droplet className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    Drink with meals
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Helps digestion and absorption
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Droplet className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    Morning hydration
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Start your day with 1-2 glasses
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Droplet className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    Post-workout
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Drink 500ml after exercise
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Droplet className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    Consistent intake
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Drink regularly throughout day
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Water Log */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Today&apos;s Log
          </h2>
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 border-b border-border font-semibold text-sm text-foreground">
              <div>Time</div>
              <div>Amount</div>
              <div>Type</div>
            </div>
            <div>
              {intakeTimes.map((entry, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 gap-4 p-4 border-b border-border last:border-b-0 hover:bg-gray-50 transition"
                >
                  <div className="text-muted-foreground">{entry.time}</div>
                  <div className="font-semibold text-foreground">
                    {entry.amount}
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplet className="w-4 h-4 text-blue-600" />
                    <span className="text-muted-foreground">{entry.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
