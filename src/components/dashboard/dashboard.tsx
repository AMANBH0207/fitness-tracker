import React from 'react'
import { MetricCard } from '../cards/metric-card'
import { Droplet, Flame, TrendingUp, Weight } from 'lucide-react'
import { StreakCard } from '../cards/streak-card'
import { StepsChart } from '../charts/steps-chart'
import { WeightChart } from '../charts/weight-chart'
import { TodaysGoals } from '../cards/todays-goals'
import { TodaysWorkout } from '../cards/todays-workout'
import { RecentActivities } from '../cards/recent-activities'
import { CaloriesSummary } from '../cards/calories-summary'

function dashboard() {
    const chartData = Array.from({ length: 6 }, (_, i) => ({
    value: Math.random() * 100 + 50,
  }))

  return (
        <main className="flex-1 overflow-auto">
          <div className="p-6 max-w-7xl mx-auto">
            {/* Greeting Section */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-1">Good Morning, Aman! 👋</h1>
                <p className="text-muted-foreground">You&apos;re doing great! Keep it up and crush your goals.</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg">
                <span className="text-muted-foreground">📅</span>
                <span className="font-medium text-foreground">May 24, 2024</span>
              </div>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <MetricCard
                icon={<TrendingUp className="w-5 h-5" />}
                title="Steps"
                value="8,500"
                changeType="increase"
                change={12}
                changeLabel="from yesterday"
                chartData={chartData}
                color="bg-emerald-100 text-emerald-600"
              />
              <MetricCard
                icon={<Weight className="w-5 h-5" />}
                title="Weight"
                value="79.4"
                unit="kg"
                changeType="decrease"
                change={0.3}
                changeLabel="kg yesterday"
                chartData={chartData}
                color="bg-blue-100 text-blue-600"
              />
              <MetricCard
                icon={<Flame className="w-5 h-5" />}
                title="Calories"
                value="1,850"
                changeType="increase"
                change={8}
                changeLabel="from yesterday"
                chartData={chartData}
                color="bg-orange-100 text-orange-600"
              />
              <MetricCard
                icon={<Droplet className="w-5 h-5" />}
                title="Water"
                value="2.4"
                unit="L"
                changeType="increase"
                change={60}
                changeLabel="of goal"
                chartData={chartData}
                color="bg-purple-100 text-purple-600"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-8">
                {/* Streak Card */}
                <div className="lg:col-span-2">
                  <StreakCard />
                </div>

                {/* Charts */}
                <StepsChart />
                <WeightChart />
              </div>

              {/* Right Column */}
              <div className="space-y-8">
                <TodaysGoals />
                <StreakCard />
              </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
              <TodaysWorkout />
              <RecentActivities />
              <CaloriesSummary />
            </div>
          </div>
        </main>
  )
}

export default dashboard