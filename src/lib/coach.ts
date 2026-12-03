import { z } from "zod";

export const mealEstimate = z.object({
  recognizable: z.boolean(),
  name: z.string().max(100),
  portion: z.string().max(240),
  calories: z.number().min(0).max(20000),
  protein: z.number().min(0).max(1000),
  carbs: z.number().min(0).max(1000),
  fat: z.number().min(0).max(1000),
});
export type MealEstimate = z.infer<typeof mealEstimate>;
export type ChatTurn = { role: "user" | "assistant"; content: string };
export const coachRequest = z.discriminatedUnion("mode", [
  z.object({ mode: z.literal("chat"), question: z.string().trim().min(1).max(1000),
    history: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(5000) })).max(6) }),
  z.object({ mode: z.literal("weekly") }),
  z.object({ mode: z.literal("plan"), goal: z.string().trim().min(1).max(250), equipment: z.string().trim().max(250),
    experience: z.enum(["Beginner", "Intermediate", "Advanced"]), days: z.number().int().min(1).max(7),
    minutes: z.number().int().min(5).max(180) }),
  z.object({ mode: z.literal("food"), image: z.string().min(16).max(1400000).regex(/^\/9j\/[A-Za-z0-9+/]*={0,2}$/),
    portion: z.string().trim().max(240) }),
]);
