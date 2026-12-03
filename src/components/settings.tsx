"use client";

import { useState } from "react";
import { useLogoutMutation } from "@/store/api/authApi";

export function Settings({ initialTheme }: { initialTheme: "dark" | "light" }) {
  const [logout, { isLoading, isError }] = useLogoutMutation();
  const [theme, setTheme] = useState(initialTheme);

  function changeTheme(value: "dark" | "light") {
    document.documentElement.classList.toggle("dark", value === "dark");
    document.cookie = `fittrack-theme=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
    setTheme(value);
  }

  async function signOut() {
    try {
      await logout().unwrap();
      window.location.assign("/login");
    } catch {
      // The mutation state displays the error.
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>
      <section className="space-y-4 rounded-lg border border-border bg-card p-5">
        <label className="flex flex-wrap items-center justify-between gap-3">
          <span>Appearance</span>
          <select value={theme}
            onChange={(event) => changeTheme(event.target.value === "light" ? "light" : "dark")} className="rounded-lg border border-border bg-background px-3 py-2">
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </label>
        <button disabled={isLoading} onClick={signOut} className="rounded-lg border border-border px-4 py-2">
          {isLoading ? "Signing out..." : "Sign out"}
        </button>
        {isError && <p role="alert">Could not sign out. Try again.</p>}
      </section>
    </div>
  );
}
