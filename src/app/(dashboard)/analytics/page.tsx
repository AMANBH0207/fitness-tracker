import Link from "next/link";
import { StepsChart } from "@/components/charts/steps-chart";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AnalyticsPage({ searchParams }: {
  searchParams: Promise<{ days?: string }>;
}) {
  const { days } = await searchParams;
  const range = days === "90" ? 90 : days === "7" ? 7 : 30;
  const { id: userId, goal } = await requireUser();
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const weekStart = new Date(start);
  weekStart.setDate(weekStart.getDate() - (weekStart.getDay() + 6) % 7);
  start.setDate(start.getDate() - range + 1);
  const end = new Date();
  const date = { gte: start, lte: end };
  const [steps, workouts, meals, water, weeklyWorkouts] = await Promise.all([
    prisma.stepLog.findMany({ where: { userId, date }, orderBy: { date: "asc" } }),
    prisma.workout.count({ where: { userId, completedAt: date } }),
    prisma.mealLog.findMany({ where: { userId, loggedAt: date }, include: { food: true } }),
    prisma.waterLog.aggregate({ where: { userId, loggedAt: date }, _sum: { amountMl: true } }),
    prisma.workout.count({ where: { userId, completedAt: { gte: weekStart, lte: end } } }),
  ]);

  const stats = [
    { label: "Total steps", value: steps.reduce((total, log) => total + log.steps, 0), unit: "" },
    { label: "Completed workouts", value: workouts, unit: "" },
    { label: "Calories logged", value: meals.reduce((total, meal) => total + meal.food.calories * meal.quantity, 0), unit: " kcal" },
    { label: "Water logged", value: (water._sum.amountMl ?? 0) / 1000, unit: " L" },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <h1 className="text-3xl font-bold">Analytics</h1>
      <nav aria-label="Analytics period" className="flex flex-wrap gap-2">
        {[7, 30, 90].map((period) => (
          <Link key={period} href={`/analytics?days=${period}`} aria-current={range === period ? "page" : undefined}
            className={`rounded-lg border border-border px-3 py-2 ${range === period ? "bg-emerald-100 text-emerald-800" : "bg-card"}`}>
            Last {period} days
          </Link>
        ))}
      </nav>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, unit }) => (
          <section key={label} className="rounded-lg border border-border bg-card p-4">
            <h2 className="text-muted-foreground">{label}</h2>
            <p className="text-2xl font-bold">{value.toLocaleString(undefined, { maximumFractionDigits: 2 })}{unit}</p>
          </section>
        ))}
      </div>
      <StepsChart data={steps.map(({ date, steps }) => ({ day: date.toLocaleDateString(undefined, { month: "short", day: "numeric" }), steps }))} />
      <section className="rounded-lg border border-border bg-card p-4">
        <h2 className="font-semibold">Weekly workout goal</h2>
        <p className="text-muted-foreground">{weeklyWorkouts} / {goal?.weeklyWorkoutGoal ?? 5} workouts completed this week</p>
      </section>
    </div>
  );
}
