"use client";

import {
  Plane,
  Clock,
  TrendingUp,
  Calendar,
  AlertTriangle,
} from "lucide-react";

// Mock data — replaced by Supabase queries once DB is wired
const stats = [
  { label: "Total Hours", value: "247.3", icon: Clock },
  { label: "This Month", value: "32.1", icon: TrendingUp },
  { label: "Open Applications", value: "4", icon: Plane },
  { label: "Upcoming Deadlines", value: "3", icon: Calendar },
];

const milestones = [
  { name: "ATP — Total Time", current: 247, required: 1500 },
  { name: "ATP — PIC", current: 180, required: 250 },
  { name: "ATP — Cross Country", current: 89, required: 500 },
  { name: "ATP — Night", current: 34, required: 100 },
  { name: "ATP — Instrument", current: 22, required: 75 },
];

const recentJobs = [
  { title: "CFI — Lynn University", score: 10, location: "Boca Raton, FL" },
  { title: "CFI — American Flyers", score: 9, location: "Pompano Beach, FL" },
  { title: "CFI — Sun City Aviation", score: 8, location: "Pompano Beach, FL" },
];

const alerts = [
  "Sun 'n Fun Expo starts April 14 — 5 days away",
  "AOPA Scholarship deadline June 30",
  "Envoy Cadet application window open",
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-lg font-semibold text-zinc-100">Dashboard</h1>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-lg border border-zinc-800 bg-zinc-900 p-4"
          >
            <div className="flex items-center gap-2 text-zinc-400">
              <Icon size={14} strokeWidth={1.5} />
              <span className="text-xs">{label}</span>
            </div>
            <p className="mt-1 text-2xl font-semibold text-zinc-100">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Milestone Progress */}
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
          <h2 className="mb-3 text-sm font-medium text-zinc-300">
            ATP Milestones
          </h2>
          <div className="space-y-3">
            {milestones.map((m) => {
              const pct = Math.round((m.current / m.required) * 100);
              return (
                <div key={m.name}>
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>{m.name}</span>
                    <span>
                      {m.current}/{m.required} hrs ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-zinc-800">
                    <div
                      className="h-1.5 rounded-full bg-teal-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Alerts & Action Items */}
        <div className="space-y-4">
          <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-300">
              <AlertTriangle size={14} strokeWidth={1.5} />
              Action Items
            </h2>
            <ul className="space-y-2">
              {alerts.map((a, i) => (
                <li
                  key={i}
                  className="rounded-md bg-zinc-800/50 px-3 py-2 text-xs text-zinc-300"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {/* Top Jobs */}
          <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
            <h2 className="mb-3 text-sm font-medium text-zinc-300">
              Top Job Matches
            </h2>
            <ul className="space-y-2">
              {recentJobs.map((j) => (
                <li
                  key={j.title}
                  className="flex items-center justify-between rounded-md bg-zinc-800/50 px-3 py-2"
                >
                  <div>
                    <p className="text-xs font-medium text-zinc-200">
                      {j.title}
                    </p>
                    <p className="text-xs text-zinc-500">{j.location}</p>
                  </div>
                  <span className="text-xs font-semibold text-green-400">
                    {j.score}/10
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
