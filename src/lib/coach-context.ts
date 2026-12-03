import { prisma } from "@/lib/prisma";

function dateKey(date: Date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

export async function coachContext(userId: string) {
  const end = new Date();
  const start = new Date(end);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - 13);
  const window = { gte: start, lte: end };
  const [steps, workouts, water, meals, weights] = await Promise.all([
    prisma.stepLog.findMany({ where: { userId, date: window }, select: { date: true, steps: true } }),
    prisma.workout.findMany({ where: { userId, completedAt: window }, select: { completedAt: true, duration: true } }),
    prisma.waterLog.findMany({ where: { userId, loggedAt: window }, select: { loggedAt: true, amountMl: true } }),
    prisma.mealLog.findMany({ where: { userId, loggedAt: window }, select: { loggedAt: true, quantity: true, food: { select: { calories: true } } } }),
    prisma.weightLog.findMany({ where: { userId, date: window }, select: { date: true, weight: true }, orderBy: { date: "asc" } }),
  ]);
  const days = Array.from({ length: 14 }, (_, index) => {
    const day = new Date(start);
    day.setDate(day.getDate() + index);
    return { date: dateKey(day), steps: null as number | null, workouts: 0, workoutMinutes: 0,
      waterMl: null as number | null, mealKcal: null as number | null, weightKg: null as number | null };
  });
  const byDay = new Map(days.map(day => [day.date, day]));
  for (const log of steps) byDay.get(dateKey(log.date))!.steps = log.steps;
  for (const log of workouts) {
    if (!log.completedAt) continue;
    const day = byDay.get(dateKey(log.completedAt))!;
    day.workouts++;
    day.workoutMinutes += log.duration;
  }
  for (const log of water) {
    const day = byDay.get(dateKey(log.loggedAt))!;
    day.waterMl = (day.waterMl ?? 0) + log.amountMl;
  }
  for (const log of meals) {
    const day = byDay.get(dateKey(log.loggedAt))!;
    day.mealKcal = (day.mealKcal ?? 0) + log.quantity * log.food.calories;
  }
  for (const log of weights) byDay.get(dateKey(log.date))!.weightKg = log.weight;
  function summarize(period: typeof days) {
    return {
      from: period[0].date, through: period[6].date,
      stepDays: period.filter(day => day.steps !== null).length,
      totalLoggedSteps: period.reduce((sum, day) => sum + (day.steps ?? 0), 0),
      completedWorkouts: period.reduce((sum, day) => sum + day.workouts, 0),
      workoutMinutes: period.reduce((sum, day) => sum + day.workoutMinutes, 0),
      waterDays: period.filter(day => day.waterMl !== null).length,
      totalLoggedWaterMl: period.reduce((sum, day) => sum + (day.waterMl ?? 0), 0),
      mealDays: period.filter(day => day.mealKcal !== null).length,
      totalLoggedMealKcal: Math.round(period.reduce((sum, day) => sum + (day.mealKcal ?? 0), 0)),
      weightReadings: period.filter(day => day.weightKg !== null).map(({ date, weightKg }) => ({ date, weightKg })),
    };
  }
  return { previousSevenDays: summarize(days.slice(0, 7)), latestSevenDays: summarize(days.slice(7)) };
}
