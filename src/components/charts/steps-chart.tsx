"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function StepsChart({ data }: { data: { day: string; steps: number }[] }) {
  return (
    <section className="min-w-0 rounded-lg border border-border bg-card p-4">
      <h2 className="mb-4 text-lg font-semibold">Steps overview</h2>
      {data.length === 0 ? <p className="text-muted-foreground">No steps entries for this period.</p> : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="day" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" allowDecimals={false} />
            <Tooltip contentStyle={{ backgroundColor: "var(--card)", borderColor: "var(--border)" }}
              labelStyle={{ color: "var(--foreground)" }} />
            <Bar dataKey="steps" name="Steps" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}
