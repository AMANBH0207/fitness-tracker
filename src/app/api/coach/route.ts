import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { coachRequest, mealEstimate, type ChatTurn } from "@/lib/coach";
import { coachContext } from "@/lib/coach-context";

type ContentPart = { type: "text"; text: string } | { type: "image_url"; image_url: { url: string } };
const system = "You are FitTrack's personal fitness coach. Give concise general wellness guidance in plain text. " +
  "Only use supplied logs for personal facts. Missing logs mean unknown. Never claim to diagnose, prescribe, or know exact nutrition from a photo. " +
  "Encourage gradual progression, rest and safe form. For pain or medical concerns suggest professional evaluation. Avoid extreme restriction.";

function error(message: string, status: number) {
  return Response.json({ message }, { status });
}

async function readInput(request: Request) {
  const limit = 1500000;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > limit) {
      await reader.cancel();
      throw new RangeError("Request too large");
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const { id, goal } = await requireUser();
    if (Number(request.headers.get("content-length")) > 1500000) return error("Image or message is too large.", 413);
    const input = coachRequest.safeParse(await readInput(request));
    if (!input.success) return error("Check the form and upload a valid food photo for a scan.", 400);
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) return error("AI Coach needs a Groq API key on the server.", 503);
    const data = input.data;
    const messages: Array<{ role: "system" | ChatTurn["role"]; content: string | ContentPart[] }> = [
      { role: "system", content: system },
    ];
    if (data.mode === "food") {
      messages[0].content = "Return only a JSON object matching this meal estimate schema: " + JSON.stringify(z.toJSONSchema(mealEstimate));
      messages.push({ role: "user", content: [
        { type: "image_url", image_url: { url: "data:image/jpeg;base64," + data.image } },
        { type: "text", text:
        "Identify the pictured meal and estimate totals for ONE pictured portion: calories in kcal and protein, carbs, fat in grams. " +
        "Describe the assumed portion briefly. If food is not recognizable return recognizable=false and zero values. Portion note: " + data.portion }] });
    } else {
      const logs = await coachContext(id);
      const goals = { dailySteps: goal?.dailyStepsGoal ?? 10000, dailyWaterLitres: goal?.dailyWaterGoal ?? 3,
        weeklyWorkouts: goal?.weeklyWorkoutGoal ?? 5, dailyCalories: goal?.dailyCaloriesGoal ?? 2200 };
      messages[0].content += "\nAccount goals and dated logs: " + JSON.stringify({ goals, ...logs });
      if (data.mode === "chat") messages.push(...data.history, { role: "user", content: data.question });
      if (data.mode === "weekly") {
        const week = logs.latestSevenDays;
        const hasLogs = week.stepDays || week.weightReadings.length || week.waterDays || week.mealDays || week.completedWorkouts;
        if (!hasLogs) return error("Log an activity, weight, water, or meal this week to get your first review.", 422);
        messages.push({ role: "user", content: "Review the latest seven days through today. Give the dates, summarize actual logged activity, compare to the preceding seven days where available, and suggest one achievable next step. Flag partial logging." });
      }
      if (data.mode === "plan") messages.push({ role: "user", content:
        "Create a one-week workout plan with the requested number of training days. For each session give movements, sets or minutes, warm-up, rest and a simpler alternative. Respect these preferences: " +
        JSON.stringify({ goal: data.goal, equipment: data.equipment || "bodyweight", days: data.days, minutesPerSession: data.minutes, experience: data.experience }) });
    }

    let response: Response;
    try {
      response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST", cache: "no-store", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(55000)]),
        body: JSON.stringify({
          model: "qwen/qwen3.8-27b",
          messages,
          response_format: data.mode === "food" ? {
            type: "json_object",
          } : undefined,
          reasoning_effort: "none",
          max_completion_tokens: data.mode === "plan" ? 1800 : 1000,
        }),
      });
    } catch (cause) {
      if (cause instanceof Error && ["TimeoutError", "AbortError"].includes(cause.name)) return error("Generation stopped. Please try again.", 504);
      return error("AI Coach could not reach Groq. Try again shortly.", 503);
    }
    if (response.status === 429) return error("The free AI limit was reached. Try again later.", 429);
    if (response.status === 401 || response.status === 403) return error("Check the Groq key and its permissions on the server.", 503);
    if (!response.ok) return error("Groq could not complete this request. Try again later.", 503);
    const reply = (await response.json()).choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) return error("The model returned an empty result. Please retry.", 502);
    if (data.mode === "food") {
      let decoded: unknown;
      try { decoded = JSON.parse(reply); } catch { decoded = null; }
      const estimate = mealEstimate.safeParse(decoded);
      if (!estimate.success) return error("The scan could not produce a nutrition estimate. Try a clearer photo.", 502);
      if (!estimate.data.recognizable || !estimate.data.name.trim()) return error("No meal was recognizable. Try a well-lit photo of the food.", 422);
      return Response.json({ estimate: estimate.data });
    }
    return Response.json({ answer: reply.trim() });
  } catch (cause) {
    if (cause instanceof RangeError && cause.message === "Request too large") return error("Image or message is too large.", 413);
    if (cause instanceof Error && cause.message === "Unauthorized") return error("Sign in to use AI Coach.", 401);
    return error("FitTrack could not load your coaching session. Please retry.", 500);
  }
}
