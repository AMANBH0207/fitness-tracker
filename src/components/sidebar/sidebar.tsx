'use client'

import {
  Home,
  TrendingUp,
  Weight,
  Dumbbell,
  Flame,
  Droplet,
  BarChart3,
  Target,
  User,
  Settings,
  Crown,
} from 'lucide-react'
import { useState } from 'react'
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/steps", label: "Steps", icon: TrendingUp },
  { href: "/weight", label: "Weight", icon: Weight },
  { href: "/workouts", label: "Workouts", icon: Dumbbell },
  { href: "/calories", label: "Calories", icon: Flame },
  { href: "/water", label: "Water", icon: Droplet },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/goals", label: "Goals", icon: Target },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
];

  return (
    <div className="fixed left-0 top-0 h-screen w-56 border-r border-border bg-sidebar flex flex-col z-40">
      {/* Logo */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-foreground">FitTrack</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
  {menuItems.map((item) => {
    const Icon = item.icon;
    const isActive = pathname === item.href;

    return (
      <Link
        key={item.href}
        href={item.href}
        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors mb-1 ${
          isActive
            ? "bg-emerald-100 text-emerald-700"
            : "text-sidebar-foreground hover:bg-sidebar-accent"
        }`}
      >
        <Icon className="w-5 h-5" />
        <span className="text-sm font-medium">{item.label}</span>
      </Link>
    );
  })}
</nav>

      {/* Premium Section */}
      <div className="p-4 border-t border-border">
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <Crown className="w-5 h-5 text-emerald-600" />
            <h3 className="font-semibold text-sm text-foreground">Go Premium</h3>
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            Unlock advanced insights and achieve your goals faster
          </p>
          <button className="w-full bg-emerald-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-emerald-700 transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>

      {/* Dark Mode Toggle */}
      <div className="p-4 border-t border-border flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Dark Mode</span>
        <button className="relative inline-flex h-6 w-10 items-center rounded-full bg-gray-300">
          <span className="inline-block h-4 w-4 transform rounded-full bg-white transition" />
        </button>
      </div>
    </div>
  )
}

function Heart(props: any) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}
