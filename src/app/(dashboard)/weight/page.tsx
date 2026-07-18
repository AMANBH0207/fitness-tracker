"use client";

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function WeightPage() {
  const weightData = [
    { date: "Apr 24", weight: 82.0, target: 80 },
    { date: "May 1", weight: 81.2, target: 79.8 },
    { date: "May 8", weight: 80.8, target: 79.6 },
    { date: "May 16", weight: 79.5, target: 79.4 },
    { date: "May 24", weight: 79.4, target: 79.2 },
  ];

  const bmiData = [
    { category: "Underweight", range: "< 18.5", status: "text-blue-600" },
    { category: "Normal", range: "18.5 - 24.9", status: "text-emerald-600" },
    { category: "Overweight", range: "25 - 29.9", status: "text-orange-600" },
    { category: "Obese", range: "> 30", status: "text-red-600" },
  ];

  return (
        <main className="flex-1 overflow-auto">
          <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Weight Tracking
              </h1>
              <p className="text-muted-foreground">
                Monitor your weight progress over time
              </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-1">
                  Current Weight
                </p>
                <p className="text-2xl font-bold text-foreground">79.4 kg</p>
                <p className="text-xs text-emerald-600 mt-2">
                  ↓ 2.6 kg this month
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-1">
                  Target Weight
                </p>
                <p className="text-2xl font-bold text-foreground">75.0 kg</p>
                <p className="text-xs text-muted-foreground mt-2">
                  4.4 kg to go
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-1">BMI</p>
                <p className="text-2xl font-bold text-foreground">26.2</p>
                <p className="text-xs text-emerald-600 mt-2">Normal range</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-1">Progress</p>
                <p className="text-2xl font-bold text-foreground">59%</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Towards goal
                </p>
              </div>
            </div>

            {/* Main Chart */}
            <div className="bg-card border border-border rounded-lg p-6 mb-8">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Weight Progress
              </h2>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={weightData}>
                  <defs>
                    <linearGradient
                      id="colorWeight"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" domain={[78, 83]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                    formatter={(value) =>
                      typeof value === "number"
                        ? value.toFixed(1)
                        : Number(value).toFixed(1)
                    }
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="weight"
                    stroke="#10b981"
                    fillOpacity={1}
                    fill="url(#colorWeight)"
                    name="Current Weight"
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="#9ca3af"
                    strokeDasharray="5 5"
                    name="Target"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Weight Entries */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Recent Entries
                </h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <div>
                      <p className="font-semibold text-foreground">May 24</p>
                      <p className="text-sm text-muted-foreground">Today</p>
                    </div>
                    <p className="text-xl font-bold text-foreground">79.4 kg</p>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <div>
                      <p className="font-semibold text-foreground">May 22</p>
                      <p className="text-sm text-muted-foreground">
                        2 days ago
                      </p>
                    </div>
                    <p className="text-xl font-bold text-foreground">79.7 kg</p>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <div>
                      <p className="font-semibold text-foreground">May 20</p>
                      <p className="text-sm text-muted-foreground">
                        4 days ago
                      </p>
                    </div>
                    <p className="text-xl font-bold text-foreground">80.1 kg</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-foreground">May 16</p>
                      <p className="text-sm text-muted-foreground">
                        8 days ago
                      </p>
                    </div>
                    <p className="text-xl font-bold text-foreground">80.8 kg</p>
                  </div>
                </div>
              </div>

              {/* Health Metrics */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Health Metrics
                </h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground">Body Fat %</span>
                      <span className="font-semibold text-foreground">24%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-emerald-500 h-2 rounded-full"
                        style={{ width: "60%" }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground">Muscle Mass</span>
                      <span className="font-semibold text-foreground">
                        38 kg
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: "75%" }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground">
                        Water Weight
                      </span>
                      <span className="font-semibold text-foreground">58%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-cyan-500 h-2 rounded-full"
                        style={{ width: "58%" }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground">Bone Mass</span>
                      <span className="font-semibold text-foreground">
                        3.2 kg
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-orange-500 h-2 rounded-full"
                        style={{ width: "45%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
  );
}
