"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Camera, CalendarDays, Dumbbell, MessageCircle } from "lucide-react";
import { saveTracking } from "@/actions/tracking";
import { TrackingForm } from "./tracking-form";
import type { ChatTurn, MealEstimate } from "@/lib/coach";

const tools = [
  { id: "chat", name: "Personal coach", icon: MessageCircle },
  { id: "food", name: "Food scanner", icon: Camera },
  { id: "weekly", name: "Weekly review", icon: CalendarDays },
  { id: "plan", name: "Workout planner", icon: Dumbbell },
] as const;
type Mode = typeof tools[number]["id"];
const control = "mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-base";

async function preparePhoto(file: File) {
  if (!file.size || file.size > 15 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Choose a JPEG, PNG, or WebP photo under 15 MB.");
  }
  const image = await createImageBitmap(file).catch(() => { throw new Error("This photo could not be opened."); });
  try {
    const scale = Math.min(1, 960 / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Unable to prepare this photo.");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.82).split(",")[1];
  } finally {
    image.close();
  }
}

function MealReview({ estimate }: { estimate: MealEstimate }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Review meal estimate</h2>
      <p className="text-sm text-muted-foreground">Estimated portion: {estimate.portion}. Adjust the amounts before saving.</p>
      <TrackingForm action={saveTracking.bind(null, "calories")} button="Save to meal log" fields={[
        { name: "name", label: "Meal name", value: estimate.name },
        { name: "mealType", label: "Meal type", options: ["BREAKFAST", "LUNCH", "DINNER", "SNACK"] },
        { name: "quantity", label: "Servings", value: 1, min: 0.01, max: 100, step: 0.01 },
        { name: "calories", label: "Calories per serving (kcal)", value: Math.round(estimate.calories), min: 0, max: 20000 },
        ...(["protein", "carbs", "fat"] as const).map(key => ({
          name: key, label: `${key[0].toUpperCase() + key.slice(1)} per serving (g)`,
          value: Math.round(estimate[key] * 10) / 10, min: 0, max: 1000, step: 0.1,
        })),
      ]} />
    </section>
  );
}

function CoachTool({ mode }: { mode: Mode }) {
  const [chat, setChat] = useState<ChatTurn[]>([]);
  const [answer, setAnswer] = useState("");
  const [estimate, setEstimate] = useState<MealEstimate | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);

  async function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (active.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const controller = new AbortController();
    active.current = controller;
    setBusy(true);
    setError("");
    setEstimate(null);
    setAnswer("");
    try {
      const question = String(values.get("question") ?? "").trim();
      let payload: Record<string, unknown> = { mode };
      if (mode === "chat") {
        if (!question) throw new Error("Enter a question for your coach.");
        payload = { mode, question, history: chat.slice(-6).map(turn => ({ ...turn, content: turn.content.slice(0, 5000) })) };
      }
      if (mode === "food") {
        const file = values.get("photo");
        if (!(file instanceof File)) throw new Error("Choose a meal photo.");
        payload = { mode, image: await preparePhoto(file), portion: String(values.get("portion") ?? "") };
      }
      if (mode === "plan") payload = { mode, goal: values.get("goal"), experience: values.get("experience"),
        equipment: values.get("equipment"), days: Number(values.get("days")), minutes: Number(values.get("minutes")) };

      const response = await fetch("/api/coach", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload), signal: controller.signal });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not generate a response.");
      if (mode === "food") setEstimate(data.estimate);
      else if (mode === "chat") {
        setChat(previous => [...previous, { role: "user", content: question }, { role: "assistant", content: data.answer }]);
        form.reset();
      } else setAnswer(data.answer);
    } catch (cause) {
      if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : "Please try again.");
    } finally {
      active.current = null;
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      {chat.length > 0 && <div aria-label="Conversation" className="space-y-3">
        {chat.map((turn, i) => <div key={i} className="rounded-xl border border-border bg-card p-4">
          <p className="mb-2 text-sm font-semibold">{turn.role === "user" ? "You" : "FitTrack coach"}</p>
          <p className="whitespace-pre-wrap break-words">{turn.content}</p>
        </div>)}
      </div>}
      <form onSubmit={generate} className="space-y-4 rounded-xl border border-border bg-card p-5">
        <fieldset disabled={busy} className="space-y-4">
          {mode === "chat" && <label className="block font-medium">Ask your coach
            <textarea name="question" required maxLength={1000} rows={3} className={control} placeholder="How can I build a more consistent walking routine?" />
          </label>}
          {mode === "weekly" && <div><h2 className="text-lg font-semibold">Your last seven days</h2>
            <p className="mt-1 text-muted-foreground">Compare your logged activity, meals, weight and hydration with the previous seven days.</p></div>}
          {mode === "food" && <>
            <label className="block font-medium">Meal photo
              <input name="photo" type="file" accept="image/jpeg,image/png,image/webp" required className={control} />
            </label>
            <label className="block font-medium">Portion details (optional)
              <input name="portion" maxLength={240} placeholder="e.g. one cup of rice" className={control} />
            </label>
          </>}
          {mode === "plan" && <>
            <label className="block font-medium">Training goal
              <input name="goal" required maxLength={250} placeholder="e.g. Build strength at home" className={control} />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>Experience<select name="experience" className={control}>{["Beginner", "Intermediate", "Advanced"].map(v => <option key={v}>{v}</option>)}</select></label>
              <label>Equipment<input name="equipment" maxLength={250} placeholder="Bodyweight only" className={control} /></label>
              <label>Days per week<input name="days" required type="number" min={1} max={7} defaultValue={3} className={control} /></label>
              <label>Minutes per session<input name="minutes" required type="number" min={5} max={180} defaultValue={30} className={control} /></label>
            </div>
          </>}
        </fieldset>
        <div className="flex items-center gap-4">
          <button disabled={busy} className="rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white disabled:opacity-60">
            {busy ? "Generating…" : { chat: "Ask coach", food: "Scan meal", weekly: "Analyze my week", plan: "Generate plan" }[mode]}
          </button>
          {busy && <button type="button" onClick={() => active.current?.abort()} className="text-sm underline">Cancel</button>}
        </div>
        {error && <p role="alert" className="text-red-700 dark:text-red-300">{error}</p>}
      </form>
      {estimate && <MealReview estimate={estimate} />}
      {answer && <section className="space-y-3 rounded-xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold">{mode === "weekly" ? "Weekly analysis" : "Your workout plan"}</h2>
        <p className="whitespace-pre-wrap break-words">{answer}</p>
      </section>}
    </div>
  );
}

export default function Coach() {
  const [mode, setMode] = useState<Mode>("chat");
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="text-3xl font-bold">AI Coach</h1>
      <p className="text-sm text-muted-foreground">When you use a coach tool, Groq processes your request and relevant fitness logs or your meal photo.</p>
      <div aria-label="Coaching tools" role="group" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {tools.map(({ id, name, icon: Icon }) => <button key={id} aria-pressed={mode === id} onClick={() => setMode(id)}
          className={`flex items-center gap-2 rounded-lg border border-border p-3 text-left text-sm font-semibold ${mode === id ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-400/15 dark:text-emerald-300" : "bg-card"}`}>
          <Icon className="size-4 shrink-0" aria-hidden="true" />{name}
        </button>)}
      </div>
      {tools.map(tool => <div key={tool.id} hidden={mode !== tool.id}><CoachTool mode={tool.id} /></div>)}
    </div>
  );
}
