"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const whole = (min: number, max: number) => z.coerce.number().int().min(min).max(max);
const decimal = (min: number, max: number) => z.coerce.number().min(min).max(max);
const name = z.string().trim().min(1).max(100);
const schemas = {
  steps: z.object({ steps: whole(0, 200000) }),
  weight: z.object({ weight: decimal(1, 1000) }),
  water: z.object({ amountMl: whole(1, 10000) }),
  workouts: z.object({ name, duration: whole(1, 1440), caloriesBurned: decimal(0, 20000) }),
  calories: z.object({
    name,
    mealType: z.enum(["BREAKFAST", "LUNCH", "DINNER", "SNACK"]),
    quantity: decimal(0.01, 100),
    calories: decimal(0, 20000),
    protein: decimal(0, 1000),
    carbs: decimal(0, 1000),
    fat: decimal(0, 1000),
  }),
  goals: z.object({
    dailyStepsGoal: whole(1, 200000),
    dailyCaloriesGoal: whole(1, 20000),
    dailyWaterGoal: decimal(0.1, 20),
    weeklyWorkoutGoal: whole(1, 100),
  }),
  profile: z.object({ firstName: name, lastName: name }),
};

export async function saveTracking(
  section: keyof typeof schemas,
  _previous: { message: string; success: boolean },
  form: FormData,
) {
  if (!Object.hasOwn(schemas, section)) return { message: "Invalid section.", success: false };
  try {
    const { id: userId } = await requireUser();
    const input = Object.fromEntries(form.entries());
    const now = new Date();
    const day = new Date(now);
    day.setHours(0, 0, 0, 0);

    await prisma.$transaction(async (tx) => {
      let title: string;
      switch (section) {
        case "steps": {
          const data = schemas.steps.parse(input);
          const nextDay = new Date(day);
          nextDay.setDate(nextDay.getDate() + 1);
          const existing = await tx.stepLog.findFirst({
            where: { userId, date: { gte: day, lt: nextDay } },
            orderBy: { date: "desc" },
          });
          const date = existing?.date ?? day;
          await tx.stepLog.upsert({
            where: { userId_date: { userId, date } },
            create: { ...data, userId, date },
            update: data,
          });
          title = `Updated daily steps to ${data.steps.toLocaleString()}`;
          break;
        }
        case "weight": {
          const data = schemas.weight.parse(input);
          await tx.weightLog.create({ data: { ...data, userId, date: now } });
          title = `Logged ${data.weight} kg`;
          break;
        }
        case "water": {
          const data = schemas.water.parse(input);
          await tx.waterLog.create({ data: { ...data, userId } });
          title = `Logged ${data.amountMl} mL of water`;
          break;
        }
        case "workouts": {
          const data = schemas.workouts.parse(input);
          await tx.workout.create({ data: { ...data, userId, startedAt: now, completedAt: now } });
          title = `Logged ${data.name}`;
          break;
        }
        case "calories": {
          const { mealType, quantity, ...food } = schemas.calories.parse(input);
          await tx.mealLog.create({ data: { user: { connect: { id: userId } }, mealType, quantity, food: { create: food } } });
          title = `Logged ${food.name}`;
          break;
        }
        case "goals": {
          const data = schemas.goals.parse(input);
          await tx.goal.upsert({ where: { userId }, create: { ...data, userId }, update: data });
          return;
        }
        case "profile": {
          await tx.user.update({ where: { id: userId }, data: schemas.profile.parse(input) });
          return;
        }
        default:
          throw new Error("Invalid section");
      }
      await tx.activity.create({ data: { title, type: section, userId } });
    });
    revalidatePath("/", "layout");
    return { message: "Saved.", success: true };
  } catch (error) {
    if (error instanceof z.ZodError) return { message: "Check the values and try again.", success: false };
    if (error instanceof Error && error.message === "Unauthorized") {
      return { message: "Sign in again to save your changes.", success: false };
    }
    console.error("Tracking save failed", error);
    return { message: "Could not save. Please try again.", success: false };
  }
}
