import { saveTracking } from "@/actions/tracking";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TrackingForm, type Field } from "./tracking-form";

const sections = {
  steps: { title: "Steps", button: "Save daily total", fields: [
    { name: "steps", label: "Today's steps", min: 0, max: 200000 },
  ] },
  weight: { title: "Weight", button: "Log weight", fields: [
    { name: "weight", label: "Weight (kg)", min: 1, max: 1000, step: 0.01 },
  ] },
  water: { title: "Water", button: "Log water", fields: [
    { name: "amountMl", label: "Amount (mL)", min: 1, max: 10000, value: 250 },
  ] },
  workouts: { title: "Workouts", button: "Log workout", fields: [
    { name: "name", label: "Workout name" },
    { name: "duration", label: "Duration (minutes)", min: 1, max: 1440 },
    { name: "caloriesBurned", label: "Calories burned (kcal)", min: 0, max: 20000, step: 0.01, value: 0 },
  ] },
  calories: { title: "Calories & Nutrition", button: "Log meal", fields: [
    { name: "name", label: "Food name" },
    { name: "mealType", label: "Meal", options: ["BREAKFAST", "LUNCH", "DINNER", "SNACK"] },
    { name: "quantity", label: "Servings", min: 0.01, max: 100, step: 0.01, value: 1 },
    { name: "calories", label: "Calories per serving (kcal)", min: 0, max: 20000, step: 0.01 },
    { name: "protein", label: "Protein per serving (g)", min: 0, max: 1000, step: 0.01, value: 0 },
    { name: "carbs", label: "Carbs per serving (g)", min: 0, max: 1000, step: 0.01, value: 0 },
    { name: "fat", label: "Fat per serving (g)", min: 0, max: 1000, step: 0.01, value: 0 },
  ] },
} satisfies Record<string, { title: string; button: string; fields: Field[] }>;

type Section = keyof typeof sections;
const format = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 2 });

async function history(section: Section, userId: string) {
  const where = { userId };
  const take = 30;
  switch (section) {
    case "steps":
      return (await prisma.stepLog.findMany({ where, take, orderBy: { date: "desc" } }))
        .map(({ id, date, steps }) => ({ id, date, label: `${format(steps)} steps` }));
    case "weight":
      return (await prisma.weightLog.findMany({ where, take, orderBy: { date: "desc" } }))
        .map(({ id, date, weight }) => ({ id, date, label: `${format(weight)} kg` }));
    case "water":
      return (await prisma.waterLog.findMany({ where, take, orderBy: { loggedAt: "desc" } }))
        .map(({ id, loggedAt, amountMl }) => ({ id, date: loggedAt, label: `${format(amountMl)} mL` }));
    case "workouts":
      return (await prisma.workout.findMany({ where, take, orderBy: { startedAt: "desc" } }))
        .map(({ id, startedAt, name, duration, caloriesBurned }) => ({
          id, date: startedAt, label: `${name} · ${duration} min${caloriesBurned == null ? "" : ` · ${format(caloriesBurned)} kcal`}`,
        }));
    case "calories":
      return (await prisma.mealLog.findMany({ where, take, orderBy: { loggedAt: "desc" }, include: { food: true } }))
        .map(({ id, loggedAt, food, quantity, mealType }) => ({
          id, date: loggedAt, label: `${food.name} · ${mealType.toLowerCase()} · ${format(quantity * food.calories)} kcal`,
        }));
  }
}

export async function TrackingPage({ section }: { section: Section }) {
  const { id } = await requireUser();
  const { title, button, fields } = sections[section];
  const entries = await history(section, id);
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <TrackingForm fields={fields} button={button} action={saveTracking.bind(null, section)} />
      <section className="rounded-lg border border-border bg-card p-5">
        <h2 className="mb-3 text-lg font-semibold">Recent entries</h2>
        {entries.length === 0 ? <p className="text-muted-foreground">No entries yet.</p> : (
          <ul className="divide-y divide-border">
            {entries.map(({ id, date, label }) => (
              <li key={id} className="flex flex-wrap justify-between gap-x-4 py-3">
                <span>{label}</span>
                <time className="text-sm text-muted-foreground" dateTime={date.toISOString()}>{date.toLocaleDateString()}</time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
