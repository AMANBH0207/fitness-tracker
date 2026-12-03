import Link from "next/link";
import { Footprints, Weight, Flame, Droplet } from "lucide-react";
import { getDashboard } from "@/lib/dashboard";
import { StepsChart } from "../charts/steps-chart";
import { WeightChart } from "../charts/weight-chart";

const format = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 2 });
const dateLabel = (date: Date) => date.toLocaleDateString(undefined, { month: "short", day: "numeric" });

export default async function Dashboard() {
  const { greeting, metrics, charts, workout, activities } = await getDashboard();
  const cards = [
    { label: "Steps", href: "/steps", icon: Footprints, current: metrics.steps.today, target: metrics.steps.goal, unit: "" },
    { label: "Weight", href: "/weight", icon: Weight, current: metrics.weight.current || null, target: null, unit: " kg" },
    { label: "Calories", href: "/calories", icon: Flame, current: metrics.calories.consumed, target: metrics.calories.goal, unit: " kcal" },
    { label: "Water", href: "/water", icon: Droplet, current: metrics.water.consumed / 1000, target: metrics.water.goal, unit: " L" },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-1 text-sm text-muted-foreground">{greeting.date.toLocaleDateString(undefined, { dateStyle: "full" })}</p>
          <h1 className="text-3xl font-semibold sm:text-4xl">Welcome, {greeting.name}</h1>
        </div>
        <Link href="/goals" className="rounded-lg border border-border px-4 py-2 font-medium hover:bg-card">Edit goals</Link>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, href, icon: Icon, current, target, unit }) => (
          <Link key={href} href={href} className="rounded-xl border border-border bg-card p-5 shadow-xs transition-colors hover:border-emerald-500">
            <div className="mb-4 flex items-center justify-between gap-2 text-sm font-semibold">
              {label}
              <span className="grid size-8 place-items-center rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                <Icon className="size-[1.125rem]" aria-hidden="true" />
              </span>
            </div>
            <p className="mb-2 text-3xl font-semibold tracking-tight tabular-nums">
              {current === null ? "No entries" : format(current)}
              {current !== null && unit && <span className="ml-1 text-base font-medium tracking-normal text-muted-foreground">{unit.trim()}</span>}
            </p>
            {target !== null && current !== null && (
              <>
                <p className="text-sm text-muted-foreground">Goal {format(target)}{unit}</p>
                <progress aria-label={`${label} goal progress`} className="h-2 w-full accent-emerald-500" value={Math.min(current, target)} max={target} />
              </>
            )}
          </Link>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <StepsChart data={charts.steps.map(({ date, steps }) => ({ day: dateLabel(date), steps }))} />
        <WeightChart data={charts.weight.map(({ date, weight }) => ({ date: dateLabel(date), weight }))} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="space-y-2 rounded-lg border border-border bg-card p-4">
          <h2 className="text-lg font-semibold">Today&apos;s workout</h2>
          {workout ? <p>{workout.name} · {workout.duration} min</p> : <p className="text-muted-foreground">No workouts logged today.</p>}
          <Link href="/workouts" className="inline-block font-medium underline">Workout log</Link>
        </section>
        <section className="space-y-2 rounded-lg border border-border bg-card p-4">
          <h2 className="text-lg font-semibold">Recent activity</h2>
          {activities.length ? (
            <ul className="divide-y divide-border">
              {activities.map(({ id, title, createdAt }) => (
                <li key={id} className="flex flex-wrap justify-between gap-x-3 py-2">
                  <span>{title}</span><time dateTime={createdAt.toISOString()} className="text-sm text-muted-foreground">{dateLabel(createdAt)}</time>
                </li>
              ))}
            </ul>
          ) : <p className="text-muted-foreground">No activity yet.</p>}
        </section>
      </div>
    </div>
  );
}
