"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function WeightChart({ data }: { data: { date: string; weight: number }[] }) {
  return (
    <section className="min-w-0 rounded-lg border border-border bg-card p-4">
      <h2 className="mb-4 text-lg font-semibold">Weight progress</h2>
      {data.length === 0 ? <p className="text-muted-foreground">No weight entries for this period.</p> : (
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="date" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" domain={["dataMin - 1", "dataMax + 1"]} />
            <Tooltip contentStyle={{ backgroundColor: "var(--card)", borderColor: "var(--border)" }}
              labelStyle={{ color: "var(--foreground)" }} />
            <Line dataKey="weight" name="Weight (kg)" stroke="#10b981" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}
