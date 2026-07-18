'use client'

import { Bell, Lock, User, Database, Palette, HelpCircle, LogOut, ChevronRight } from 'lucide-react'



type SettingItem = {
  name: string;
  value?: string;
  editable?: boolean;
  toggle?: boolean;
  enabled?: boolean;
};

type SettingSection = {
  icon: any;
  title: string;
  description: string;
  items: SettingItem[];
};

export default function SettingsPage() {
  const settingsSections: SettingSection[]=[
    {
      icon: User,
      title: 'Account',
      description: 'Manage your account settings and profile',
      items: [
        { name: 'Email', value: 'aman@example.com', editable: true },
        { name: 'Phone', value: '+91 98765 43210', editable: true },
        { name: 'Username', value: '@amanverma', editable: true },
      ]
    },
    {
      icon: Bell,
      title: 'Notifications',
      description: 'Control your notification preferences',
      items: [
        { name: 'Push Notifications', toggle: true, enabled: true },
        { name: 'Email Notifications', toggle: true, enabled: true },
        { name: 'SMS Alerts', toggle: true, enabled: false },
        { name: 'Weekly Summary', toggle: true, enabled: true },
      ]
    },
    {
      icon: Palette,
      title: 'Appearance',
      description: 'Customize how FitTrack looks',
      items: [
        { name: 'Theme', value: 'Light' },
        { name: 'Language', value: 'English' },
        { name: 'Date Format', value: 'DD/MM/YYYY' },
      ]
    },
    {
      icon: Lock,
      title: 'Privacy & Security',
      description: 'Manage your privacy settings',
      items: [
        { name: 'Profile Visibility', value: 'Public' },
        { name: 'Activity Sharing', value: 'Friends Only' },
        { name: 'Data Collection', toggle: true, enabled: true },
      ]
    },
  ]

  return (
        <main className="flex-1 overflow-auto">
          <div className="p-6 max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
              <p className="text-muted-foreground">Manage your FitTrack account and preferences</p>
            </div>

            {/* Settings Sections */}
            <div className="space-y-8 mb-8">
              {settingsSections.map((section, index) => {
                const Icon = section.icon
                return (
                  <div key={index} className="bg-card border border-border rounded-lg overflow-hidden">
                    {/* Section Header */}
                    <div className="p-6 border-b border-border flex items-center gap-3">
                      <div className="p-2 bg-emerald-50 rounded-lg">
                        <Icon className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <h2 className="font-semibold text-foreground text-lg">{section.title}</h2>
                        <p className="text-sm text-muted-foreground">{section.description}</p>
                      </div>
                    </div>

                    {/* Section Items */}
                    <div className="divide-y divide-border">
                      {section.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition">
                          <span className="text-foreground font-medium">{item.name}</span>
                          {item?.toggle ? (
                            <input 
                              type="checkbox" 
                              defaultChecked={item.enabled}
                              className="w-5 h-5 rounded"
                            />
                          ) : item.editable ? (
                            <button className="text-emerald-600 hover:text-emerald-700 transition flex items-center gap-1 text-sm">
                              {item.value}
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          ) : (
                            <button className="text-muted-foreground hover:text-foreground transition flex items-center gap-1">
                              {item.value}
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Additional Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Data & Storage */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Database className="w-6 h-6 text-blue-600" />
                  <h3 className="font-semibold text-foreground text-lg">Data & Storage</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Storage Used</span>
                    <span className="font-semibold text-foreground">2.4 GB</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{width: '48%'}}></div>
                  </div>
                  <p className="text-xs text-muted-foreground">5 GB available</p>
                  <div className="space-y-2 pt-4 border-t border-border">
                    <button className="w-full text-left px-4 py-2 border border-border rounded-lg hover:bg-gray-50 transition text-sm text-foreground">
                      Backup Data
                    </button>
                    <button className="w-full text-left px-4 py-2 border border-border rounded-lg hover:bg-gray-50 transition text-sm text-foreground">
                      Export Data
                    </button>
                  </div>
                </div>
              </div>

              {/* Help & Support */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <HelpCircle className="w-6 h-6 text-purple-600" />
                  <h3 className="font-semibold text-foreground text-lg">Help & Support</h3>
                </div>
                <div className="space-y-2">
                  <button className="w-full text-left px-4 py-2 border border-border rounded-lg hover:bg-gray-50 transition text-sm text-foreground flex justify-between items-center">
                    <span>Documentation</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button className="w-full text-left px-4 py-2 border border-border rounded-lg hover:bg-gray-50 transition text-sm text-foreground flex justify-between items-center">
                    <span>Contact Support</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button className="w-full text-left px-4 py-2 border border-border rounded-lg hover:bg-gray-50 transition text-sm text-foreground flex justify-between items-center">
                    <span>Report Issue</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button className="w-full text-left px-4 py-2 border border-border rounded-lg hover:bg-gray-50 transition text-sm text-foreground flex justify-between items-center">
                    <span>App Version 2.1.0</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h3 className="font-semibold text-red-900 mb-4">Danger Zone</h3>
              <div className="space-y-3">
                <button className="w-full text-left px-4 py-3 border border-red-200 rounded-lg hover:bg-red-100 transition text-sm text-red-900 font-medium flex justify-between items-center">
                  <span>Delete All Data</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button className="w-full text-left px-4 py-3 border border-red-200 rounded-lg hover:bg-red-100 transition text-sm text-red-900 font-medium flex items-center gap-2">
                  <LogOut className="w-4 h-4" />
                  Log Out
                </button>
                <button className="w-full text-left px-4 py-3 border border-red-300 bg-red-600 hover:bg-red-700 text-white rounded-lg transition text-sm font-medium">
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </main>
  )
}
