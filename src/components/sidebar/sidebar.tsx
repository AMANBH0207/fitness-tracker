"use client";

import { Home, TrendingUp, Weight, Dumbbell, Flame, Droplet, BarChart3, Target, User, Settings, HeartPulse, Sparkles, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/coach", label: "AI Coach", icon: Sparkles },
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

export default function Sidebar() {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function closeDrawer() {
    drawer.current?.close();
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    function handleResize() {
      if (desktop.matches) closeDrawer();
    }
    desktop.addEventListener("change", handleResize);
    window.addEventListener("popstate", closeDrawer);
    return () => {
      desktop.removeEventListener("change", handleResize);
      window.removeEventListener("popstate", closeDrawer);
    };
  }, []);

  const brand = (
    <Link href="/dashboard" onNavigate={closeDrawer} className="inline-flex shrink-0 items-center gap-2.5 text-[1.25rem] font-bold tracking-[-0.05em]">
      <span className="grid size-8 place-items-center rounded-lg bg-emerald-600 text-white">
        <HeartPulse className="size-5" aria-hidden="true" />
      </span>
      FitTrack
    </Link>
  );

  const navigation = (
    <nav aria-label="Main navigation" className="flex flex-col gap-1 px-3 py-4">
      {menuItems.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} onNavigate={closeDrawer} aria-current={pathname === href ? "page" : undefined}
          className={`flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-[0.9375rem] font-medium transition-colors ${pathname === href
            ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-400/12 dark:text-emerald-300"
            : "text-sidebar-foreground hover:bg-sidebar-accent"}`}>
          <Icon className="size-[1.125rem] shrink-0" strokeWidth={1.8} aria-hidden="true" />
          {label}
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      <aside className="fixed inset-y-0 left-0 hidden w-56 overflow-y-auto border-r border-border bg-sidebar md:block">
        <div className="fittrack-header">{brand}</div>
        {navigation}
      </aside>
      <div className="flex items-center gap-2 md:hidden">
        <button type="button" aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-navigation"
          className="grid size-11 place-items-center rounded-lg hover:bg-sidebar-accent"
          onClick={() => { drawer.current?.showModal(); setOpen(true); }}>
          <Menu className="size-6" aria-hidden="true" />
        </button>
        {brand}
      </div>
      <dialog id="mobile-navigation" ref={drawer} aria-label="Navigation" onClose={() => setOpen(false)}
        className="navigation-drawer fixed inset-y-0 left-0 right-auto m-0 h-dvh max-h-none w-72 max-w-[85vw] overflow-y-auto overscroll-contain border-r border-border bg-sidebar p-0 text-sidebar-foreground"
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX >= bounds.right || event.clientX < bounds.left) closeDrawer();
        }}>
        <div className="fittrack-header gap-2">
          <button type="button" autoFocus aria-label="Close navigation" onClick={closeDrawer}
            className="grid size-11 place-items-center rounded-lg hover:bg-sidebar-accent">
            <X className="size-6" aria-hidden="true" />
          </button>
          {brand}
        </div>
        {navigation}
      </dialog>
    </>
  );
}
