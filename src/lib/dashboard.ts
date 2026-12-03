import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export async function getDashboard() {
  const user = await requireUser();
  const userId = user.id;
  const today = new Date();
  const startOfDay = new Date(today);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(today);
  endOfDay.setHours(23, 59, 59, 999);
  const [
    todaySteps,
    latestWeight,
    waterLogs,
    meals,
    workout,
    activities,
    weeklySteps,
    weightChart,
  ] = await Promise.all([
    prisma.stepLog.findFirst({
      orderBy: { date: "desc" },
      where: {
        userId,
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    }),

    prisma.weightLog.findFirst({
      where: {
        userId,
      },
      orderBy: {
        date: "desc",
      },
    }),

    prisma.waterLog.findMany({
      where: {
        userId,
        loggedAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    }),

    prisma.mealLog.findMany({
      where: {
        userId,
        loggedAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      include: {
        food: true,
      },
    }),

    prisma.workout.findFirst({
      orderBy: { startedAt: "desc" },
      where: {
        userId,
        startedAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    }),

    prisma.activity.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 5,
    }),

    prisma.stepLog.findMany({
      where: {
        userId,
      },
      orderBy: {
        date: "desc",
      },
      take: 7,
    }),

    prisma.weightLog.findMany({
      where: {
        userId,
      },
      orderBy: {
        date: "desc",
      },
      take: 10,
    }),
  ]);

  // Total Water Consumed Today
  const totalWater = waterLogs.reduce(
    (sum, log) => sum + log.amountMl,
    0
  );

  // Total Calories Consumed Today
  const caloriesConsumed = meals.reduce(
    (sum, meal) => sum + meal.food.calories * meal.quantity,
    0
  );
  return {
    success: true,

    greeting: {
      name: user.firstName,
      message: "You're doing great! Keep it up and crush your goals.",
      date: today,
    },

    metrics: {
      steps: {
        today: todaySteps?.steps ?? 0,
        goal: user.goal?.dailyStepsGoal ?? 10000,
      },

      weight: {
        current: latestWeight?.weight ?? 0,
      },

      calories: {
        consumed: caloriesConsumed,
        goal: user.goal?.dailyCaloriesGoal ?? 2200,
      },

      water: {
        consumed: totalWater,
        goal: user.goal?.dailyWaterGoal ?? 3,
      },
    },

    charts: {
      steps: weeklySteps.reverse(),
      weight: weightChart.reverse(),
    },

    workout,

    activities,
  };
}
