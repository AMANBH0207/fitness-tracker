"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import Link from "next/link";
import { useLogoutMutation } from "@/store/api/authApi";

export default function AccountMenu({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const [logout, { isLoading }] = useLogoutMutation();
  const container = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  async function signOut() {
    try {
      await logout().unwrap();
      router.replace("/login");
    } catch {
      setOpen(false);
    }
  }

  return (
    <div className="relative" ref={container}>
      <button type="button" aria-haspopup="menu" aria-expanded={open}
        onClick={() => setOpen(value => !value)}
        className="flex max-w-56 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-emerald-500">
        <span className="truncate">{name}</span>
        <ChevronDown aria-hidden="true" className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-full z-[60] mt-2 w-48 rounded-xl border border-border bg-card p-1.5 text-card-foreground shadow-xl">
          <Link role="menuitem" href="/profile" onClick={() => setOpen(false)}
            className="flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm hover:bg-sidebar-accent">
            <UserRound aria-hidden="true" className="size-4" />Profile
          </Link>
          <button type="button" role="menuitem" disabled={isLoading} onClick={signOut}
            className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-left text-sm text-red-700 hover:bg-red-50 disabled:opacity-60 dark:text-red-300 dark:hover:bg-red-950/30">
            <LogOut aria-hidden="true" className="size-4" />{isLoading ? "Logging out-" : "Logout"}
          </button>
        </div>
      )}
    </div>
  );
}
