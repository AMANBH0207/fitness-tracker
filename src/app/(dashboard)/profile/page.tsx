'use client'

import { Edit2, Camera, Shield, Users, Trophy, Settings as SettingsIcon } from 'lucide-react'

export default function ProfilePage() {
  const achievements = [
    { icon: '🔥', title: 'Hot Streak', description: '15-day consecutive activity' },
    { icon: '🏃', title: 'Marathon Runner', description: 'Logged 100+ workouts' },
    { icon: '⚖️', title: 'Weight Warrior', description: 'Reached weight goal' },
    { icon: '💧', title: 'Hydration Hero', description: 'Drank 3L water for 30 days' },
    { icon: '💪', title: 'Strength Master', description: 'Completed 50 strength workouts' },
    { icon: '🎯', title: 'Goal Getter', description: 'Achieved 5 goals' },
  ]

  const stats = [
    { label: 'Workouts', value: '142', unit: 'total' },
    { label: 'Total Steps', value: '850K+', unit: 'steps' },
    { label: 'Calories Burned', value: '125K', unit: 'kcal' },
    { label: 'Active Days', value: '156', unit: 'days' },
  ]

  return (
        <main className="flex-1 overflow-auto">
          <div className="p-6 max-w-4xl mx-auto">
            {/* Profile Header */}
            <div className="bg-card border border-border rounded-lg p-8 mb-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-6">
                  <div className="relative">
                    <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full flex items-center justify-center text-4xl font-bold text-white">
                      AV
                    </div>
                    <button className="absolute bottom-0 right-0 bg-emerald-600 p-2 rounded-full text-white hover:bg-emerald-700 transition">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2">Aman Verma</h1>
                    <p className="text-muted-foreground mb-3">Premium Member • Joined March 2023</p>
                    <div className="flex gap-4">
                      <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition flex items-center gap-2">
                        <Edit2 className="w-4 h-4" />
                        Edit Profile
                      </button>
                      <button className="px-4 py-2 border border-border text-foreground rounded-lg hover:bg-gray-50 transition">
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-border">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Age</p>
                  <p className="font-semibold text-foreground">28 years</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Location</p>
                  <p className="font-semibold text-foreground">New Delhi, India</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Height</p>
                  <p className="font-semibold text-foreground">5&apos;10&quot; (178 cm)</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Current Weight</p>
                  <p className="font-semibold text-foreground">79.4 kg</p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-card border border-border rounded-lg p-6 text-center">
                  <p className="text-3xl font-bold text-emerald-600 mb-1">{stat.value}</p>
                  <p className="font-semibold text-foreground text-sm">{stat.label}</p>
                  <p className="text-xs text-muted-foreground">{stat.unit}</p>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-6 h-6 text-yellow-500" />
                <h2 className="text-lg font-semibold text-foreground">Achievements</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="bg-card border border-border rounded-lg p-4 text-center hover:border-yellow-300 transition cursor-pointer">
                    <p className="text-4xl mb-2">{achievement.icon}</p>
                    <h3 className="font-semibold text-foreground mb-1">{achievement.title}</h3>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Account Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Security */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-foreground">Security</h3>
                </div>
                <div className="space-y-3">
                  <button className="w-full text-left px-4 py-3 border border-border rounded-lg hover:bg-gray-50 transition flex justify-between items-center">
                    <span className="text-foreground">Change Password</span>
                    <span className="text-muted-foreground text-sm">→</span>
                  </button>
                  <button className="w-full text-left px-4 py-3 border border-border rounded-lg hover:bg-gray-50 transition flex justify-between items-center">
                    <span className="text-foreground">Two-Factor Authentication</span>
                    <span className="text-emerald-600 text-sm font-semibold">Enabled</span>
                  </button>
                  <button className="w-full text-left px-4 py-3 border border-border rounded-lg hover:bg-gray-50 transition flex justify-between items-center">
                    <span className="text-foreground">Active Sessions</span>
                    <span className="text-muted-foreground text-sm">→</span>
                  </button>
                </div>
              </div>

              {/* Social */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-purple-600" />
                  <h3 className="font-semibold text-foreground">Social</h3>
                </div>
                <div className="space-y-3">
                  <button className="w-full text-left px-4 py-3 border border-border rounded-lg hover:bg-gray-50 transition flex justify-between items-center">
                    <span className="text-foreground">Friends (24)</span>
                    <span className="text-muted-foreground text-sm">→</span>
                  </button>
                  <button className="w-full text-left px-4 py-3 border border-border rounded-lg hover:bg-gray-50 transition flex justify-between items-center">
                    <span className="text-foreground">Friend Requests</span>
                    <span className="text-orange-600 font-semibold">3</span>
                  </button>
                  <button className="w-full text-left px-4 py-3 border border-border rounded-lg hover:bg-gray-50 transition flex justify-between items-center">
                    <span className="text-foreground">Leaderboard</span>
                    <span className="text-muted-foreground text-sm">→</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <SettingsIcon className="w-5 h-5 text-gray-600" />
                <h3 className="font-semibold text-foreground">Preferences</h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 border border-border rounded-lg">
                  <span className="text-foreground">Daily Reminders</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex justify-between items-center p-3 border border-border rounded-lg">
                  <span className="text-foreground">Goal Notifications</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex justify-between items-center p-3 border border-border rounded-lg">
                  <span className="text-foreground">Social Updates</span>
                  <input type="checkbox" className="w-4 h-4" />
                </div>
                <div className="flex justify-between items-center p-3 border border-border rounded-lg">
                  <span className="text-foreground">Marketing Emails</span>
                  <input type="checkbox" className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </main>
  )
}
