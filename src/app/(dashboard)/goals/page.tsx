import { saveTracking } from "@/actions/tracking";
import { TrackingForm } from "@/components/tracking-form";
import { requireUser } from "@/lib/auth";

export default async function GoalsPage() {
  const { goal } = await requireUser();
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="text-3xl font-bold">Goals</h1>
      <TrackingForm button="Save goals" action={saveTracking.bind(null, "goals")} fields={[
        { name: "dailyStepsGoal", label: "Daily steps", min: 1, max: 200000, value: goal?.dailyStepsGoal ?? 10000 },
        { name: "dailyCaloriesGoal", label: "Daily calories (kcal)", min: 1, max: 20000, value: goal?.dailyCaloriesGoal ?? 2200 },
        { name: "dailyWaterGoal", label: "Daily water (L)", min: 0.1, max: 20, step: 0.1, value: goal?.dailyWaterGoal ?? 3 },
        { name: "weeklyWorkoutGoal", label: "Weekly workouts", min: 1, max: 100, value: goal?.weeklyWorkoutGoal ?? 5 },
      ]} />
    </div>
  );
}
